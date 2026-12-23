import 'server-only';

import { unstable_cache } from 'next/cache';

import createAdminClient, { isAdminApiConfigured } from '@/lib/supabase/admin';

// The owner's Spotify connection. The refresh token stays in `service_connections`, which only
// the secret key can read. Visitors only ever get the artist names and links.

export const SPOTIFY_TAG = 'spotify';
export const SPOTIFY_CALLBACK = '/dashboard/manage/connections/spotify/callback';
export const SPOTIFY_STATE_COOKIE = 'spotify_state';

const SCOPE = 'user-top-read'; // top artists and songs, nothing else
const ACCESS_MONTHS = 6; // Spotify ends access this long after sign-in, however much it's used
const REFRESH_SECONDS = 6 * 60 * 60;
const TIMEOUT_MS = 5000;

export interface Artist {
  name: string;
  link: string;
}

export const isSpotifyConfigured = () => (
  Boolean(process.env.SPOTIFY_CLIENT_ID && process.env.SPOTIFY_CLIENT_SECRET) && isAdminApiConfigured()
);

export const accessEnds = (connectedAt: string): Date => {
  const end = new Date(connectedAt);
  const day = end.getUTCDate();
  end.setUTCMonth(end.getUTCMonth() + ACCESS_MONTHS);
  // August 31 plus 6 months would roll over into March.
  if (end.getUTCDate() !== day) end.setUTCDate(0);
  return end;
};

export const authorizeUrl = (redirectUri: string, state: string) => {
  const url = new URL('https://accounts.spotify.com/authorize');
  url.search = new URLSearchParams({
    client_id: process.env.SPOTIFY_CLIENT_ID!,
    response_type: 'code',
    redirect_uri: redirectUri,
    scope: SCOPE,
    state,
  }).toString();
  return url;
};

const requestToken = (body: Record<string, string>) => fetch('https://accounts.spotify.com/api/token', {
  method: 'POST',
  headers: {
    Authorization: `Basic ${Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString('base64')}`,
  },
  body: new URLSearchParams(body),
  signal: AbortSignal.timeout(TIMEOUT_MS),
});

const connections = () => createAdminClient().from('service_connections');

// Callers must have checked that this is the owner.
export const saveConnection = async (code: string, redirectUri: string) => {
  const res = await requestToken({ grant_type: 'authorization_code', code, redirect_uri: redirectUri });
  if (!res.ok) throw new Error(`Spotify refused the code (${res.status})`);
  const { refresh_token: refreshToken } = await res.json() as { refresh_token?: string };
  if (!refreshToken) throw new Error('Spotify sent no refresh token');

  const { error } = await connections().upsert({
    service: 'spotify', refresh_token: refreshToken, connected_at: new Date().toISOString(),
  });
  if (error) throw new Error(error.message);
};

export const deleteConnection = async () => {
  const { error } = await connections().delete().eq('service', 'spotify');
  if (error) throw new Error(error.message);
};

// When the connection was made, or null if there isn't one.
export const getConnectedAt = async (): Promise<string | null> => {
  if (!isSpotifyConfigured()) return null;
  const { data, error } = await connections().select('connected_at').eq('service', 'spotify').maybeSingle();
  if (error) throw new Error(error.message);
  return data?.connected_at ?? null;
};

const REMIND_DAYS = 14;

// For the dashboard's reminder. A failed read must not take the dashboard down with it.
export const spotifyNeedsReconnect = async (): Promise<boolean> => {
  try {
    const connectedAt = await getConnectedAt();
    return Boolean(connectedAt)
      && accessEnds(connectedAt!).getTime() - Date.now() < REMIND_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
};

// Null means there is nothing to show until the owner connects again. Anything that may fix
// itself throws, so the cache keeps the last good list instead.
export const readTopArtists = async (): Promise<Artist[] | null> => {
  const { data, error } = await connections().select('refresh_token').eq('service', 'spotify').maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return null;

  const tokenRes = await requestToken({ grant_type: 'refresh_token', refresh_token: data.refresh_token });
  const token = await tokenRes.json() as { access_token?: string; refresh_token?: string; error?: string };
  if (token.error === 'invalid_grant') return null; // expired, or removed in the Spotify account
  if (!token.access_token) throw new Error(`No Spotify access token (${tokenRes.status})`);

  // Spotify may hand out a replacement. It doesn't extend the 6 months, so connected_at stays.
  // Matching on the old token means this can't undo a reconnect that happened meanwhile.
  if (token.refresh_token && token.refresh_token !== data.refresh_token) {
    await connections().update({ refresh_token: token.refresh_token })
      .eq('service', 'spotify').eq('refresh_token', data.refresh_token);
  }

  const res = await fetch('https://api.spotify.com/v1/me/top/artists?time_range=short_term&limit=5', {
    headers: { Authorization: `Bearer ${token.access_token}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`No Spotify top artists (${res.status})`);
  const { items } = await res.json() as { items: { name: string; external_urls: { spotify: string } }[] };
  return items.map((a) => ({ name: a.name, link: a.external_urls.spotify }));
};

const cachedTopArtists = unstable_cache(readTopArtists, ['spotify-top-artists'], {
  revalidate: REFRESH_SECONDS,
  tags: [SPOTIFY_TAG],
});

export const getTopArtists = async () => (isSpotifyConfigured() ? cachedTopArtists() : null);
