import { useLocalSearchParams } from 'expo-router';
import { Catalogue } from '@/features/explore/Catalogue';
export default function Creator() {
  const { id, name } = useLocalSearchParams<{ id: string; name?: string }>();
  return <Catalogue key={id} maker={id} name={name} />;
}
