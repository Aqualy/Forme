import { Page, Header, EmptyState, Button } from '@/components/ui';
import { router } from 'expo-router';
export default function Archive() {
  return (
    <Page tab>
      <Header
        title="Archive"
        right={
          <Button
            compact
            mode="text"
            label="Settings"
            icon="settings"
            onPress={() => router.push('/settings')}
          />
        }
      />
      <EmptyState title="What caught your eye?">
        Touch the heart beside a design to keep it here.
      </EmptyState>
      <Button label="Discover a pair" onPress={() => router.navigate('/')} />
    </Page>
  );
}
