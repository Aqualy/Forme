create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create extension if not exists unaccent with schema extensions;
create extension if not exists pg_trgm with schema extensions;

-- document is a validated projection for mobile reads, stored with the indexed identity.
create table public.designs (
 id uuid primary key default gen_random_uuid(),
 title text not null check (btrim(title) <> ''),
 discipline text not null,
 year_from int, year_to int, date_label text,
 materials text[] not null default '{}', qualities text[] not null default '{}',
 document jsonb not null check (document->>'id'=id::text and jsonb_array_length(document->'media')>0),
 published boolean not null default false,
 search_text text not null, title_folded text not null, names_folded text[] not null,
 search_vector tsvector generated always as (to_tsvector('simple',search_text)) stored,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 check (year_from<=year_to)
);
create index designs_fulltext on public.designs using gin(search_vector);
create index designs_substrings on public.designs using gin(search_text extensions.gin_trgm_ops);
create index designs_browse on public.designs(discipline,year_from,id) where published;

create table public.source_records (
 id uuid primary key default gen_random_uuid(), design_id uuid not null references public.designs,
 source text not null check(source in ('cleveland','cooper_hewitt','commons','design_museum_gent')),
 external_id text not null, source_url text not null check(source_url like 'https://%'),
 accession_number text, original_title text not null,original_date text,contributors text[] not null,
 retrieved_at timestamptz not null,created_at timestamptz not null default now(),
 unique(source,external_id)
);
create index source_design on public.source_records(design_id);
create table public.design_media (
 id uuid primary key default gen_random_uuid(),design_id uuid not null references public.designs,
 source_record_id uuid not null references public.source_records,
 image_url text not null,thumbnail_url text, width int check(width>0), height int check(height>0),
 credit text not null,rights text not null check(rights in ('CC0','Public domain')),
 rights_url text not null check(rights_url like 'https://%'),source_url text not null,alt_text text not null,
 created_at timestamptz not null default now(),
 check(image_url ~ '^https://(openaccess-cdn[.]clevelandart[.]org|ids[.]si[.]edu|(thumb|upload)[.]wikimedia[.]org|beeldbank[.]stad[.]gent)/'),
 check(thumbnail_url is null or thumbnail_url ~ '^https://(openaccess-cdn[.]clevelandart[.]org|ids[.]si[.]edu|(thumb|upload)[.]wikimedia[.]org|beeldbank[.]stad[.]gent)/')
);
create index media_design on public.design_media(design_id);
create index media_source on public.design_media(source_record_id);
create table public.creators (
 id uuid primary key default gen_random_uuid(), name text not null, authority text,
 created_at timestamptz not null default now()
);
create table public.design_creators (
 id uuid primary key default gen_random_uuid(),design_id uuid not null references public.designs,
 creator_id uuid not null references public.creators,role text not null, created_at timestamptz not null default now(),
 unique(design_id,creator_id,role)
);
create index maker_designs on public.design_creators(creator_id,design_id);
create table public.issues (
 id uuid primary key default gen_random_uuid(), number int not null unique check(number>0),
 title text not null, published boolean not null default false,created_at timestamptz not null default now()
);
create table public.issue_pairs (
 id uuid primary key default gen_random_uuid(),issue_id uuid not null references public.issues,position smallint not null check(position between 0 and 2),
 first_id uuid not null references public.designs,second_id uuid not null references public.designs,
 title text not null,question text not null,commentary text not null,
 created_at timestamptz not null default now(),check(first_id<>second_id),unique(issue_id,position)
);
create index pairs_first on public.issue_pairs(first_id);
create index pairs_second on public.issue_pairs(second_id);
create table public.design_relations (
 id uuid primary key default gen_random_uuid(),first_id uuid not null references public.designs,
 second_id uuid not null references public.designs,reason text not null,kind text not null default 'connection',
 published boolean not null default false,created_at timestamptz not null default now(),
 check(first_id<>second_id),unique(first_id,second_id)
);
create index relations_second on public.design_relations(second_id);
create table public.design_aliases (
 id uuid primary key,design_id uuid not null references public.designs,created_at timestamptz not null default now(),
 check(id<>design_id)
);
create index aliases_design on public.design_aliases(design_id);
create table private.ingestion (
 id uuid primary key default gen_random_uuid(),source text not null,external_id text,
 diagnostics jsonb not null,created_at timestamptz not null default now()
);
alter table private.ingestion enable row level security;
revoke all on private.ingestion from public,anon,authenticated;

do $$
declare t text;
begin
 foreach t in array array['designs','source_records','design_media','creators','design_creators','issues','issue_pairs','design_relations','design_aliases'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from public,anon,authenticated',t);
  execute format('grant select on public.%I to anon,authenticated,service_role',t);
 end loop;
 foreach t in array array['source_records','design_media','design_creators','design_aliases'] loop
  execute format('create policy published_parent on public.%I for select to anon,authenticated using (exists(select 1 from public.designs d where d.id=design_id and d.published))',t);
 end loop;
end $$;
create policy read_published on public.designs for select to anon,authenticated using(published);
create policy read_published on public.issues for select to anon,authenticated using(published);
create policy credited on public.creators for select to anon,authenticated using(
 exists(select 1 from public.design_creators c where c.creator_id=creators.id)
);
create policy public_pair on public.issue_pairs for select to anon,authenticated using(
 exists(select 1 from public.issues i where i.id=issue_id and i.published)
 and exists(select 1 from public.designs d where d.id=first_id and d.published)
 and exists(select 1 from public.designs d where d.id=second_id and d.published)
);
create policy public_connection on public.design_relations for select to anon,authenticated using(
 published and exists(select 1 from public.designs d where d.id=first_id and d.published)
 and exists(select 1 from public.designs d where d.id=second_id and d.published)
);

-- Called only by reviewed imports and the server-side Cleveland adapter.
grant insert,update on public.designs,public.source_records,public.design_media,public.creators,public.design_creators to service_role;
create function public.ingest_design(item jsonb) returns uuid language plpgsql security invoker set search_path='' as $$
declare
 design uuid:=(item->>'id')::uuid; src jsonb; person jsonb; media jsonb; rec uuid;
 names text[]; institutions text; flattened text;
begin
 if jsonb_array_length(item->'sources')<1 or jsonb_array_length(item->'media')<1 then raise exception 'Missing provenance'; end if;
 select array(select lower(extensions.unaccent(x->>'name')) from jsonb_array_elements(item->'creators') x) into names;
 select string_agg(case x->>'source' when 'cleveland' then 'Cleveland Museum of Art' when 'cooper_hewitt' then 'Cooper Hewitt Smithsonian Design Museum' when 'commons' then 'Wikimedia Commons' else 'Design Museum Gent' end,' ')
 into institutions from jsonb_array_elements(item->'sources') x;
 flattened:=lower(extensions.unaccent(concat_ws(' ',item->>'title',item->>'originalTitle',array_to_string(names,' '),
 item->>'discipline',item->>'materials',item->>'qualities',item->>'keywords',item->>'technique',item->>'place',item->>'objectType',item->>'dateLabel',institutions)));
 insert into public.designs(id,title,discipline,year_from,year_to,date_label,materials,qualities,document,published,search_text,title_folded,names_folded)
 values(design,item->>'title',item->>'discipline',(item->>'yearFrom')::int,(item->>'yearTo')::int,item->>'dateLabel',
 array(select jsonb_array_elements_text(item->'materials')),array(select jsonb_array_elements_text(item->'qualities')),item,true,
 flattened,lower(extensions.unaccent(item->>'title')),names)
 on conflict (id) do nothing;
 if not found then return design; end if;
 for src in select jsonb_array_elements(item->'sources') loop
  insert into public.source_records(design_id,source,external_id,source_url,accession_number,original_title,original_date,contributors,retrieved_at)
  values(design,src->>'source',src->>'externalId',src->>'sourceUrl',src->>'accessionNumber',src->>'originalTitle',src->>'originalDate',
  array(select jsonb_array_elements_text(src->'contributors')),(src->>'retrievedAt')::timestamptz);
 end loop;
 for person in select jsonb_array_elements(item->'creators') loop
  insert into public.creators(id,name,authority) values((person->>'id')::uuid,person->>'name',person->>'authority') on conflict(id) do nothing;
  insert into public.design_creators(design_id,creator_id,role) values(design,(person->>'id')::uuid,person->>'role') on conflict do nothing;
 end loop;
 for media in select jsonb_array_elements(item->'media') loop
  select id into strict rec from public.source_records where design_id=design and source_url=media->>'sourceUrl';
  insert into public.design_media(id,design_id,source_record_id,image_url,thumbnail_url,width,height,credit,rights,rights_url,source_url,alt_text)
  values((media->>'id')::uuid,design,rec,media->>'imageUrl',media->>'thumbnailUrl',(media->>'width')::int,(media->>'height')::int,media->>'credit',media->>'rights',media->>'rightsUrl',media->>'sourceUrl',media->>'altText');
 end loop;
 return design;
end $$;
revoke all on function public.ingest_design(jsonb) from public,anon,authenticated;
grant execute on function public.ingest_design(jsonb) to service_role;
