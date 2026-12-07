#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

vercel() { pnpm --silent vercel "$@"; }

name=$(gh repo view --json name --jq .name)

if ! vercel whoami >/dev/null 2>&1; then
  echo "Sign in to Vercel in the browser window that opens."
  vercel login
fi

echo "Choose the Vercel team that will own $name."
vercel teams switch

if ! vercel project inspect "$name" >/dev/null 2>&1; then
  vercel project create "$name"
fi

vercel project update "$name" --framework vite --root-directory apps/web --yes
project=$(vercel project inspect "$name" --json)
project_id=$(node -p "JSON.parse(process.argv[1]).id" "$project")
team=$(node -p "JSON.parse(process.argv[1]).owner.slug" "$project")
org_id=$(vercel teams list --json |
  node -p "JSON.parse(require('fs').readFileSync(0)).teams.find((t) => t.slug === process.argv[1]).id" "$team")

gh secret set VERCEL_ORG_ID --body "$org_id"
gh secret set VERCEL_PROJECT_ID --body "$project_id"
web_origin=$(vercel api "/v9/projects/$project_id/domains" |
  node -p "'https://' + JSON.parse(require('fs').readFileSync(0)).domains[0].name")
gh variable set WEB_ORIGIN --body "$web_origin"
echo "Create a token at https://vercel.com/account/settings/tokens scoped to $team, and paste it below."
gh secret set VERCEL_TOKEN

echo "Vercel project $name is set up; GitHub Actions deploys it."
