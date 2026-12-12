import { useQuery, useMutation, useQueryClient, onlineManager } from '@tanstack/react-query';
import { useSession } from '@/features/auth/Session';
import { personal, changeSettings, type Settings } from '../repositories/personal';
import { useOnline } from './public';
import { AccessibilityInfo, Alert } from 'react-native';
import * as Haptics from 'expo-haptics';

type Kind = keyof typeof personal;
type Data<K extends Kind> = Awaited<ReturnType<(typeof personal)[K]>>;
export const userKey = (user: string, kind?: Kind) =>
  kind ? ['private', user, kind] : ['private', user];
export function usePersonal<K extends Kind>(kind: K, enabled = true) {
  const { session } = useSession(),
    online = useOnline();
  return useQuery<Data<K>>({
    queryKey: userKey(session?.user.id ?? '', kind),
    enabled: enabled && !!session && online,
    queryFn: ({ signal }) => personal[kind](signal) as Promise<Data<K>>,
    staleTime: 45_000,
    gcTime: Infinity,
  });
}
export function useAction<Input, Output>(
  fn: (input: Input) => Promise<Output>,
  invalidate: Kind[],
  success: string,
  failed = 'Could not save your changes. Try again.',
  silent = false,
) {
  const qc = useQueryClient(),
    { session } = useSession(),
    user = session?.user.id ?? '';
  return useMutation({
    mutationFn: async (value: Input) => {
      if (!user || !onlineManager.isOnline()) throw Error('Offline');
      return fn(value);
    },
    onSuccess: async () => {
      if (success) {
        AccessibilityInfo.announceForAccessibility(success);
        if (qc.getQueryData<Data<'settings'>>(userKey(user, 'settings'))?.haptics !== false)
          void Haptics.selectionAsync().catch(() => {});
      }
      await Promise.all(
        invalidate.map((k) =>
          qc.invalidateQueries({ queryKey: userKey(user, k), refetchType: 'active' }),
        ),
      );
    },
    onError: () => {
      if (silent) return;
      AccessibilityInfo.announceForAccessibility(failed);
      Alert.alert('Change not confirmed', failed);
    },
  });
}
export function usePreferences() {
  const { session } = useSession(),
    qc = useQueryClient(),
    id = session?.user.id ?? '';
  const state = usePersonal('settings');
  const update = useAction(
    async (patch: Settings) => {
      const result = await changeSettings(id, patch);
      qc.setQueryData(userKey(id, 'settings'), result);
      return result;
    },
    [],
    '',
    'Your previous settings are still active.',
  );
  return { state, update };
}
