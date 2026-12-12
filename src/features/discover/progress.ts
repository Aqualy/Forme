export type Progress = { position: number; completed: number[] };
export function resume(progress?: Progress) {
  if (!progress) return 0;
  const { position, completed } = progress;
  if (!completed.includes(position)) return position;
  const next = [0, 1, 2].find((i) => !completed.includes(i));
  return next ?? 0;
}
export function complete(progress?: Progress) {
  return [0, 1, 2].every((i) => progress?.completed.includes(i));
}
export function advance(progress: Progress | undefined, at: number) {
  const completed = [...new Set([...(progress?.completed ?? []), at])].sort();
  const next = [at + 1, 0, 1, 2].find((i) => i < 3 && !completed.includes(i));
  return { position: next ?? at, completed, done: next === undefined };
}
export const numberLabel = (n: number) => String(n).padStart(2, '0');
