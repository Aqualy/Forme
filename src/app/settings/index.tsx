import { useState } from 'react';
import { Page, Header, T, Button, ErrorState } from '@/components/ui';
import { signOut, redirects } from '@/features/auth/actions';
import { useOnline } from '@/data/queries/public';
export default function Settings() {
  const [busy, wait] = useState(false),
    [error, fail] = useState(false),
    online = useOnline();
  async function leave() {
    wait(true);
    try {
      await signOut();
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  return (
    <Page>
      <Header back title="Settings" />
      <T kind="object">Your account</T>
      <T>Activity is private to this account.</T>
      {error ? <ErrorState message="Could not sign out. Reconnect and try again." /> : null}
      <Button label="Sign out" busy={busy} disabled={!online} onPress={leave} />
      {__DEV__ ? (
        <T selectable kind="meta">
          App returns · {redirects.auth} · {redirects.recovery}
        </T>
      ) : null}
    </Page>
  );
}
