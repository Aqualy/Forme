import { router } from 'expo-router';
import type { Issue } from '@/data/repositories/catalogue';
export function openIssue(issue: Issue, position?: number) {
  router.push({
    pathname: '/issue/[id]',
    params: { id: issue.id, ...(position === undefined ? {} : { pair: String(position) }) },
  });
}
