import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { useReducedMotion } from 'react-native-reanimated';
import { T } from '@/components/ui';
import { ObjectImage } from '@/components/catalogue/Image';
import { byline } from '@/components/catalogue/byline';
import { useDesign, usePublished } from '@/data/queries/catalogue';
import { layout as l } from '@/theme';
import { pace, shuffled } from './cycle';

export function Showcase({ height }: { height: number }) {
  const ids = usePublished().data,
    reduce = useReducedMotion();
  const order = useMemo(() => shuffled(ids ?? []), [ids]),
    [at, step] = useState(0);
  const id = (offset: number) => (order.length ? order[(at + offset) % order.length] : '');
  const current = useDesign(id(0)).data,
    next = useDesign(id(1));
  const upcoming = next.data?.media[0],
    waiting = !next.data && !next.isError;
  useEffect(() => {
    if (upcoming) void Image.prefetch(upcoming.thumbnailUrl ?? upcoming.imageUrl);
  }, [upcoming]);
  // Advance only once the next record is known, so the picture never blanks between two works.
  useEffect(() => {
    if (reduce || order.length < 2 || waiting) return;
    const timer = setTimeout(() => step((n) => n + 1), pace);
    return () => clearTimeout(timer);
  }, [at, reduce, order.length, waiting]);
  if (!current)
    return (
      <View style={l.group}>
        <Image
          source={require('../../../assets/fruit-store.jpg')}
          accessible
          accessibilityLabel="Fruit Store, colourful WPA poster"
          style={{ width: '100%', height }}
          contentFit="contain"
        />
        <T kind="meta" tone="secondary">
          Fruit Store · NYC Federal Art Project · Public domain
        </T>
      </View>
    );
  const media = current.media[0];
  return (
    <View style={l.group}>
      <ObjectImage design={current} height={height} />
      <T kind="meta" tone="secondary" numberOfLines={3}>
        {[current.title, byline(current), media.credit, media.rights].filter(Boolean).join(' · ')}
      </T>
    </View>
  );
}
