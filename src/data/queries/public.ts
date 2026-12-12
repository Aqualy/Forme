import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {
  QueryCache,
  QueryClient,
  hashKey,
  useQuery,
  onlineManager,
  focusManager,
} from '@tanstack/react-query';
import { SQLiteStorage } from 'expo-sqlite/kv-store';
import { designSchema, uuid } from '../adapters/cleveland';
import { getMuseum, searchMuseum } from '../repositories/cleveland';
import type { ZodType } from 'zod';

export const queries = new QueryClient({
  queryCache: new QueryCache({
    // A paginated refresh can fail halfway through. Persist only complete, successful results.
    onSuccess(data, { queryKey }) {
      if (queryKey[0] === 'index') void keep(queryKey, data);
    },
  }),
  defaultOptions: {
    queries: { retry: false, staleTime: 5 * 60_000, refetchOnReconnect: 'always' },
    mutations: { retry: false, networkMode: 'always' },
  },
});
onlineManager.setEventListener((update) =>
  NetInfo.addEventListener((state) =>
    update(state.isConnected !== false && state.isInternetReachable !== false),
  ),
);
export function useLifecycle() {
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      focusManager.setFocused(s === 'active');
      if (s === 'active') void NetInfo.refresh();
    });
    return () => sub.remove();
  }, []);
}
export function useOnline() {
  const [online, set] = useState(onlineManager.isOnline());
  useEffect(() => onlineManager.subscribe(set), []);
  return online;
}
export function useDebounced<T>(value: T) {
  const [stable, set] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => set(value), 300);
    return () => clearTimeout(t);
  }, [value]);
  return stable;
}
const cache = new SQLiteStorage('public-v1.db');
export const day = 86400000;
export function seed<T>(key: readonly unknown[], schema: ZodType<T>) {
  const id = uuid(hashKey(key));
  try {
    const item = JSON.parse(cache.getItemSync(id) ?? 'null');
    if (item && Number.isFinite(item.at))
      return { initialData: schema.parse(item.data), initialDataUpdatedAt: item.at };
  } catch {
    /* Ignore incompatible public cache entries. */
  }
  return {};
}
export async function keep<T>(key: readonly unknown[], data: T) {
  try {
    await cache.setItemAsync(uuid(hashKey(key)), JSON.stringify({ data, at: Date.now() }));
  } catch {
    /* Public caching is optional. */
  }
  return data;
}
export function usePublic<T>(
  key: readonly unknown[],
  schema: ZodType<T>,
  fetcher: (signal: AbortSignal) => Promise<T>,
  staleTime = 300_000,
  enabled = true,
) {
  const online = useOnline();
  return useQuery({
    queryKey: key,
    queryFn: async ({ signal }) => keep(key, schema.parse(await fetcher(signal))),
    enabled: enabled && online,
    staleTime,
    ...(!queries.getQueryData(key) && enabled ? seed(key, schema) : {}),
  });
}
export function useMuseum(term: string, enabled = true) {
  return usePublic(
    ['live', term],
    designSchema.array(),
    (s) => searchMuseum(term, s),
    300_000,
    enabled && term.length >= 2,
  );
}
export function useMuseumObject(id: string) {
  return usePublic(['live-object', id], designSchema, (s) => getMuseum(id, s), day, !!id);
}
