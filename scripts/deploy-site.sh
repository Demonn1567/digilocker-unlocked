#!/usr/bin/env bash
# Builds the public site and pushes it to the public site repo (GitHub Pages serves it).
#   bash scripts/deploy-site.sh
set -euo pipefail
REPO="${SITE_REPO:-Demonn1567/digilocker-unlocked-site}"
BASE="/${REPO#*/}/"
OUT="$(mktemp -d)"
node scripts/build-site.mjs "$OUT" "$BASE"
git clone --depth 1 "https://github.com/$REPO.git" "$OUT.repo"
rsync -a --delete --exclude .git "$OUT/" "$OUT.repo/"
cp deploy/site-README.md "$OUT.repo/README.md"
cd "$OUT.repo"
git add -A
git commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%MZ)" || { echo "nothing to deploy"; exit 0; }
git push -q
echo "deployed → https://${REPO%%/*}.github.io/${REPO#*/}/" | tr '[:upper:]' '[:lower:]'
