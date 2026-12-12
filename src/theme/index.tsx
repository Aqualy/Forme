import { createContext, useContext, type PropsWithChildren } from 'react';
import { Platform, StyleSheet, useColorScheme } from 'react-native';
import { useFonts } from 'expo-font';
import { SpaceGrotesk_300Light } from '@expo-google-fonts/space-grotesk/300Light';
import { SpaceGrotesk_400Regular } from '@expo-google-fonts/space-grotesk/400Regular';
import { SpaceGrotesk_500Medium } from '@expo-google-fonts/space-grotesk/500Medium';
import { SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk/700Bold';
import { SourceSerif4_400Regular } from '@expo-google-fonts/source-serif-4/400Regular';

const light = {
  paper: '#FFFFFF',
  ink: '#111111',
  secondary: '#5C5C5C',
  signal: '#F3F04F',
  // Yellow cannot carry text on white. Emphasis in light appearance is ink.
  accent: '#111111',
  rule: '#111111',
  white: '#FFFFFF',
  field: '#F0F0F0',
  onSignal: '#111111',
  dark: false,
};
const dark = {
  ...light,
  ink: light.paper,
  paper: light.ink,
  secondary: '#BDBDBD',
  rule: '#8C8C8C',
  accent: light.signal,
  field: '#262626',
  dark: true,
};
const Theme = createContext(light);
export type Appearance = 'system' | 'light' | 'dark';
export function ThemeProvider({ choice, children }: PropsWithChildren<{ choice: Appearance }>) {
  const system = useColorScheme();
  return (
    <Theme.Provider value={(choice === 'system' ? system : choice) === 'dark' ? dark : light}>
      {children}
    </Theme.Provider>
  );
}
export const usePalette = () => useContext(Theme);
export function useTypefaces() {
  return useFonts({
    SpaceGrotesk_300Light,
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_700Bold,
    SourceSerif4_400Regular,
  });
}
const sans = 'SpaceGrotesk_400Regular',
  thin = 'SpaceGrotesk_300Light',
  medium = 'SpaceGrotesk_500Medium',
  bold = 'SpaceGrotesk_700Bold',
  // System typewriter faces, so no extra font ships for metadata.
  mono = Platform.select({ ios: 'Courier New', default: 'monospace' }),
  serif = 'SourceSerif4_400Regular';
function face(fontFamily: string, fontSize: number, lineHeight: number, letterSpacing = 0) {
  return { fontFamily, fontSize, lineHeight, letterSpacing, includeFontPadding: false };
}
export const type = StyleSheet.create({
  issue: face(thin, 40, 44, -1.2),
  question: face(serif, 24, 31, -0.2),
  title: face(bold, 24, 30, -0.4),
  object: face(thin, 30, 34, -0.8),
  body: face(sans, 17, 25, -0.2),
  observation: face(serif, 19, 28),
  entry: face(serif, 17, 22),
  nav: face(sans, 14, 18),
  meta: face(mono, 13, 18, -0.2),
  index: face(mono, 13, 16),
  label: face(sans, 17, 23, -0.25),
  wordmark: face(medium, 34, 38, -2.45),
});
export const space = { page: 20, gutter: 12, unit: 4, target: 48 };
export const duration = { image: 180, slide: 220, press: 140 };
export const layout = StyleSheet.create({
  fill: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  wrap: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', columnGap: 12 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  page: { paddingHorizontal: space.page, paddingTop: 8, paddingBottom: 36 },
  stack: { gap: 16 },
  group: { gap: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  rule: { borderBottomWidth: StyleSheet.hairlineWidth },
  box: { borderWidth: StyleSheet.hairlineWidth, padding: 20, gap: 12, alignItems: 'center' },
  oval: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 999, minWidth: 60 },
});
