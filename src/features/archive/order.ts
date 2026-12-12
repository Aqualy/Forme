import type { Design } from '@/data/adapters/cleveland';

export const sorts = {
  recent: 'Recently saved',
  title: 'Title',
  year: 'Date of creation',
} as const;
export type Sort = keyof typeof sorts;
export const nextSort = (s: Sort): Sort =>
  s === 'recent' ? 'title' : s === 'title' ? 'year' : 'recent';
// `designs` arrive in saved order, newest first. Unknown creation dates stay at the end.
export function sortSaved(designs: Design[], sort: Sort) {
  if (sort === 'recent') return designs;
  return [...designs].sort((a, b) =>
    sort === 'title'
      ? a.title.localeCompare(b.title, 'en', { sensitivity: 'base' })
      : (a.yearFrom ?? a.yearTo ?? Infinity) - (b.yearFrom ?? b.yearTo ?? Infinity) ||
        a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }),
  );
}
export function move<T>(items: T[], from: number, by: 1 | -1) {
  const to = from + by;
  if (from < 0 || to < 0 || from >= items.length || to >= items.length) return items;
  const next = [...items];
  [next[from], next[to]] = [next[to], next[from]];
  return next;
}
export function pairs<T>(items: T[]) {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return rows;
}
export const countLabel = (n: number) => (n === 1 ? '1 design' : n + ' designs');
