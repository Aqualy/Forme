import { useIsMutating, useMutation, useQueryClient } from '@tanstack/react-query';
import { Alert, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSession } from '@/features/auth/Session';
import { usePersonal, userKey } from '@/data/queries/personal';
import { useOnline } from '@/data/queries/public';
import { setSaved, type Saved } from '@/data/repositories/personal';
import type { Design } from '@/data/adapters/cleveland';
import { announce, Button, Hit, Icon } from '@/components/ui';
import { usePalette } from '@/theme';

export function FavouriteButton({ design, full = false }: { design: Design; full?: boolean }) {
  const c = usePalette(),
    qc = useQueryClient(),
    online = useOnline(),
    { session } = useSession(),
    saved = usePersonal('saved'),
    prefs = usePersonal('settings');
  const key = userKey(session?.user.id ?? '', 'saved'),
    mutationKey = [...key, design.id];
  const on = !!saved.data?.some((s) => s.design_id === design.id),
    busy = useIsMutating({ mutationKey }) > 0;
  const action = useMutation({
    mutationKey,
    mutationFn: () => setSaved(design, !on),
    onSuccess: (row) => {
      qc.setQueryData<Saved[]>(key, (old = []) =>
        row
          ? [row, ...old.filter((s) => s.design_id !== row.design_id)]
          : old.filter((s) => s.design_id !== design.id),
      );
      announce(row ? 'Saved to your archive' : 'Removed from saved designs');
      if (prefs.data?.haptics !== false) void Haptics.selectionAsync().catch(() => {});
      void qc.invalidateQueries({ queryKey: userKey(session?.user.id ?? '', 'taste') });
    },
    onError: () => {
      announce('Save not confirmed');
      Alert.alert(
        'Change not confirmed',
        'Your last confirmed archive is still visible. Refresh or try again.',
      );
      void saved.refetch();
    },
  });
  const disabled = !online || !saved.data;
  const props = { busy, disabled, onPress: () => action.mutate() };
  return full ? (
    <Button
      {...props}
      style={{ flex: 1 }}
      label={on ? 'Saved' : 'Save'}
      icon={on ? 'saved' : 'save'}
      mode={on ? 'solid' : 'line'}
    />
  ) : (
    <Hit {...props} selected={on} label={(on ? 'Remove from saved · ' : 'Save · ') + design.title}>
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: on ? c.signal : 'transparent',
        }}
      >
        <Icon name={on ? 'saved' : 'save'} color={on ? c.onSignal : c.ink} size={22} />
      </View>
    </Hit>
  );
}
