import { useRef, useState } from 'react';
import { FlatList, View, Keyboard, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  EmptyState,
  Field,
  Header,
  Hit,
  Icon,
  Kicker,
  Line,
  T,
  ErrorState,
} from '@/components/ui';
import { Fetch } from '@/components/ui/Fetch';
import { ObjectIndexRow, ObjectTile } from '@/components/catalogue/Objects';
import { FavouriteButton } from '@/components/catalogue/FavouriteButton';
import { type Design, sources, type Source } from '@/data/adapters/cleveland';
import { useDebounced, useOnline, useMuseum } from '@/data/queries/public';
import { useResults } from '@/data/queries/catalogue';
import { usePersonal, usePreferences } from '@/data/queries/personal';
import type { Filters } from '@/data/repositories/catalogue';
import { layout as l, usePalette } from '@/theme';
import { FilterSheet } from './FilterSheet';
import { showLive } from './filters';

function Live({ live }: { live: ReturnType<typeof useMuseum> }) {
  return (
    <View style={l.group}>
      <Kicker>Live · Cleveland Museum of Art</Kicker>
      <Fetch state={live} />
      {live.data?.length === 0 ? <T kind="meta">No live matches.</T> : null}
      <FlatList
        horizontal
        keyboardShouldPersistTaps="handled"
        data={live.data}
        keyExtractor={(d) => d.id}
        initialNumToRender={3}
        renderItem={({ item }) => (
          <View style={{ width: 300, marginRight: 16 }}>
            <ObjectIndexRow live design={item} />
          </View>
        )}
      />
    </View>
  );
}

export function Catalogue({ maker, name }: { maker?: string; name?: string }) {
  const [text, setText] = useState(''),
    [filters, filter] = useState<Filters>({}),
    [open, setOpen] = useState(false);
  const term = useDebounced(text.trim()),
    online = useOnline(),
    c = usePalette();
  const { state, update } = usePreferences(),
    saved = usePersonal('saved');
  const { width, fontScale } = useWindowDimensions();
  const grid = (state.data?.grid ?? true) && fontScale <= 1.35 && width >= 350;
  const ref = useRef<FlatList<Design>>(null);
  const results = useResults(term, { ...filters, maker }, term.length !== 1);
  const live = !maker && showLive(term, filters);
  const museum = useMuseum(term, live);
  const rows = results.data?.pages.flatMap((page) => page.map((x) => x.document)) ?? [];
  const creator = rows[0]?.creators.find((x) => x.id === maker)?.name ?? name?.slice(0, 120);
  const active = [
    filters.category,
    filters.museum ? sources[filters.museum as Source] : null,
    filters.from_year !== undefined ? 'From ' + filters.from_year : null,
    filters.to_year !== undefined ? 'To ' + filters.to_year : null,
  ]
    .filter(Boolean)
    .join(' · ');
  function apply(f: Filters) {
    filter(f);
    setOpen(false);
    ref.current?.scrollToOffset({ offset: 0, animated: false });
  }
  function refresh() {
    if (!online) return;
    if (term.length !== 1) void results.refetch();
    if (live) void museum.refetch();
    void saved.refetch();
    void state.refetch();
  }
  return (
    <SafeAreaView
      style={[l.fill, { backgroundColor: c.paper }]}
      edges={maker ? undefined : ['top', 'left', 'right']}
    >
      <FlatList
        ref={ref}
        key={grid ? 'grid' : 'list'}
        numColumns={grid ? 2 : 1}
        columnWrapperStyle={grid ? { justifyContent: 'space-between' } : undefined}
        contentContainerStyle={[l.page, { gap: 12 }]}
        data={rows}
        keyExtractor={(d) => d.id}
        initialNumToRender={6}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        onRefresh={online ? refresh : undefined}
        refreshing={(results.isRefetching && !results.isFetchingNextPage) || museum.isRefetching}
        ListHeaderComponent={
          <View style={l.stack}>
            <Header
              title={maker ? 'Creator' : 'Explore'}
              back={!!maker}
              right={
                width >= 350 && fontScale <= 1.35 ? (
                  <Hit
                    label={grid ? 'Show compact index' : 'Show image grid'}
                    busy={update.isPending}
                    disabled={!online || state.data === undefined}
                    style={[l.oval, { borderColor: c.ink }]}
                    onPress={() => update.mutate({ grid: !grid })}
                  >
                    <Icon name={grid ? 'list' : 'grid'} />
                  </Hit>
                ) : null
              }
            />
            {state.isError && online ? (
              <ErrorState message="Layout settings unavailable." retry={() => state.refetch()} />
            ) : null}
            {maker ? (
              creator ? (
                <T kind="issue" accessibilityRole="header">
                  {creator}
                </T>
              ) : null
            ) : (
              <>
                <Field
                  label="Search designs"
                  placeholder="Title, creator, material or museum"
                  value={text}
                  onChangeText={setText}
                  maxLength={120}
                  autoCapitalize="none"
                  returnKeyType="search"
                  clearButtonMode="while-editing"
                />
                <View style={l.between}>
                  <Hit
                    style={[
                      l.oval,
                      { backgroundColor: c.field, borderWidth: 0, paddingHorizontal: 16 },
                    ]}
                    label="Filters"
                    onPress={() => {
                      Keyboard.dismiss();
                      setOpen(true);
                    }}
                  >
                    <View style={l.row}>
                      <Icon name="filter" size={18} />
                      <T kind="nav" style={{ flexShrink: 1 }}>
                        {active || 'All disciplines'}
                      </T>
                    </View>
                  </Hit>
                  {active || text ? (
                    <Button
                      mode="text"
                      label="Clear"
                      onPress={() => {
                        setText('');
                        apply({});
                      }}
                    />
                  ) : null}
                </View>
                {!term && !active ? (
                  <View style={[l.wrap, { gap: 8 }]}>
                    {['Posters', 'Furniture', 'Textiles'].map((category) => (
                      <Button
                        key={category}
                        compact
                        mode="line"
                        label={category}
                        onPress={() => apply({ category })}
                      />
                    ))}
                  </View>
                ) : null}
                {live ? <Live key={term} live={museum} /> : null}
              </>
            )}
            <Line />
            <Kicker>Forme catalogue</Kicker>
            {term.length === 1 ? <T>Enter at least two characters.</T> : <Fetch state={results} />}
            {saved.isError && online ? (
              <ErrorState message="Favourites unavailable." retry={() => saved.refetch()} />
            ) : null}
          </View>
        }
        ListEmptyComponent={
          results.data && !results.error ? (
            <EmptyState title="No designs found">
              {maker
                ? 'No published work by this creator yet.'
                : 'Clear filters or try a shorter title, a creator or a material.'}
            </EmptyState>
          ) : !online && !results.data ? (
            <T>Reconnect to load these results.</T>
          ) : undefined
        }
        renderItem={({ item }) => {
          const Item = grid ? ObjectTile : ObjectIndexRow;
          return <Item design={item} action={<FavouriteButton design={item} />} />;
        }}
        ListFooterComponent={
          results.hasNextPage ? (
            <Button
              label={results.isFetchNextPageError ? 'Retry next page' : 'Load more designs'}
              disabled={!online || results.isRefetching}
              busy={results.isFetchingNextPage}
              onPress={() => void results.fetchNextPage()}
            />
          ) : undefined
        }
      />
      {open ? <FilterSheet value={filters} onApply={apply} close={() => setOpen(false)} /> : null}
    </SafeAreaView>
  );
}
