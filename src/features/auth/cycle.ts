// A full pass through the catalogue in random order, so nothing repeats before everything was shown.
export function shuffled<T>(items: readonly T[], random = Math.random) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export const pace = 5000;
