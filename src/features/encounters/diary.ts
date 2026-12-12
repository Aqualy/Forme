import type { Entry, EncounterDraft } from '@/data/repositories/personal';

export const qualities = [
  'Colour',
  'Typography',
  'Proportion',
  'Structure',
  'Material',
  'Function',
  'Detail',
  'Rhythm',
  'Composition',
  'Originality',
] as const;
export const encounterTypes = [
  'Online',
  'In person',
  'Exhibition',
  'Publication',
  'Other',
] as const;
export const maxNote = 2000;
const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const two = (n: number) => String(n).padStart(2, '0');
// Encounter days are calendar dates in the reader's own time zone, never UTC instants.
export function isoDay(d = new Date()) {
  return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
}
export function fromDay(day: string) {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function dayLabel(day: string) {
  const [y, m, d] = day.split('-').map(Number);
  return d + ' ' + months[m - 1] + ' ' + y;
}
export function starLabel(rating: number | null | undefined) {
  if (!rating) return 'Not rated';
  return rating / 2 + (rating === 2 ? ' star' : ' stars') + ' out of 5';
}
type Dated = Pick<Entry, 'encountered_on' | 'created_at'>;
export function newestFirst<T extends Dated>(entries: T[]) {
  return [...entries].sort(
    (a, b) =>
      b.encountered_on.localeCompare(a.encountered_on) || b.created_at.localeCompare(a.created_at),
  );
}
// The most recent rated encounter is the current opinion. Later unrated visits do not erase it.
export function currentRating(entries: (Dated & Pick<Entry, 'rating'>)[]) {
  return newestFirst(entries).find((e) => e.rating != null)?.rating ?? null;
}
export function byMonth<T extends Dated>(entries: T[]) {
  const groups: { key: string; label: string; entries: T[] }[] = [];
  for (const e of newestFirst(entries)) {
    const key = e.encountered_on.slice(0, 7);
    let group = groups.at(-1);
    if (group?.key !== key) {
      const [y, m] = key.split('-').map(Number);
      group = { key, label: months[m - 1] + ' ' + y, entries: [] };
      groups.push(group);
    }
    group.entries.push(e);
  }
  return groups;
}
export function toggleQuality(chosen: string[], quality: string) {
  if (chosen.includes(quality)) return chosen.filter((q) => q !== quality);
  return chosen.length < 3 ? [...chosen, quality] : chosen;
}
// Tapping a star fills it. Tapping the same full star again leaves a half.
export function tapStar(value: number | null, star: number) {
  return value === star * 2 ? star * 2 - 1 : star * 2;
}
export function stepRating(value: number | null, by: 1 | -1) {
  const next = (value ?? 0) + by;
  return next < 1 ? null : Math.min(next, 10);
}
export function draftOf(favourite: boolean, entry?: Entry): EncounterDraft {
  return {
    date: entry?.encountered_on ?? isoDay(),
    rating: entry?.rating ?? null,
    observation: entry?.observation ?? '',
    qualities: entry?.qualities ?? [],
    type: entry?.encounter_type ?? 'Online',
    favourite,
    entryId: entry?.id,
  };
}
export function sameDraft(a: EncounterDraft, b: EncounterDraft) {
  return JSON.stringify(a) === JSON.stringify(b);
}
