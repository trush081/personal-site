import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const db = vi.hoisted(() => ({ row: null as { refresh_token: string } | null, updates: [] as unknown[] }));

vi.mock('server-only', () => ({}));
vi.mock('next/cache', () => ({ unstable_cache: (fn: unknown) => fn }));
vi.mock('@/lib/supabase/admin', () => ({
  isAdminApiConfigured: () => true,
  default: () => ({
    from: () => ({
      select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: db.row, error: null }) }) }),
      update: (value: unknown) => {
        db.updates.push(value);
        return { eq: () => ({ eq: async () => ({ error: null }) }) };
      },
    }),
  }),
}));

import { accessEnds, readTopArtists } from './spotify';

const respond = (token: unknown, artists: unknown = {}, artistsStatus = 200) => {
  vi.stubGlobal('fetch', vi.fn(async (url: string) => (
    url.includes('accounts.spotify.com')
      ? Response.json(token)
      : Response.json(artists, { status: artistsStatus })
  )));
};

beforeEach(() => { db.row = { refresh_token: 'old' }; db.updates = []; });
afterEach(() => vi.unstubAllGlobals());

describe('accessEnds', () => {
  it.each([
    ['2026-12-23T16:00:00Z', '2027-06-23'],
    ['2026-08-31T12:00:00Z', '2027-02-28'],
  ])('is 6 months after %s', (from, to) => {
    expect(accessEnds(from).toISOString().slice(0, 10)).toBe(to);
  });
});

describe('readTopArtists', () => {
  it('returns names and links, and nothing else', async () => {
    respond({ access_token: 'a' }, { items: [{ name: 'X', external_urls: { spotify: 'https://open.spotify.com/artist/x' }, id: '1' }] });
    expect(await readTopArtists()).toEqual([{ name: 'X', link: 'https://open.spotify.com/artist/x' }]);
    expect(db.updates).toEqual([]);
  });

  it('keeps a replacement token without moving the connection date', async () => {
    respond({ access_token: 'a', refresh_token: 'new' }, { items: [] });
    await readTopArtists();
    expect(db.updates).toEqual([{ refresh_token: 'new' }]);
  });

  it('has nothing to show when never connected or when access has ended', async () => {
    respond({ error: 'invalid_grant' });
    expect(await readTopArtists()).toBeNull();
    db.row = null;
    expect(await readTopArtists()).toBeNull();
  });

  it('throws when Spotify is down, so the last good list stays cached', async () => {
    respond({ access_token: 'a' }, {}, 503);
    await expect(readTopArtists()).rejects.toThrow('503');
    respond({ error: 'server_error' });
    await expect(readTopArtists()).rejects.toThrow('No Spotify access token');
  });
});
