import { useLocalSearchParams } from 'expo-router';
import { Reader } from '@/features/discover/Reader';
export default function IssueRoute() {
  const { id, pair } = useLocalSearchParams<{ id: string; pair?: string }>();
  return <Reader issueId={id} start={pair && /^[012]$/.test(pair) ? Number(pair) : undefined} />;
}
