// Shared by the phone, offline importer and the ID-only Edge Function.
import { z } from 'zod';
import { sha256 } from '@noble/hashes/sha2.js';
import { bytesToHex } from '@noble/hashes/utils.js';

export const sources = {
  cleveland: 'Cleveland Museum of Art',
  cooper_hewitt: 'Cooper Hewitt, Smithsonian Design Museum',
  commons: 'Wikimedia Commons',
  design_museum_gent: 'Design Museum Gent',
};
export type Source = keyof typeof sources;
export const cc0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
export const disciplines = [
  'Graphic design',
  'Typography',
  'Posters',
  'Editorial design',
  'Furniture',
  'Industrial and product design',
  'Packaging',
  'Architecture',
  'Textiles',
  'Decorative and material design',
] as const;
export type Discipline = (typeof disciplines)[number];
const mediaHosts = [
  'openaccess-cdn.clevelandart.org',
  'ids.si.edu',
  'thumb.wikimedia.org',
  'upload.wikimedia.org',
  'beeldbank.stad.gent',
];
const recordHosts = [
  'www.clevelandart.org',
  'clevelandart.org',
  'collection.cooperhewitt.org',
  'commons.wikimedia.org',
  'data.designmuseumgent.be',
];
export function trusted(url: string, hosts = mediaHosts) {
  try {
    const u = new URL(url);
    return (
      u.protocol === 'https:' && hosts.includes(u.hostname) && !u.username && !u.password && !u.port
    );
  } catch {
    return false;
  }
}
const text = z.string().trim().min(1);
const recordUrl = text.refine((u) => trusted(u, recordHosts)),
  imageUrl = text.refine((u) => trusted(u));
const dim = z.number().int().positive().nullable();
export const designSchema = z.object({
  id: z.uuid(),
  title: text,
  originalTitle: text.nullable(),
  discipline: z.enum(disciplines),
  dateLabel: text.nullable(),
  yearFrom: z.number().int().nullable(),
  yearTo: z.number().int().nullable(),
  creators: z.array(z.object({ id: z.uuid(), name: text, role: text, authority: text.optional() })),
  materials: z.array(text),
  qualities: z.array(text),
  keywords: z.array(text),
  description: text.nullable(),
  technique: text.nullable(),
  objectType: text.nullable(),
  dimensions: text.nullable(),
  place: text.nullable(),
  sources: z
    .array(
      z.object({
        source: z.enum(Object.keys(sources) as Source[]),
        externalId: text,
        sourceUrl: recordUrl,
        accessionNumber: text.nullable(),
        retrievedAt: z.iso.datetime({ offset: true }),
        originalTitle: text,
        originalDate: text.nullable(),
        contributors: z.array(text),
      }),
    )
    .min(1),
  media: z
    .array(
      z.object({
        id: z.uuid(),
        imageUrl,
        thumbnailUrl: imageUrl.nullable(),
        width: dim,
        height: dim,
        credit: text,
        rights: z.enum(['CC0', 'Public domain']),
        rightsUrl: text.refine((u) =>
          trusted(u, [
            'creativecommons.org',
            'www.si.edu',
            'commons.wikimedia.org',
            'www.clevelandart.org',
          ]),
        ),
        sourceUrl: recordUrl,
        altText: text,
      }),
    )
    .min(1),
});
export type Design = z.infer<typeof designSchema>;
export type Contributor = Design['creators'][number];
export type DesignMedia = Design['media'][number];
export type SourceRecord = Design['sources'][number];
// UUIDv8 with a project namespace. Each source record starts with its own design identity.
export function uuid(key: string) {
  const b = sha256(new TextEncoder().encode('be.aqualy.forme/' + key)).slice(0, 16);
  b[6] = (b[6] & 15) | 128;
  b[8] = (b[8] & 63) | 128;
  const s = bytesToHex(b);
  return [s.slice(0, 8), s.slice(8, 12), s.slice(12, 16), s.slice(16, 20), s.slice(20)].join('-');
}
export const clean = (s?: string | null) =>
  s
    ?.replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim() || null;
export function materialsOf(m: string | null) {
  const terms = m
    ?.toLowerCase()
    .match(
      /\b(?:paper|cardboard|silver|gold|iron|steel|bronze|brass|copper|metal|porcelain|ceramic|stoneware|earthenware|glass|clay|wood|mahogany|pine|oak|walnut|bamboo|maple|cotton|wool|silk|linen|leather|velvet|ivory|bone|marble|ink|gouache|watercolor|lacquer|plastic|stone|enamel|aluminium|aluminum|pewter|rayon|nylon|hemp|flax|lithograph)\b/g,
    );
  return [...new Set(terms ?? [])];
}
const maybe = z.string().nullish();
const number = z.coerce.number().int().positive().catch(0);
const cma = z.object({
  id: z.number().int().positive(),
  title: text,
  creation_date: maybe,
  creation_date_earliest: z.number().int().nullish(),
  creation_date_latest: z.number().int().nullish(),
  accession_number: text,
  share_license_status: z.literal('CC0'),
  type: text,
  technique: maybe,
  measurements: maybe,
  description: maybe,
  did_you_know: maybe,
  creditline: maybe,
  culture: z.array(text).nullish(),
  alternate_titles: z.array(z.string()).catch([]),
  creators: z
    .array(z.object({ id: z.number().nullish(), description: text, role: maybe }))
    .nullish(),
  images: z.object({
    web: z.object({
      url: text.refine(
        (u) => trusted(u, [mediaHosts[0]]) && /\/_?[^/]+_web\.(jpg|jpeg|png)$/i.test(u),
      ),
      width: number,
      height: number,
    }),
  }),
});
function classify({ type, title, id }: z.infer<typeof cma>): Discipline | null {
  if (
    [143846, 129201, 168002, 167974].includes(id) ||
    (/^(poster for|advertising poster)/i.test(title) && /print|drawing/i.test(type))
  )
    return 'Posters';
  if (/^(photograph|painting|sculpture)$/i.test(type)) return null;
  if (
    /\b(chair|armchair|settee|table|worktable|cabinet|dresser|desk|bookcases?|stool|seats?|wardrobe|chest|bench|sofa|sideboard|bed|couch)\b/i.test(
      title,
    ) &&
    /furniture/i.test(type) &&
    !/(part of|drawer for|top for|fragment|panel for)/i.test(title)
  )
    return 'Furniture';
  if (/^(textile|lace|carpet|tapestry|costume)/i.test(type)) return 'Textiles';
  if (
    /\b(teapot|coffeepot|coffee pot|kettle|clock|lamp|desk fan|folding fan|tea service|coffee service|toaster|tureen|pitcher|ewer|candlestick|spoon|fork|saucer|box|vessel|cup|bottle|goblet|flask|salver|tray|watch)\b/i.test(
      title,
    ) &&
    !/^lid|fragment|study|portrait|^woman|^man |drawing/i.test(title) &&
    !/drawing|print/i.test(type)
  )
    return 'Industrial and product design';
  if (
    /bookbinding|book cover|cover for (a |an )?(book|manuscript)|title page|frontispiece|bookplate|binding for/i.test(
      title,
    )
  )
    return 'Editorial design';
  if (
    /architectural (plan|drawing)|^(plan|elevation|design) (of|for) (a |the )?(house|villa|building|church|palace|facade|pavilion)/i.test(
      title,
    )
  )
    return 'Architecture';
  if (
    /\b(map of|trade card|playing card|advertisement for|illustration for|sheet music)\b/i.test(
      title,
    )
  )
    return 'Graphic design';
  if (
    /\b(vase|tile|wallpaper|wall hanging|platter|dish|bowl|plate|fan|screen|mirror|brooch|comb|plaque|bracelet)\b/i.test(
      title,
    ) &&
    !/drawing|print/i.test(type)
  )
    return 'Decorative and material design';
  return null;
}
export function cleveland(input: unknown, retrievedAt = new Date().toISOString()): Design | null {
  const parsed = cma.safeParse(input);
  if (!parsed.success) return null;
  const a = parsed.data,
    discipline = classify(a);
  if (!discipline) return null;
  const web = a.images.web,
    sourceUrl = 'https://www.clevelandart.org/art/' + encodeURIComponent(a.accession_number),
    key = 'cleveland/' + a.id,
    technique = clean(a.technique),
    title = clean(a.title);
  const creators = (a.creators ?? []).flatMap((p) => {
    const name = clean(p.description.replace(/\s*\([^()]*\)\s*$/, ''));
    if (!name || /^unknown|^anonymous/i.test(name)) return [];
    const authority = p.id ? 'cleveland/' + p.id : undefined;
    return [
      {
        id: uuid('maker/' + (authority ?? key + '/' + name)),
        name,
        role: clean(p.role) ?? 'Contributor',
        authority,
      },
    ];
  });
  const data = designSchema.safeParse({
    id: uuid(key),
    title,
    originalTitle: a.title,
    discipline,
    dateLabel: clean(a.creation_date),
    yearFrom: a.creation_date_earliest ?? null,
    yearTo: a.creation_date_latest ?? null,
    creators,
    materials: materialsOf(technique),
    qualities: [],
    keywords: a.alternate_titles.filter((x) => x.trim()),
    description: clean(a.description) || clean(a.did_you_know),
    technique,
    objectType: a.type,
    dimensions: clean(a.measurements),
    place: a.culture?.join(', ') || null,
    sources: [
      {
        source: 'cleveland',
        externalId: String(a.id),
        sourceUrl,
        accessionNumber: a.accession_number,
        retrievedAt,
        originalTitle: a.title,
        originalDate: clean(a.creation_date),
        contributors: (a.creators ?? []).map((p) =>
          [p.role, p.description].filter(Boolean).join(' · '),
        ),
      },
    ],
    media: [
      {
        id: uuid(key + '/web'),
        imageUrl: web.url,
        thumbnailUrl: web.url,
        width: web.width || null,
        height: web.height || null,
        credit: [sources.cleveland, clean(a.creditline)].filter(Boolean).join(' · '),
        rights: 'CC0',
        rightsUrl: cc0,
        sourceUrl,
        altText: [title, technique].filter(Boolean).join(', '),
      },
    ],
  });
  return data.success ? data.data : null;
}
