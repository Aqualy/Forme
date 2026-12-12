import { useState } from 'react';
import { Alert, Share, View } from 'react-native';
import { router } from 'expo-router';
import {
  Button,
  EmptyState,
  ErrorState,
  Field,
  Header,
  Icon,
  Kicker,
  Line,
  Page,
  T,
} from '@/components/ui';
import { Fetch } from '@/components/ui/Fetch';
import { ObjectIndexRow } from '@/components/catalogue/Objects';
import { PairSpread } from '@/components/editorial/PairSpread';
import { useDesigns } from '@/data/queries/catalogue';
import { useAction, usePersonal } from '@/data/queries/personal';
import { useOnline } from '@/data/queries/public';
import { remove, savePair } from '@/data/repositories/personal';
import { dayLabel, isoDay } from '@/features/encounters/diary';
import { layout as l, usePalette } from '@/theme';
import { shareText } from './insight';

function Compose() {
  const online = useOnline(),
    c = usePalette();
  const saved = usePersonal('saved'),
    ids = saved.data?.map((s) => s.design_id) ?? [];
  const designs = useDesigns(ids),
    index = new Map(designs.data?.map((d) => [d.id, d]));
  const [chosen, choose] = useState<string[]>([]),
    [text, write] = useState('');
  const [first, second] = chosen.map((id) => index.get(id));
  const save = useAction(
    () => savePair(chosen[0], chosen[1], text),
    ['pairs'],
    'Pairing saved',
    'The pairing was not saved. Your writing is still here.',
  );
  function leave() {
    if (!chosen.length && !text.trim()) return router.back();
    Alert.alert('Discard this pairing?', 'Your selection and writing will be removed.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: () => router.back() },
    ]);
  }
  return (
    <Page>
      <Header title="New pairing" right={<Button mode="text" label="Cancel" onPress={leave} />} />
      {!online || saved.error || !saved.data ? <Fetch state={saved} /> : null}
      {saved.data && ids.length < 2 ? (
        <EmptyState title="Save two designs first">
          A pairing connects two designs from your saved designs.
        </EmptyState>
      ) : null}
      {first && second ? (
        <>
          <PairSpread first={first} second={second} />
          <Field
            label="What connects them?"
            placeholder="Write the connection you see…"
            multiline
            maxLength={500}
            value={text}
            onChangeText={write}
          />
          <Button
            mode="solid"
            label="Save pairing"
            busy={save.isPending}
            disabled={!online || !text.trim()}
            onPress={() =>
              save.mutate(undefined, {
                onSuccess: (pair) =>
                  router.replace({ pathname: '/pairing/[id]', params: { id: pair.id } }),
              })
            }
          />
          <Button mode="text" label="Choose different designs" onPress={() => choose([])} />
        </>
      ) : ids.length >= 2 ? (
        <>
          <Kicker>Choose two · {chosen.length} of 2</Kicker>
          {online && designs.isError ? (
            <ErrorState
              message="Your saved designs could not be loaded."
              retry={() => designs.refetch()}
            />
          ) : null}
          {!designs.data && designs.isFetching ? (
            <T kind="meta" tone="secondary">
              Loading designs…
            </T>
          ) : null}
          {ids.map((id) => {
            const d = index.get(id),
              on = chosen.includes(id);
            return d ? (
              <ObjectIndexRow
                key={id}
                design={d}
                onOpen={() => choose(on ? chosen.filter((x) => x !== id) : [...chosen, id])}
                action={
                  <View accessible accessibilityLabel={on ? 'Chosen' : 'Not chosen'}>
                    <Icon name={on ? 'check' : 'plus'} color={on ? c.accent : c.ink} />
                  </View>
                }
              />
            ) : null;
          })}
        </>
      ) : null}
    </Page>
  );
}
export function Pairing({ id }: { id: string }) {
  const online = useOnline(),
    pairs = usePersonal('pairs', id !== 'new');
  const pair = pairs.data?.find((p) => p.id === id);
  const designs = useDesigns(pair ? [pair.first_id, pair.second_id] : []);
  const first = designs.data?.find((d) => d.id === pair?.first_id),
    second = designs.data?.find((d) => d.id === pair?.second_id);
  const [include, set] = useState(false);
  const erase = useAction(
    (target: string) => remove('user_pairings', target),
    ['pairs'],
    'Pairing deleted',
    'The pairing was not deleted. Try again.',
  );
  if (id === 'new') return <Compose />;
  async function share() {
    if (!pair || !first || !second) return;
    try {
      await Share.share({
        message: shareText(first, second, include ? pair.connection : undefined),
      });
    } catch {
      Alert.alert('Could not open sharing', 'Try again in a moment.');
    }
  }
  function confirm() {
    Alert.alert('Delete this pairing?', 'Both designs stay in your saved designs.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => erase.mutate(id, { onSuccess: () => router.back() }),
      },
    ]);
  }
  return (
    <Page refresh={online ? () => void pairs.refetch() : undefined} refreshing={pairs.isRefetching}>
      <Header back title="Your pairing" />
      {!online || pairs.error || !pairs.data ? <Fetch state={pairs} /> : null}
      {pair ? (
        <>
          {first && second ? (
            <PairSpread first={first} second={second} />
          ) : online && designs.isError ? (
            <ErrorState
              message="These designs could not be loaded."
              retry={() => designs.refetch()}
            />
          ) : (
            <T kind="meta" tone="secondary">
              {online ? 'Loading designs…' : 'Reconnect to load these designs.'}
            </T>
          )}
          <View style={l.group}>
            <Kicker>Your connection · {dayLabel(isoDay(new Date(pair.created_at)))}</Kicker>
            <T kind="observation">{pair.connection}</T>
          </View>
          <Line />
          <Kicker>Share</Kicker>
          <T tone="secondary">
            Sharing sends both titles and their original source links. Your writing stays private
            unless you include it.
          </T>
          <Button label="Include my observation" selected={include} onPress={() => set(!include)} />
          <Button
            mode="solid"
            icon="share"
            label="Share pairing"
            disabled={!first || !second}
            onPress={share}
          />
          <Line />
          <Button
            mode="danger"
            icon="trash"
            label="Delete pairing"
            busy={erase.isPending}
            disabled={!online}
            onPress={confirm}
          />
        </>
      ) : pairs.data ? (
        <EmptyState title="Pairing unavailable">
          It may have been deleted on another device.
        </EmptyState>
      ) : null}
    </Page>
  );
}
