import { getTopArtists } from '@/lib/spotify';
import { isUsername, usernameKinds } from '@/lib/stat-kinds';
import type { Stat } from '@/data/stats';

// Numbers read from other sites. Each one returns null when its site is down, slow or answers
// with something unexpected, and the Stats page then leaves that tile out.
export interface LiveStat {
  value?: string;
  items?: Stat['items'];
  note?: string;
  link: string;
}

const REFRESH_SECONDS = 6 * 60 * 60;
const TIMEOUT_MS = 5000;

// Next keeps the last good answer and refreshes it in the background, so an outage only
// hides a tile that has never loaded.
const get = async (url: string): Promise<Response> => {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'personal-site-stats', Accept: 'application/json' },
    next: { revalidate: REFRESH_SECONDS },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`);
  return res;
};

const formatDate = (date: string | number) => (
  new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', timeZone: 'America/New_York' }).format(new Date(date))
);

interface Commit {
  commit: { author: { date: string } };
}

interface CommitCount {
  count: number;
  latest?: { repo: string; date: string };
}

const GITHUB = 'https://api.github.com';
const MAX_FORKS = 5; // GitHub allows 60 requests an hour without a token

const searchCommits = async (username: string, since: string): Promise<CommitCount> => {
  const q = encodeURIComponent(`author:${username} is:public author-date:>=${since}`);
  const res = await get(`${GITHUB}/search/commits?q=${q}&sort=author-date&order=desc&per_page=1`);
  const { total_count: count, items } = await res.json() as {
    total_count: number;
    items: (Commit & { repository: { name: string } })[];
  };
  return {
    count,
    latest: items[0] && { repo: items[0].repository.name, date: items[0].commit.author.date },
  };
};

const forkCommits = async (username: string, repo: string, since: string): Promise<CommitCount> => {
  const res = await get(`${GITHUB}/repos/${username}/${repo}/commits?author=${username}&since=${since}T00:00:00Z&per_page=1`);
  const commits = await res.json() as Commit[];
  // One commit per page, so the number of the last page is the number of commits.
  const lastPage = res.headers.get('link')?.match(/[?&]page=(\d+)[^>]*>; rel="last"/)?.[1];
  return {
    count: lastPage ? Number(lastPage) : commits.length,
    latest: commits[0] && { repo, date: commits[0].commit.author.date },
  };
};

// Commits to public repositories; private ones would need a token. GitHub's commit search
// skips forks, and this site's own repository is one, so those are counted separately.
const githubCommits = async (username: string): Promise<LiveStat | null> => {
  const from = new Date();
  from.setUTCFullYear(from.getUTCFullYear() - 1);
  const since = from.toISOString().slice(0, 10);

  const repos = await (await get(`${GITHUB}/users/${username}/repos?sort=pushed&per_page=100`)).json() as {
    name: string; fork: boolean; pushed_at: string;
  }[];
  const forks = repos.filter((r) => r.fork && r.pushed_at >= since).slice(0, MAX_FORKS);
  const counts = await Promise.all([
    searchCommits(username, since),
    ...forks.map((r) => forkCommits(username, r.name, since)),
  ]);

  const count = counts.reduce((sum, c) => sum + c.count, 0);
  const [latest] = counts.flatMap((c) => c.latest ?? [])
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  if (!latest) return null;
  return {
    value: count.toLocaleString('en-US'),
    note: `Latest: ${latest.repo}, ${formatDate(latest.date)}.`,
    link: `https://github.com/${username}`,
  };
};

interface ChessStats {
  chess_rapid?: { last?: { rating: number }; best?: { rating: number } };
}

const chessRapid = async (username: string): Promise<LiveStat | null> => {
  const { chess_rapid: rapid } = await (await get(
    `https://api.chess.com/pub/player/${username.toLowerCase()}/stats`,
  )).json() as ChessStats;
  if (!rapid?.last) return null;
  const isBelowBest = rapid.best && rapid.best.rating > rapid.last.rating;
  return {
    value: String(rapid.last.rating),
    note: `Rapid on Chess.com.${isBelowBest ? ` Best: ${rapid.best!.rating}.` : ''}`,
    link: `https://www.chess.com/member/${username}`,
  };
};

// Spotify's top artists cover roughly the last 4 weeks.
const spotifyArtists = async (): Promise<LiveStat | null> => {
  const artists = await getTopArtists();
  if (!artists?.length) return null;
  return { items: artists, link: 'https://open.spotify.com' };
};

const sources: Partial<Record<string, (username: string) => Promise<LiveStat | null>>> = {
  'github-commits': githubCommits,
  'chess-rapid': chessRapid,
  'spotify-artists': spotifyArtists,
};

const needsUsername = (kind?: string) => (usernameKinds as readonly (string | undefined)[]).includes(kind);

// Fills in the live tiles (for those, the saved `value` is the username) and drops the ones
// that have nothing to show. A note or link saved in the dashboard wins over the live one.
export const resolveStats = async (stats: Stat[]): Promise<Stat[]> => {
  const resolved = await Promise.all(stats.map(async (stat) => {
    const source = sources[stat.kind ?? 'text'];
    if (!source) return stat;
    if (needsUsername(stat.kind) && !isUsername(stat.value)) return null;
    try {
      const live = await source(stat.value);
      return live && {
        ...stat, value: live.value ?? '', items: live.items, note: stat.note || live.note, link: stat.link || live.link,
      };
    } catch {
      return null;
    }
  }));
  return resolved.filter((s) => s !== null);
};
