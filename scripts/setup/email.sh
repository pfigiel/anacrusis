#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

name=$(gh repo view --json name --jq .name)
host=smtp-relay.brevo.com
port=587
set_already=$(gh secret list --json name --jq '.[].name'; gh variable list --json name --jq '.[].name')

if grep -qx SMTP_PASSWORD <<<"$set_already" && grep -qx EMAIL_FROM <<<"$set_already"; then
  read -rp "Email through Brevo is set up already. Replace it? [y/N] " answer
  [ "$answer" = y ] || exit 0
fi

cat <<EOF
Brevo delivers the API's email over SMTP. One Brevo account serves every app, so reuse yours.

1. Sign in or sign up at https://app.brevo.com.
2. Confirm the address email comes from as a sender, at https://app.brevo.com/senders. Any
   address you can read works, a Gmail one included.
3. Create an SMTP key at https://app.brevo.com/settings/keys/smtp. The page shows the login
   beside it.
4. If IP blocking is on at https://app.brevo.com/security/authorised_ips, turn it off: the API
   sends from Neon, whose addresses are not fixed.

EOF

read -rp "SMTP login: " login
read -rsp "SMTP key (hidden): " key
echo
read -rp "Sender address: " address

# A test email to the sender itself proves the login, the key and the sender before any is saved.
# The credentials go through a file descriptor rather than the command line, where ps would show them.
printf 'From: %s <%s>\r\nTo: %s\r\nSubject: %s can send email\r\n\r\npnpm setup:email sent this to check that %s can send email through Brevo.\r\n' \
  "$name" "$address" "$address" "$name" "$name" |
  curl -sS --ssl-reqd --url "smtp://$host:$port" \
    --netrc-file <(printf 'machine %s login %s password %s\n' "$host" "$login" "$key") \
    --mail-from "$address" --mail-rcpt "$address" --upload-file - ||
  {
    echo "Brevo refused the test email; check the login, the key and that the sender is confirmed." >&2
    exit 1
  }

gh variable set SMTP_HOST --body "$host"
gh variable set SMTP_PORT --body "$port"
gh secret set SMTP_USER --body "$login"
gh secret set SMTP_PASSWORD --body "$key"
gh variable set EMAIL_FROM --body "$name <$address>"

echo "Brevo sent a test email to $address; the next deploy of the API sends through it."
