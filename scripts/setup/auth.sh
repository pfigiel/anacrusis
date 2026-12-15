#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

web_origin=$(gh variable get WEB_ORIGIN)
set_already=$(gh secret list --json name --jq '.[].name'; gh variable list --json name --jq '.[].name')

# True when every name given is set and the developer keeps it, so running again skips what works.
keep() {
  local label=$1
  shift
  for key in "$@"; do grep -qx "$key" <<<"$set_already" || return 1; done
  read -rp "$label is set up already. Replace it? [y/N] " answer
  [ "$answer" != y ]
}

# Set once and kept: a new secret signs every user out.
grep -qx BETTER_AUTH_SECRET <<<"$set_already" ||
  gh secret set BETTER_AUTH_SECRET --body "$(openssl rand -base64 32)"

if ! keep "Google sign-in" GOOGLE_CLIENT_ID GOOGLE_CLIENT_SECRET; then
  # Google offers no API or CLI to create an OAuth client, so this part is done by hand.
  cat <<EOF
Google sign-in needs an OAuth client, made in the Google Cloud console:

1. Pick or create a project at https://console.cloud.google.com/projectcreate.
2. At https://console.cloud.google.com/auth/overview, set up Google Auth Platform: the app's
   name and support email, audience External. Then under Audience, publish the app; while it
   is in testing, only the test users listed there can sign in.
3. At https://console.cloud.google.com/auth/clients/create, create a client of type Web
   application with these authorized redirect URIs:
     $web_origin/api/auth/callback/google
     http://localhost:5173/api/auth/callback/google

Pull request previews sign in through the first address, so they need none of their own.

EOF

  read -rp "Client ID: " client_id
  read -rsp "Client secret (hidden): " client_secret
  echo

  gh secret set GOOGLE_CLIENT_ID --body "$client_id"
  gh secret set GOOGLE_CLIENT_SECRET --body "$client_secret"

  # Gitignored, and read by the API's dev server, so Google sign-in works locally too.
  env_file=apps/backend/.env.local
  {
    grep -v '^GOOGLE_CLIENT_' "$env_file" 2>/dev/null || true
    echo "GOOGLE_CLIENT_ID=$client_id"
    echo "GOOGLE_CLIENT_SECRET=$client_secret"
  } >"$env_file.tmp"
  mv "$env_file.tmp" "$env_file"
fi

echo "Sign-in is set up; the next deploy of the API picks it up."
