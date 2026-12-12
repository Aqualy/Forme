import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import {
  Button,
  EmptyState,
  ErrorState,
  Header,
  Hit,
  Icon,
  Kicker,
  Line,
  T,
} from '@/components/ui';
import { Fetch } from '@/components/ui/Fetch';
import { ObjectImage } from '@/components/catalogue/Image';
import { ObjectTile, openObject } from '@/components/catalogue/Objects';
import { FavouriteButton } from '@/components/catalogue/FavouriteButton';
import type { Design } from '@/data/adapters/cleveland';
import { useDesigns } from '@/data/queries/catalogue';
import { usePersonal } from '@/data/queries/personal';
import { useOnline } from '@/data/queries/public';
import type { Entry, Pairing } from '@/data/repositories/personal';
import { EncounterEditor } from '@/features/encounters/EncounterEditor';
import { EntryActions, EntryBody } from '@/features/encounters/Encounters';
import { byMonth } from '@/features/encounters/diary';
import { layout as l, usePalette } from '@/theme';
import { countLabel, nextSort, pairs, sorts, sortSaved, type Sort } from './order';
import { Taste } from './Taste';

const views = { saved: 'Saved', diary: 'Diary', lists: 'Lists', taste: 'Taste' } as const;
type Section = keyof typeof views;
type List = NonNullable<ReturnType<typeof usePersonal<'lists'>>['data']>[number];
type Row =
  | { key: string; kind: 'tiles'; designs: Design[] }
  | { key: string; kind: 'month'; label: string }
  | { key: string; kind: 'entry'; entry: Entry }
  | { key: string; kind: 'list'; list: List }
  | { key: string; kind: 'heading'; label: string }
  | { key: string; kind: 'pairing'; pair: Pairing };

export function Archive() {
  const [view, show] = useState<Section>('saved'),
    [sort, order] = useState<Sort>('recent'),
    [editing, edit] = useState<{ entry: Entry; design: Design } | null>(null);
  const online = useOnline(),
    c = usePalette();
  const saved = usePersonal('saved'),
    diary = usePersonal('encounters', view === 'diary'),
    lists = usePersonal('lists', view === 'lists'),
    made = usePersonal('pairs', view === 'lists');
  const state = view === 'diary' ? diary : view === 'lists' ? lists : saved;
  const ids =
    view === 'saved'
      ? saved.data?.map((s) => s.design_id)
      : view === 'diary'
        ? diary.data?.map((e) => e.design_id)
        : view === 'lists'
          ? made.data?.flatMap((p) => [p.first_id, p.second_id])
          : undefined;
  const designs = useDesigns(ids ?? []),
    index = new Map(designs.data?.map((d) => [d.id, d]));
  const kept = (ids ?? []).flatMap((id) => index.get(id) ?? []);
  const rows: Row[] =
    view === 'saved'
      ? pairs(sortSaved(kept, sort)).map((row) => ({
          key: row.map((d) => d.id).join(),
          kind: 'tiles',
          designs: row,
        }))
      : view === 'diary'
        ? byMonth(diary.data ?? []).flatMap((month): Row[] => [
            { key: month.key, kind: 'month', label: month.label },
            ...month.entries.map((entry): Row => ({ key: entry.id, kind: 'entry', entry })),
          ])
        : view === 'lists'
          ? [
              ...(lists.data ?? []).map((list): Row => ({ key: list.id, kind: 'list', list })),
              ...(lists.data && made.data
                ? [{ key: 'pairings', kind: 'heading', label: 'Your pairings' } as Row]
                : []),
              ...(made.data ?? []).map((pair): Row => ({ key: pair.id, kind: 'pairing', pair })),
            ]
          : [];
  const loaded =
    view !== 'taste' && !!state.data && (view === 'lists' || !ids?.length || !!designs.data);
  function refresh() {
    if (!online) return;
    void state.refetch();
    if (view === 'lists') void made.refetch();
    if (view === 'taste') void diary.refetch();
    if (ids?.length) void designs.refetch();
  }
  return (
    <SafeAreaView style={[l.fill, { backgroundColor: c.paper }]} edges={['top', 'left', 'right']}>
      <FlatList
        data={rows}
        keyExtractor={(row) => row.key}
        contentContainerStyle={[l.page, { gap: 12 }]}
        initialNumToRender={6}
        onRefresh={online ? refresh : undefined}
        refreshing={state.isRefetching}
        ListHeaderComponent={
          <View style={l.stack}>
            <Header
              title="Archive"
              right={
                <Hit
                  label="Settings"
                  style={[l.oval, { borderColor: c.ink }]}
                  onPress={() => router.push('/settings')}
                >
                  <Icon name="settings" />
                </Hit>
              }
            />
            <View style={[l.row, { gap: 8, flexWrap: 'wrap' }]} accessibilityRole="tablist">
              {(Object.keys(views) as Section[]).map((key) => (
                <Hit
                  key={key}
                  label={views[key]}
                  selected={view === key}
                  onPress={() => show(key)}
                  style={[
                    l.oval,
                    {
                      paddingHorizontal: 16,
                      borderColor: view === key ? (c.dark ? c.signal : c.ink) : 'transparent',
                      backgroundColor: view === key ? c.signal : c.field,
                    },
                  ]}
                >
                  <T kind="nav" style={{ color: view === key ? c.onSignal : c.ink }}>
                    {views[key]}
                  </T>
                </Hit>
              ))}
            </View>
            {view === 'saved' && kept.length > 1 ? (
              <Hit
                style={l.between}
                label={'Sorted by ' + sorts[sort] + '. Change order'}
                onPress={() => order(nextSort(sort))}
              >
                <T kind="label" style={l.fill}>
                  {sorts[sort]}
                </T>
                <Icon name="sort" />
              </Hit>
            ) : null}
            {view === 'saved' && kept.length > 1 ? (
              <Button
                icon="plus"
                label="Create a pairing"
                disabled={!online}
                onPress={() => router.push({ pathname: '/pairing/[id]', params: { id: 'new' } })}
              />
            ) : null}
            {view === 'lists' ? (
              <Button
                icon="plus"
                label="New collection"
                disabled={!online}
                onPress={() => router.push({ pathname: '/collection/[id]', params: { id: 'new' } })}
              />
            ) : null}
            {view === 'taste' ? <Taste /> : null}
            {view !== 'taste' && (!online || state.error || !state.data) ? (
              <Fetch state={state} />
            ) : null}
            {view === 'lists' && lists.data?.length === 0 && made.data ? (
              <T tone="secondary">
                No collections yet. Group designs you saved under a name of your own.
              </T>
            ) : null}
            {view === 'lists' && online && made.isError ? (
              <ErrorState
                message="Your pairings could not be loaded."
                retry={() => made.refetch()}
              />
            ) : null}
            {online && state.data && designs.isError ? (
              <ErrorState
                message="These designs could not be loaded."
                retry={() => designs.refetch()}
              />
            ) : null}
            {online && state.data && ids?.length && !designs.data && designs.isFetching ? (
              <T kind="meta" tone="secondary">
                Loading designs…
              </T>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          !loaded ? undefined : view === 'saved' ? (
            <View style={l.group}>
              <EmptyState title="What caught your eye?">
                Touch the heart beside a design to keep it here.
              </EmptyState>
              <Button label="Discover a pair" onPress={() => router.navigate('/')} />
            </View>
          ) : view === 'diary' ? (
            <View style={l.group}>
              <EmptyState title="Your diary starts with one encounter">
                Open any design and choose Log to record when you saw it, what stood out and what
                you thought.
              </EmptyState>
              <Button label="Explore the catalogue" onPress={() => router.navigate('/explore')} />
            </View>
          ) : (
            <EmptyState title="No collections yet">
              Group designs you saved under a name of your own and put them in order.
            </EmptyState>
          )
        }
        renderItem={({ item }) => {
          if (item.kind === 'tiles')
            return (
              <View style={[l.row, { justifyContent: 'space-between', alignItems: 'flex-start' }]}>
                {item.designs.map((d) => (
                  <ObjectTile key={d.id} design={d} action={<FavouriteButton design={d} />} />
                ))}
              </View>
            );
          if (item.kind === 'month') return <Kicker>{item.label}</Kicker>;
          if (item.kind === 'heading')
            return (
              <View style={[l.group, { marginTop: 16 }]}>
                <Kicker>{item.label}</Kicker>
                {made.data?.length === 0 ? (
                  <T tone="secondary">
                    Connect two saved designs in your own words from Saved → Create a pairing.
                  </T>
                ) : null}
              </View>
            );
          if (item.kind === 'pairing') {
            const { pair } = item,
              a = index.get(pair.first_id)?.title,
              b = index.get(pair.second_id)?.title;
            const name = a && b ? a + ' × ' + b : 'Pairing';
            return (
              <>
                <Hit
                  label={'Open pairing ' + name}
                  style={l.between}
                  onPress={() =>
                    router.push({ pathname: '/pairing/[id]', params: { id: pair.id } })
                  }
                >
                  <View style={[l.fill, { gap: 3 }]}>
                    <T kind="label" numberOfLines={2}>
                      {name}
                    </T>
                    <T kind="meta" tone="secondary" numberOfLines={2}>
                      {pair.connection}
                    </T>
                  </View>
                  <Icon name="next" />
                </Hit>
                <Line />
              </>
            );
          }
          if (item.kind === 'list') {
            const { list } = item;
            return (
              <>
                <Hit
                  label={'Open collection ' + list.title}
                  style={l.between}
                  onPress={() =>
                    router.push({ pathname: '/collection/[id]', params: { id: list.id } })
                  }
                >
                  <View style={[l.fill, { gap: 3 }]}>
                    <T kind="label" numberOfLines={2}>
                      {list.title}
                    </T>
                    <T kind="meta" tone="secondary" numberOfLines={2}>
                      {[countLabel(list.collection_items.length), list.description]
                        .filter(Boolean)
                        .join(' · ')}
                    </T>
                  </View>
                  <Icon name="next" />
                </Hit>
                <Line />
              </>
            );
          }
          const { entry } = item,
            design = index.get(entry.design_id);
          return (
            <View style={l.group}>
              <Hit
                label={'Open ' + (design?.title ?? 'design')}
                disabled={!design}
                style={[l.row, { justifyContent: 'flex-start', alignItems: 'flex-start' }]}
                onPress={() => design && openObject(design)}
              >
                <View style={{ width: 76 }}>
                  {design ? (
                    <ObjectImage design={design} height={84} />
                  ) : (
                    <View style={{ height: 84, backgroundColor: c.field }} />
                  )}
                </View>
                <View style={[l.fill, { gap: 6 }]}>
                  <T kind="label" numberOfLines={2}>
                    {design?.title ?? 'Design'}
                  </T>
                  <EntryBody entry={entry} />
                </View>
              </Hit>
              {design ? (
                <EntryActions
                  entry={entry}
                  title={design.title}
                  edit={(e) => edit({ entry: e, design })}
                />
              ) : null}
              <Line />
            </View>
          );
        }}
      />
      {editing ? (
        <EncounterEditor design={editing.design} entry={editing.entry} close={() => edit(null)} />
      ) : null}
    </SafeAreaView>
  );
}
