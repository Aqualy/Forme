import { PGlite } from '@electric-sql/pglite';
import { pg_trgm } from '@electric-sql/pglite/contrib/pg_trgm';
import { verifyDiscovery } from '../tests/discovery.mjs';
import { unaccent } from '@electric-sql/pglite/contrib/unaccent';
import { readFileSync, readdirSync } from 'node:fs';
const db = new PGlite({ extensions: { unaccent, pg_trgm } });
try {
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
  for (const f of readdirSync('supabase/migrations')
    .filter((f) => f.endsWith('.sql'))
    .sort()) {
    await db.exec(readFileSync('supabase/migrations/' + f, 'utf8'));
    console.log('Applied', f);
  }
  await db.exec(readFileSync('tests/rls.sql', 'utf8'));
  console.log('Anonymous, Alice and Ben passed. Transaction rolled back.');
  if (process.argv.includes('--catalogue')) {
    for (const f of readdirSync('.work/seed')
      .filter((f) => f.endsWith('.sql'))
      .sort()) {
      const sql = readFileSync('.work/seed/' + f, 'utf8');
      await db.exec(sql);
      await db.exec(sql);
    }
    await db.exec('set role anon');
    await verifyDiscovery(db);
    const check = async (q, n) => {
      const count = (await db.query(q)).rows.length;
      if (count !== n) throw Error(q + ' returned ' + count);
    };
    await check('select id from issues', 3);
    await check('select id from issue_pairs', 9);
    await check(
      'select id from design_media',
      readFileSync('catalogue/launch.ndjson', 'utf8').trim().split('\n').length,
    );
    await check("select * from search_designs('lemmmmmbree')", 0);
    await check("select * from search_designs('lembree') where score>=85", 1);
    await check("select * from search_designs('affiche')", 5);
    await check(
      "select * from related_designs((select id from designs where title='De Stijl'))",
      8,
    );
    console.log(
      'Seed replay, published issues, accents, no results, synonyms and recommendations passed.',
    );
  }
} catch (e) {
  console.error(
    e.message,
    e.position,
    e.where,
    e.detail,
    e.query?.slice(Math.max(0, +e.position - 90), +e.position + 90),
  );
  process.exitCode = 1;
} finally {
  await db.close();
}
