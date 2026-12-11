import { useState } from 'react';
import { Page, Header, Kicker, Field, EmptyState } from '@/components/ui';
import { Fetch } from '@/components/ui/Fetch';
import { ObjectIndexRow } from '@/components/catalogue/Objects';
import { useDebounced, useMuseum } from '@/data/queries/public';
export default function Explore() {
  const [search, setSearch] = useState('poster'),
    term = useDebounced(search.trim()),
    results = useMuseum(term);
  return (
    <Page tab refresh={() => results.refetch()} refreshing={results.isRefetching}>
      <Header title="Explore" />
      <Field
        label="Search designs"
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
        returnKeyType="search"
      />
      <Kicker>Live · Cleveland Museum of Art</Kicker>
      {term.length < 2 ? (
        <EmptyState title="Search the museum">Enter two or more letters.</EmptyState>
      ) : (
        <>
          <Fetch state={results} />
          {results.data?.map((design) => (
            <ObjectIndexRow key={design.id} live design={design} />
          ))}
          {results.data?.length === 0 ? (
            <EmptyState title="No designs found">Try poster, furniture or teapot.</EmptyState>
          ) : null}
        </>
      )}
    </Page>
  );
}
