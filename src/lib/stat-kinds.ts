// Stats read from other sites (see live-stats.ts). For the username kinds, the saved value
// is the username; Spotify uses the connection made under Manage > Connections.
export const usernameKinds = ['github-commits', 'chess-rapid'] as const;
export const liveKinds = [...usernameKinds, 'spotify-artists'] as const;

export const isUsername = (text: string) => /^[a-z0-9_-]{1,40}$/i.test(text);
