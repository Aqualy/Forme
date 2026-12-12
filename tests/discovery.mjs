import assert from 'node:assert/strict';

// Exercise the same RPC arguments as the mobile client against the launch seed.
export async function verifyDiscovery(db) {
  const search = async (term, cursor, filters = {}) =>
    (
      await db.query('select * from search_designs($1,$2,$3,$4,$5,$6,$7,$8)', [
        term,
        filters.category ?? null,
        filters.museum ?? null,
        filters.from ?? null,
        filters.to ?? null,
        filters.maker ?? null,
        cursor?.score ?? null,
        cursor?.document.id ?? null,
      ])
    ).rows;
  const expected = (await db.query('select id from designs order by id')).rows.map((row) => row.id);
  const seen = [];
  let cursor;
  do {
    const page = await search('', cursor);
    assert(page.length <= 24);
    seen.push(...page.map((row) => row.document.id));
    assert(seen.length <= expected.length, 'Cursor returned overlapping pages');
    cursor = page.length === 24 ? page.at(-1) : undefined;
  } while (cursor);
  assert.deepEqual(seen, expected);
  const [{ document: poster }] = await search('lembrée');
  assert.equal((await search('ryssel'))[0].document.id, poster.id);
  assert.equal((await search('braun'))[0].score, 95);
  assert.equal((await search('De Stijl'))[0].score, 100);
  for (const [a, b] of [
    ['affiche', 'poster'],
    ['zijde', 'silk'],
    ['stoel', 'furniture'],
  ]) {
    const designs = new Set((await search(a)).map((row) => row.document.id));
    assert(
      (await search(b)).some((row) => designs.has(row.document.id)),
      a,
    );
  }
  const filters = {
    category: poster.discipline,
    maker: poster.creators[0].id,
    museum: 'cleveland',
    from: 1897,
    to: 1897,
  };
  assert((await search('', undefined, filters)).some((row) => row.document.id === poster.id));
  for (const change of [
    { museum: 'commons' },
    { from: 1898, to: 1900 },
    { to: 1896, from: 1800 },
    { category: 'Textiles' },
  ]) {
    assert(
      !(await search('', undefined, { ...filters, ...change })).some(
        (row) => row.document.id === poster.id,
      ),
    );
  }
  console.log('Verified catalogue pagination, ranking, bilingual terms and combined filters.');
}
