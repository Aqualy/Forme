import { useState } from 'react';
import { Alert, Modal, Platform, View } from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import {
  Button,
  Field,
  Header,
  Hit,
  Icon,
  Kicker,
  Line,
  OfflineNotice,
  Page,
  T,
} from '@/components/ui';
import { Fetch } from '@/components/ui/Fetch';
import { RatingInput } from '@/components/catalogue/RatingInput';
import { byline } from '@/components/catalogue/Objects';
import type { Design } from '@/data/adapters/cleveland';
import { useAction, usePersonal } from '@/data/queries/personal';
import { useOnline } from '@/data/queries/public';
import { saveEncounter, type Entry, type EncounterDraft } from '@/data/repositories/personal';
import { layout as l } from '@/theme';
import {
  dayLabel,
  draftOf,
  encounterTypes,
  fromDay,
  isoDay,
  maxNote,
  qualities,
  sameDraft,
  toggleQuality,
} from './diary';

type Props = { design: Design; entry?: Entry; close: () => void };
// Saving also writes the favourite state, so the editor waits until that state is known.
export function EncounterEditor(props: Props) {
  const saved = usePersonal('saved');
  if (saved.data)
    return (
      <Editor {...props} favourite={saved.data.some((s) => s.design_id === props.design.id)} />
    );
  return (
    <Modal presentationStyle="pageSheet" animationType="slide" onRequestClose={props.close}>
      <Page>
        <Header
          title={props.entry ? 'Edit entry' : 'Log'}
          right={<Button mode="text" label="Cancel" onPress={props.close} />}
        />
        <Fetch state={saved} />
      </Page>
    </Modal>
  );
}
function Editor({ design, entry, close, favourite }: Props & { favourite: boolean }) {
  const online = useOnline(),
    lists = usePersonal('lists');
  const [initial] = useState(() => draftOf(favourite, entry)),
    [draft, set] = useState<EncounterDraft>(initial);
  const change = (patch: Partial<EncounterDraft>) => set((d) => ({ ...d, ...patch }));
  const today = isoDay();
  const save = useAction(
    (d: EncounterDraft) => saveEncounter(design, { ...d, newList: d.newList?.trim() || undefined }),
    ['encounters', 'saved', 'lists', 'taste'],
    entry ? 'Entry updated' : 'Encounter logged',
    'Your entry was not saved. Nothing was lost. Try again.',
  );
  function leave() {
    if (save.isPending) return;
    if (sameDraft(draft, initial)) return close();
    Alert.alert('Discard this entry?', 'Your unsaved writing will be removed.', [
      { text: 'Keep writing', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: close },
    ]);
  }
  const pick = (date?: Date) => {
    if (date) change({ date: isoDay(date) > today ? today : isoDay(date) });
  };
  return (
    <Modal presentationStyle="pageSheet" animationType="slide" onRequestClose={leave}>
      <Page>
        <Header
          title={entry ? 'Edit entry' : 'Log'}
          right={<Button mode="text" label="Cancel" onPress={leave} />}
        />
        <View>
          <T kind="label" numberOfLines={2}>
            {design.title}
          </T>
          {byline(design) ? (
            <T kind="meta" tone="secondary" numberOfLines={1}>
              {byline(design)}
            </T>
          ) : null}
        </View>
        {!online ? <OfflineNotice /> : null}
        <Line />
        {Platform.OS === 'ios' ? (
          <View style={l.between}>
            <T kind="label">Encountered on</T>
            <DateTimePicker
              mode="date"
              display="compact"
              value={fromDay(draft.date)}
              maximumDate={fromDay(today)}
              onValueChange={(_, date) => pick(date)}
            />
          </View>
        ) : (
          <Hit
            style={l.between}
            label={'Encountered on ' + dayLabel(draft.date) + '. Change date'}
            onPress={() =>
              DateTimePickerAndroid.open({
                mode: 'date',
                value: fromDay(draft.date),
                maximumDate: fromDay(today),
                onValueChange: (_, date) => pick(date),
              })
            }
          >
            <T kind="label" style={l.fill}>
              {draft.date === today ? 'Today' : dayLabel(draft.date)}
            </T>
            <Icon name="calendar" />
          </Hit>
        )}
        <RatingInput value={draft.rating} onChange={(rating) => change({ rating })} />
        <Field
          label="What caught your eye?"
          placeholder="Write an observation…"
          multiline
          maxLength={maxNote}
          value={draft.observation}
          onChangeText={(observation) => change({ observation })}
        />
        {draft.observation.length > maxNote - 200 ? (
          <T kind="meta" tone="secondary">
            {maxNote - draft.observation.length} characters left
          </T>
        ) : null}
        <Kicker>What stood out · up to three</Kicker>
        <View style={[l.wrap, { rowGap: 8, columnGap: 8 }]}>
          {qualities.map((q) => (
            <Button
              compact
              key={q}
              label={q}
              selected={draft.qualities.includes(q)}
              disabled={draft.qualities.length === 3 && !draft.qualities.includes(q)}
              onPress={() => change({ qualities: toggleQuality(draft.qualities, q) })}
            />
          ))}
        </View>
        <Kicker>Encountered</Kicker>
        <View style={[l.wrap, { rowGap: 8, columnGap: 8 }]}>
          {encounterTypes.map((type) => (
            <Button
              compact
              key={type}
              label={type}
              selected={draft.type === type}
              onPress={() => change({ type })}
            />
          ))}
        </View>
        <Line />
        <Button
          label={draft.favourite ? 'In your saved designs' : 'Add to saved designs'}
          icon={draft.favourite ? 'saved' : 'save'}
          selected={draft.favourite}
          onPress={() => change({ favourite: !draft.favourite })}
        />
        <Kicker>Collection · optional</Kicker>
        {lists.data?.length ? (
          <View style={[l.wrap, { rowGap: 8, columnGap: 8 }]}>
            {lists.data.map((list) => (
              <Button
                compact
                key={list.id}
                label={list.title}
                selected={draft.collection === list.id}
                onPress={() =>
                  change({
                    collection: draft.collection === list.id ? undefined : list.id,
                    newList: undefined,
                  })
                }
              />
            ))}
          </View>
        ) : null}
        <Field
          label="New collection"
          placeholder="Name a new collection"
          maxLength={100}
          value={draft.newList ?? ''}
          onChangeText={(newList) =>
            change({ newList: newList || undefined, ...(newList ? { collection: undefined } : {}) })
          }
        />
        <Button
          mode="solid"
          label={entry ? 'Save changes' : 'Save to diary'}
          busy={save.isPending}
          disabled={!online}
          onPress={() => save.mutate(draft, { onSuccess: close })}
        />
      </Page>
    </Modal>
  );
}
