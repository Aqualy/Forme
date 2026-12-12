import { useEffect, useRef } from 'react';
import { router, useSegments } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { useSession } from '@/features/auth/Session';
import { useAction, usePersonal, userKey } from '@/data/queries/personal';
import { changeSettings } from '@/data/repositories/personal';

export const tabNames = ['index', 'explore', 'archive'] as const;
export type TabName = (typeof tabNames)[number];
// Decide what a tab change means for the stored preference. Restoring happens once per launch.
export function lastTabStep(restored: boolean, stored: string | undefined, tab: TabName) {
  const saved = tabNames.find((t) => t === stored) ?? 'index';
  if (!restored && saved !== tab && tab === 'index') return { open: saved };
  return saved === tab ? {} : { write: tab };
}
export function useLastTab() {
  const segments = useSegments() as string[],
    tab =
      segments[0] === '(tabs)' ? tabNames.find((t) => t === (segments[1] ?? 'index')) : undefined;
  const { session } = useSession(),
    id = session?.user.id ?? '',
    qc = useQueryClient();
  const settings = usePersonal('settings'),
    restored = useRef(false),
    attempted = useRef('');
  const { mutate } = useAction(
    async (last_tab: TabName) => {
      qc.setQueryData(userKey(id, 'settings'), await changeSettings(id, { last_tab }));
    },
    [],
    '',
    '',
    true,
  );
  const loaded = settings.isSuccess,
    stored = settings.data?.last_tab;
  useEffect(() => {
    if (!loaded || !tab) return;
    const step = lastTabStep(restored.current, stored, tab);
    restored.current = true;
    if (step.open) router.navigate(step.open === 'explore' ? '/explore' : '/archive');
    else if (step.write && attempted.current !== step.write) {
      attempted.current = step.write;
      mutate(step.write, { onSettled: () => (attempted.current = '') });
    }
  }, [loaded, stored, tab, mutate]);
}
