import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { useOnline } from '@/data/queries/public';
import { useObject, documentInMemory } from '@/data/queries/object';
import { useIssues, useRelated } from '@/data/queries/catalogue';
import { usePersonal } from '@/data/queries/personal';
import {
  Page,
  Header,
  Hit,
  Icon,
  T,
  EmptyState,
  ErrorState,
  Kicker,
  Line,
  Button,
} from '@/components/ui';
import { Gallery } from '@/components/catalogue/Image';
import { external, CreditLine, Details, ObjectIndexRow } from '@/components/catalogue/Objects';
import { FavouriteButton } from '@/components/catalogue/FavouriteButton';
import { Fetch } from '@/components/ui/Fetch';
import { layout as l } from '@/theme';
import { openIssue } from '@/features/discover/navigation';
import { numberLabel } from '@/features/discover/progress';
import { EncounterEditor } from '@/features/encounters/EncounterEditor';
import { Encounters } from '@/features/encounters/Encounters';
import type { Entry } from '@/data/repositories/personal';

export function Detail({ id }: { id: string }) {
  const query = useObject(id),
    online = useOnline(),
    d = query.data ?? documentInMemory(id);
  const related = useRelated(d?.id),
    issues = useIssues(),
    saved = usePersonal('saved'),
    diary = usePersonal('encounters');
  const [logging, log] = useState<Entry | 'new' | null>(null);
  const editorial = issues.data?.flatMap((issue) =>
    issue.pairs
      .filter((p) => p.first.id === d?.id || p.second.id === d?.id)
      .map((pair) => ({ pair, issue })),
  );
  const refresh = () => {
    if (!online) return;
    void query.refetch();
    void issues.refetch();
    void saved.refetch();
    void diary.refetch();
    if (d) void related.refetch();
  };
  return (
    <Page refresh={online ? refresh : undefined} refreshing={query.isRefetching}>
      <Header
        back
        title={id.startsWith('cma-') ? 'Live · Cleveland' : (d?.discipline ?? 'Design')}
        right={
          d ? (
            <Hit label="View source" onPress={() => external(d.sources[0].sourceUrl)}>
              <Icon name="external" />
            </Hit>
          ) : null
        }
      />
      {!online || query.error || !d ? <Fetch state={query} /> : null}
      {d ? (
        <>
          <Gallery key={d.id} design={d} />
          <View style={l.group}>
            <T kind="object" accessibilityRole="header">
              {d.title}
            </T>
            {d.originalTitle && d.originalTitle !== d.title ? (
              <T kind="meta" tone="secondary">
                {d.originalTitle}
              </T>
            ) : null}
            {d.creators.map((p) => (
              <Hit
                key={p.id + p.role}
                label={'More by ' + p.name + ' · ' + p.role}
                style={l.between}
                onPress={() =>
                  router.push({ pathname: '/creator/[id]', params: { id: p.id, name: p.name } })
                }
              >
                <T style={l.fill}>
                  {p.name} · {p.role}
                </T>
                <Icon name="next" />
              </Hit>
            ))}
            {d.dateLabel ? <T>{d.dateLabel}</T> : null}
          </View>
          <View style={l.row}>
            <FavouriteButton design={d} full />
            <Button
              style={l.fill}
              icon="plus"
              label="Log"
              disabled={!online || !saved.data}
              onPress={() => log('new')}
            />
          </View>
          {online && saved.isError ? (
            <ErrorState message="Favourites unavailable." retry={() => saved.refetch()} />
          ) : null}
          <Details design={d} />
          <Encounters designId={d.id} title={d.title} edit={log} />
          {editorial?.length ? (
            <>
              <Line />
              <Kicker>In the issues</Kicker>
              {editorial.map(({ issue, pair }) => (
                <Hit
                  label={'Read ' + issue.title + ' · ' + pair.title}
                  key={pair.id}
                  style={[l.group, { alignItems: 'stretch' }]}
                  onPress={() => openIssue(issue, pair.position)}
                >
                  <View style={l.between}>
                    <T kind="label" style={l.fill}>
                      {numberLabel(issue.number)} · {issue.title} / {pair.title}
                    </T>
                    <Icon name="next" />
                  </View>
                  <T kind="observation">{pair.question}</T>
                </Hit>
              ))}
            </>
          ) : null}
          {online && issues.isError ? (
            <ErrorState message="Editorial pairs unavailable." retry={() => issues.refetch()} />
          ) : null}
          <CreditLine design={d} />
          <Line />
          <T kind="object">Related designs</T>
          {online && (related.isLoading || related.isError) ? <Fetch state={related} /> : null}
          {related.data?.map(({ document, reason }) => (
            <View key={document.id} style={l.group}>
              <T kind="meta" tone="accent">
                {reason}
              </T>
              <ObjectIndexRow design={document} />
            </View>
          ))}
          {related.data?.length === 0 ? (
            <T kind="meta" tone="secondary">
              No connections in the catalogue yet.
            </T>
          ) : null}
          {online && !query.error ? <Fetch state={query} /> : null}
        </>
      ) : !online ? (
        <EmptyState title="Object unavailable">Reconnect to load its record.</EmptyState>
      ) : null}
      {d && logging ? (
        <EncounterEditor
          design={d}
          entry={logging === 'new' ? undefined : logging}
          close={() => log(null)}
        />
      ) : null}
    </Page>
  );
}
