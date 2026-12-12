import type { Design } from '@/data/adapters/cleveland';
import { byline } from '@/components/catalogue/byline';

export const tasteThreshold = 5;
const headings = {
  Discipline: 'Most collected disciplines',
  Quality: 'Qualities you notice',
  Material: 'Common materials',
  Decade: 'Periods you return to',
  Rating: 'How you rate',
  Revisited: 'Designers you revisited',
} as const;
type Metric = { category: string; label: string; total: number };
// Counts come straight from the account's own rows. Nothing is estimated or padded.
export function tasteSections(rows: Metric[], top = 5) {
  return (Object.keys(headings) as (keyof typeof headings)[]).flatMap((category) => {
    const found = rows.filter((r) => r.category === category && r.total > 0);
    if (!found.length) return [];
    const items =
      category === 'Rating'
        ? [...found].sort((a, b) => Number(b.label) - Number(a.label))
        : [...found]
            .sort((a, b) => b.total - a.total || a.label.localeCompare(b.label))
            .slice(0, top);
    return [
      { category, heading: headings[category], items, max: Math.max(...items.map((i) => i.total)) },
    ];
  });
}
export type Suggestion = { document: Design; reason: string; because: string };
type Source = { title: string; related: { document: Design; reason: string }[] };
// Take turns between the designs a reader saved so one favourite cannot fill the whole list.
export function recommend(sources: Source[], exclude: Iterable<string>, limit = 6) {
  const seen = new Set(exclude),
    out: Suggestion[] = [];
  const depth = Math.max(0, ...sources.map((s) => s.related.length));
  for (let rank = 0; rank < depth; rank++)
    for (const source of sources) {
      const next = source.related[rank];
      if (!next || seen.has(next.document.id) || out.length >= limit) continue;
      seen.add(next.document.id);
      out.push({ document: next.document, reason: next.reason, because: source.title });
    }
  return out;
}
const credit = (d: Design) => d.title + (byline(d) ? ' (' + byline(d) + ')' : '');
// A personal observation leaves the phone only when the reader chose to include it.
export function shareText(first: Design, second: Design, connection?: string) {
  return [
    credit(first) + ' × ' + credit(second),
    connection?.trim() ? '“' + connection.trim() + '”' : null,
    first.title +
      ': ' +
      first.sources[0].sourceUrl +
      '\n' +
      second.title +
      ': ' +
      second.sources[0].sourceUrl,
    'Paired in Forme',
  ]
    .filter(Boolean)
    .join('\n\n');
}
