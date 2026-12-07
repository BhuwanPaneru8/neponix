#!/usr/bin/env bash
# docker compose with exactly the files and settings deploy.sh uses. Use it for every one-off
# command on the server, so none of them recreates a container without its settings (D-127):
# on a server under 2 GB it adds deploy/compose.micro.yml (memory caps, small Postgres), and it
# keeps APP_VERSION at the checked-out commit.
#   bash deploy/dc.sh ps
#   bash deploy/dc.sh logs -f --tail 200 api
#   bash deploy/dc.sh run --rm tools node dist/scripts/create-staff.js --email <email> --name '<name>' --role owner
set -euo pipefail
cd "$(dirname "$0")/.."
ENV_FILE="${ENV_FILE:-deploy/.env.production}"
FILES=(-f deploy/compose.yml)
MEM_MB="$(awk '/MemTotal/{print int($2/1024)}' /proc/meminfo 2>/dev/null || echo 99999)"
if [ "${MICRO_MODE:-auto}" = "1" ] || { [ "${MICRO_MODE:-auto}" = "auto" ] && [ "$MEM_MB" -lt 2048 ]; }; then
  FILES+=(-f deploy/compose.micro.yml)
fi
APP_VERSION="${APP_VERSION:-$(git rev-parse --short HEAD 2>/dev/null || echo local)}"
export APP_VERSION
exec docker compose "${FILES[@]}" --env-file "$ENV_FILE" "$@"
