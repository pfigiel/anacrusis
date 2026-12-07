#!/usr/bin/env bash
set -euo pipefail

repo=$(gh repo view --json nameWithOwner --jq .nameWithOwner)

gh api --method PATCH "repos/$repo" \
  --field allow_merge_commit=true \
  --field allow_squash_merge=false \
  --field allow_rebase_merge=false \
  --raw-field merge_commit_title=PR_TITLE \
  --raw-field merge_commit_message=PR_BODY \
  --jq '"Merge settings applied to \(.full_name)"'
