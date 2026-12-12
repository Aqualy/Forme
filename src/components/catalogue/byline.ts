import type { Design } from '@/data/adapters/cleveland';
export const byline = (d: Design) =>
  [[...new Set(d.creators.map((p) => p.name))].join(', '), d.dateLabel].filter(Boolean).join(' · ');
