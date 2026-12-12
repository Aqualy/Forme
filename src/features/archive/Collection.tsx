import { useState } from 'react';
import { Alert, View } from 'react-native';
import { router } from 'expo-router';
import {
  Button,
  EmptyState,
  ErrorState,
  Field,
  Header,
  Hit,
  Icon,
  Kicker,
  Line,
  Page,
  T,
} from '@/components/ui';
import { Fetch } from '@/components/ui/Fetch';
import { ObjectIndexRow, byline } from '@/components/catalogue/Objects';
import type { Design } from '@/data/adapters/cleveland';
import { useDesigns } from '@/data/queries/catalogue';
import { useAction, usePersonal } from '@/data/queries/personal';
import { useOnline } from '@/data/queries/public';
import { remove, saveList, type CollectionDraft } from '@/data/repositories/personal';
import { numberLabel } from '@/features/discover/progress';
import { layout as l } from '@/theme';
import { countLabel, move } from './order';

const blank: CollectionDraft = { title: '', description: '', items: [] };
function Caption({ design, position }: { design?: Design; position?: number }) {
  return (
    <View style={[l.row, l.fill, { alignItems: 'flex-start' }]}>
      {position === undefined ? null : (
        <T kind="index" tone="accent" style={{ paddingTop: 4 }}>
          {numberLabel(position + 1)}
        </T>
      )}
      <View style={[l.fill, { gap: 3 }]}>
        <T kind="label" numberOfLines={2}>
          {design?.title ?? 'Loading design…'}
        </T>
        {design && byline(design) ? (
          <T kind="meta" tone="secondary" numberOfLines={1}>
            {byline(design)}
          </T>
        ) : null}
      </View>
    </View>
  );
}
export function Collection({ id }: { id: string }) {
  const fresh = id === 'new',
    online = useOnline();
  const lists = usePersonal('lists'),
    saved = usePersonal('saved');
  const list = lists.data?.find((x) => x.id === id);
  const stored = [...(list?.collection_items ?? [])]
    .sort((a, b) => a.position - b.position)
    .map((i) => i.design_id);
  const [draft, set] = useState<CollectionDraft | null>(fresh ? blank : null),
    [initial, begin] = useState(blank);
  const change = (patch: Partial<CollectionDraft>) => set((d) => d && { ...d, ...patch });
  const candidates = (saved.data ?? [])
    .map((s) => s.design_id)
    .filter((x) => !draft?.items.includes(x));
  const designs = useDesigns(draft ? [...draft.items, ...candidates] : stored),
    index = new Map(designs.data?.map((d) => [d.id, d]));
  const save = useAction(
    (d: CollectionDraft) => saveList(d),
    ['lists'],
    'Collection saved',
    'The collection was not saved. Your changes are still here.',
  );
  const erase = useAction(
    (target: string) => remove('collections', target),
    ['lists'],
    'Collection deleted',
    'The collection was not deleted. Try again.',
  );
  function open() {
    if (!list) return;
    const now = { id, title: list.title, description: list.description ?? '', items: stored };
    begin(now);
    set(now);
  }
  function leave() {
    const done = () => (fresh ? router.back() : set(null));
    if (!draft || JSON.stringify(draft) === JSON.stringify(fresh ? blank : initial)) return done();
    Alert.alert('Discard your changes?', 'This collection will stay as it was.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: done },
    ]);
  }
  function confirm() {
    Alert.alert(
      'Delete this collection?',
      'Only the collection is removed. Its designs stay in your saved designs and diary.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => erase.mutate(id, { onSuccess: () => router.back() }),
        },
      ],
    );
  }
  const title = (d?: Design) => d?.title ?? 'design';
  if (draft)
    return (
      <Page>
        <Header
          title={fresh ? 'New collection' : 'Edit collection'}
          right={<Button mode="text" label="Cancel" onPress={leave} />}
        />
        <Field
          label="Name"
          placeholder="Red signals, chairs to sit in…"
          maxLength={100}
          value={draft.title}
          onChangeText={(v) => change({ title: v })}
        />
        <Field
          label="Description · optional"
          multiline
          maxLength={500}
          value={draft.description}
          onChangeText={(v) => change({ description: v })}
        />
        <Kicker>In this collection · {countLabel(draft.items.length)}</Kicker>
        {draft.items.length === 0 ? <T tone="secondary">Add designs from the list below.</T> : null}
        {draft.items.map((item, i) => {
          const d = index.get(item);
          return (
            <View key={item}>
              <View style={[l.row, { gap: 0 }]}>
                <Caption design={d} position={i} />
                <Hit
                  label={'Move ' + title(d) + ' up'}
                  disabled={i === 0}
                  onPress={() => change({ items: move(draft.items, i, -1) })}
                >
                  <Icon name="up" />
                </Hit>
                <Hit
                  label={'Move ' + title(d) + ' down'}
                  disabled={i === draft.items.length - 1}
                  onPress={() => change({ items: move(draft.items, i, 1) })}
                >
                  <Icon name="down" />
                </Hit>
                <Hit
                  label={'Remove ' + title(d) + ' from this collection'}
                  onPress={() => change({ items: draft.items.filter((x) => x !== item) })}
                >
                  <Icon name="close" />
                </Hit>
              </View>
              <Line />
            </View>
          );
        })}
        <Kicker>Add from your saved designs</Kicker>
        {online && saved.isError ? (
          <ErrorState message="Saved designs unavailable." retry={() => saved.refetch()} />
        ) : null}
        {saved.data && candidates.length === 0 ? (
          <T tone="secondary">
            {saved.data.length
              ? 'Every saved design is already in this collection.'
              : 'Save a design first. It will appear here.'}
          </T>
        ) : null}
        {candidates.map((item) => {
          const d = index.get(item);
          return (
            <View key={item}>
              <View style={l.row}>
                <Caption design={d} />
                <Hit
                  label={'Add ' + title(d) + ' to this collection'}
                  onPress={() => change({ items: [...draft.items, item] })}
                >
                  <Icon name="plus" />
                </Hit>
              </View>
              <Line />
            </View>
          );
        })}
        {online && designs.isError ? (
          <ErrorState message="Titles could not be loaded." retry={() => designs.refetch()} />
        ) : null}
        <Button
          mode="solid"
          label="Save collection"
          busy={save.isPending}
          disabled={!online || !draft.title.trim()}
          onPress={() =>
            save.mutate(draft, { onSuccess: () => (fresh ? router.back() : set(null)) })
          }
        />
        {fresh ? null : (
          <Button
            mode="danger"
            icon="trash"
            label="Delete collection"
            busy={erase.isPending}
            disabled={!online}
            onPress={confirm}
          />
        )}
      </Page>
    );
  return (
    <Page refresh={online ? () => void lists.refetch() : undefined} refreshing={lists.isRefetching}>
      <Header
        back
        title="Collection"
        right={list ? <Button mode="text" label="Edit" disabled={!online} onPress={open} /> : null}
      />
      {!online || lists.error || !lists.data ? <Fetch state={lists} /> : null}
      {list ? (
        <>
          <View style={l.group}>
            <T kind="issue" accessibilityRole="header">
              {list.title}
            </T>
            {list.description ? <T kind="observation">{list.description}</T> : null}
            <T kind="meta" tone="secondary">
              {countLabel(stored.length)}
            </T>
          </View>
          <Line />
          {stored.length === 0 ? (
            <EmptyState title="Nothing here yet">
              Choose Edit to add designs you saved, or pick this collection while logging.
            </EmptyState>
          ) : null}
          {online && designs.isError ? (
            <ErrorState
              message="These designs could not be loaded."
              retry={() => designs.refetch()}
            />
          ) : null}
          {stored.length && !designs.data && designs.isFetching ? (
            <T kind="meta" tone="secondary">
              Loading designs…
            </T>
          ) : null}
          {stored.map((item) => {
            const d = index.get(item);
            return d ? <ObjectIndexRow key={item} design={d} /> : null;
          })}
        </>
      ) : lists.data ? (
        <EmptyState title="Collection unavailable">
          It may have been deleted on another device.
        </EmptyState>
      ) : null}
    </Page>
  );
}
