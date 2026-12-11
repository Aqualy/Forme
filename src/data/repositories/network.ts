export class RequestError extends Error {
  constructor(
    public status: number,
    public retryAt = 0,
  ) {
    super(
      status === 404
        ? 'This record is unavailable.'
        : status === 429
          ? 'Too many requests. Please wait before retrying.'
          : 'The request failed. Check your connection and try again.',
    );
  }
}
const blockedUntil = new Map<string, number>();
export async function request(url: string, init: RequestInit = {}, read = true) {
  const origin = new URL(url).origin;
  for (let attempt = 0; ; attempt++) {
    if ((blockedUntil.get(origin) ?? 0) > Date.now())
      throw new RequestError(429, blockedUntil.get(origin));
    const ac = new AbortController(),
      cancel = () => ac.abort(),
      timer = setTimeout(cancel, 8000);
    const signal = init.signal;
    if (signal?.aborted) {
      clearTimeout(timer);
      throw new RequestError(0);
    }
    signal?.addEventListener('abort', cancel);
    try {
      const res = await fetch(url, { ...init, signal: ac.signal });
      if (res.status === 429) {
        const ra = res.headers.get('Retry-After');
        const end =
          ra && /^\d+$/.test(ra)
            ? Date.now() + Number(ra) * 1000
            : Date.parse(ra ?? '') || Date.now() + 60000;
        blockedUntil.set(origin, end);
      }
      if (!read || res.status < 500 || attempt === 1) return res;
    } catch {
      if (!read || attempt === 1 || signal?.aborted) throw new RequestError(0);
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', cancel);
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
}
export async function json(url: string, signal?: AbortSignal): Promise<unknown> {
  const r = await request(url, { signal, headers: { Accept: 'application/json' } });
  if (!r.ok) throw new RequestError(r.status);
  return r.json();
}
