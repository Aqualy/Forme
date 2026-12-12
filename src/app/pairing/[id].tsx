import { useLocalSearchParams } from 'expo-router';
import { Pairing } from '@/features/archive/Pairing';
export default function PairingRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Pairing key={id} id={id} />;
}
