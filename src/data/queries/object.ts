import type { Design } from '@/data/adapters/cleveland';
import type { Issue } from '@/data/repositories/catalogue';
import { useMuseumObject, queries } from './public';
import { useDesign } from './catalogue';
export function useObject(id: string) {
  const live = id.startsWith('cma-');
  const museum = useMuseumObject(live ? id.slice(4) : '');
  const canonical = useDesign(live ? '' : id);
  return live ? museum : canonical;
}
// A reader may lose connectivity after a search or while reading an issue.
// Render the already validated public document while the detail query refreshes.
export function documentInMemory(id: string): Design | undefined {
  if (id.startsWith('cma-')) {
    for (const [, rows] of queries.getQueriesData<Design[]>({ queryKey: ['live'] })) {
      const found = rows?.find((d) => d.sources[0].externalId === id.slice(4));
      if (found) return found;
    }
    return;
  }
  const issue = queries
    .getQueryData<Issue[]>(['issues'])
    ?.flatMap((i) => i.pairs.flatMap((p) => [p.first, p.second]))
    .find((d) => d.id === id);
  if (issue) return issue;
  for (const [, result] of queries.getQueriesData<{ pages: { document: Design }[][] }>({
    queryKey: ['index'],
  })) {
    const found = result?.pages.flat().find((r) => r.document.id === id);
    if (found) return found.document;
  }
  for (const [, rows] of queries.getQueriesData<{ document: Design }[]>({
    queryKey: ['related'],
  })) {
    const found = rows?.find((r) => r.document.id === id);
    if (found) return found.document;
  }
}
