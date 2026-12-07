#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

neon() { pnpm --silent neon "$@"; }

name=$(gh repo view --json name --jq .name)

# Without a terminal on stdin, neon me fails instead of starting a sign-in whose prompt the redirect would hide.
if ! neon me </dev/null >/dev/null 2>&1; then
  echo "Sign in to Neon in the browser window that opens."
  neon login
fi

# Project commands prompt for an organization unless given one, and the prompt would land in the JSON pipes.
orgs=$(neon orgs list -o json | node -p "JSON.parse(require('fs').readFileSync(0)).map((o) => o.id + '  ' + o.name).join('\n')")
if [ "$(wc -l <<<"$orgs")" -eq 1 ]; then
  org_id=${orgs%% *}
else
  echo "$orgs"
  read -rp "Neon organization ID for $name: " org_id
fi

project_id=$(neon projects list --org-id "$org_id" -o json |
  node -p "JSON.parse(require('fs').readFileSync(0)).find((p) => p.name === process.argv[1])?.id ?? ''" "$name")

if [ -z "$project_id" ]; then
  read -rp "Neon region for $name (aws-us-east-1, aws-us-east-2, aws-eu-central-1, aws-ap-southeast-1) [aws-eu-central-1]: " region
  project_id=$(neon projects create --org-id "$org_id" --name "$name" --region-id "${region:-aws-eu-central-1}" --no-secrets -o json |
    node -p "JSON.parse(require('fs').readFileSync(0)).project.id")
fi

key_name="$name GitHub Actions"

# Revoked first so that running again replaces the key instead of piling them up.
# A project-scoped key belongs to the organization, so it is not among the account's keys.
neon api-keys list --org-id "$org_id" -o json |
  node -e "for (const k of JSON.parse(require('fs').readFileSync(0))) if (k.name === process.argv[1]) console.log(k.id)" "$key_name" |
  while read -r id; do neon api-keys revoke "$id" --org-id "$org_id"; done

# Captured first: piped straight into gh, a failed create would still overwrite the secret with nothing.
api_key=$(neon api-keys create --name "$key_name" --project-id "$project_id" -o json |
  node -p "JSON.parse(require('fs').readFileSync(0)).key")
gh secret set NEON_API_KEY --body "$api_key"
gh secret set NEON_PROJECT_ID --body "$project_id"

echo "Neon project $name is set up; GitHub Actions migrates and deploys it."
