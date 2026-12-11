import 'react-native-url-polyfill/auto';
import { QueryClientProvider } from '@tanstack/react-query';
import { queries, useLifecycle } from '@/data/queries/public';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useReducedMotion } from 'react-native-reanimated';
import { ThemeProvider, usePalette, useTypefaces, layout } from '@/theme';
import Launch from '@/components/Launch';
function Routes() {
  useLifecycle();
  const c = usePalette(),
    reduce = useReducedMotion();
  const [loaded, error] = useTypefaces();
  if (!loaded && !error) return <Launch />;
  return (
    <>
      <StatusBar style={c.dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: c.paper },
          animation: reduce ? 'none' : 'default',
        }}
      />
    </>
  );
}
export default function Root() {
  return (
    <GestureHandlerRootView style={layout.fill}>
      <ThemeProvider choice="system">
        <QueryClientProvider client={queries}>
          <Routes />
        </QueryClientProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
