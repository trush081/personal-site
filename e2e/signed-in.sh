#!/usr/bin/env bash
# Runs the signed-in tests against a throwaway Supabase in Docker (e2e/supabase). Never touches
# the live project: every Supabase variable is overwritten with the local one, and real
# environment variables win over .env.local. Leaves a .next build that points at that database.
set -euo pipefail
cd "$(dirname "$0")/.."

# Pinned so Supabase only changes here on purpose. Dependabot doesn't update this.
supabase() { npx --yes supabase@3.8.0 --workdir e2e "$@"; }

# Every run starts from an empty database, and nothing is left running afterwards.
stop() { supabase stop --no-backup >/dev/null 2>&1 || true; }
trap stop EXIT
stop

echo '[]' > e2e/supabase/signing_keys.json
supabase gen signing-key --append --yes >/dev/null

# Only what the site uses: database, sign-in, API, file storage.
# Output goes to a file because it includes the local keys; shown only on failure.
log=$(mktemp)
if ! supabase start -x realtime,imgproxy,mailpit,postgres-meta,studio,edge-runtime,logflare,vector,supavisor >"$log" 2>&1; then
  cat "$log"
  exit 1
fi

status=$(supabase status -o env 2>/dev/null)
value() { sed -n "s/^$1=\"\{0,1\}\([^\"]*\)\"\{0,1\}$/\1/p" <<<"$status"; }
NEXT_PUBLIC_SUPABASE_URL=$(value API_URL)
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=$(value PUBLISHABLE_KEY)
SUPABASE_SECRET_KEY=$(value SECRET_KEY)
export NEXT_PUBLIC_SUPABASE_URL NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY SUPABASE_SECRET_KEY

# Made-up, so the Connections page has something to work with. No test signs in to Spotify.
export SPOTIFY_CLIENT_ID=e2e SPOTIFY_CLIENT_SECRET=e2e

npm run build
npx playwright test --project=signed-in
