import { Alert, View } from 'react-native';
import { Button, ErrorState, Line, T } from '@/components/ui';
import { Stars } from '@/components/catalogue/RatingInput';
import { useAction, usePersonal } from '@/data/queries/personal';
import { useOnline } from '@/data/queries/public';
import { remove, type Entry } from '@/data/repositories/personal';
import { layout as l } from '@/theme';
import { currentRating, dayLabel, newestFirst } from './diary';

export function useDeleteEntry() {
  const action = useAction(
    (id: string) => remove('encounters', id),
    ['encounters', 'taste'],
    'Entry deleted',
    'The entry was not deleted. Try again.',
  );
  return {
    busy: action.isPending,
    ask(entry: Entry) {
      Alert.alert(
        'Delete this entry?',
        'Your ' + dayLabel(entry.encountered_on) + ' encounter will be removed from your diary.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: () => action.mutate(entry.id) },
        ],
      );
    },
  };
}
export function EntryBody({ entry }: { entry: Entry }) {
  return (
    <View style={l.group}>
      <T kind="meta" tone="secondary">
        {dayLabel(entry.encountered_on)} · {entry.encounter_type}
      </T>
      <Stars rating={entry.rating} />
      {entry.observation ? <T kind="observation">{entry.observation}</T> : null}
      {entry.qualities.length ? <T kind="nav">{entry.qualities.join(' · ')}</T> : null}
    </View>
  );
}
export function EntryActions({
  entry,
  edit,
  title,
}: {
  entry: Entry;
  edit: (entry: Entry) => void;
  title: string;
}) {
  const online = useOnline(),
    erase = useDeleteEntry();
  const on = dayLabel(entry.encountered_on);
  return (
    <View style={[l.row, { gap: 20 }]}>
      <Button
        compact
        mode="text"
        icon="edit"
        label="Edit"
        accessibilityLabel={'Edit entry · ' + title + ' · ' + on}
        disabled={!online}
        onPress={() => edit(entry)}
      />
      <Button
        compact
        mode="text"
        icon="trash"
        label="Delete"
        accessibilityLabel={'Delete entry · ' + title + ' · ' + on}
        disabled={!online}
        busy={erase.busy}
        onPress={() => erase.ask(entry)}
      />
    </View>
  );
}
export function Encounters({
  designId,
  title,
  edit,
}: {
  designId: string;
  title: string;
  edit: (entry: Entry) => void;
}) {
  const diary = usePersonal('encounters'),
    online = useOnline();
  const mine = newestFirst(diary.data?.filter((e) => e.design_id === designId) ?? []),
    rating = currentRating(mine);
  return (
    <View style={l.group}>
      <Line />
      <View style={l.between}>
        <T kind="object" accessibilityRole="header" style={l.fill}>
          Your encounters
        </T>
        <Stars rating={rating} size={18} />
      </View>
      {online && diary.isError ? (
        <ErrorState message="Your diary could not be loaded." retry={() => diary.refetch()} />
      ) : null}
      {diary.data && mine.length === 0 ? (
        <T tone="secondary">Nothing logged yet. Use Log to remember what caught your eye.</T>
      ) : null}
      {!diary.data && !diary.isError ? (
        <T kind="meta" tone="secondary">
          {online ? 'Loading your diary…' : 'Reconnect to see your diary.'}
        </T>
      ) : null}
      {mine.map((entry, i) => (
        <View key={entry.id} style={l.group}>
          {i ? <Line /> : null}
          <EntryBody entry={entry} />
          <EntryActions entry={entry} edit={edit} title={title} />
        </View>
      ))}
    </View>
  );
}
