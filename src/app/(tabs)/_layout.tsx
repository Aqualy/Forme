import { Tabs } from 'expo-router/js-tabs';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { type, usePalette } from '@/theme';
import { Icon } from '@/components/ui';
import { useLastTab } from '@/features/archive/lastTab';
const tabs = [
  ['index', 'Discover', 'discover'],
  ['explore', 'Explore', 'explore'],
  ['archive', 'Archive', 'archive'],
] as const;
export default function Navigation() {
  const c = usePalette(),
    { fontScale } = useWindowDimensions(),
    insets = useSafeAreaInsets();
  useLastTab();
  return (
    <Tabs
      backBehavior="history"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.accent,
        tabBarInactiveTintColor: c.secondary,
        tabBarStyle: {
          height: 46 + 18 * fontScale + insets.bottom,
          paddingTop: 6,
          backgroundColor: c.paper,
          borderTopColor: c.rule,
          borderTopWidth: StyleSheet.hairlineWidth,
          elevation: 0,
        },
        tabBarLabelStyle: type.nav,
        tabBarAllowFontScaling: true,
        tabBarHideOnKeyboard: true,
        sceneStyle: { backgroundColor: c.paper },
      }}
    >
      {tabs.map(([name, title, icon]) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ focused }) => (
              <Icon name={icon} color={focused ? c.accent : c.secondary} size={focused ? 25 : 21} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
