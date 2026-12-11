import {PGlite} from '@electric-sql/pglite';
import {pg_trgm} from '@electric-sql/pglite/contrib/pg_trgm';
import {unaccent} from '@electric-sql/pglite/contrib/unaccent';
import {readFileSync,readdirSync} from 'node:fs';
const db=new PGlite({extensions:{unaccent,pg_trgm}});
try{
await db.exec(`create role authenticated;
create role anon;
create role service_role bypassrls;
create schema extensions;
create schema auth;
create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$
select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid
$$;
grant usage on schema auth,extensions to authenticated,anon,service_role;`);
for(const f of readdirSync('supabase/migrations').filter(f=>f.endsWith('.sql')).sort()){
 await db.exec(readFileSync('supabase/migrations/'+f,'utf8'));console.log('Applied',f)
}
await db.exec(readFileSync('tests/rls.sql','utf8'));
console.log('Anonymous, Alice and Ben passed. Transaction rolled back.')
}catch(e){console.error(e.message,e.position,e.where,e.detail,e.query?.slice(Math.max(0,+e.position-90),+e.position+90));process.exitCode=1}finally{await db.close()}
