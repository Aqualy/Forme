import {
  byMonth,
  currentRating,
  dayLabel,
  draftOf,
  isoDay,
  fromDay,
  starLabel,
  stepRating,
  tapStar,
  toggleQuality,
} from '@/features/encounters/diary';

const entry = (encountered_on: string, rating: number | null, created_at = encountered_on) => ({
  encountered_on,
  rating,
  created_at,
});
it('keeps the latest rated encounter as the current rating when later visits are unrated', () => {
  const entries = [
    entry('2026-11-02', 6),
    entry('2026-12-01', null),
    entry('2026-10-20', 9),
    entry('2026-11-02', 7, '2026-11-02T18:00:00Z'),
  ];
  expect(currentRating(entries)).toBe(7);
  expect(currentRating([entry('2026-12-01', null)])).toBeNull();
  expect(currentRating([])).toBeNull();
});
it('groups the diary by month with the newest entries first', () => {
  const groups = byMonth([
    entry('2026-11-30', null),
    entry('2026-12-01', 4),
    entry('2025-12-31', 2),
    entry('2026-12-09', null),
  ]);
  expect(groups.map((g) => g.label)).toEqual(['December 2026', 'November 2026', 'December 2025']);
  expect(groups[0].entries.map((e) => e.encountered_on)).toEqual(['2026-12-09', '2026-12-01']);
});
it('uses local calendar days and readable labels', () => {
  expect(isoDay(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  expect(isoDay(fromDay('2026-12-12'))).toBe('2026-12-12');
  expect(dayLabel('2026-03-07')).toBe('7 March 2026');
  expect(starLabel(7)).toBe('3.5 stars out of 5');
  expect(starLabel(2)).toBe('1 star out of 5');
  expect(starLabel(null)).toBe('Not rated');
});
it('rates in half stars from 0.5 to 5 without dragging', () => {
  expect(tapStar(null, 3)).toBe(6);
  expect(tapStar(6, 3)).toBe(5);
  expect(tapStar(5, 3)).toBe(6);
  expect(tapStar(6, 1)).toBe(2);
  expect(stepRating(null, 1)).toBe(1);
  expect(stepRating(1, -1)).toBeNull();
  expect(stepRating(10, 1)).toBe(10);
});
it('allows at most three qualities and starts a draft from the saved state', () => {
  const three = ['Colour', 'Rhythm', 'Detail'];
  expect(toggleQuality(three, 'Material')).toEqual(three);
  expect(toggleQuality(three, 'Rhythm')).toEqual(['Colour', 'Detail']);
  expect(toggleQuality([], 'Material')).toEqual(['Material']);
  expect(draftOf(true)).toMatchObject({ favourite: true, rating: null, type: 'Online' });
});
