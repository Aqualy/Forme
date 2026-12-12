import { z } from 'zod';
import {
  cc0,
  clean,
  designSchema,
  disciplines,
  materialsOf,
  sources,
  trusted,
  uuid,
  type Design,
} from './cleveland';

export function years(label: string | null): [number | null, number | null] {
  if (!label || /BCE|B\.C\./i.test(label)) return [null, null];
  const centuries = Array.from(label.matchAll(/\b(\d{1,2})(?:th|st|nd|rd)\b/g), (m) =>
    Number(m[1]),
  );
  if (centuries.length && /centur/i.test(label) && !/[12]\d{3}/.test(label))
    return [(centuries[0] - 1) * 100 + 1, centuries[centuries.length - 1] * 100];
  const match = label.match(/\b([12]\d{3})(?:\s*[-–—/]\s*(\d{2,4}))?(s)?\b/);
  if (!match) return [null, null];
  const a = Number(match[1]),
    end = match[2];
  const b = end ? Number(match[1].slice(0, 4 - end.length) + end) : a + (match[3] ? 9 : 0);
  return [a, b < a ? a : b];
}
const info = z.object({ label: z.string(), content: z.string() });
const si = z.object({
  content: z.object({
    descriptiveNonRepeating: z.object({
      unit_code: z.literal('CHNDM'),
      title: z.object({ content: z.string() }),
      record_ID: z.string().startsWith('chndm_'),
      record_link: z.string().startsWith('https://collection.cooperhewitt.org/'),
      metadata_usage: z.object({ access: z.literal('CC0') }),
      online_media: z.object({ media: z.array(z.unknown()) }),
    }),
    freetext: z.record(z.string(), z.array(info)),
  }),
});
const image = z.object({
  type: z.literal('Images'),
  idsId: z.string().regex(/^CHSDM-[\w.-]+$/),
  usage: z.object({ access: z.literal('CC0') }),
  width: z.number().positive().nullish(),
  height: z.number().positive().nullish(),
  altTextAccessibility: z.string().nullish(),
});
export function cooper(
  input: unknown,
  disc: number,
  mediaId: string,
  retrievedAt = new Date().toISOString(),
): Design | null {
  const parsed = si.safeParse(input);
  if (!parsed.success) return null;
  const { descriptiveNonRepeating: r, freetext: f } = parsed.data.content;
  if (f.objectRights?.some((x) => x.content !== 'CC0')) return null;
  const media = r.online_media.media
    .map((m) => image.safeParse(m).data)
    .find((m) => m?.idsId === mediaId);
  if (!media) return null;
  const key = 'cooper_hewitt/' + r.record_ID;
  const get = (k: string, l?: string) => clean(f[k]?.find((x) => !l || x.label === l)?.content);
  const title = clean(r.title.content),
    dateLabel = get('date'),
    [yearFrom, yearTo] = years(dateLabel),
    sourceUrl = r.record_link;
  const technique = clean(get('physicalDescription', 'Medium')?.replace(/^Medium: /i, ''));
  const description = get('notes', 'Description'),
    url = 'https://ids.si.edu/ids/deliveryService?id=' + encodeURIComponent(media.idsId);
  const creators = (f.name ?? []).flatMap((x) => {
    if (
      !/designer|maker|artist|printer|manufacturer|architect|publisher|illustrator|engraver|author|weaver|draftsman|inventor|producer|company/i.test(
        x.label,
      )
    )
      return [];
    const name = clean(
      x.content.split(
        /, (?=American|Italian|French|British|English|German|Austrian|Swiss|Spanish|Dutch|Belgian|Japanese|born |active |\d{4})/,
      )[0],
    );
    if (!name || /unknown|anonymous|unidentified/i.test(name)) return [];
    return [{ id: uuid('maker/cooper_hewitt/' + x.content), name, role: x.label }];
  });
  const result = designSchema.safeParse({
    id: uuid(key),
    title,
    originalTitle: r.title.content,
    discipline: disciplines[disc],
    dateLabel,
    yearFrom,
    yearTo,
    creators,
    materials: materialsOf(technique),
    qualities: [],
    keywords: (f.objectType ?? []).map((x) => x.content),
    description,
    dimensions: get('physicalDescription', 'Dimensions'),
    technique,
    objectType: f.objectType?.at(-1)?.content ?? null,
    place: get('place'),
    sources: [
      {
        source: 'cooper_hewitt',
        externalId: r.record_ID,
        sourceUrl,
        accessionNumber: get('identifier', 'Accession Number'),
        retrievedAt,
        originalTitle: r.title.content,
        originalDate: dateLabel,
        contributors: (f.name ?? []).map((x) => x.label + ' · ' + x.content),
      },
    ],
    media: [
      {
        id: uuid(key + '/' + media.idsId),
        imageUrl: url + '&max=1200',
        thumbnailUrl: url + '&max=400',
        width: media.width ?? null,
        height: media.height ?? null,
        credit: [
          sources.cooper_hewitt,
          get('creditLine'),
          media.idsId.includes('MattFlynn') ? 'Photograph by Matt Flynn' : null,
        ]
          .filter(Boolean)
          .join(' · '),
        rights: 'CC0',
        rightsUrl: cc0,
        sourceUrl,
        altText: clean(media.altTextAccessibility) || description?.slice(0, 200) || title,
      },
    ],
  });
  return result.data ?? null;
}

export const commonsManifest = [
  {
    page: 37846437,
    title: 'De Stijl',
    disc: 3,
    year: 1922,
    credit: 'Theo van Doesburg and Piet Mondriaan',
    makers: ['Theo van Doesburg', 'Piet Mondriaan'],
    rights: 'Public domain',
    file: 'Stijl_vol_05_nr_08_front_cover.jpg',
    path: '1/16',
    object: 'Magazine cover',
    alt: 'A red title and numeral 8 break through horizontal black rules on cream paper.',
    context:
      'The number printed on this 1922 cover differs from the issue number in the Commons description. The original scan is linked below.',
  },
  {
    page: 16260330,
    title: 'Braun T 52',
    disc: 5,
    year: 1961,
    credit: 'Kaldari',
    makers: ['Braun'],
    rights: 'CC0',
    file: 'Braun_T_52_radio.jpg',
    path: '4/45',
    object: 'Portable radio',
    alt: 'A shallow silver receiver with a row of controls and one orange button.',
    context:
      'Released in 1961, the receiver could stand on its folded handle. Kaldari photographed this example in 2011.',
  },
  {
    page: 11163784,
    title: 'Fruit Store',
    disc: 2,
    year: 1936,
    credit: 'NYC Federal Art Project',
    makers: ['NYC Federal Art Project'],
    rights: 'Public domain',
    file: 'Fruit_store%2C_WPA_poster%2C_ca._1938.jpg',
    path: '1/14',
    object: 'WPA poster',
    alt: 'Rows of yellow and red fruit beneath a striped awning.',
    context:
      'The NYC Federal Art Project poster places a shop sign above slanting rows of produce. The archive gives a range of 1936–41.',
  },
];
const commonsSchema = z.object({
  pageid: z.number(),
  title: z.string(),
  imageinfo: z
    .array(
      z.object({
        descriptionurl: z.string(),
        thumburl: z.string(),
        thumbwidth: z.number(),
        thumbheight: z.number(),
        extmetadata: z.record(z.string(), z.object({ value: z.unknown() })),
      }),
    )
    .nonempty(),
});
export function commons(raw: unknown, retrievedAt = new Date().toISOString()): Design | null {
  const page = commonsSchema.safeParse(raw).data;
  if (!page) return null;
  const m = commonsManifest.find((x) => x.page === page.pageid);
  if (!m) return null;
  const info = page.imageinfo[0],
    sourceUrl = info.descriptionurl,
    meta = info.extmetadata,
    key = 'commons/' + m.page;
  const expected = decodeURIComponent(m.file).replaceAll('_', ' ');
  if (
    page.title !== 'File:' + expected ||
    !sourceUrl.startsWith('https://commons.wikimedia.org/wiki/File:') ||
    meta.LicenseShortName?.value !== m.rights ||
    clean(String(meta.Artist?.value)) !== m.credit
  )
    return null;
  const imageUrl = info.thumburl.split('?')[0];
  if (
    !trusted(imageUrl, ['thumb.wikimedia.org', 'upload.wikimedia.org']) ||
    !imageUrl.endsWith(m.file)
  )
    return null;
  const dateLabel = m.page === 11163784 ? 'c. 1938' : String(m.year);
  return (
    designSchema.safeParse({
      id: uuid(key),
      title: m.title,
      originalTitle: page.title,
      discipline: disciplines[m.disc],
      dateLabel,
      yearFrom: m.year,
      yearTo: m.page === 11163784 ? 1941 : m.year,
      creators: m.makers.map((name) => ({
        name,
        id: uuid('maker/commons/' + name),
        role: m.page === 16260330 ? 'Manufacturer' : 'Attributed creator',
      })),
      materials: [],
      qualities: [],
      keywords: [m.object],
      description: m.context,
      technique: null,
      dimensions: null,
      objectType: m.object,
      place: null,
      sources: [
        {
          source: 'commons',
          externalId: String(m.page),
          sourceUrl,
          accessionNumber: null,
          retrievedAt,
          originalTitle: page.title,
          originalDate: clean(String(meta.DateTimeOriginal?.value ?? '').split('<')[0]),
          contributors: [m.credit],
        },
      ],
      media: [
        {
          id: uuid(key + '/image'),
          imageUrl,
          thumbnailUrl:
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/' +
            m.path +
            '/' +
            m.file +
            '/500px-' +
            m.file,
          width: info.thumbwidth,
          height: info.thumbheight,
          credit: m.credit + ' · Wikimedia Commons',
          rights: m.rights,
          rightsUrl: m.rights === 'CC0' ? cc0 : sourceUrl,
          sourceUrl,
          altText: m.alt,
        },
      ],
    }).data ?? null
  );
}

// Research only. A matching IIIF manifest is necessary but does not grant bulk-use approval.
export function gentResearch(record: unknown, manifest: unknown) {
  const crm = z
    .object({
      '@id': z.string().startsWith('https://data.designmuseumgent.be/'),
      'rdfs:label': z.string(),
      'crm:P94i_was_created_by': z.array(z.unknown()).optional(),
      'crm:P108i_was_produced_by': z.array(z.unknown()).optional(),
      image: z.object({ '@id': z.string() }),
    })
    .safeParse(record).data;
  const iiif = z
    .object({ rights: z.string(), items: z.array(z.unknown()) })
    .safeParse(manifest).data;
  if (
    !crm ||
    !iiif ||
    iiif.rights.replace('http:', 'https:') !== cc0 ||
    !trusted(crm.image['@id'], ['beeldbank.stad.gent']) ||
    !JSON.stringify(iiif.items).includes(crm.image['@id'].split('/full/')[0] + '/')
  )
    return null;
  return {
    creation: crm['crm:P94i_was_created_by'] ?? [],
    production: crm['crm:P108i_was_produced_by'] ?? [],
    eligibleForImport: false,
  };
}

export function duplicateEvidence(a: Design, b: Design) {
  const fold = (s: string) =>
    s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/\W/g, '');
  const reasons: string[] = [];
  if (a.sources.some((x) => b.sources.some((y) => x.sourceUrl === y.sourceUrl)))
    reasons.push('record');
  if (a.creators.some((x) => x.authority && b.creators.some((y) => x.authority === y.authority)))
    reasons.push('authority');
  if (a.creators.some((x) => b.creators.some((y) => fold(x.name) === fold(y.name))))
    reasons.push('maker');
  if (fold(a.title) === fold(b.title)) reasons.push('title');
  const model = a.title.match(/\b[A-Z]{1,5}[ -]?\d{2,5}\b/)?.[0];
  if (model && fold(b.title).includes(fold(model))) reasons.push('model');
  if (
    a.yearFrom !== null &&
    b.yearFrom !== null &&
    a.yearFrom <= (b.yearTo ?? b.yearFrom) &&
    b.yearFrom <= (a.yearTo ?? a.yearFrom)
  )
    reasons.push('date');
  if (a.materials.some((m) => b.materials.includes(m))) reasons.push('material');
  return reasons.includes('record') ||
    ((reasons.includes('title') || reasons.includes('model')) && reasons.length >= 3)
    ? reasons
    : [];
}
