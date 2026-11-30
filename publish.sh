#!/usr/bin/env bash
# One-step publish to GitHub Pages. Run from inside this folder:  bash publish.sh
set -e
REPO=academic-artifact-submission
command -v git >/dev/null || { echo "Install Git first: xcode-select --install"; exit 1; }
if ! command -v gh >/dev/null; then
  if command -v brew >/dev/null; then brew install gh; else echo "Install GitHub CLI from https://cli.github.com and run again."; exit 1; fi
fi
gh auth status >/dev/null 2>&1 || gh auth login --web --git-protocol https
USER=$(gh api user --jq .login)
[ -d .git ] || { git init -b main; git add -A; git commit -m "Academic artifact submission"; }
if gh repo view "$USER/$REPO" >/dev/null 2>&1; then
  git remote get-url origin >/dev/null 2>&1 || git remote add origin "https://github.com/$USER/$REPO.git"
  git push -u origin main
else
  gh repo create "$REPO" --public --source . --push
fi
gh api -X POST "repos/$USER/$REPO/pages" -f build_type=workflow >/dev/null 2>&1 || gh api -X PUT "repos/$USER/$REPO/pages" -f build_type=workflow >/dev/null 2>&1 || true
gh workflow run deploy.yml -R "$USER/$REPO" >/dev/null 2>&1 || true
echo
echo "Done. Deploying now (about 1-2 minutes):"
echo "  Portal: https://$USER.github.io/$REPO/"
echo "  Repo:   https://github.com/$USER/$REPO"
