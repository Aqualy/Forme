import type { Tables, TablesInsert } from '@/types/database';
import { supabase as db } from '@/lib/supabase';
import { ensureDesign } from './catalogue';
import type { Design } from '../adapters/cleveland';
import { onlineManager } from '@tanstack/react-query';

export type Saved = Tables<'favourites'>;
export type Entry = Tables<'encounters'>;
export type Collection = Tables<'collections'>;
export type Pairing = Tables<'user_pairings'>;
export type Settings = Pick<
  TablesInsert<'user_settings'>,
  'theme' | 'grid' | 'haptics' | 'last_tab'
>;
export type EncounterDraft = {
  date: string;
  rating: number | null;
  observation: string;
  qualities: string[];
  type: string;
  favourite: boolean;
  collection?: string;
  newList?: string;
  entryId?: string;
};
export type CollectionDraft = { id?: string; title: string; description: string; items: string[] };
export function checkOnline() {
  if (!onlineManager.isOnline()) throw Error('Offline');
}
async function read<Q extends PromiseLike<{ data: unknown; error: unknown }>>(q: Q) {
  const { data, error } = await q;
  if (error) throw error;
  return data as Extract<Awaited<Q>, { error: null }>['data'];
}
export const personal = {
  settings: (signal: AbortSignal) =>
    read(db.from('user_settings').select().abortSignal(signal).maybeSingle()),
  progress: (signal: AbortSignal) => read(db.from('issue_progress').select().abortSignal(signal)),
  saved: (signal: AbortSignal) =>
    read(
      db.from('favourites').select().order('created_at', { ascending: false }).abortSignal(signal),
    ),
  encounters: (signal: AbortSignal) =>
    read(
      db
        .from('encounters')
        .select()
        .order('encountered_on', { ascending: false })
        .order('created_at', { ascending: false })
        .abortSignal(signal),
    ),
  lists: (signal: AbortSignal) =>
    read(
      db
        .from('collections')
        .select('*,collection_items(position,design_id)')
        .order('updated_at', { ascending: false })
        .abortSignal(signal),
    ),
  pairs: (signal: AbortSignal) =>
    read(
      db
        .from('user_pairings')
        .select()
        .order('created_at', { ascending: false })
        .abortSignal(signal),
    ),
  taste: (signal: AbortSignal) => read(db.rpc('taste').abortSignal(signal)),
};
export async function changeSettings(owner: string, settings: Settings) {
  checkOnline();
  return read(
    db
      .from('user_settings')
      .upsert(
        { user_id: owner, ...settings, updated_at: new Date().toISOString() },
        { onConflict: 'user_id' },
      )
      .select()
      .single(),
  );
}
export async function updateProgress(id: string, position: number, finished?: number) {
  checkOnline();
  await read(db.rpc('advance_issue', { target: id, current_pair: position, finished }));
}
export async function setSaved(d: Design, on: boolean) {
  checkOnline();
  if (on) {
    const design_id = await ensureDesign(d);
    return read(db.from('favourites').insert({ design_id }).select().single());
  }
  await read(db.from('favourites').delete().eq('design_id', d.id).select().single());
  return null;
}
export async function saveEncounter(d: Design, draft: EncounterDraft) {
  checkOnline();
  const target = await ensureDesign(d);
  // Generated RPC definitions do not express nullable SQL inputs.
  return read(
    db.rpc('save_encounter', {
      target,
      encounter_day: draft.date,
      zone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
      stars: draft.rating as number,
      note: draft.observation,
      traits: draft.qualities,
      mode: draft.type,
      favourite: draft.favourite,
      entry_id: draft.entryId,
      list_id: draft.collection,
      new_list: draft.newList,
    }),
  );
}
export async function saveList(draft: CollectionDraft) {
  checkOnline();
  return read(
    db.rpc('save_collection', {
      list_id: (draft.id ?? null) as string,
      list_title: draft.title,
      details: draft.description,
      ordered: draft.items,
    }),
  );
}
export async function savePair(first_id: string, second_id: string, connection: string) {
  checkOnline();
  return read(
    db
      .from('user_pairings')
      .insert({ first_id, second_id, connection: connection.trim() })
      .select()
      .single(),
  );
}
export async function remove(table: 'encounters' | 'collections' | 'user_pairings', id: string) {
  checkOnline();
  await read(db.from(table).delete().eq('id', id).select('id').single());
}
export async function clearActivity() {
  checkOnline();
  await read(db.rpc('clear_activity'));
}
