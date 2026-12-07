#!/usr/bin/env bash
# Proves the latest backup can be restored (charter Part O): restores into a scratch database,
# counts key tables, then drops it. Production data is never touched.
set -euo pipefail
cd "$(dirname "$0")/.."
DC=(bash deploy/dc.sh)
LATEST="$(ls -1t "${BACKUP_DIR:-/var/backups/neponix}"/db-*.dump | head -1)"
echo "Restoring $LATEST into restore_test"
"${DC[@]}" exec -T postgres psql -U neponix -d postgres -c "DROP DATABASE IF EXISTS restore_test" -c "CREATE DATABASE restore_test"
"${DC[@]}" exec -T postgres pg_restore -U neponix -d restore_test --no-owner < "$LATEST"
"${DC[@]}" exec -T postgres psql -U neponix -d restore_test -At -c \
  "select 'users='||count(*) from users union all select 'items='||count(*) from items union all select 'migrations='||count(*) from drizzle.__drizzle_migrations"
"${DC[@]}" exec -T postgres psql -U neponix -d postgres -c "DROP DATABASE restore_test"
echo "Restore test passed"
