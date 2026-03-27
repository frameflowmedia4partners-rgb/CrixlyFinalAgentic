#!/usr/bin/env bash
set -euo pipefail

if git grep -n -i "openclaw" >/dev/null 2>&1; then
  echo "ERROR: banned string 'openclaw' found in repository." >&2
  git grep -n -i "openclaw" | head -n 200 >&2
  exit 1
fi

echo "OK: no banned strings found."
