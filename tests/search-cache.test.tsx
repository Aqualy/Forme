import { type PropsWithChildren } from 'react';
import { renderHook, waitFor, act } from '@testing-library/react-native';
import { QueryClientProvider, onlineManager } from '@tanstack/react-query';
import { queries } from '@/data/queries/public';
import { useResults } from '@/data/queries/catalogue';
import { uuid, cleveland } from '@/data/adapters/cleveland';
import { supabase } from '@/lib/supabase';

jest.mock('@/features/auth/Session', () => ({}));
jest.mock('@/lib/supabase', () => ({ supabase: { rpc: jest.fn() } }));
jest.mock('@react-native-community/netinfo', () => ({ addEventListener: () => () => {} }));
const mockDisk = new Map<string, string>();
jest.mock('expo-sqlite/kv-store', () => ({
  SQLiteStorage: class {
    getItemSync(key: string) {
      return mockDisk.get(key);
    }
    async setItemAsync(key: string, value: string) {
      mockDisk.set(key, value);
    }
  },
}));
const wrapper = ({ children }: PropsWithChildren) => (
  <QueryClientProvider client={queries}>{children}</QueryClientProvider>
);
afterEach(() => {
  queries.clear();
  onlineManager.setOnline(true);
  mockDisk.clear();
  jest.clearAllMocks();
});
it('restores both pages offline after a failed second-page refresh without persisting private data', async () => {
  const poster = cleveland({
    id: 143846,
    title: 'Poster for the Lembrée Gallery',
    accession_number: '1968.257',
    type: 'Print',
    share_license_status: 'CC0',
    images: { web: { url: 'https://openaccess-cdn.clevelandart.org/1968.257/1968.257_web.jpg' } },
  })!;
  const rows = Array.from({ length: 25 }, (_, i) => ({
    document: { ...poster, id: uuid(String(i)) },
    score: 80,
  }));
  let broken = false;
  (supabase.rpc as jest.Mock).mockImplementation((_, args) => ({
    abortSignal: async () =>
      args.after_id
        ? broken
          ? { error: Error('Unavailable') }
          : { data: rows.slice(24) }
        : { data: rows.slice(0, 24) },
  }));
  const first = await renderHook(
    () => useResults('poster', { museum: 'cleveland', category: 'Posters' }),
    { wrapper },
  );
  await waitFor(() => expect(first.result.current.hasNextPage).toBe(true));
  await act(async () => {
    await first.result.current.fetchNextPage();
  });
  await waitFor(() => expect(first.result.current.data?.pages).toHaveLength(2));
  expect(first.result.current.isError).toBe(false);
  broken = true;
  await act(async () => {
    await first.result.current.refetch();
  });
  await waitFor(() => expect(first.result.current.isError).toBe(true));
  await queries.fetchQuery({
    queryKey: ['private', 'account', 'saved'],
    queryFn: async () => ['private marker'],
  });
  expect(mockDisk.size).toBe(1);
  await first.unmount();
  queries.clear();
  onlineManager.setOnline(false);
  const restored = await renderHook(
    () => useResults('poster', { category: 'Posters', museum: 'cleveland' }),
    { wrapper },
  );
  expect(restored.result.current.data?.pages.flat()).toEqual(rows);
  expect(restored.result.current.data?.pageParams).toEqual([
    undefined,
    { after_rank: 80, after_id: rows[23].document.id },
  ]);
  expect(supabase.rpc).toHaveBeenCalledTimes(4);
  await restored.unmount();
});
