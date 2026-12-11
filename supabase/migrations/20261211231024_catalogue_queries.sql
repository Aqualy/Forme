create function public.search_designs(
 term text default '', category text default null, museum text default null,
 from_year int default null,to_year int default null,maker uuid default null,
 after_rank int default null,after_id uuid default null
) returns table(document jsonb,score int)
language sql stable security invoker set search_path='' as $$
 with input as (select lower(extensions.unaccent(btrim(left(term,120)))) raw),
 query as (select case
  when raw in ('affiche','affiches','poster','posters') then 'poster'
  when raw in ('meubel','meubels','meubilair','stoelen','stoel','chairs','chair') then 'furniture'
  when raw in ('productontwerp','industrieel','product design','producten') then 'industrial and product design'
  when raw in ('textiel','stoffen','stof','fabric') then 'textiles'
  when raw in ('grafisch','grafisch ontwerp','graphic') then 'graphic design'
  when raw in ('typografie','letters') then 'typography'
  when raw in ('verpakking','verpakkingen') then 'packaging'
  when raw in ('architectuur','bouwkunst') then 'architecture'
  when raw in ('redactioneel','boekontwerp','boeken') then 'editorial design'
  when raw in ('decoratief','decoratieve kunst') then 'decorative and material design'
  when raw='hout' then 'wood' when raw='zijde' then 'silk' when raw='katoen' then 'cotton'
  else raw end q,raw from input),
 ranked as (
 select d.id,d.document,case when q='' then 0 when d.title_folded=raw then 100
 when raw=any(d.names_folded) then 95 when starts_with(d.title_folded,raw) then 90
 when strpos(d.title_folded,raw)>0 then 85 when strpos(array_to_string(d.names_folded,' '),raw)>0 then 80
 when lower(d.discipline)=q then 75 else least(70,(ts_rank(d.search_vector,plainto_tsquery('simple',q))*100)::int) end as rank
 from public.designs d cross join query
 where d.published and (category is null or d.discipline=category)
 and (museum is null or exists(select 1 from public.source_records s where s.design_id=d.id and s.source=museum))
 and (maker is null or exists(select 1 from public.design_creators dc where dc.design_id=d.id and dc.creator_id=maker))
 and (from_year is null or coalesce(d.year_to,d.year_from)>=from_year)
 and (to_year is null or coalesce(d.year_from,d.year_to)<=to_year)
 and (q='' or d.search_vector @@ plainto_tsquery('simple',q)
 or d.search_text like '%'||replace(replace(replace(q,chr(92),chr(92)||chr(92)),'%',chr(92)||'%'),'_',chr(92)||'_')||'%'
 or (raw<>q and strpos(d.search_text,raw)>0))
 )
 select r.document,r.rank from ranked r
 where after_rank is null or r.rank<after_rank or (r.rank=after_rank and r.id>after_id)
 order by r.rank desc,r.id limit 24
$$;
create function public.facets() returns table(discipline text,source text)
language sql stable security invoker set search_path='' as $$
 select distinct d.discipline,s.source from public.designs d join public.source_records s on s.design_id=d.id where d.published order by 1,2
$$;
create function public.related_designs(target uuid) returns table(document jsonb,reason text,score int)
language sql stable security invoker set search_path='' as $$
 with candidates as (
 select d.id,d.document,d.discipline<>t.discipline as across,
 r.reason, (select a.quality from unnest(t.qualities) a(quality) where a.quality=any(d.qualities) order by a.quality limit 1) quality,
 (select a.material from unnest(t.materials) a(material) where a.material=any(d.materials) order by a.material limit 1) material,
 (select c.name from public.design_creators a join public.design_creators b using(creator_id)
 join public.creators c on a.creator_id=c.id where a.design_id=t.id and b.design_id=d.id order by c.name limit 1) maker,
 abs(d.year_from-t.year_from)<=10 near_year
 from public.designs t join public.designs d on t.id<>d.id
 left join public.design_relations r on r.published and ((r.first_id=t.id and r.second_id=d.id) or (r.first_id=d.id and r.second_id=t.id))
 where t.id=target and d.published and t.published
 ), ranked as (
 select c.id,c.document,c.across,coalesce(c.reason,'Also by '||maker,'Another use of '||lower(quality),'More in '||material,
 case when not across then 'More in '||lower(c.document->>'discipline') when near_year then 'From the same period' end) explanation,
 (case when c.reason is not null then 100 else 0 end +case when maker is not null then 10 else 0 end
 +case when quality is not null then 8 else 0 end +case when material is not null then 6 else 0 end
 +case when not across then 3 else 0 end +case when near_year then 2 else 0 end) points
 from candidates c
 ), numbered as (
 select *,row_number() over(partition by across order by points desc,id) n from ranked where explanation is not null)
 select a.document,a.explanation,a.points from numbered a
 order by (a.n=1) desc,a.points desc,a.id limit 8
$$;
revoke all on function public.search_designs(text,text,text,int,int,uuid,int,uuid),public.facets(),public.related_designs(uuid) from public;
grant execute on function public.search_designs(text,text,text,int,int,uuid,int,uuid),public.facets(),public.related_designs(uuid) to anon,authenticated;
