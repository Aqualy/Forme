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

it('explains an existing account and server refusals without blaming the connection', () => {
  const { explain, describe } = jest.requireActual('@/features/auth/callback');
  expect(explain({ code: 'user_already_exists', status: 422 })).toMatch(/already exists/);
  expect(explain({ code: 'unexpected_failure', status: 500 })).toMatch(/did not work/);
  expect(explain(new Error('Network request failed'))).toMatch(/connection/);
  expect(
    describe({ name: 'AuthApiError', code: 'email_exists', status: 422, message: 'a@b.c' }),
  ).toBe('AuthApiError · email_exists · 422');
});
