import 'react-native-url-polyfill/auto';
import { QueryClientProvider } from '@tanstack/react-query';
import { queries, useLifecycle } from '@/data/queries/public';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useReducedMotion } from 'react-native-reanimated';
import { ThemeProvider, usePalette, useTypefaces, layout } from '@/theme';
import Launch from '@/components/Launch';
import { SessionProvider, useSession } from '@/features/auth/Session';
import { usePersonal } from '@/data/queries/personal';
import type { PropsWithChildren } from 'react';
function Routes() {
  const { session, ready, reset } = useSession();
  const signed = !!session && !reset;
  useLifecycle();
  const c = usePalette(),
    reduce = useReducedMotion();
  const [loaded, error] = useTypefaces();
  if (!ready || (!loaded && !error)) return <Launch />;
  return (
    <>
      <StatusBar style={c.dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: c.paper },
          animation: reduce ? 'none' : 'default',
        }}
      >
        <Stack.Protected guard={signed}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="object/[id]" />
          <Stack.Screen name="creator/[id]" />
          <Stack.Screen name="issue/[id]" />
          <Stack.Screen name="collection/[id]" />
          <Stack.Screen name="pairing/[id]" />
          <Stack.Screen name="settings/index" />
        </Stack.Protected>
        <Stack.Protected guard={!signed}>
          <Stack.Screen name="(auth)/welcome" />
        </Stack.Protected>
      </Stack>
    </>
  );
}
function Themed({ children }: PropsWithChildren) {
  const theme = usePersonal('settings').data?.theme;
  return (
    <ThemeProvider choice={theme === 'light' || theme === 'dark' ? theme : 'system'}>
      {children}
    </ThemeProvider>
  );
}
export default function Root() {
  return (
    <GestureHandlerRootView style={layout.fill}>
      <QueryClientProvider client={queries}>
        <SessionProvider>
          <Themed>
            <Routes />
          </Themed>
        </SessionProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
