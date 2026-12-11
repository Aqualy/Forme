import { Page, Header, EmptyState } from '@/components/ui';
export default function Explore() {
  return (
    <Page tab>
      <Header title="Explore" />
      <EmptyState title="No designs yet">
        The collection will appear here once it’s available.
      </EmptyState>
    </Page>
  );
}
