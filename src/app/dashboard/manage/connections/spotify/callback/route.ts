import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';

import { getAuthState } from '@/lib/auth';
import {
  isSpotifyConfigured, saveConnection, SPOTIFY_CALLBACK, SPOTIFY_STATE_COOKIE, SPOTIFY_TAG,
} from '@/lib/spotify';

// Where Spotify sends the owner back to.
export const GET = async (request: NextRequest) => {
  if ((await getAuthState()).status !== 'owner') return NextResponse.redirect(new URL('/dashboard', request.url));

  const finish = (result: 'connected' | 'denied' | 'failed') => {
    const url = new URL('/dashboard/manage/connections', request.url);
    url.searchParams.set('spotify', result);
    const response = NextResponse.redirect(url);
    response.cookies.set(SPOTIFY_STATE_COOKIE, '', { path: SPOTIFY_CALLBACK, maxAge: 0 });
    return response;
  };

  const params = request.nextUrl.searchParams;
  const state = request.cookies.get(SPOTIFY_STATE_COOKIE)?.value;
  if (!isSpotifyConfigured() || !state || params.get('state') !== state) return finish('failed');
  const code = params.get('code');
  if (!code) return finish(params.get('error') === 'access_denied' ? 'denied' : 'failed');

  try {
    await saveConnection(code, new URL(SPOTIFY_CALLBACK, request.url).toString());
  } catch (e) {
    console.error('Spotify connection failed:', e instanceof Error ? e.message : e);
    return finish('failed');
  }
  revalidateTag(SPOTIFY_TAG, { expire: 0 });
  revalidatePath('/stats');
  return finish('connected');
};
