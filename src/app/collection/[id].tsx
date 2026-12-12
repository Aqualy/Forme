import { useLocalSearchParams } from 'expo-router';
import { Collection } from '@/features/archive/Collection';
export default function CollectionRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Collection key={id} id={id} />;
}
