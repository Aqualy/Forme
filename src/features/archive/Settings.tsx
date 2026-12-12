import { useState } from 'react';
import { Alert, View } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { Page, Header, T, Button, ErrorState, Kicker, Line } from '@/components/ui';
import { Fetch } from '@/components/ui/Fetch';
import { signOut, redirects } from '@/features/auth/actions';
import { useSession } from '@/features/auth/Session';
import { useOnline } from '@/data/queries/public';
import { useAction, usePreferences, userKey } from '@/data/queries/personal';
import { clearActivity, type Settings as Patch } from '@/data/repositories/personal';
import { layout as l } from '@/theme';

const cleared = ['progress', 'saved', 'encounters', 'lists', 'pairs', 'taste'] as const;
function Choice<V extends string | boolean>({
  title,
  options,
  value,
  disabled,
  onChange,
}: {
  title: string;
  options: [string, V][];
  value: V;
  disabled: boolean;
  onChange: (v: V) => void;
}) {
  return (
    <View style={l.group} accessibilityRole="radiogroup" accessibilityLabel={title}>
      <T kind="label">{title}</T>
      <View style={[l.wrap, { rowGap: 8 }]}>
        {options.map(([label, v]) => (
          <Button
            compact
            key={label}
            label={label}
            selected={v === value}
            disabled={disabled}
            onPress={() => {
              if (v !== value) onChange(v);
            }}
          />
        ))}
      </View>
    </View>
  );
}
export function Settings() {
  const [busy, wait] = useState(false),
    [error, fail] = useState(false),
    online = useOnline(),
    qc = useQueryClient();
  const { session } = useSession(),
    id = session?.user.id ?? '';
  const { state, update } = usePreferences(),
    now = state.data;
  const locked = !online || now === undefined || update.isPending;
  const change = (patch: Patch) => update.mutate(patch);
  const clear = useAction(
    async (_: void) => {
      await clearActivity();
      for (const kind of cleared) qc.setQueryData(userKey(id, kind), []);
    },
    [...cleared],
    'Saved activity deleted',
    'Your activity was not deleted. Try again.',
  );
  function confirm() {
    Alert.alert(
      'Delete saved activity?',
      'This permanently removes your favourites, diary, collections, pairings and reading progress from this account. Your account and settings stay.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete activity', style: 'destructive', onPress: () => clear.mutate() },
      ],
    );
  }
  async function leave() {
    wait(true);
    fail(false);
    try {
      await signOut();
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  return (
    <Page refresh={online ? () => void state.refetch() : undefined} refreshing={state.isRefetching}>
      <Header back title="Settings" />
      <Kicker>Preferences</Kicker>
      <Choice
        title="Appearance"
        value={now?.theme ?? 'system'}
        disabled={locked}
        options={[
          ['Match device', 'system'],
          ['Light', 'light'],
          ['Dark', 'dark'],
        ]}
        onChange={(theme) => change({ theme })}
      />
      <Choice
        title="Explore layout"
        value={now?.grid ?? true}
        disabled={locked}
        options={[
          ['Image grid', true],
          ['Compact index', false],
        ]}
        onChange={(grid) => change({ grid })}
      />
      <Choice
        title="Haptic feedback"
        value={now?.haptics ?? true}
        disabled={locked}
        options={[
          ['On', true],
          ['Off', false],
        ]}
        onChange={(haptics) => change({ haptics })}
      />
      <Fetch state={state} />
      <Line />
      <Kicker>Your account</Kicker>
      {session?.user.email ? <T selectable>{session.user.email}</T> : null}
      <T tone="secondary">
        Favourites, diary entries, collections and pairings are private to this account and follow
        you to any device you sign in on.
      </T>
      {error ? <ErrorState message="Could not sign out. Reconnect and try again." /> : null}
      <Button label="Sign out" busy={busy} disabled={!online} onPress={leave} />
      <Line />
      <Kicker>Saved activity</Kicker>
      <T tone="secondary">
        Remove everything you saved, logged and collected. This cannot be undone.
      </T>
      <Button
        mode="danger"
        icon="trash"
        label="Delete saved activity"
        busy={clear.isPending}
        disabled={!online}
        onPress={confirm}
      />
      {__DEV__ ? (
        <T selectable kind="meta">
          App returns · {redirects.auth} · {redirects.recovery}
        </T>
      ) : null}
    </Page>
  );
}
