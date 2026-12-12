import {
  useState,
  type PropsWithChildren,
  type Ref,
  type ComponentRef,
  type ReactNode,
} from 'react';
import {
  AccessibilityInfo,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
  type TextProps,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { router } from 'expo-router';
import { layout as l, space, type, usePalette } from '@/theme';

export function T({
  kind = 'body',
  tone = 'ink',
  style,
  ...props
}: TextProps & { kind?: keyof typeof type; tone?: 'accent' | 'secondary' | 'ink' | 'paper' }) {
  const c = usePalette();
  return <Text {...props} style={[type[kind], { color: c[tone] }, style]} />;
}
const icons = {
  discover: { ios: 'book', android: 'auto_stories' },
  explore: { ios: 'magnifyingglass', android: 'search' },
  archive: { ios: 'tray', android: 'inventory_2' },
  saved: { ios: 'heart.fill', android: 'favorite' },
  save: { ios: 'heart', android: 'favorite_border' },
  next: { ios: 'arrow.right', android: 'arrow_forward' },
  back: { ios: 'arrow.left', android: 'arrow_back' },
  external: { ios: 'arrow.up.right', android: 'north_east' },
  settings: { ios: 'gearshape', android: 'settings' },
  grid: { ios: 'square.grid.2x2', android: 'grid_view' },
  list: { ios: 'list.bullet', android: 'view_list' },
  check: { ios: 'checkmark', android: 'check' },
  plus: { ios: 'plus', android: 'add' },
  close: { ios: 'xmark', android: 'close' },
  filter: { ios: 'slider.horizontal.3', android: 'tune' },
  share: { ios: 'square.and.arrow.up', android: 'share' },
  up: { ios: 'arrow.up', android: 'arrow_upward' },
  down: { ios: 'arrow.down', android: 'arrow_downward' },
  trash: { ios: 'trash', android: 'delete' },
  minus: { ios: 'minus', android: 'remove' },
  expand: { ios: 'arrow.up.left.and.arrow.down.right', android: 'open_in_full' },
  edit: { ios: 'pencil', android: 'edit' },
  sort: { ios: 'arrow.up.arrow.down', android: 'swap_vert' },
  calendar: { ios: 'calendar', android: 'calendar_today' },
} as const;
export type Glyph = keyof typeof icons;
export function Icon({ name, color, size = 22 }: { name: Glyph; color?: string; size?: number }) {
  const c = usePalette();
  return (
    <SymbolView
      name={icons[name]}
      size={size}
      tintColor={color ?? c.ink}
      style={{ width: size, height: size }}
    />
  );
}
type Action = {
  onPress: () => void;
  label: string;
  disabled?: boolean;
  busy?: boolean;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};
export function Hit({
  children,
  onPress,
  label,
  disabled,
  busy,
  selected,
  style,
  testID,
}: PropsWithChildren<Action>) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ busy, disabled: !!(disabled || busy), selected }}
      disabled={disabled || busy}
      onPress={onPress}
      style={({ pressed }) => [s.hit, style, { opacity: disabled ? 0.5 : pressed ? 0.55 : 1 }]}
    >
      {busy ? <ActivityIndicator color="#888880" /> : children}
    </Pressable>
  );
}
export function Button({
  label,
  icon,
  mode = 'line',
  compact,
  style,
  busy,
  accessibilityLabel,
  ...props
}: Action & {
  icon?: Glyph;
  mode?: 'solid' | 'line' | 'text' | 'danger';
  compact?: boolean;
  accessibilityLabel?: string;
}) {
  const c = usePalette(),
    solid = mode === 'solid' || (!!props.selected && mode !== 'text'),
    color = solid ? c.onSignal : mode === 'danger' || props.selected ? c.accent : c.ink;
  return (
    <Hit
      {...props}
      label={accessibilityLabel ?? label}
      busy={busy}
      style={[
        s.button,
        {
          backgroundColor: solid ? c.signal : 'transparent',
          borderColor: c.dark && solid ? c.signal : c.ink,
          borderWidth: mode === 'line' || solid ? StyleSheet.hairlineWidth * 2 : 0,
          borderRadius: 999,
          paddingHorizontal: mode === 'text' ? 0 : 20,
        },
        style,
      ]}
    >
      {props.selected || icon ? (
        <Icon name={props.selected ? 'check' : icon!} color={color} size={20} />
      ) : null}
      <T kind={compact ? 'nav' : 'label'} style={{ color, flexShrink: 1, textAlign: 'center' }}>
        {label}
      </T>
    </Hit>
  );
}
export function Line() {
  const c = usePalette();
  return <View style={[l.rule, { borderColor: c.rule }]} />;
}
export function Kicker({ children }: PropsWithChildren) {
  return (
    <T kind="index" tone="secondary">
      {children}
    </T>
  );
}
export function Header({
  title,
  right,
  back = false,
}: {
  title: string;
  right?: ReactNode;
  back?: boolean;
}) {
  const c = usePalette();
  return (
    <View style={l.between}>
      {back ? (
        <Hit
          label="Back"
          style={[l.oval, { borderColor: c.ink }]}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        >
          <Icon name="back" />
        </Hit>
      ) : null}
      <T
        accessibilityRole="header"
        kind={back ? 'label' : 'title'}
        style={[l.fill, back ? null : { textTransform: 'uppercase' }]}
      >
        {title}
      </T>
      {right}
    </View>
  );
}
export function Page({
  children,
  refresh,
  scrollRef,
  refreshing = false,
  tab = false,
  style,
}: PropsWithChildren<{
  refresh?: () => void;
  scrollRef?: Ref<ComponentRef<typeof ScrollView>>;
  refreshing?: boolean;
  tab?: boolean;
  style?: StyleProp<ViewStyle>;
}>) {
  const c = usePalette();
  return (
    <SafeAreaView
      style={[l.fill, { backgroundColor: c.paper }]}
      edges={tab ? ['top', 'left', 'right'] : ['top', 'left', 'right', 'bottom']}
    >
      <KeyboardAvoidingView style={l.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={[l.page, l.stack, { flexGrow: 1 }, style]}
          refreshControl={
            refresh ? (
              <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={c.ink} />
            ) : undefined
          }
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
export function Field({ label, style, ...props }: TextInputProps & { label: string }) {
  const c = usePalette(),
    [focused, set] = useState(false);
  return (
    <View style={l.group}>
      <T kind="meta">{label}</T>
      <TextInput
        {...props}
        accessibilityLabel={label}
        onFocus={() => set(true)}
        onBlur={() => set(false)}
        style={[
          type.body,
          s.input,
          {
            borderColor: c.ink,
            borderWidth: focused ? 2 : StyleSheet.hairlineWidth * 2,
            color: c.ink,
            minHeight: props.multiline ? 108 : 48,
          },
          style,
        ]}
        placeholderTextColor={c.secondary}
        selectionColor={c.accent}
      />
    </View>
  );
}
export function EmptyState({ title, children }: PropsWithChildren<{ title: string }>) {
  const c = usePalette();
  return (
    <View style={[l.box, s.empty, { borderColor: c.ink }]}>
      <T kind="object" style={s.centred}>
        {title}
      </T>
      <T kind="entry" style={s.centred}>
        {children}
      </T>
    </View>
  );
}
export function ErrorState({ message, retry }: { message: string; retry?: () => void }) {
  return (
    <View style={l.group}>
      <T accessibilityRole="alert" accessibilityLiveRegion="polite" tone="accent">
        {message}
      </T>
      {retry ? <Button label="Try again" onPress={retry} /> : null}
    </View>
  );
}
export function OfflineNotice({ time }: { time?: number }) {
  return (
    <T kind="meta" tone="accent" accessibilityLiveRegion="polite">
      Offline · Changes paused{time ? ' · ' + new Date(time).toLocaleString() : ''}
    </T>
  );
}
export function LoadingSkeleton({ title = 'Loading' }: { title?: string }) {
  const c = usePalette();
  return (
    <View accessible accessibilityLabel={title} style={l.group}>
      <View style={{ height: 132, backgroundColor: c.field }} />
      <View style={{ height: 16, width: '65%', backgroundColor: c.field }} />
      <ActivityIndicator color={c.secondary} />
    </View>
  );
}
export function announce(message: string) {
  AccessibilityInfo.announceForAccessibility(message);
}
const s = StyleSheet.create({
  hit: {
    minWidth: space.target,
    minHeight: space.target,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: { flexDirection: 'row', gap: 8, paddingVertical: 10 },
  input: { padding: 12, textAlignVertical: 'top' },
  empty: { paddingVertical: 28, marginVertical: 12 },
  centred: { textAlign: 'center' },
});
