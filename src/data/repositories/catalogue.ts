import { z } from 'zod';
import { supabase } from '@/lib/supabase';
import {
  designSchema,
  disciplines,
  type Design,
  sources,
  type Source,
} from '../adapters/cleveland';
import { RequestError } from './network';

export const pairSchema = z.object({
  id: z.uuid(),
  position: z.number(),
  question: z.string(),
  commentary: z.string(),
  title: z.string(),
  first: designSchema,
  second: designSchema,
});
export const issueSchema = z.object({
  id: z.uuid(),
  number: z.number(),
  title: z.string(),
  pairs: pairSchema.array().length(3),
});
export type Issue = z.infer<typeof issueSchema>;
export type Pair = z.infer<typeof pairSchema>;
export const facetSchema = z.object({
  discipline: z.enum(disciplines),
  source: z.enum(Object.keys(sources) as Source[]),
});
export type Filters = {
  category?: string;
  museum?: string;
  from_year?: number;
  to_year?: number;
  maker?: string;
};
export type Cursor = { after_id: string; after_rank: number } | undefined;
export const resultSchema = z.object({ document: designSchema, score: z.number() });
export const relationSchema = resultSchema.extend({ reason: z.string() });
export const batchSize = 24;

export async function publishedIssues(signal: AbortSignal) {
  const { data, error } = await supabase
    .from('issues')
    .select('id,title,number,issue_pairs(id,title,position,first_id,second_id,commentary,question)')
    .order('number')
    .abortSignal(signal);
  if (error) throw error;
  const rows = data.filter((i) => i.issue_pairs.length === 3);
  const designs = await byIds(
    rows.flatMap((i) => i.issue_pairs.flatMap((p) => [p.first_id, p.second_id])),
    signal,
  );
  const index = new Map(designs.map((d) => [d.id, d]));
  return issueSchema.array().parse(
    rows
      .map((i) => ({
        ...i,
        pairs: i.issue_pairs
          .sort((a, b) => a.position - b.position)
          .map((p) => ({ ...p, first: index.get(p.first_id), second: index.get(p.second_id) })),
      }))
      .filter((i) => i.pairs.every((p) => p.first && p.second)),
  );
}
export async function publishedIds(signal: AbortSignal) {
  const { data, error } = await supabase
    .from('designs')
    .select('id')
    .eq('published', true)
    .abortSignal(signal);
  if (error) throw error;
  return data.map((d) => d.id);
}
export async function byIds(ids: string[], signal?: AbortSignal): Promise<Design[]> {
  const unique = [...new Set(ids)],
    out: Design[] = [];
  for (let i = 0; i < unique.length; i += 48) {
    const req = supabase
      .from('designs')
      .select('document')
      .in('id', unique.slice(i, i + 48));
    const { error, data } = await (signal ? req.abortSignal(signal) : req);
    if (error) throw error;
    for (const d of data) out.push(designSchema.parse(d.document));
  }
  return out;
}
export async function designById(id: string, signal: AbortSignal) {
  if (!z.uuid().safeParse(id).success) throw new RequestError(404);
  const [d] = await byIds([id], signal);
  if (d) return d;
  const { data, error } = await supabase
    .from('design_aliases')
    .select('design_id')
    .eq('id', id)
    .abortSignal(signal)
    .maybeSingle();
  if (error) throw error;
  const alias = data && (await byIds([data.design_id], signal))[0];
  if (!alias) throw new RequestError(404);
  return alias;
}
export async function facets(signal: AbortSignal) {
  const { data, error } = await supabase.rpc('facets').abortSignal(signal);
  if (error) throw error;
  return facetSchema.array().parse(data);
}
export async function search(term: string, filters: Filters, cursor: Cursor, signal: AbortSignal) {
  const { data, error } = await supabase
    .rpc('search_designs', { term, ...filters, ...cursor })
    .abortSignal(signal);
  if (error) throw error;
  return resultSchema.array().parse(data);
}
export async function related(id: string, signal: AbortSignal) {
  const { data, error } = await supabase.rpc('related_designs', { target: id }).abortSignal(signal);
  if (error) throw error;
  return relationSchema.array().parse(data);
}
export async function ensureDesign(d: Design) {
  const s = d.sources[0];
  if (s.source !== 'cleveland') return d.id;
  const { data, error } = await supabase
    .from('source_records')
    .select('design_id')
    .eq('source', s.source)
    .eq('external_id', s.externalId)
    .maybeSingle();
  if (error) throw error;
  if (data) return data.design_id;
  const result = await supabase.functions.invoke('import-cleveland', {
    body: { id: Number(s.externalId) },
  });
  if (result.error) throw result.error;
  return z.object({ id: z.uuid() }).parse(result.data).id;
}
