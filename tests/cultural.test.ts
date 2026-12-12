import { years, cooper, commons, gentResearch, duplicateEvidence } from '@/data/adapters/cultural';
import { cleveland } from '@/data/adapters/cleveland';
it('preserves approximate years, shortened ranges and unknown dates', () => {
  expect(years('ca. 1887–1903')).toEqual([1887, 1903]);
  expect(years('1885–90')).toEqual([1885, 1890]);
  expect(years('late 18th–early 19th century')).toEqual([1701, 1900]);
  expect(years(null)).toEqual([null, null]);
});
it('requires independent CC0 grants', () => {
  const media = { type: 'Images', idsId: 'CHSDM-test', usage: { access: 'CC0' } };
  const rec = {
    unit_code: 'CHNDM',
    title: { content: 'Test' },
    record_ID: 'chndm_1',
    record_link: 'https://collection.cooperhewitt.org/view/1',
    metadata_usage: { access: 'CC0' },
    online_media: { media: [media] },
  };
  const parse = () =>
    cooper({ content: { descriptiveNonRepeating: rec, freetext: {} } }, 1, media.idsId);
  expect(parse()?.creators).toEqual([]);
  media.usage.access = 'restricted';
  expect(parse()).toBeNull();
  media.usage.access = 'CC0';
  rec.metadata_usage.access = 'restricted';
  expect(parse()).toBeNull();
});
it('checks Commons file, creator and rights independently of the photo date', () => {
  const meta = {
    Artist: { value: '<b>Kaldari</b>' },
    LicenseShortName: { value: 'CC0' },
    DateTimeOriginal: { value: '2011' },
  };
  const p = {
    pageid: 16260330,
    title: 'File:Braun T 52 radio.jpg',
    imageinfo: [
      {
        descriptionurl: 'https://commons.wikimedia.org/wiki/File:Braun_T_52_radio.jpg',
        thumburl: 'https://thumb.wikimedia.org/thumb/Braun_T_52_radio.jpg',
        thumbwidth: 960,
        thumbheight: 640,
        extmetadata: meta,
      },
    ],
  };
  expect(commons(p)?.yearFrom).toBe(1961);
  meta.LicenseShortName.value = 'CC BY-SA';
  expect(commons(p)).toBeNull();
  expect(commons({ ...p, pageid: 123 })).toBeNull();
});
it('keeps CRM roles separate and never enables automated Gent imports', () => {
  const url = 'https://beeldbank.stad.gent/iiif/image/1/full/max/0/default.jpg';
  const rec = {
    '@id': 'https://data.designmuseumgent.be/v2/id/object/1',
    'rdfs:label': 'One',
    'crm:P94i_was_created_by': ['a'],
    'crm:P108i_was_produced_by': ['b'],
    image: { '@id': url },
  };
  const rights = 'https://creativecommons.org/publicdomain/zero/1.0/';
  expect(gentResearch(rec, { rights, items: [url] })).toEqual({
    creation: ['a'],
    production: ['b'],
    eligibleForImport: false,
  });
  expect(gentResearch(rec, { rights: 'InC', items: [url] })).toBeNull();
  expect(gentResearch(rec, { rights, items: [] })).toBeNull();
});
it('never merges namesakes without evidence', () => {
  const d = cleveland({
    id: 143846,
    title: 'Poster',
    accession_number: '1968.257',
    type: 'Print',
    share_license_status: 'CC0',
    images: { web: { url: 'https://openaccess-cdn.clevelandart.org/1968.257/1968.257_web.jpg' } },
  })!;
  expect(duplicateEvidence(d, { ...d, sources: [] })).toEqual([]);
  expect(duplicateEvidence(d, d)).toContain('record');
});
