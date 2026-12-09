#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

name=$(gh repo view --json name --jq .name)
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

# Brevo sends the email. One account serves every app, and a key that may only send email is enough.
if ! keep "Email through Brevo" BREVO_API_KEY EMAIL_FROM; then
  echo "Create a Brevo API key at https://app.brevo.com/settings/keys/api, or reuse your existing one."
  read -rsp "Brevo API key (hidden): " brevo_key
  echo
  echo "The address email comes from must be a sender confirmed in Brevo, at https://app.brevo.com/senders."
  # The API sends from addresses Neon does not fix, which no allowlist can name.
  echo "Brevo must also accept API calls from any IP: turn blocking off at https://app.brevo.com/security/authorised_ips."
  read -rp "Sender address: " address

  # A test email to the sender itself proves both the key and the sender before either is saved.
  body=$(node -p 'JSON.stringify({
    sender: { name: process.argv[1], email: process.argv[2] },
    to: [{ email: process.argv[2] }],
    subject: `${process.argv[1]} can send email`,
    textContent: `pnpm setup:auth sent this to check that ${process.argv[1]} can send email through Brevo.`,
  })' "$name" "$address")
  response=$(curl -sS -w '\n%{http_code}' -H "api-key: $brevo_key" -H 'Content-Type: application/json' \
    -H 'Accept: application/json' -d "$body" https://api.brevo.com/v3/smtp/email)
  if [[ ${response##*$'\n'} != 2* ]]; then
    echo "Brevo refused the test email (${response##*$'\n'}): ${response%$'\n'*}" >&2
    exit 1
  fi

  gh secret set BREVO_API_KEY --body "$brevo_key"
  gh variable set EMAIL_FROM --body "$name <$address>"
  echo "Brevo sent a test email to $address."
fi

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

echo "Sign-in and email are set up; the next deploy of the API picks them up."
