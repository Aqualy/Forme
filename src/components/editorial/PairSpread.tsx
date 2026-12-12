import type { ReactNode } from 'react';
import { View, useWindowDimensions, StyleSheet } from 'react-native';
import type { Design } from '@/data/adapters/cleveland';
import { ObjectImage } from '@/components/catalogue/Image';
import { openObject } from '@/components/catalogue/Objects';
import { Hit, T } from '@/components/ui';
import { layout as l, space } from '@/theme';
import { numberLabel } from '@/features/discover/progress';

type Props = { first: Design; second: Design; start?: number; action?: (d: Design) => ReactNode };
export function PairSpread({ first, second, start = 1, action }: Props) {
  const { width, height, fontScale } = useWindowDimensions();
  const wide = fontScale > 1.3 || width < 350;
  return (
    <View style={l.group}>
      {[first, second].map((d, i) => {
        const w = wide ? 1 : i === 0 ? 0.86 : 0.73;
        const image = d.media[0],
          ratio = (image.width ?? 1.5) / (image.height ?? 1);
        const maxHeight = Math.max(152, Math.min(290, height * (i === 0 ? 0.23 : 0.2)));
        const imageHeight = Math.round(Math.min(maxHeight, ((width - 2 * space.page) * w) / ratio));
        const caption = [d.title, d.dateLabel].filter(Boolean).join(', ');
        return (
          <View
            key={d.id}
            style={[i === 0 ? s.left : s.right, { width: (w * 100 + '%') as `${number}%` }]}
          >
            <Hit label={'Open ' + caption} style={s.frame} onPress={() => openObject(d)}>
              <ObjectImage design={d} height={imageHeight} />
            </Hit>
            <View style={l.between}>
              <Hit label={caption} onPress={() => openObject(d)} style={[l.row, l.fill, s.start]}>
                <T kind="index" tone="accent">
                  {numberLabel(start + i)}
                </T>
                <T style={l.fill} kind="nav" numberOfLines={3}>
                  {caption}
                </T>
              </Hit>
              {action?.(d)}
            </View>
          </View>
        );
      })}
    </View>
  );
}
const s = StyleSheet.create({
  left: { alignSelf: 'flex-start' },
  right: { alignSelf: 'flex-end' },
  frame: { alignItems: 'stretch' },
  start: { justifyContent: 'flex-start' },
});
