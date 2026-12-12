import { useEffect } from 'react';
import { Image } from 'expo-image';
import type { Pair } from '@/data/repositories/catalogue';
import { useOnline } from '@/data/queries/public';
export function useNextImages(pair?: Pair) {
  const online = useOnline();
  useEffect(() => {
    if (!online || !pair) return;
    const urls = [pair.first, pair.second].map(
      (d) => d.media[0].thumbnailUrl ?? d.media[0].imageUrl,
    );
    void Image.prefetch(urls, 'memory-disk').catch(() => {});
  }, [online, pair]);
}
