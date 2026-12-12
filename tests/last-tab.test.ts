import { lastTabStep } from '@/features/archive/lastTab';

jest.mock('expo-router', () => ({}));
jest.mock('@/features/auth/Session', () => ({}));
jest.mock('@/data/queries/personal', () => ({}));
jest.mock('@/data/repositories/personal', () => ({}));
it('reopens the stored tab once and then follows the reader', () => {
  expect(lastTabStep(false, 'archive', 'index')).toEqual({ open: 'archive' });
  expect(lastTabStep(true, 'archive', 'index')).toEqual({ write: 'index' });
  expect(lastTabStep(true, 'archive', 'archive')).toEqual({});
  expect(lastTabStep(false, 'explore', 'archive')).toEqual({ write: 'archive' });
});
it('treats a missing or unknown preference as Discover', () => {
  expect(lastTabStep(false, undefined, 'index')).toEqual({});
  expect(lastTabStep(false, 'profile', 'index')).toEqual({});
  expect(lastTabStep(true, undefined, 'explore')).toEqual({ write: 'explore' });
});
