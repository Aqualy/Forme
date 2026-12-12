export type Redirects = { auth: string; recovery: string };
export function callback(url: string, redirects: Redirects, now = Date.now()) {
  const base = url.split(/[?#]/)[0],
    recovery = base === redirects.recovery;
  if (!recovery && base !== redirects.auth) return null;
  const [path, fragment] = url.split('#');
  const params = new URLSearchParams(fragment ?? ''),
    query = new URLSearchParams(path.split('?')[1] ?? '');
  if (params.has('error') || query.has('error'))
    throw Error('The sign-in link was cancelled or expired.');
  const access_token = params.get('access_token'),
    refresh_token = params.get('refresh_token');
  if (
    !access_token ||
    !refresh_token ||
    params.getAll('access_token').length !== 1 ||
    params.getAll('refresh_token').length !== 1 ||
    params.has('code') ||
    query.has('code')
  )
    throw Error('Invalid sign-in link.');
  if (params.has('expires_at') && !(Number(params.get('expires_at')) * 1000 > now))
    throw Error('This link expired. Request a new one.');
  const type = params.get('type');
  if (recovery !== (type === 'recovery')) throw Error('Unexpected sign-in link.');
  return {
    session: { access_token, refresh_token },
    recovery,
    confirmation: type === 'signup' || type === 'email',
  };
}
export function explain(error: unknown) {
  const code = typeof error === 'object' && error && 'code' in error ? error.code : '';
  switch (code) {
    case 'invalid_credentials':
      return 'That email and password didn’t match. Please try again.';
    case 'email_not_confirmed':
      return 'Check your email to confirm your account first.';
    case 'user_already_exists':
    case 'email_exists':
    case 'identity_already_exists':
      return 'An account with this email already exists. Sign in instead, or continue with Google if you started there.';
    case 'weak_password':
      return 'Choose a longer password with a mix of characters.';
    case 'same_password':
      return 'Choose a password you have not used for this account.';
    case 'email_address_invalid':
    case 'email_address_not_authorized':
    case 'validation_failed':
      return 'Check your email address and try again.';
    case 'signup_disabled':
    case 'email_provider_disabled':
    case 'provider_disabled':
      return 'New accounts cannot be created this way right now.';
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit':
      return 'Too many attempts. Wait a little before trying again.';
    case 'user_banned':
      return 'This account cannot sign in. Contact support.';
    default:
      // A failure after the server answered is not a connection problem. Say so honestly.
      return typeof error === 'object' && error && 'status' in error && Number(error.status) >= 400
        ? 'That did not work. Check your details and try again.'
        : 'Check your connection and try again.';
  }
}
// Development aid. Codes only: messages can contain an email address and never reach the log.
export function describe(error: unknown) {
  const e = (typeof error === 'object' && error ? error : {}) as Record<string, unknown>;
  return [e.name, e.code, e.status].map((v) => String(v ?? '-')).join(' · ');
}
