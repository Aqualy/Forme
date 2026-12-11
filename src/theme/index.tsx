import { createContext, useContext, type PropsWithChildren } from 'react';
import { StyleSheet, useColorScheme } from 'react-native';
import { useFonts } from 'expo-font';
import { SpaceGrotesk_400Regular } from '@expo-google-fonts/space-grotesk/400Regular';
import { SpaceGrotesk_500Medium } from '@expo-google-fonts/space-grotesk/500Medium';
import { SourceSerif4_400Regular } from '@expo-google-fonts/source-serif-4/400Regular';
import { SourceSerif4_400Regular_Italic } from '@expo-google-fonts/source-serif-4/400Regular_Italic';

const light = {
  paper: '#F7F5EE',
  ink: '#171714',
  secondary: '#575650',
  signal: '#FF502B',
  accent: '#B42A10',
  rule: '#D6D3CA',
  white: '#FFFFFF',
  field: '#EDEBE4',
  dark: false,
};
const dark = {
  ...light,
  ink: light.paper,
  paper: light.ink,
  secondary: '#BCBBB4',
  rule: '#474741',
  accent: light.signal,
  field: '#262623',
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
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SourceSerif4_400Regular,
    SourceSerif4_400Regular_Italic,
  });
}
const sans = 'SpaceGrotesk_400Regular',
  medium = 'SpaceGrotesk_500Medium',
  serif = 'SourceSerif4_400Regular',
  italic = 'SourceSerif4_400Regular_Italic';
function face(fontFamily: string, fontSize: number, lineHeight: number, letterSpacing = 0) {
  return { fontFamily, fontSize, lineHeight, letterSpacing, includeFontPadding: false };
}
export const type = StyleSheet.create({
  issue: face(serif, 44, 46, -1.7),
  question: face(italic, 30, 35, -0.65),
  title: face(medium, 32, 36, -1.4),
  object: face(medium, 26, 30, -0.85),
  body: face(sans, 17, 25, -0.2),
  observation: face(serif, 19, 28),
  nav: face(medium, 14, 18),
  meta: face(sans, 14, 20),
  index: face(medium, 13, 16, 0.6),
  label: face(medium, 17, 23, -0.25),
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
});
