// Linking handles the tokens. Keep credentials out of route state.
export function redirectSystemPath({ path }: { path: string }) {
  const base = path.split(/[?#]/)[0];
  return /(?:^|\/)(auth|recovery)\/?$/.test(base) || /access_token=|refresh_token=/.test(path)
    ? '/'
    : path;
}
