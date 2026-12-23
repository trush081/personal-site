'use client';

import { useState } from 'react';

const CopyEmail = ({ email }: { email: string }) => {
  const [status, setStatus] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied');
    } catch {
      setStatus('Could not copy');
    }
    setTimeout(() => setStatus(''), 2500);
  };

  return (
    <>
      <button type="button" onClick={copy}>{status || 'Copy email'}</button>
      <span className="visually-hidden" role="status">{status}</span>
    </>
  );
};

export default CopyEmail;
