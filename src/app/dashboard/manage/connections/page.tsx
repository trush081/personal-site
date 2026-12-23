import type { Metadata } from 'next';
import dayjs from 'dayjs';

import DisconnectSpotify from '@/components/Dashboard/DisconnectSpotify';
import { requireRole } from '@/lib/auth';
import { accessEnds, getConnectedAt, isSpotifyConfigured } from '@/lib/spotify';

export const metadata: Metadata = { title: 'Connections' };

const results: Record<string, { ok: boolean; text: string }> = {
  connected: { ok: true, text: 'Spotify is connected. Your top artists are on the Stats page.' },
  denied: { ok: false, text: 'Spotify was not connected, because access was not approved.' },
  failed: { ok: false, text: 'Spotify could not be connected. Please try again.' },
};

const Connections = async ({ searchParams }: { searchParams: Promise<{ spotify?: string }> }) => {
  await requireRole('owner');

  const { spotify } = await searchParams;
  const result = spotify && Object.hasOwn(results, spotify) ? results[spotify] : undefined;
  const configured = isSpotifyConfigured();
  const connectedAt = await getConnectedAt();
  const ends = connectedAt ? accessEnds(connectedAt) : undefined;
  const ended = ends ? ends < new Date() : false;

  return (
    <>
      <header>
        <div className="title">
          <h2>Connections</h2>
          <p>Other services the site reads from</p>
        </div>
      </header>

      <h3>Spotify</h3>
      {result && <p className={result.ok ? 'dashboard-ok' : 'dashboard-error'} role="status">{result.text}</p>}
      {!configured && (
        <p>Not set up yet. Add <code>SPOTIFY_CLIENT_ID</code> and <code>SPOTIFY_CLIENT_SECRET</code> in Vercel, then redeploy.</p>
      )}
      {configured && !ends && <p>Shows your top five artists on the Stats page.</p>}
      {ends && (
        <p>
          {ended
            ? <>The connection ended on <strong>{dayjs(ends).format('MMMM D, YYYY')}</strong>. Reconnect to show your top artists again.</>
            : <>Connected until <strong>{dayjs(ends).format('MMMM D, YYYY')}</strong>. Spotify ends access every 6 months, so reconnect before then.</>}
        </p>
      )}
      {configured && (
        <div className="dashboard-actions">
          {/* A plain link: this leaves the site, so it must not be prefetched. */}
          <a className="dashboard-button" href="/dashboard/manage/connections/spotify">{ends ? 'Reconnect Spotify' : 'Connect Spotify'}</a>
          {ends && <DisconnectSpotify />}
        </div>
      )}
    </>
  );
};

export default Connections;
