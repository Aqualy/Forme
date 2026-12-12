import { move, nextSort, pairs, sortSaved, countLabel } from '@/features/archive/order';
import type { Design } from '@/data/adapters/cleveland';

const d = (title: string, yearFrom: number | null, yearTo: number | null = null) =>
  ({ title, yearFrom, yearTo }) as Design;
const saved = [
  d('Zig-Zag Chair', 1934),
  d('amphora', null),
  d('De Stijl', 1922),
  d('Études', null, 1890),
];
it('sorts saved designs by save order, title or creation date with unknown dates last', () => {
  expect(sortSaved(saved, 'recent')).toBe(saved);
  expect(sortSaved(saved, 'title').map((x) => x.title)).toEqual([
    'amphora',
    'De Stijl',
    'Études',
    'Zig-Zag Chair',
  ]);
  expect(sortSaved(saved, 'year').map((x) => x.title)).toEqual([
    'Études',
    'De Stijl',
    'Zig-Zag Chair',
    'amphora',
  ]);
  expect(saved[0].title).toBe('Zig-Zag Chair');
  expect(nextSort(nextSort(nextSort('recent')))).toBe('recent');
});
it('reorders a collection one step at a time without leaving its bounds', () => {
  const items = ['a', 'b', 'c'];
  expect(move(items, 0, 1)).toEqual(['b', 'a', 'c']);
  expect(move(items, 2, -1)).toEqual(['a', 'c', 'b']);
  expect(move(items, 0, -1)).toBe(items);
  expect(move(items, 2, 1)).toBe(items);
  expect(items).toEqual(['a', 'b', 'c']);
});
it('lays out tiles in rows of two and counts designs', () => {
  expect(pairs([1, 2, 3])).toEqual([[1, 2], [3]]);
  expect(countLabel(1)).toBe('1 design');
  expect(countLabel(0)).toBe('0 designs');
});
