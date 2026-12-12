import { useInfiniteQuery, useQueries, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { useSession } from '@/features/auth/Session';
import { designSchema } from '../adapters/cleveland';
import {
  byIds,
  designById,
  facets,
  facetSchema,
  issueSchema,
  publishedIssues,
  publishedIds,
  related,
  relationSchema,
  search,
  resultSchema,
  batchSize,
  type Filters,
  type Cursor,
} from '../repositories/catalogue';
import { day, usePublic, useOnline, seed, queries, keep } from './public';

export const useIssues = () => usePublic(['issues'], issueSchema.array(), publishedIssues);
export const usePublished = () => usePublic(['published'], z.uuid().array(), publishedIds, day);
export const useFacets = () => usePublic(['facets'], facetSchema.array(), facets, day);
export const useDesign = (id: string) =>
  usePublic(['design', id], designSchema, (s) => designById(id, s), day, !!id);
export const useRelated = (id?: string) =>
  usePublic(['related', id], relationSchema.array(), (s) => related(id!, s), day, !!id);
// Related designs for several saved objects at once, sharing the cache of the single-object hook.
export function useRelatedMany(ids: string[]) {
  const online = useOnline();
  return useQueries({
    queries: ids.map((id) => ({
      queryKey: ['related', id],
      queryFn: async ({ signal }: { signal: AbortSignal }) =>
        keep(['related', id], relationSchema.array().parse(await related(id, signal))),
      enabled: online,
      staleTime: day,
    })),
  });
}
export function useDesigns(ids: string[]) {
  // Keep archive membership in account-scoped memory. Only public single records may be persisted.
  const unique = [...new Set(ids)].sort(),
    online = useOnline(),
    { session } = useSession();
  return useQuery({
    queryKey: ['private', session?.user.id, 'group', unique],
    enabled: !!session && online && unique.length > 0,
    staleTime: day,
    gcTime: Infinity,
    queryFn: async ({ signal }) => {
      const designs = await byIds(unique, signal);
      for (const d of designs) queries.setQueryData(['design', d.id], d);
      return designs;
    },
  });
}
const stored = z
  .object({
    pages: resultSchema.array().max(batchSize).array().min(1),
    pageParams: z.array(z.object({ after_id: z.uuid(), after_rank: z.number().int() }).nullish()),
  })
  .refine(
    ({ pages, pageParams }) =>
      pages.length === pageParams.length &&
      pageParams.every((cursor, i) => {
        if (i === 0) return cursor == null;
        const last = pages[i - 1].at(-1);
        return !!last && cursor?.after_id === last.document.id && cursor.after_rank === last.score;
      }),
  );
export function useResults(term: string, filters: Filters, enabled = true) {
  const online = useOnline(),
    key = ['index', term, filters] as const;
  const initial = !queries.getQueryData(key) && enabled ? seed(key, stored) : {};
  const query = useInfiniteQuery({
    queryKey: key,
    initialPageParam: undefined as Cursor,
    enabled: enabled && online && term.length !== 1,
    queryFn: ({ pageParam, signal }) => search(term, filters, pageParam, signal),
    getNextPageParam: (page) => {
      const end = page.at(-1);
      return page.length === batchSize && end
        ? { after_id: end.document.id, after_rank: end.score }
        : undefined;
    },
    ...(initial.initialData
      ? {
          initialData: {
            pages: initial.initialData.pages,
            pageParams: initial.initialData.pageParams.map((c) => c ?? undefined),
          },
          initialDataUpdatedAt: initial.initialDataUpdatedAt,
        }
      : {}),
  });
  return query;
}
