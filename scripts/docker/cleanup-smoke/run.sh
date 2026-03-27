#!/usr/bin/env bash
set -euo pipefail

cd /repo

export CRIXLY_STATE_DIR="/tmp/crixly-test"
export CRIXLY_CONFIG_PATH="${CRIXLY_STATE_DIR}/crixly.json"

echo "==> Build"
pnpm build

echo "==> Seed state"
mkdir -p "${CRIXLY_STATE_DIR}/credentials"
mkdir -p "${CRIXLY_STATE_DIR}/agents/main/sessions"
echo '{}' >"${CRIXLY_CONFIG_PATH}"
echo 'creds' >"${CRIXLY_STATE_DIR}/credentials/marker.txt"
echo 'session' >"${CRIXLY_STATE_DIR}/agents/main/sessions/sessions.json"

echo "==> Reset (config+creds+sessions)"
pnpm crixly reset --scope config+creds+sessions --yes --non-interactive

test ! -f "${CRIXLY_CONFIG_PATH}"
test ! -d "${CRIXLY_STATE_DIR}/credentials"
test ! -d "${CRIXLY_STATE_DIR}/agents/main/sessions"

echo "==> Recreate minimal config"
mkdir -p "${CRIXLY_STATE_DIR}/credentials"
echo '{}' >"${CRIXLY_CONFIG_PATH}"

echo "==> Uninstall (state only)"
pnpm crixly uninstall --state --yes --non-interactive

test ! -d "${CRIXLY_STATE_DIR}"

echo "OK"
