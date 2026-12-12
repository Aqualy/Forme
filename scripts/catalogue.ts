import fs from 'node:fs';
import { createInterface } from 'node:readline';
import { createHash } from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { z } from 'zod';
import { cleveland, designSchema, uuid, type Design } from '../src/data/adapters/cleveland';
import { cooper, commons, commonsManifest, duplicateEvidence } from '../src/data/adapters/cultural';
import { connections, issues } from '../catalogue/editorial';
const queries: Record<string, string> = {
  furniture: 'type=Furniture%20and%20woodwork',
  poster: 'q=poster',
  book: 'q=book%20cover',
  chair: 'q=chair',
  fan: 'q=folding%20fan',
  textile: 'type=Textile',
  ceramics: 'type=Ceramic',
  product: 'q=teapot',
  map: 'q=map',
  design: 'q=design%20for',
};
const fields =
  'id,title,creators,creation_date,creation_date_earliest,creation_date_latest,accession_number,share_license_status,technique,measurements,images,description,creditline,url,culture,type,alternate_titles,department';
const items = z
  .array(
    z.union([
      z.object({
        id: z.string(),
        partition: z.string().regex(/^[0-9a-f]{2}$/),
        media: z.string(),
        disc: z.number(),
      }),
      z.object({ id: z.string(), query: z.string() }),
    ]),
  )
  .parse(read('catalogue/selection.json'));
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
function read(f: string) {
  return JSON.parse(fs.readFileSync(f, 'utf8')) as unknown;
}
function time(f: string) {
  return fs.statSync(f).mtime.toISOString();
}
const base = 'https://smithsonian-open-access.s3-us-west-2.amazonaws.com/metadata/edan/chndm/';
async function download(url: string) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'FormeStudy/1.0 (https://github.com/Aqualy/Forme)' },
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw Error('Source returned ' + res.status + ' for ' + url);
  return res;
}
async function refresh() {
  fs.mkdirSync('.work', { recursive: true });
  const index = (await (await download(base + 'index.txt')).text()).split(/\s+/);
  for (const partition of new Set(items.flatMap((x) => ('partition' in x ? [x.partition] : [])))) {
    const url = base + partition + '.txt';
    if (!index.includes(url)) throw Error('Unknown partition');
    const r = await download(url);
    if (!r.body) throw Error('Empty partition');
    await pipeline(
      Readable.fromWeb(r.body as Parameters<typeof Readable.fromWeb>[0]),
      fs.createWriteStream('.work/' + partition + '.txt'),
    );
  }
  for (const q of new Set(items.flatMap((x) => ('query' in x ? [x.query] : [])))) {
    await pause(1200);
    const r = await download(
      'https://openaccess-api.clevelandart.org/api/artworks/?cc0&has_image=1&limit=180&fields=' +
        fields +
        '&' +
        queries[q],
    );
    fs.writeFileSync(
      '.work/cma-' + q + '.json',
      JSON.stringify(z.object({ data: z.array(z.unknown()) }).parse(await r.json()).data),
    );
  }
  await pause(2100);
  const res = await download(
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=960&pageids=' +
      commonsManifest.map((m) => m.page).join('%7C'),
  );
  fs.writeFileSync('.work/commons.json', await res.text());
}
async function assemble() {
  const found = new Map<string, Design>();
  const add = (d: Design | null) => {
    if (d) found.set(d.sources[0].externalId, d);
  };
  for (const part of new Set(items.flatMap((x) => ('partition' in x ? [x.partition] : [])))) {
    const f = '.work/' + part + '.txt',
      stamp = time(f);
    for await (const line of createInterface({
      input: fs.createReadStream(f),
      crlfDelay: Infinity,
    })) {
      if (!line.trim()) continue;
      const row = JSON.parse(line),
        id = row?.content?.descriptiveNonRepeating?.record_ID;
      const match = items.find((x) => x.id === id);
      if (match && 'partition' in match && match.partition === part)
        add(cooper(row, match.disc, match.media, stamp));
    }
  }
  for (const q of new Set(items.flatMap((x) => ('query' in x ? [x.query] : [])))) {
    const f = '.work/cma-' + q + '.json',
      stamp = time(f);
    for (const row of z.array(z.looseObject({ id: z.number() })).parse(read(f))) {
      if (items.some((x) => 'query' in x && x.query === q && x.id === String(row.id)))
        add(cleveland(row, stamp));
    }
  }
  for (const page of z
    .object({ query: z.object({ pages: z.array(z.unknown()) }) })
    .parse(read('.work/commons.json')).query.pages)
    add(commons(page, time('.work/commons.json')));
  console.log(
    'Excluded',
    items.filter((i) => !found.has(i.id)).map((x) => x.id),
  );
  for (const [a, b, , quality] of connections)
    for (const id of [a, b]) {
      const d = found.get(id);
      if (!d) throw Error('Missing reviewed design ' + id);
      d.qualities = [...new Set([...d.qualities, quality])];
    }
  return [...found.values()].sort((a, b) => a.id.localeCompare(b.id));
}
function snapshot() {
  return fs
    .readFileSync('catalogue/launch.ndjson', 'utf8')
    .trim()
    .split('\n')
    .map((l) => designSchema.parse(JSON.parse(l)));
}
async function probe(list: Design[]) {
  const proof: Record<string, string> = {};
  for (const d of list) {
    for (const url of new Set([d.media[0].imageUrl, d.media[0].thumbnailUrl])) {
      if (!url) continue;
      await pause(url.includes('wikimedia.org') ? 2100 : 500);
      const r = await download(url),
        bytes = Buffer.from(await r.arrayBuffer());
      if (!r.headers.get('content-type')?.startsWith('image/') || bytes.length < 1200)
        throw Error('Invalid image ' + url);
      proof[url] = createHash('sha256').update(bytes).digest('hex');
    }
  }
  fs.writeFileSync('.work/proofs.json', JSON.stringify(proof));
}
const quote = (v: unknown) => "'" + String(v).replaceAll("'", "''") + "'";
function generate(list: Design[]) {
  const byId = new Map(list.map((d) => [d.sources[0].externalId, d]));
  const get = (id: string) => {
    const d = byId.get(id);
    if (!d) throw Error('Missing ' + id);
    return d;
  };
  const report: string[] = [
    '# Catalogue coverage',
    '',
    list.length +
      ' verified designs. Each row has an institutional ID, a primary image, an image credit and a rights link.',
    '',
  ];
  for (const key of [
    (d: Design) => d.discipline,
    (d: Design) => d.sources[0].source,
    (d: Design) => d.media[0].rights,
  ]) {
    const counts: Record<string, number> = {};
    for (const d of list) {
      const k = key(d);
      counts[k] = (counts[k] ?? 0) + 1;
    }
    report.push(
      ...Object.entries(counts)
        .sort()
        .map(([k, n]) => '- ' + k + ' · ' + n),
      '',
    );
  }
  const duplicate: string[] = [];
  list.forEach((a, i) =>
    list.slice(i + 1).forEach((b) => {
      const evidence = duplicateEvidence(a, b);
      if (evidence.length)
        duplicate.push(
          '- ' +
            a.sources[0].externalId +
            ' / ' +
            b.sources[0].externalId +
            ' · ' +
            evidence.join(', '),
        );
    }),
  );
  const picks = issues.flatMap((s) => s.pairs.flatMap(([a, b]) => [a, b]));
  const cross = connections.filter(([a, b]) => get(a).discipline !== get(b).discipline);
  report.push(
    issues.length +
      ' complete issues, ' +
      new Set(picks).size +
      ' distinct issue designs and ' +
      cross.length +
      ' cross-disciplinary connections.',
    '',
    '## Reconciliation candidates',
    '',
    duplicate.length +
      ' candidates. No automatic merges. Retain the source identities until an edition-level match can be established.',
    '',
    ...duplicate,
  );
  console.log(report.slice(0, 23).join('\n'));
  if (
    list.length < 300 ||
    new Set(picks).size !== 18 ||
    cross.length < 20 ||
    new Set(list.map((d) => d.id)).size !== list.length ||
    new Set(list.map((d) => d.media[0].imageUrl)).size !== list.length
  )
    throw Error('Check coverage and image identities');
  fs.writeFileSync('catalogue/coverage.md', report.join('\n') + '\n');
  fs.mkdirSync('.work/seed', { recursive: true });
  for (let i = 0; i < list.length; i += 20) {
    const chunk = JSON.stringify(list.slice(i, i + 20));
    fs.writeFileSync(
      '.work/seed/' + String(i).padStart(3, '0') + '.sql',
      'select count(public.ingest_design(d)) from jsonb_array_elements(' +
        quote(chunk) +
        '::jsonb) d;',
    );
  }
  const sql: string[] = [];
  issues.forEach((issue, i) => {
    const id = uuid('issue/' + (i + 1));
    sql.push(
      'insert into public.issues(id,number,title,published) values(' +
        [quote(id), i + 1, quote(issue.title), true].join(',') +
        ') on conflict(id) do nothing;',
    );
    issue.pairs.forEach(([a, b, title, question, commentary], pos) => {
      sql.push(
        'insert into public.issue_pairs(id,issue_id,position,first_id,second_id,title,question,commentary) values(' +
          [uuid(id + '/' + pos), id, pos, get(a).id, get(b).id, title, question, commentary]
            .map(quote)
            .join(',') +
          ') on conflict(id) do nothing;',
      );
    });
  });
  for (const [a, b, reason] of connections)
    sql.push(
      'insert into public.design_relations(id,first_id,second_id,reason,published) values(' +
        [uuid('relation/' + a + '/' + b), get(a).id, get(b).id, reason, true].map(quote).join(',') +
        ') on conflict(id) do nothing;',
    );
  fs.writeFileSync('.work/seed/issues.sql', sql.join('\n'));
}
async function run() {
  const fresh = process.argv.includes('--refresh'),
    staged = process.argv.includes('--staged');
  if (fresh) await refresh();
  const list = fresh || staged ? await assemble() : snapshot();
  if (fresh || process.argv.includes('--probe')) await probe(list);
  generate(list);
  if (fresh || staged)
    fs.writeFileSync('.work/launch.ndjson', list.map((x) => JSON.stringify(x)).join('\n') + '\n');
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
