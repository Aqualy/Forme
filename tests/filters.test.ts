import { dateRange, showLive } from '@/features/explore/filters';
it('supports open ends, exact years and rejects reversed or malformed ranges', () => {
  expect(dateRange('', '1897')).toEqual({ to_year: 1897 });
  expect(dateRange('1897', '1897')).toEqual({ from_year: 1897, to_year: 1897 });
  expect(typeof dateRange('1900', '1899')).toBe('string');
  expect(typeof dateRange('19a0', '')).toBe('string');
});
it('does not present unfiltered live matches as meeting catalogue filters', () => {
  expect(showLive('a', {})).toBe(false);
  expect(showLive('affiche', { from_year: undefined })).toBe(true);
  expect(showLive('poster', { from_year: 0 })).toBe(false);
  expect(showLive('poster', { category: 'Posters' })).toBe(false);
});
