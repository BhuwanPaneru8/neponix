#!/usr/bin/env bash
# Deploys the current main branch on the VM (ADR-0002):  bash deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
ENV_FILE="${ENV_FILE:-deploy/.env.production}"
[ -f "$ENV_FILE" ] || { echo "Missing $ENV_FILE (copy deploy/.env.production.example)"; exit 1; }
COMPOSE_FILES=(-f deploy/compose.yml)
# A server with under 2 GB of RAM (Oracle's free AMD micro, D-127) gets the small-memory settings
# and runs images built on the Mac (deploy/ship-images.sh) instead of building them itself.
MEM_MB="$(awk '/MemTotal/{print int($2/1024)}' /proc/meminfo 2>/dev/null || echo 99999)"
MICRO=0
if [ "${MICRO_MODE:-auto}" = "1" ] || { [ "${MICRO_MODE:-auto}" = "auto" ] && [ "$MEM_MB" -lt 2048 ]; }; then
  MICRO=1
  COMPOSE_FILES+=(-f deploy/compose.micro.yml)
fi
BUILD="${BUILD:-$([ "$MICRO" = 1 ] && echo 0 || echo 1)}"
DC=(docker compose "${COMPOSE_FILES[@]}" --env-file "$ENV_FILE")

if [ "${SKIP_PULL:-0}" != "1" ]; then git pull --ff-only; fi
export APP_VERSION
APP_VERSION="$(git rev-parse --short HEAD 2>/dev/null || echo local)"

if [ "$BUILD" = "1" ]; then
  echo "==> Building images ($APP_VERSION)"
  "${DC[@]}" build
else
  echo "==> Using images shipped from the Mac ($APP_VERSION, small-memory mode: $MICRO)"
  for img in neponix-api:latest neponix-web:latest; do
    docker image inspect "$img" >/dev/null 2>&1 || { echo "Missing $img: run deploy/ship-images.sh on the Mac first"; exit 1; }
  done
fi

echo "==> Database up, then migrations"
"${DC[@]}" up -d postgres
"${DC[@]}" run --rm tools node dist/scripts/migrate.js

echo "==> Starting the stack"
"${DC[@]}" up -d --remove-orphans --no-build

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
