import { useEffect, useState, useRef, type ComponentRef } from 'react';
import { PanResponder, View, type ScrollView } from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';
import { router } from 'expo-router';
import { layout as l, duration, usePalette } from '@/theme';
import {
  Button,
  Hit,
  Icon,
  Header,
  Kicker,
  T,
  Page,
  Line,
  EmptyState,
  ErrorState,
  OfflineNotice,
  LoadingSkeleton,
  announce,
} from '@/components/ui';
import { Fetch } from '@/components/ui/Fetch';
import { PairSpread } from '@/components/editorial/PairSpread';
import { IssueProgress } from '@/components/editorial/IssueProgress';
import { FavouriteButton } from '@/components/catalogue/FavouriteButton';
import { useIssues } from '@/data/queries/catalogue';
import { useAction, usePersonal } from '@/data/queries/personal';
import { useOnline } from '@/data/queries/public';
import { updateProgress } from '@/data/repositories/personal';
import { openIssue } from './navigation';
import type { Pair } from '@/data/repositories/catalogue';
import { advance, complete, numberLabel, resume } from './progress';
import { useNextImages } from './prefetch';

function Observation({ pair }: { pair: Pair }) {
  const [show, set] = useState(false);
  return (
    <View style={l.group}>
      <T kind="question">{pair.question}</T>
      <Hit
        label={show ? 'Hide the connection' : 'Read the connection'}
        selected={show}
        onPress={() => set(!show)}
        style={l.between}
      >
        <T kind="label" style={l.fill}>
          {show ? 'Hide the connection' : 'Read the connection'}
        </T>
        <Icon name={show ? 'minus' : 'plus'} />
      </Hit>
      {show ? (
        <View style={[l.group, { paddingBottom: 12 }]}>
          <Kicker>Forme observation</Kicker>
          <T kind="observation">{pair.commentary}</T>
        </View>
      ) : null}
    </View>
  );
}
type Selection = { id: string; position: number; finished?: boolean };
export function Reader({ issueId, start }: { issueId?: string; start?: number }) {
  const issues = useIssues(),
    progress = usePersonal('progress'),
    saved = usePersonal('saved'),
    online = useOnline();
  const list = issues.data ?? [],
    byIssue = (id: string) => progress.data?.find((x) => x.issue_id === id);
  const [selection, select] = useState<Selection | undefined>(),
    scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const chosen = issueId ?? selection?.id;
  const issue = chosen
    ? list.find((i) => i.id === chosen)
    : (list.find((i) => !complete(byIssue(i.id))) ?? list[0]);
  const current = issue ? byIssue(issue.id) : undefined;
  const position = selection?.position ?? start ?? resume(current),
    pair = issue?.pairs[position];
  const completed = complete(current),
    next = advance(current, position);
  const reduce = useReducedMotion(),
    c = usePalette();
  useEffect(() => {
    if (selection) scroll.current?.scrollTo({ y: 0, animated: !reduce });
  }, [selection, reduce]);
  const cloud = online && !!progress.data;
  const nextIssue = list.find((i) => i.id !== issue?.id && !complete(byIssue(i.id)));
  useNextImages(issue?.pairs[completed ? position + 1 : next.done ? 3 : next.position]);
  const progressWrite = useAction(
    ({ id, at, done }: { id: string; at: number; done?: number }) => updateProgress(id, at, done),
    ['progress'],
    '',
    'Reading position could not be saved. Try again.',
  );
  const busy = progressWrite.isPending;
  function go(at: number, finish = false) {
    if (!issue || busy || at < 0 || at > 2) return;
    const end = finish && (completed ? position === 2 : next.done);
    const move = () => {
      select({ id: issue.id, position: at, finished: end });
      announce(end ? 'Issue complete' : issue.pairs[at].title);
    };
    if (!cloud) {
      if (!end) move();
      return;
    }
    progressWrite.mutate(
      { id: issue.id, at, done: finish ? position : undefined },
      { onSuccess: move },
    );
  }
  function forward() {
    if (!cloud) {
      if (position < 2) go(position + 1);
      return;
    }
    go(completed ? Math.min(position + 1, 2) : next.position, true);
  }
  const swipe = PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_, s) =>
      Math.abs(s.dx) > 20 && Math.abs(s.dy) < Math.abs(s.dx) * 0.45,
    onPanResponderRelease: (_, s) => {
      if (s.dx < -60) forward();
      else if (s.dx > 60) go(position - 1);
    },
  });
  const refresh = () => {
    if (online) {
      void issues.refetch();
      void progress.refetch();
      void saved.refetch();
    }
  };
  const waiting = online && !progress.data && progress.isFetching;
  const finishLabel = completed ? position === 2 : next.done;
  return (
    <Page
      tab={!issueId}
      scrollRef={scroll}
      refresh={online ? refresh : undefined}
      refreshing={issues.isRefetching}
      style={{ gap: 12 }}
    >
      {issueId ? (
        <Header
          title="Discover"
          back
          right={
            issue && <IssueProgress position={position} completed={current?.completed ?? []} />
          }
        />
      ) : (
        <View style={l.between}>
          <T kind="wordmark" accessibilityRole="header">
            forme
          </T>
          {issue ? (
            <IssueProgress position={position} completed={current?.completed ?? []} />
          ) : null}
        </View>
      )}
      <Line />
      {!online ? <OfflineNotice time={issues.dataUpdatedAt} /> : null}
      {online && progress.isError ? (
        <ErrorState
          message="Reading position unavailable. You can still browse."
          retry={() => progress.refetch()}
        />
      ) : null}
      {online && saved.isError ? (
        <ErrorState message="Saved designs could not be refreshed." retry={() => saved.refetch()} />
      ) : null}
      {waiting || (!issues.data && issues.isFetching) ? (
        <LoadingSkeleton title="Loading issues" />
      ) : !issue || !pair ? (
        issues.data || !online ? (
          <EmptyState title="Issue unavailable">
            {online
              ? 'There are no pairs to show. Pull to refresh.'
              : 'Reconnect to load this issue.'}
          </EmptyState>
        ) : null
      ) : (
        <>
          <View style={l.group}>
            <View style={l.between}>
              <Kicker>Issue {numberLabel(issue.number)}</Kicker>
              <T kind="nav" style={{ flexShrink: 1 }}>
                {pair.title}
              </T>
            </View>
            <T kind="issue" accessibilityRole="header">
              {issue.title}
            </T>
          </View>
          {selection?.finished ? (
            <View style={l.stack}>
              <Kicker>All three pairs read</Kicker>
              <T kind="question">What stayed with you?</T>
              {issue.pairs.map((p, i) => (
                <Hit
                  key={p.id}
                  style={l.between}
                  label={'Revisit ' + p.title}
                  onPress={() => go(i)}
                >
                  <T kind="index" tone="accent">
                    {numberLabel(i + 1)}
                  </T>
                  <T style={l.fill} kind="label">
                    {p.title}
                  </T>
                  <Icon name="next" />
                </Hit>
              ))}
              {nextIssue ? (
                <Button
                  label={'Next issue · ' + nextIssue.title}
                  mode="solid"
                  onPress={() => openIssue(nextIssue)}
                />
              ) : (
                <Button
                  label="Explore the catalogue"
                  mode="solid"
                  onPress={() => router.navigate('/explore')}
                />
              )}
            </View>
          ) : (
            <Animated.View
              key={pair.id}
              style={l.group}
              entering={reduce ? undefined : FadeIn.duration(duration.image)}
            >
              <View {...swipe.panHandlers}>
                <PairSpread
                  first={pair.first}
                  second={pair.second}
                  start={position * 2 + 1}
                  action={(d) => <FavouriteButton design={d} />}
                />
              </View>
              <Observation pair={pair} />
              <Line />
              <View style={l.between}>
                {position > 0 ? (
                  <Hit label="Previous pair" disabled={busy} onPress={() => go(position - 1)}>
                    <Icon name="back" />
                  </Hit>
                ) : null}
                <Button
                  style={l.fill}
                  label={cloud && finishLabel ? 'Finish issue' : 'Next pair'}
                  icon="next"
                  mode="solid"
                  busy={busy}
                  disabled={!cloud && position === 2}
                  onPress={forward}
                />
              </View>
              {!cloud ? (
                <T kind="meta" tone="secondary">
                  Reading progress is paused.
                </T>
              ) : null}
            </Animated.View>
          )}
          <View style={[l.group, { marginTop: 20 }]}>
            <Kicker>All issues</Kicker>
            {list.map((i) => {
              const done = byIssue(i.id)?.completed.length;
              return (
                <View key={i.id}>
                  <Line />
                  <Hit
                    style={[l.row, { justifyContent: 'flex-start' }]}
                    label={'Open issue ' + i.title}
                    onPress={() => (i.id === issueId ? go(resume(byIssue(i.id))) : openIssue(i))}
                  >
                    <T kind="index" tone="accent">
                      {numberLabel(i.number)}
                    </T>
                    <T style={l.fill} kind="label">
                      {i.title}
                    </T>
                    {done === 3 ? (
                      <Icon name="check" color={c.accent} />
                    ) : done ? (
                      <T kind="meta">{done} / 3</T>
                    ) : null}
                    <Icon name="next" size={18} />
                  </Hit>
                </View>
              );
            })}
            <Line />
          </View>
        </>
      )}
      {online && (!issues.isLoading || issues.error) ? <Fetch state={issues} /> : null}
    </Page>
  );
}
