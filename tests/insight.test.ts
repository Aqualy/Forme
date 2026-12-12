import { recommend, shareText, tasteSections } from '@/features/archive/insight';
import { cleveland, type Design } from '@/data/adapters/cleveland';

const make = (id: number, title: string) =>
  cleveland({
    id,
    title,
    creation_date: '1897',
    accession_number: '1968.' + id,
    type: 'Print',
    share_license_status: 'CC0',
    creators: [
      { id: 7, description: 'Theo van Rysselberghe (Belgian, 1862-1926)', role: 'artist' },
    ],
    images: { web: { url: 'https://openaccess-cdn.clevelandart.org/1968.257/1968.257_web.jpg' } },
  })!;
const a = make(1, 'Poster for A'),
  b = make(2, 'Poster for B'),
  c = make(3, 'Poster for C'),
  d = make(4, 'Poster for D');
const rel = (document: Design, reason: string) => ({ document, reason, score: 1 });
it('alternates between saved designs, keeps every reason and never repeats or returns a saved design', () => {
  const out = recommend(
    [
      {
        title: 'A',
        related: [
          rel(b, 'Also by Theo'),
          rel(c, 'More in lithograph'),
          rel(d, 'From the same period'),
        ],
      },
      {
        title: 'B',
        related: [
          rel(a, 'Also by Theo'),
          rel(d, 'More in posters'),
          rel(c, 'Another use of colour'),
        ],
      },
    ],
    [a.id, b.id],
  );
  expect(out.map((s) => [s.document.title, s.reason, s.because])).toEqual([
    ['Poster for C', 'More in lithograph', 'A'],
    ['Poster for D', 'More in posters', 'B'],
  ]);
  expect(recommend([{ title: 'A', related: [rel(b, 'x'), rel(c, 'y')] }], [], 1)).toHaveLength(1);
  expect(recommend([], [])).toEqual([]);
});
it('shares titles and sources by default and the observation only when it is passed in', () => {
  const plain = shareText(a, b);
  expect(plain).toContain('Poster for A (Theo van Rysselberghe · 1897) × Poster for B');
  expect(plain).toContain('Poster for A: https://www.clevelandart.org/art/1968.1');
  expect(plain).toContain('Poster for B: https://www.clevelandart.org/art/1968.2');
  expect(plain).not.toContain('“');
  expect(shareText(a, b, '  ')).toBe(plain);
  expect(shareText(a, b, ' Both frame their subject. ')).toContain('“Both frame their subject.”');
});
it('summarises only categories with real counts, strongest first', () => {
  const sections = tasteSections([
    { category: 'Quality', label: 'Colour', total: 3 },
    { category: 'Quality', label: 'Rhythm', total: 5 },
    { category: 'Rating', label: '3.5', total: 2 },
    { category: 'Rating', label: '5.0', total: 1 },
    { category: 'Discipline', label: 'Posters', total: 4 },
    { category: 'Material', label: 'wood', total: 0 },
    { category: 'Unknown', label: 'x', total: 9 },
  ]);
  expect(sections.map((s) => s.category)).toEqual(['Discipline', 'Quality', 'Rating']);
  expect(sections[1].items.map((i) => i.label)).toEqual(['Rhythm', 'Colour']);
  expect(sections[1].max).toBe(5);
  expect(sections[2].items.map((i) => i.label)).toEqual(['5.0', '3.5']);
  expect(tasteSections([])).toEqual([]);
});
