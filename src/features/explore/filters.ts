import type { Filters } from '@/data/repositories/catalogue';

export function dateRange(from: string, to: string) {
  if ([from, to].some((v) => v !== '' && !/^-?\d{1,4}$/.test(v)))
    return 'Enter a year using up to four digits.';
  const from_year = from ? Number(from) : undefined,
    to_year = to ? Number(to) : undefined;
  if (from_year !== undefined && to_year !== undefined && from_year > to_year)
    return 'The first year must precede or equal the last year.';
  return { from_year, to_year };
}
export function showLive(term: string, f: Filters) {
  return term.length >= 2 && !Object.values(f).some((v) => v !== undefined);
}
