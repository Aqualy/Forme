import { useState } from 'react';
import { Image } from 'expo-image';
import { View, Modal, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  useReducedMotion,
  useSharedValue,
  useAnimatedStyle,
  clamp,
} from 'react-native-reanimated';
import { Button, Hit, Icon, T } from '@/components/ui';
import { usePalette, layout as l, duration } from '@/theme';
import { trusted, type Design } from '@/data/adapters/cleveland';

export function ObjectImage({
  design,
  large = false,
  height = 180,
  index = 0,
}: {
  design: Design;
  large?: boolean;
  height?: number;
  index?: number;
}) {
  const c = usePalette(),
    reduce = useReducedMotion(),
    m = design.media[index] ?? design.media[0];
  const [failed, setFailed] = useState(''),
    [attempt, retry] = useState(0);
  const uri = large ? m.imageUrl : (m.thumbnailUrl ?? m.imageUrl);
  if (!trusted(uri) || failed === uri)
    return (
      <View style={[s.error, { backgroundColor: c.field, minHeight: height }]}>
        <T kind="meta" numberOfLines={2}>
          {design.title}
        </T>
        <Button
          label="Retry image"
          compact
          mode="text"
          onPress={() => {
            setFailed('');
            retry((a) => a + 1);
          }}
        />
      </View>
    );
  return (
    <Image
      key={attempt}
      recyclingKey={m.id}
      accessible
      accessibilityLabel={m.altText}
      style={{ width: '100%', height, backgroundColor: c.field }}
      source={{ uri }}
      cachePolicy="memory-disk"
      contentFit="contain"
      transition={reduce ? 0 : duration.image}
      onError={() => setFailed(uri)}
    />
  );
}
export function Gallery({ design }: { design: Design }) {
  const [open, setOpen] = useState(false),
    [i, set] = useState(0);
  const { height, width } = useWindowDimensions(),
    c = usePalette(),
    m = design.media[i] ?? design.media[0];
  const h = Math.min(
    height * 0.52,
    Math.max(210, ((width - 40) * (m.height ?? 1)) / (m.width ?? 1)),
  );
  const scale = useSharedValue(1),
    start = useSharedValue(1),
    x = useSharedValue(0),
    y = useSharedValue(0),
    sx = useSharedValue(0),
    sy = useSharedValue(0);
  const pinch = Gesture.Pinch()
    .onStart(() => {
      start.value = scale.value;
    })
    .onUpdate((e) => {
      scale.value = clamp(start.value * e.scale, 1, 5);
      if (scale.value === 1) {
        x.value = 0;
        y.value = 0;
      }
    });
  const pan = Gesture.Pan()
    .onStart(() => {
      sx.value = x.value;
      sy.value = y.value;
    })
    .onUpdate((e) => {
      const a = (width * (scale.value - 1)) / 2,
        b = height * 0.35 * (scale.value - 1);
      x.value = clamp(sx.value + e.translationX, -a, a);
      y.value = clamp(sy.value + e.translationY, -b, b);
    });
  const transform = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { translateY: y.value }, { scale: scale.value }],
  }));
  function zoom(delta: number) {
    scale.set(clamp(scale.get() + delta, 1, 5));
    x.set(0);
    y.set(0);
  }
  return (
    <View style={l.group}>
      <ObjectImage design={design} large height={h} index={i} />
      <View style={l.between}>
        <T kind="meta" tone="secondary">
          {i + 1} / {design.media.length}
        </T>
        {design.media.length > 1 ? (
          <Button
            mode="text"
            label="Next view"
            compact
            onPress={() => set((i + 1) % design.media.length)}
          />
        ) : null}
        <Button
          icon="expand"
          mode="text"
          compact
          label="Look closer"
          onPress={() => setOpen(true)}
        />
      </View>
      <Modal visible={open} onRequestClose={() => setOpen(false)}>
        <GestureHandlerRootView style={l.fill}>
          <SafeAreaView style={[l.fill, { backgroundColor: c.paper }]}>
            <View style={[l.between, { paddingHorizontal: 20 }]}>
              <T kind="nav" style={l.fill}>
                {design.title}
              </T>
              <Hit
                label="Close"
                onPress={() => {
                  zoom(-5);
                  setOpen(false);
                }}
              >
                <Icon name="close" />
              </Hit>
            </View>
            <GestureDetector gesture={Gesture.Simultaneous(pinch, pan)}>
              <View collapsable={false} style={s.zoom}>
                <Animated.View style={[{ width: '100%' }, transform]}>
                  <ObjectImage design={design} large index={i} height={height * 0.68} />
                </Animated.View>
              </View>
            </GestureDetector>
            <View style={s.controls}>
              <Hit label="Zoom out" onPress={() => zoom(-1)}>
                <Icon name="minus" />
              </Hit>
              <Button label="Reset" mode="text" onPress={() => zoom(-5)} />
              <Hit label="Zoom in" onPress={() => zoom(1)}>
                <Icon name="plus" />
              </Hit>
            </View>
          </SafeAreaView>
        </GestureHandlerRootView>
      </Modal>
    </View>
  );
}
const s = StyleSheet.create({
  error: { alignItems: 'center', justifyContent: 'center', padding: 8 },
  controls: { flexDirection: 'row', justifyContent: 'space-evenly', paddingVertical: 12 },
  zoom: { flex: 1, overflow: 'hidden', justifyContent: 'center' },
});
