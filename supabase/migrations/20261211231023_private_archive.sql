create table public.user_settings (
 user_id uuid primary key default auth.uid() references auth.users on delete cascade,
 theme text not null default 'system' check(theme in ('system','light','dark')),
 grid boolean not null default true,haptics boolean not null default true,
 last_tab text not null default 'index' check(last_tab in ('index','explore','archive')),
 updated_at timestamptz not null default now()
);
create table public.favourites (
 user_id uuid not null default auth.uid() references auth.users on delete cascade,
 design_id uuid not null references public.designs,
 created_at timestamptz not null default now(),primary key(user_id,design_id)
);
create index favourites_design on public.favourites(design_id);
create table public.encounters (
 id uuid primary key default gen_random_uuid(),user_id uuid not null default auth.uid() references auth.users on delete cascade,
 design_id uuid not null references public.designs,encountered_on date not null default current_date,
 time_zone text not null default 'UTC',rating smallint check(rating between 1 and 10),
 observation text check(char_length(observation)<=2000),
 qualities text[] not null default '{}' check(cardinality(qualities)<=3 and qualities <@ array['Colour','Typography','Proportion','Structure','Material','Function','Detail','Rhythm','Composition','Originality']),
 encounter_type text not null default 'Online' check(encounter_type in ('Online','In person','Exhibition','Publication','Other')),
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 check(encountered_on <= (now() at time zone time_zone)::date and encountered_on <= (now() at time zone 'Pacific/Kiritimati')::date)
);
create index diary_timeline on public.encounters(user_id,encountered_on desc,created_at desc);
create index diary_design on public.encounters(design_id,user_id);
create table public.collections (
 id uuid primary key default gen_random_uuid(),user_id uuid not null default auth.uid() references auth.users on delete cascade,
 title text not null check(length(btrim(title)) between 1 and 100),description text check(length(description)<=500),
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 unique(user_id,id)
);
create table public.collection_items (
 user_id uuid not null default auth.uid() references auth.users on delete cascade,collection_id uuid not null,
 design_id uuid not null references public.designs,position int not null check(position>=0),
 created_at timestamptz not null default now(),primary key(user_id,collection_id,design_id),
 foreign key(user_id,collection_id) references public.collections(user_id,id) on delete cascade,
 unique(user_id,collection_id,position) deferrable initially deferred
);
create index item_design on public.collection_items(design_id);
create table public.issue_progress (
 user_id uuid not null default auth.uid() references auth.users on delete cascade,issue_id uuid not null references public.issues,
 position smallint not null default 0 check(position between 0 and 2),
 completed smallint[] not null default '{}' check(completed <@ array[0,1,2]::smallint[] and cardinality(completed)<=3),
 updated_at timestamptz not null default now(),primary key(user_id,issue_id)
);
create index progress_issue on public.issue_progress(issue_id);
create table public.user_pairings (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
 first_id uuid not null references public.designs, second_id uuid not null references public.designs,
 connection text not null check(length(btrim(connection)) between 1 and 500),
 created_at timestamptz not null default now(),check(first_id<>second_id)
);
create index pairing_user on public.user_pairings(user_id);
create index personal_first on public.user_pairings(first_id);
create index personal_second on public.user_pairings(second_id);

do $$
declare t text; publication text;
begin
 foreach t in array array['user_settings','favourites','encounters','collections','collection_items','issue_progress','user_pairings'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from public,anon,authenticated',t);
  execute format('grant select,insert,delete on public.%I to authenticated',t);
  if t not in ('favourites','user_pairings') then
   execute format('grant update on public.%I to authenticated',t);
  end if;
  publication:=case
   when t in ('favourites','encounters','collection_items') then 'exists(select 1 from public.designs d where d.id=design_id and d.published)'
   when t='issue_progress' then 'exists(select 1 from public.issues i where i.id=issue_id and i.published)'
   when t='user_pairings' then 'exists(select 1 from public.designs d where d.id=first_id and d.published) and exists(select 1 from public.designs d where d.id=second_id and d.published)'
   else 'true' end;
  execute format('create policy own_rows on public.%I for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id and %s)',t,publication);
 end loop;
end $$;

create function public.save_encounter(
 target uuid, encounter_day date, zone text, stars integer, note text, traits text[],
 mode text, favourite boolean, entry_id uuid default null, list_id uuid default null, new_list text default null
) returns uuid language plpgsql security invoker set search_path='' as $$
declare owner uuid:=auth.uid(); saved uuid; destination uuid:=list_id;
begin
 if entry_id is null then
  insert into public.encounters(design_id,encountered_on,time_zone,rating,observation,qualities,encounter_type)
  values(target,encounter_day,zone,stars,nullif(btrim(note),''),traits,mode) returning id into saved;
 else
  update public.encounters set encountered_on=encounter_day,time_zone=zone,rating=stars,observation=nullif(btrim(note),''),
   qualities=traits,encounter_type=mode,updated_at=now() where id=entry_id and user_id=owner and design_id=target returning id into saved;
  if not found then raise exception 'Entry unavailable'; end if;
 end if;
 if favourite then
  insert into public.favourites(design_id) values(target) on conflict do nothing;
 else
  delete from public.favourites where design_id=target and user_id=owner;
 end if;
 if nullif(btrim(new_list),'') is not null then
  insert into public.collections(title) values(btrim(new_list)) returning id into destination;
 end if;
 if destination is not null then
  perform 1 from public.collections where user_id=owner and id=destination for update;
  if not found then raise exception 'Collection unavailable'; end if;
  insert into public.collection_items(collection_id,design_id,position)
   select destination,target,coalesce(max(position)+1,0) from public.collection_items where user_id=owner and collection_id=destination
   on conflict(user_id,collection_id,design_id) do nothing;
 end if;
 return saved;
end $$;

create function public.save_collection(list_id uuid,list_title text,details text,ordered uuid[])
returns uuid language plpgsql security invoker set search_path='' as $$
declare destination uuid:=list_id;
begin
 if destination is null then
  insert into public.collections(title,description) values(btrim(list_title),nullif(btrim(details),'')) returning id into destination;
 else
  update public.collections set title=btrim(list_title),description=nullif(btrim(details),''),updated_at=now()
  where id=destination and user_id=auth.uid();
  if not found then raise exception 'Collection unavailable'; end if;
  delete from public.collection_items where collection_id=destination and user_id=auth.uid();
 end if;
 insert into public.collection_items(collection_id,design_id,position)
 select destination,val,ord-1 from unnest(ordered) with ordinality as i(val,ord);
 return destination;
end $$;

create function public.advance_issue(target uuid,current_pair integer,finished integer default null)
returns void language sql security invoker set search_path='' as $$
 insert into public.issue_progress(issue_id,position,completed)
 values(target,current_pair,case when finished is null then '{}'::smallint[] else array[finished::smallint] end)
 on conflict(user_id,issue_id) do update set position=excluded.position,updated_at=now(),
 completed=array(select distinct n from unnest(issue_progress.completed||excluded.completed) as t(n) order by n)
$$;

create function public.clear_activity() returns void language plpgsql security invoker set search_path='' as $$
begin
 delete from public.user_pairings where user_id=auth.uid();
 delete from public.issue_progress where user_id=auth.uid();
 delete from public.encounters where user_id=auth.uid();
 delete from public.collections where user_id=auth.uid();
 delete from public.favourites where user_id=auth.uid();
end $$;

create function public.taste() returns table(category text,label text,total bigint)
language sql stable security invoker set search_path='' as $$
 with diary as (select e.*,d.document from public.encounters e join public.designs d on d.id=e.design_id where e.user_id=auth.uid()),
 kept as (select d.* from public.favourites f join public.designs d on d.id=f.design_id where f.user_id=auth.uid()),
 metrics as (
  select 'Discipline' category,discipline label,count(*) total from kept group by 2
  union all select 'Quality',q,count(*) from diary cross join unnest(qualities) q group by q
  union all select 'Material',m,count(*) from kept cross join unnest(materials) m group by m
  union all select 'Decade',(floor(year_from::numeric/10)*10)::text||'s',count(*) from kept where year_from is not null group by 2
  union all select 'Rating',(rating/2.0)::numeric(2,1)::text,count(*) from diary where rating is not null group by rating
  union all select 'Revisited',name,n from (
   select p->>'name' as name,count(distinct id) n from diary cross join jsonb_array_elements(document->'creators') p
   group by p->>'id',p->>'name' having count(distinct id)>1 order by max(encountered_on) desc limit 5
  ) recent
 )
 select * from metrics where (select count(*) from diary)>=5 order by category,total desc,label
$$;
do $$
declare f regprocedure;
begin
 for f in select p.oid::regprocedure from pg_proc p where p.pronamespace='public'::regnamespace
 and proname in ('save_encounter','save_collection','advance_issue','clear_activity','taste') loop
  execute format('revoke all on function %s from public,anon',f);
  execute format('grant execute on function %s to authenticated',f);
 end loop;
end $$;
