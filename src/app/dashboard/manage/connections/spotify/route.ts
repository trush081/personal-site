import { randomBytes } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';

import { getAuthState } from '@/lib/auth';
import {
  authorizeUrl, isSpotifyConfigured, SPOTIFY_CALLBACK, SPOTIFY_STATE_COOKIE,
} from '@/lib/spotify';

// "Connect Spotify": sends the owner to Spotify to approve.
export const GET = async (request: NextRequest) => {
  if ((await getAuthState()).status !== 'owner') return NextResponse.redirect(new URL('/dashboard', request.url));
  if (!isSpotifyConfigured()) return NextResponse.redirect(new URL('/dashboard/manage/connections', request.url));

  // Spotify returns the state, which proves the callback belongs to this browser's request.
  const state = randomBytes(16).toString('hex');
  const response = NextResponse.redirect(authorizeUrl(new URL(SPOTIFY_CALLBACK, request.url).toString(), state));
  response.cookies.set(SPOTIFY_STATE_COOKIE, state, {
    httpOnly: true,
    secure: request.nextUrl.protocol === 'https:',
    sameSite: 'lax', // must survive the trip back from spotify.com
    path: SPOTIFY_CALLBACK,
    maxAge: 600,
  });
  return response;
};
