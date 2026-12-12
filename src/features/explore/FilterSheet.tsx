import { useState } from 'react';
import { Modal, View } from 'react-native';
import { sources } from '@/data/adapters/cleveland';
import { Button, Field, Header, Page, T, Kicker, ErrorState } from '@/components/ui';
import { Fetch } from '@/components/ui/Fetch';
import { useFacets } from '@/data/queries/catalogue';
import type { Filters } from '@/data/repositories/catalogue';
import { layout as l } from '@/theme';
import { dateRange } from './filters';

export function FilterSheet({
  value,
  onApply,
  close,
}: {
  value: Filters;
  onApply: (f: Filters) => void;
  close: () => void;
}) {
  const facets = useFacets();
  const [category, choose] = useState(value.category),
    [museum, pick] = useState(value.museum);
  const [from, start] = useState(value.from_year?.toString() ?? ''),
    [to, end] = useState(value.to_year?.toString() ?? '');
  const dates = dateRange(from, to);
  return (
    <Modal presentationStyle="pageSheet" onRequestClose={close}>
      <Page>
        <Header title="Filters" right={<Button mode="text" label="Cancel" onPress={close} />} />
        <View style={l.row}>
          <View style={l.fill}>
            <Field
              label="From year"
              keyboardType="numbers-and-punctuation"
              value={from}
              onChangeText={start}
            />
          </View>
          <View style={l.fill}>
            <Field
              label="To year"
              keyboardType="numbers-and-punctuation"
              value={to}
              onChangeText={end}
            />
          </View>
        </View>
        {typeof dates === 'string' ? <ErrorState message={dates} /> : null}
        <Kicker>Discipline</Kicker>
        <View style={[l.wrap, { rowGap: 8 }]}>
          <Button
            compact
            label="All disciplines"
            selected={!category}
            onPress={() => choose(undefined)}
          />
          {[...new Set(facets.data?.map((x) => x.discipline))].map((d) => (
            <Button
              compact
              key={d}
              label={d}
              selected={category === d}
              onPress={() => choose(category === d ? undefined : d)}
            />
          ))}
        </View>
        <Kicker>Collection</Kicker>
        {[...new Set(facets.data?.map((x) => x.source))].map((s) => (
          <Button
            key={s}
            compact
            label={sources[s]}
            selected={museum === s}
            onPress={() => pick(museum === s ? undefined : s)}
          />
        ))}
        <T kind="meta" tone="secondary">
          Filters apply to the Forme catalogue. Clear them to search the live museum too.
        </T>
        <Fetch state={facets} />
        <Button
          mode="solid"
          label="Apply filters"
          disabled={typeof dates === 'string'}
          onPress={() => {
            if (typeof dates !== 'string') onApply({ category, museum, ...dates });
          }}
        />
        <Button mode="text" label="Clear filters" onPress={() => onApply({})} />
      </Page>
    </Modal>
  );
}
