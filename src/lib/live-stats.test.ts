import { afterEach, describe, expect, it, vi } from 'vitest';

const spotify = vi.hoisted(() => ({ getTopArtists: vi.fn() }));
vi.mock('@/lib/spotify', () => spotify);

import type { Stat } from '@/data/stats';
import { resolveStats } from './live-stats';

const respond = (body: unknown, status = 200) => {
  const fetchMock = vi.fn<(url: string) => Promise<Response>>(async () => new Response(JSON.stringify(body), { status }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};
const github: Stat = { key: 'g', label: 'Commits', value: 'someone', kind: 'github-commits' };
const chess: Stat = { key: 'c', label: 'Chess', value: 'Some_One', kind: 'chess-rapid' };
const plain: Stat = { key: 'p', label: 'City', value: 'Louisville', kind: 'text' };

afterEach(() => vi.unstubAllGlobals());

describe('resolveStats', () => {
  it('adds commits in forks, which the search skips, and shows the latest repository', async () => {
    const commit = (date: string) => ({ commit: { author: { date } } });
    const thisYear = new Date().toISOString();
    vi.stubGlobal('fetch', vi.fn(async (url: string) => {
      if (url.includes('/search/commits')) {
        return Response.json({ total_count: 1200, items: [{ ...commit('2026-07-16T12:00:00Z'), repository: { name: 'org' } }] });
      }
      if (url.includes('/users/someone/repos')) {
        return Response.json([
          { name: 'site', fork: true, pushed_at: thisYear },
          { name: 'old-fork', fork: true, pushed_at: '2020-01-01T00:00:00Z' },
          { name: 'org', fork: false, pushed_at: thisYear },
        ]);
      }
      expect(url).toContain('/repos/someone/site/commits?author=someone');
      return Response.json([commit('2026-12-23T16:00:00Z')], {
        headers: { link: '<https://api.github.com/x?per_page=1&page=2>; rel="next", <https://api.github.com/x?per_page=1&page=34>; rel="last"' },
      });
    }));
    expect(await resolveStats([github])).toEqual([{
      ...github, value: '1,234', note: 'Latest: site, December 23.', link: 'https://github.com/someone',
    }]);
  });

  it('shows the chess rapid rating', async () => {
    const fetchMock = respond({
      chess_rapid: { last: { rating: 900, date: 100 }, best: { rating: 950 } },
      chess_blitz: { last: { rating: 800, date: 200 }, best: { rating: 850 } },
      tactics: {},
    });
    expect(await resolveStats([chess])).toEqual([{
      ...chess, value: '900', note: 'Rapid on Chess.com. Best: 950.', link: 'https://www.chess.com/member/Some_One',
    }]);
    expect(fetchMock.mock.calls[0][0]).toBe('https://api.chess.com/pub/player/some_one/stats');
  });

  it('keeps a note and link written in the dashboard', async () => {
    respond({ chess_rapid: { last: { rating: 900, date: 100 } } });
    const [stat] = await resolveStats([{ ...chess, note: 'Mine', link: '/about' }]);
    expect(stat).toMatchObject({ note: 'Mine', link: '/about' });
  });

  it.each([
    ['an error', {}, 503],
    ['an unexpected answer', { message: 'hi' }, 200],
    ['no games or commits', { total_count: 0, items: [] }, 200],
  ])('leaves live tiles out on %s, and keeps the rest', async (_name, body, status) => {
    respond(body, status);
    expect(await resolveStats([github, plain, chess])).toEqual([plain]);
  });

  it('lists Spotify artists, and hides the tile when there are none', async () => {
    const stat: Stat = { key: 's', label: 'Artists', value: '', kind: 'spotify-artists' };
    const artists = [{ name: 'A', link: 'https://open.spotify.com/artist/a' }];
    spotify.getTopArtists.mockResolvedValueOnce(artists);
    expect(await resolveStats([stat])).toMatchObject([{ items: artists, link: 'https://open.spotify.com' }]);
    spotify.getTopArtists.mockResolvedValueOnce(null);
    expect(await resolveStats([stat])).toEqual([]);
    spotify.getTopArtists.mockRejectedValueOnce(new Error('down'));
    expect(await resolveStats([stat])).toEqual([]);
  });

  it('never puts anything but a username in a request', async () => {
    const fetchMock = respond({});
    expect(await resolveStats([{ ...chess, value: '../x?y' }])).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
