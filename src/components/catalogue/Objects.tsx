import { Linking, View, Alert, Pressable } from 'react-native';
import { router } from 'expo-router';
import { type Design, sources } from '@/data/adapters/cleveland';
import { Hit, T, Line, Button, Icon } from '@/components/ui';
import { layout as l, usePalette } from '@/theme';
import { ObjectImage } from './Image';
import type { ReactNode } from 'react';
import { byline } from './byline';
export { byline };
export function openObject(d: Design, live = false) {
  router.push({
    pathname: '/object/[id]',
    params: { id: live ? 'cma-' + d.sources[0].externalId : d.id },
  });
}
export function ObjectCaption({ design, small = false }: { design: Design; small?: boolean }) {
  const meta = byline(design) ? (
    <T kind="meta" tone="secondary" numberOfLines={2}>
      {byline(design)}
    </T>
  ) : null;
  // The index row reads like a programme listing: typewriter facts above, a centred serif title.
  if (!small)
    return (
      <View style={{ flex: 1, alignSelf: 'stretch', gap: 4 }}>
        {meta}
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <T kind="entry" numberOfLines={3} style={{ textAlign: 'center' }}>
            {design.title}
          </T>
        </View>
      </View>
    );
  return (
    <View style={{ gap: 3, flexShrink: 1 }}>
      <T kind="entry" numberOfLines={3}>
        {design.title}
      </T>
      {meta}
    </View>
  );
}
type Props = { design: Design; live?: boolean; action?: ReactNode; onOpen?: () => void };
export function ObjectIndexRow({ design, live, action, onOpen }: Props) {
  return (
    <>
      <View style={l.row}>
        <Hit
          label={[design.title, byline(design)].join(', ')}
          style={[l.row, l.fill, { justifyContent: 'flex-start', alignItems: 'stretch' }]}
          onPress={onOpen ?? (() => openObject(design, live))}
        >
          <View style={{ width: '42%' }}>
            <ObjectImage design={design} height={104} />
          </View>
          <ObjectCaption design={design} />
        </Hit>
        {action ?? <Icon name="next" />}
      </View>
      <Line />
    </>
  );
}
export function ObjectTile({ design, live, action, onOpen }: Props) {
  const open = onOpen ?? (() => openObject(design, live));
  return (
    <View style={{ width: '48%', gap: 8 }}>
      <Hit
        label={[design.title, byline(design)].join(', ')}
        onPress={open}
        style={{ alignItems: 'stretch' }}
      >
        <ObjectImage design={design} />
      </Hit>
      <View style={[l.row, { alignItems: 'flex-start', gap: 4 }]}>
        <Pressable accessible={false} onPress={open} style={l.fill}>
          <ObjectCaption design={design} small />
        </Pressable>
        {action}
      </View>
    </View>
  );
}
export async function external(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('Could not open this link', 'Check your browser and try again.');
  }
}
export function CreditLine({ design: d }: { design: Design }) {
  const c = usePalette();
  return (
    <View style={l.group}>
      <Line />
      <T kind="label">Source & image rights</T>
      {d.sources.map((r) => (
        <View key={r.sourceUrl}>
          <T>{sources[r.source]}</T>
          <T kind="meta" tone="secondary">
            {r.accessionNumber ?? r.externalId} · Retrieved {r.retrievedAt.slice(0, 10)}
          </T>
          <Button
            label="Original record"
            mode="text"
            compact
            icon="external"
            onPress={() => external(r.sourceUrl)}
          />
        </View>
      ))}
      {d.media.map((m, i) => (
        <View key={m.id}>
          <T kind="meta">
            {d.media.length > 1 ? 'View ' + (i + 1) + ' · ' : ''}
            {m.credit}
          </T>
          <Hit
            style={{ alignItems: 'flex-start' }}
            label={'Image rights · ' + m.rights}
            onPress={() => external(m.rightsUrl)}
          >
            <T kind="nav" style={{ color: c.accent }}>
              {m.rights} ↗
            </T>
          </Hit>
        </View>
      ))}
    </View>
  );
}
export function Details({ design: d }: { design: Design }) {
  return (
    <View style={l.group}>
      {d.description ? <T>{d.description}</T> : null}
      {Object.entries({
        Discipline: d.discipline,
        Type: d.objectType,
        Material: d.materials.join(', '),
        Technique: d.technique,
        Dimensions: d.dimensions,
        Origin: d.place,
      }).map(([k, v]) =>
        v ? (
          <View key={k} style={{ gap: 4 }}>
            <Line />
            <T kind="meta" tone="secondary">
              {k}
            </T>
            <T>{v}</T>
          </View>
        ) : null,
      )}
    </View>
  );
}
