import { callback } from '@/features/auth/callback';
import { redirectSystemPath } from '@/app/+native-intent';
const paths = {
  auth: 'exp://localhost:8081/--/auth',
  recovery: 'exp://localhost:8081/--/recovery',
};
const fragment = '#access_token=a%2Bb&refresh_token=r%3D';
it('decodes an exact expo callback without putting tokens in navigation', () => {
  expect(callback(paths.auth + fragment, paths)?.session).toEqual({
    access_token: 'a+b',
    refresh_token: 'r=',
  });
  expect(redirectSystemPath({ path: paths.auth + fragment })).toBe('/');
  expect(callback('forme://auth' + fragment, paths)).toBeNull();
  expect(callback(paths.auth + 'x' + fragment, paths)).toBeNull();
});
it('rejects expired, partial, denied, mixed and repeated token parameters', () => {
  for (const bad of [
    '?error=access_denied',
    '#access_token=a',
    fragment + '&code=x',
    fragment + '&expires_at=1',
    fragment + '&access_token=b',
    fragment + '&type=recovery',
  ])
    expect(() => callback(paths.auth + bad, paths)).toThrow();
  expect(callback(paths.recovery + fragment + '&type=recovery', paths)?.recovery).toBe(true);
});
