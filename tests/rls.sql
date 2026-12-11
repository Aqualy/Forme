-- Local PostgreSQL only. Supabase Auth is represented by distinct signed-in role subjects.
begin;
insert into auth.users(id) values ('10000000-0000-4000-8000-000000000001'),('10000000-0000-4000-8000-000000000002');
insert into public.designs(id,title,discipline,document,published,search_text,title_folded,names_folded)
select k,title,'Posters',jsonb_build_object('id',k,'title',title,'media',jsonb_build_array(1),'creators','[]'::jsonb),n<30,
lower(extensions.unaccent(title))||' posters paper lembree',lower(extensions.unaccent(title)),array['alice']
from generate_series(1,30) n, lateral (select ('20000000-0000-4000-8000-'||lpad(n::text,12,'0'))::uuid k,case when n=1 then 'Lembrée' else 'Artwork '||n end title) t;
insert into public.issues(id,number,title,published) values('40000000-0000-4000-8000-000000000001',1,'Test',true);
set local role anon;
do $$
begin
 if (select count(*) from public.designs)<>29 then raise exception 'publication leak';end if;
 if (select count(*) from public.search_designs('affiches'))<>24 then raise exception 'page size';end if;
 if (select document->>'title' from public.search_designs('lembree') limit 1)<>'Lembrée' then raise exception 'rank';end if;
 if (select count(*) from public.search_designs('affiches',after_rank=>0,after_id=>'20000000-0000-4000-8000-000000000024'))<>5 then raise exception 'cursor';end if;
 begin perform * from public.encounters;raise exception 'anonymous';exception when insufficient_privilege then null;end;
 begin perform public.ingest_design('{}');raise exception 'anonymous import';exception when insufficient_privilege then null;end;
end $$;
set local role authenticated;
set local "request.jwt.claim.sub"='10000000-0000-4000-8000-000000000001';
do $$
declare a uuid:='20000000-0000-4000-8000-000000000001';b uuid:='20000000-0000-4000-8000-000000000002';
begin
 begin update public.designs set title='x';raise exception 'catalogue write';exception when insufficient_privilege then null;end;
 insert into public.user_settings default values;
 insert into public.collections(id,title) values('30000000-0000-4000-8000-000000000001','Owned');
 insert into public.collection_items(collection_id,design_id,position) values('30000000-0000-4000-8000-000000000001',a,0);
 insert into public.user_pairings(first_id,second_id,connection) values(a,b,'Two');
 perform public.advance_issue('40000000-0000-4000-8000-000000000001',1,0);
 perform public.advance_issue('40000000-0000-4000-8000-000000000001',2,1);
 for i in 1..5 loop
 perform public.save_encounter(a,current_date,'UTC',8,'Test',array['Colour'],'Online',true);
 end loop;
 if (select count(*) from public.favourites)<>1 or (select count(*) from public.taste())=0 then raise exception 'taste';end if;
 begin insert into public.encounters(design_id,rating) values(a,11);raise exception 'rating';exception when check_violation then null;end;
 begin insert into public.encounters(design_id,encountered_on) values(a,current_date+1);raise exception 'future';exception when check_violation then null;end;
 begin update public.encounters set user_id='10000000-0000-4000-8000-000000000002';raise exception 'owner change';exception when insufficient_privilege then null;end;
end $$;
set local "request.jwt.claim.sub"='10000000-0000-4000-8000-000000000002';
do $$
declare t text; a uuid:='20000000-0000-4000-8000-000000000001';c uuid:='30000000-0000-4000-8000-000000000001';n int;
begin
 foreach t in array array['user_settings','favourites','encounters','collections','collection_items','issue_progress','user_pairings'] loop
  execute format('select count(*) from public.%I',t) into n;
  if n<>0 then raise exception 'leak %',t;end if;
  execute format('delete from public.%I',t);
  get diagnostics n = row_count;
  if n<>0 then raise exception 'deletion %',t;end if;
 end loop;
 begin insert into public.collection_items(collection_id,design_id,position) values(c,a,1);raise exception 'membership';exception when foreign_key_violation then null;end;
 begin perform public.save_encounter(a,current_date,'UTC',5,'private','{}','Online',true,null,c);
 exception when raise_exception then null;end;
 if exists(select from public.encounters) or exists(select from public.favourites) then raise exception 'partial save';end if;
 perform public.clear_activity();
end $$;
set local "request.jwt.claim.sub"='10000000-0000-4000-8000-000000000001';
do $$
begin
 delete from public.collections;
 if exists(select from public.collection_items) or (select count(*) from public.encounters)<>5 or (select count(*) from public.user_pairings)<>1
 or (select completed from public.issue_progress)<>array[0,1]::smallint[] then raise exception 'cascade or isolation';end if;
 delete from public.encounters;
 if (select count(*) from public.favourites)<>1 then raise exception 'lost favourite';end if;
end $$;
rollback;
