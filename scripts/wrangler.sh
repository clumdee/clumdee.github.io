#!/usr/bin/env bash
set -euo pipefail

# Ensure Node v22 from nvm is available in non-interactive shells when present
if ! command -v node >/dev/null 2>&1 && [ -d "${HOME}/.nvm/versions/node" ]; then
  NVM_BIN=$(ls -d "${HOME}/.nvm/versions/node"/v22.*/bin 2>/dev/null | sort -V | tail -n 1 || true)
  if [ -n "${NVM_BIN}" ]; then
    export PATH="${NVM_BIN}:${PATH}"
  fi
fi

# Load .env when present (e.g., CLOUDFLARE_API_TOKEN) without exposing values
if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

exec ./node_modules/.bin/wrangler "$@"
