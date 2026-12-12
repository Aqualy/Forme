import { useLocalSearchParams } from 'expo-router';
import { Detail } from '@/features/explore/Detail';
export default function ObjectRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Detail key={id} id={id} />;
}
