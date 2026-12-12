import { View } from 'react-native';
import { ErrorState, Kicker, Line, T } from '@/components/ui';
import { ObjectIndexRow } from '@/components/catalogue/Objects';
import { FavouriteButton } from '@/components/catalogue/FavouriteButton';
import { useDesigns, useRelatedMany } from '@/data/queries/catalogue';
import { usePersonal } from '@/data/queries/personal';
import { useOnline } from '@/data/queries/public';
import { layout as l, usePalette } from '@/theme';
import { recommend, tasteSections, tasteThreshold } from './insight';

export function Taste() {
  const online = useOnline(),
    c = usePalette();
  const diary = usePersonal('encounters'),
    saved = usePersonal('saved');
  const logged = diary.data?.length ?? 0,
    ready = logged >= tasteThreshold;
  const taste = usePersonal('taste', ready);
  const recent = (saved.data ?? []).slice(0, 3).map((s) => s.design_id);
  const origins = useDesigns(recent),
    related = useRelatedMany(recent);
  const suggestions = recommend(
    recent.flatMap((id, i) => {
      const origin = origins.data?.find((d) => d.id === id),
        found = related[i]?.data;
      return origin && found ? [{ title: origin.title, related: found }] : [];
    }),
    (saved.data ?? []).map((s) => s.design_id),
  );
  const sections = tasteSections(taste.data ?? []);
  const waiting = related.some((r) => r.isLoading) || origins.isLoading;
  return (
    <View style={l.stack}>
      {online && diary.isError ? (
        <ErrorState message="Your diary could not be loaded." retry={() => diary.refetch()} />
      ) : null}
      {diary.data && !ready ? (
        <View style={l.group}>
          <T kind="object">Your taste takes shape after five encounters</T>
          <T tone="secondary">
            {logged} of {tasteThreshold} logged. Each rating and quality you record adds to a
            summary of what you return to. Nothing here is estimated.
          </T>
          <View
            accessible
            accessibilityLabel={logged + ' of ' + tasteThreshold + ' encounters logged'}
            style={[l.row, { gap: 4 }]}
          >
            {Array.from({ length: tasteThreshold }, (_, i) => (
              <View
                key={i}
                style={{ flex: 1, height: 5, backgroundColor: i < logged ? c.accent : c.field }}
              />
            ))}
          </View>
        </View>
      ) : null}
      {ready && online && taste.isError ? (
        <ErrorState message="Your summary could not be loaded." retry={() => taste.refetch()} />
      ) : null}
      {ready && !taste.data && taste.isFetching ? (
        <T kind="meta" tone="secondary">
          Counting your encounters…
        </T>
      ) : null}
      {sections.map((section) => (
        <View key={section.category} style={l.group}>
          <Kicker>{section.heading}</Kicker>
          {section.items.map((item) => (
            <View
              key={item.label}
              accessible
              accessibilityLabel={item.label + ', ' + item.total}
              style={{ gap: 4 }}
            >
              <View style={l.between}>
                <T style={l.fill}>
                  {section.category === 'Rating'
                    ? item.label.replace('.0', '') + ' stars'
                    : item.label}
                </T>
                <T kind="index">{item.total}</T>
              </View>
              <View style={{ height: 4, backgroundColor: c.field }}>
                <View
                  style={{
                    height: 4,
                    backgroundColor: c.accent,
                    width: (Math.round((item.total / section.max) * 100) + '%') as `${number}%`,
                  }}
                />
              </View>
            </View>
          ))}
        </View>
      ))}
      <Line />
      <T kind="object" accessibilityRole="header">
        From what you saved
      </T>
      {saved.data && recent.length === 0 ? (
        <T tone="secondary">Save a design and related discoveries will appear here.</T>
      ) : null}
      {online && (origins.isError || related.some((r) => r.isError)) ? (
        <ErrorState
          message="Some connections could not be loaded."
          retry={() => {
            void origins.refetch();
            for (const r of related) if (r.isError) void r.refetch();
          }}
        />
      ) : null}
      {recent.length && waiting ? (
        <T kind="meta" tone="secondary">
          Looking for connections…
        </T>
      ) : null}
      {recent.length && !waiting && suggestions.length === 0 && online ? (
        <T tone="secondary">No further connections in the catalogue yet.</T>
      ) : null}
      {!online && recent.length && suggestions.length === 0 ? (
        <T tone="secondary">Reconnect to see connections.</T>
      ) : null}
      {suggestions.map((s) => (
        <View key={s.document.id} style={l.group}>
          <T kind="meta" tone="accent">
            Because you saved {s.because} · {s.reason}
          </T>
          <ObjectIndexRow design={s.document} action={<FavouriteButton design={s.document} />} />
        </View>
      ))}
    </View>
  );
}
