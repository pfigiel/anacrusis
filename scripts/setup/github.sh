#!/usr/bin/env bash
set -euo pipefail

repo=$(gh repo view --json nameWithOwner --jq .nameWithOwner)

gh api --method PATCH "repos/$repo" \
  --field allow_merge_commit=true \
  --field allow_squash_merge=false \
  --field allow_rebase_merge=false \
  --field allow_auto_merge=true \
  --field delete_branch_on_merge=true \
  --raw-field merge_commit_title=PR_TITLE \
  --raw-field merge_commit_message=PR_BODY \
  --jq '"Merge settings applied to \(.full_name)"'

# Without required checks, auto-merge would merge a pull request at once; this makes it wait for CI.
# The contexts are the job names in .github/workflows/ci.yml, previews included.
ruleset='{
  "name": "main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [{
    "type": "required_status_checks",
    "parameters": {
      "strict_required_status_checks_policy": false,
      "required_status_checks": [
        { "context": "static checks" },
        { "context": "build" },
        { "context": "end-to-end tests" },
        { "context": "deploy the API" },
        { "context": "deploy the web app" }
      ]
    }
  }]
}'
id=$(gh api "repos/$repo/rulesets" --jq '.[] | select(.name == "main") | .id')
if [ -n "$id" ]; then
  gh api --method PUT "repos/$repo/rulesets/$id" --input - <<<"$ruleset" >/dev/null
else
  gh api --method POST "repos/$repo/rulesets" --input - <<<"$ruleset" >/dev/null
fi
echo "main accepts only commits that passed CI."
