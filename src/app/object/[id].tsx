import { useLocalSearchParams } from 'expo-router';
import { useMuseumObject } from '@/data/queries/public';
import { Page, Header, Hit, Icon, T } from '@/components/ui';
import { Gallery } from '@/components/catalogue/Image';
import { external, CreditLine, Details, byline } from '@/components/catalogue/Objects';
import { Fetch } from '@/components/ui/Fetch';
export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>(),
    query = useMuseumObject(id.replace(/^cma-/, '')),
    d = query.data;
  return (
    <Page refresh={() => query.refetch()} refreshing={query.isRefetching}>
      <Header
        back
        title="Live · Cleveland"
        right={
          d ? (
            <Hit label="View source" onPress={() => external(d.sources[0].sourceUrl)}>
              <Icon name="external" />
            </Hit>
          ) : null
        }
      />
      {d ? (
        <>
          <Gallery key={d.id} design={d} />
          <T kind="object">{d.title}</T>
          <T>{byline(d)}</T>
          <Details design={d} />
          <CreditLine design={d} />
        </>
      ) : null}
      <Fetch state={query} />
    </Page>
  );
}
