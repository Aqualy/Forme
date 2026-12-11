import { z } from 'zod';
import { cleveland } from '../adapters/cleveland';
import { json, RequestError } from './network';
export const museumUrl = 'https://openaccess-api.clevelandart.org/api/artworks/';
let next = 0;
async function load(path: string, signal?: AbortSignal) {
  const now = Date.now(),
    wait = Math.max(0, next - now);
  next = now + wait + 500;
  if (wait) await new Promise((r) => setTimeout(r, wait));
  return json(museumUrl + path, signal);
}
export async function searchMuseum(term: string, signal?: AbortSignal) {
  const q = term.trim();
  if (q.length < 2) return [];
  const fields =
    'id,title,creators,creation_date,creation_date_earliest,creation_date_latest,accession_number,share_license_status,technique,measurements,images,description,creditline,url,culture,type,alternate_titles';
  const { data } = z
    .object({ data: z.array(z.unknown()) })
    .parse(
      await load(
        '?cc0&has_image=1&limit=24&fields=' + fields + '&q=' + encodeURIComponent(q),
        signal,
      ),
    );
  return data.map((r) => cleveland(r)).filter((r) => !!r);
}
export async function getMuseum(id: string, signal?: AbortSignal) {
  if (!/^[1-9]\d{0,9}$/.test(id)) throw new RequestError(404);
  const d = cleveland(z.object({ data: z.unknown() }).parse(await load(id, signal)).data);
  if (!d || d.sources[0].externalId !== id) throw new RequestError(404);
  return d;
}
