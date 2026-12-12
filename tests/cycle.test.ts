import { shuffled } from '@/features/auth/cycle';

it('shows every work once per pass and leaves the source order untouched', () => {
  const ids = Array.from({ length: 335 }, (_, i) => 'id-' + i);
  const order = shuffled(ids);
  expect(order).toHaveLength(335);
  expect(new Set(order).size).toBe(335);
  expect(ids[0]).toBe('id-0');
  expect(shuffled(ids, () => 0)).not.toEqual(ids);
});
