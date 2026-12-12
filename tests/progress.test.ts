import { resume, complete, advance } from '@/features/discover/progress';
it('resumes unfinished work and allows rereading', () => {
  expect(resume()).toBe(0);
  const one = advance(undefined, 0);
  expect(resume(one)).toBe(1);
  const two = advance(one, 2);
  expect(two.position).toBe(1);
  expect(complete(two)).toBe(false);
  const done = advance(two, 1);
  expect(done.done).toBe(true);
  expect(resume(done)).toBe(0);
  expect(advance(done, 1).completed).toHaveLength(3);
});
