#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"

if [[ ! -f "${ROOT_DIR}/.env.deploy" ]]; then
  echo "ERROR: ${ROOT_DIR}/.env.deploy not found." >&2
  exit 1
fi

source "${ROOT_DIR}/.env.deploy"

echo "Pushing main to GitHub..."
MANUAL_PUSH_APPROVED=1 git push origin main

echo "Triggering Coolify deploy on 192.168.1.212..."
curl -fsS -X POST \
  -H "Authorization: Bearer ${COOLIFY_API_TOKEN}" \
  "${COOLIFY_DEPLOY_WEBHOOK}"
echo ""
