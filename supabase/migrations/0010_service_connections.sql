-- Keys for other services the site reads from (Spotify, for the Stats page).
-- Only the server's secret key may touch this table: row-level security is on with no
-- policies, and the public roles have no privileges, so a key can never reach a browser.
create table public.service_connections (
  service text primary key check (service in ('spotify')),
  refresh_token text not null,
  -- When the owner signed in to the service. Spotify's access ends 6 months after this.
  connected_at timestamptz not null default now()
);

alter table public.service_connections enable row level security;
revoke all on public.service_connections from public, anon, authenticated;
grant select, insert, update, delete on public.service_connections to service_role;
