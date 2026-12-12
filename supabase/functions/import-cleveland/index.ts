import { createClient } from 'npm:@supabase/supabase-js@2.120.0';
import { cleveland } from '../../../src/data/adapters/cleveland.ts';
import { z } from 'zod';

const response = (status: number, body: Record<string, unknown>) => Response.json(body, { status });
const body = z.strictObject({ id: z.number().int().positive().max(2147483647) });
const options = { auth: { persistSession: false, autoRefreshToken: false } };
Deno.serve(async (req) => {
  if (req.method !== 'POST') return response(405, { error: 'Post a museum ID.' });
  const token = req.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) return response(401, { error: 'Sign in again.' });
  const base = Deno.env.get('SUPABASE_URL')!;
  const caller = createClient(base, Deno.env.get('SUPABASE_ANON_KEY')!, options);
  const {
    data: { user },
    error,
  } = await caller.auth.getUser(token);
  if (error || !user || user.is_anonymous) return response(401, { error: 'Sign in again.' });
  const request = body.safeParse(await req.json().catch(() => null));
  if (!request.success) return response(400, { error: 'Supply one Cleveland ID.' });
  const { id } = request.data;
  try {
    const admin = createClient(base, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, options);
    const existing = await admin
      .from('source_records')
      .select('design_id,designs!inner(published)')
      .eq('source', 'cleveland')
      .eq('external_id', String(id))
      .eq('designs.published', true)
      .maybeSingle();
    if (existing.error) throw existing.error;
    if (existing.data) return response(200, { id: existing.data.design_id });
    const upstream = await fetch('https://openaccess-api.clevelandart.org/api/artworks/' + id, {
      signal: AbortSignal.timeout(6000),
      redirect: 'error',
    });
    if (!upstream.ok) return response(upstream.status, { error: 'Museum record unavailable.' });
    const design = cleveland((await upstream.json()).data);
    if (!design || design.sources[0].externalId !== String(id))
      return response(422, { error: 'No eligible design.' });
    const image = await fetch(design.media[0].imageUrl, {
      method: 'HEAD',
      signal: AbortSignal.timeout(4000),
      redirect: 'error',
    });
    if (!image.ok || !image.headers.get('content-type')?.startsWith('image/'))
      return response(422, { error: 'No usable image.' });
    const result = await admin.rpc('ingest_design', { item: design });
    if (result.error || result.data !== design.id) throw Error('Import failed');
    return response(200, { id: result.data });
  } catch {
    return response(503, { error: 'Cannot import this design right now.' });
  }
});
