'use client';

import { useState, useTransition } from 'react';

import { disconnectSpotify } from '@/lib/actions/connections';

const DisconnectSpotify = () => {
  const [error, setError] = useState('');
  const [pending, startTransition] = useTransition();

  const disconnect = () => {
    if (!window.confirm('Disconnect Spotify? Your top artists will disappear from the Stats page.')) return;
    startTransition(async () => {
      const result = await disconnectSpotify();
      setError(result.ok ? '' : result.error ?? 'Could not disconnect.');
    });
  };

  return (
    <>
      <button type="button" className="small" onClick={disconnect} disabled={pending}>
        {pending ? 'Disconnecting…' : 'Disconnect'}
      </button>
      {error && <p className="dashboard-error" role="alert">{error}</p>}
    </>
  );
};

export default DisconnectSpotify;
