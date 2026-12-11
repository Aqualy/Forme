import { cleveland, trusted } from '@/data/adapters/cleveland';
import { getMuseum, searchMuseum } from '@/data/repositories/cleveland';
import { request } from '@/data/repositories/network';
const poster = {
  id: 143846,
  title: 'Poster for the Lembrée Gallery',
  accession_number: '1968.257',
  type: 'Print',
  share_license_status: 'CC0',
  creation_date: '1897',
  images: {
    web: {
      url: 'https://openaccess-cdn.clevelandart.org/1968.257/1968.257_web.jpg',
      width: '669',
      height: '900',
    },
  },
};
afterEach(() => jest.restoreAllMocks());
it('keeps identifiers stable and tolerates missing creators', () => {
  const d = cleveland(poster)!;
  expect(d.creators).toEqual([]);
  expect(d.media[0].width).toBe(669);
  expect(d.id).toBe(cleveland({ ...poster, title: 'Renamed' })?.id);
  expect(d.sources[0].sourceUrl).toContain('1968.257');
});
it('fails closed on rights, relevance and malformed media', () => {
  for (const delta of [
    { share_license_status: 'Copyright' },
    { images: null },
    { id: 598, title: 'Virgin and Child', type: 'Painting' },
    { images: { web: { url: 'https://unapproved.org/x.jpg' } } },
  ])
    expect(cleveland({ ...poster, ...delta })).toBeNull();
  for (const url of [
    'http://ids.si.edu',
    'https://ids.si.edu.invalid',
    'https://ids.si.edu@invalid.org',
    'not a URL',
  ])
    expect(trusted(url)).toBe(false);
});
function response(status: number, data: unknown = null) {
  return {
    ok: status === 200,
    status,
    headers: { get: () => null },
    json: async () => ({ data }),
  } as unknown as Response;
}
it('skips short searches and retries a server error once', async () => {
  const fetch = jest
    .spyOn(global, 'fetch')
    .mockResolvedValueOnce(response(503))
    .mockResolvedValue(response(200, [poster, {}]));
  expect(await searchMuseum('p')).toEqual([]);
  expect(fetch).not.toHaveBeenCalled();
  expect(await searchMuseum('poster')).toHaveLength(1);
  expect(fetch).toHaveBeenCalledTimes(2);
});
it('rejects missing and mismatched records', async () => {
  const fetch = jest
    .spyOn(global, 'fetch')
    .mockResolvedValueOnce(response(404))
    .mockResolvedValue(response(200, poster));
  await expect(getMuseum('2')).rejects.toMatchObject({ status: 404 });
  await expect(getMuseum('3')).rejects.toMatchObject({ status: 404 });
  expect(fetch).toHaveBeenCalledTimes(2);
});
it('does not retry mutations or ignore a rate limit', async () => {
  const fetch = jest
    .spyOn(global, 'fetch')
    .mockResolvedValueOnce(response(503))
    .mockResolvedValue(response(429));
  await request('https://example.test', { method: 'POST' }, false);
  await request('https://example.test');
  await expect(request('https://example.test')).rejects.toMatchObject({ status: 429 });
  expect(fetch).toHaveBeenCalledTimes(2);
});
