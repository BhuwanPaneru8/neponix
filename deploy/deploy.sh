#!/usr/bin/env bash
# Deploys the current main branch on the VM (ADR-0002):  bash deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
ENV_FILE="${ENV_FILE:-deploy/.env.production}"
[ -f "$ENV_FILE" ] || { echo "Missing $ENV_FILE (copy deploy/.env.production.example)"; exit 1; }
DC=(docker compose -f deploy/compose.yml --env-file "$ENV_FILE")

if [ "${SKIP_PULL:-0}" != "1" ]; then git pull --ff-only; fi
export APP_VERSION
APP_VERSION="$(git rev-parse --short HEAD 2>/dev/null || echo local)"

echo "==> Building images ($APP_VERSION)"
"${DC[@]}" build

echo "==> Database up, then migrations"
"${DC[@]}" up -d postgres
"${DC[@]}" run --rm tools node dist/scripts/migrate.js

echo "==> Starting the stack"
"${DC[@]}" up -d --remove-orphans

echo "==> Health check"
for i in $(seq 1 30); do
  if "${DC[@]}" exec -T api node -e "fetch('http://127.0.0.1:4010/v1/health/ready').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"; then
    echo "Healthy: $APP_VERSION"
    docker image prune -f >/dev/null
    exit 0
  fi
  sleep 2
done
echo "API did not become healthy; recent logs:"; "${DC[@]}" logs --tail 80 api; exit 1
