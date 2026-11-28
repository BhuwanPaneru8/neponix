#!/usr/bin/env bash
# Nightly backup (ADR-0002): database dump + media archive, 14 days kept locally,
# copied offsite when an rclone remote named "neponix-offsite" exists (see deploy/README.md).
set -euo pipefail
cd "$(dirname "$0")/.."
DEST="${BACKUP_DIR:-/var/backups/neponix}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
DC=(docker compose -f deploy/compose.yml --env-file "${ENV_FILE:-deploy/.env.production}")

"${DC[@]}" exec -T postgres pg_dump -U neponix -d neponix -Fc > "$DEST/db-$STAMP.dump"
"${DC[@]}" exec -T api tar -C /data -czf - media > "$DEST/media-$STAMP.tar.gz"
[ -s "$DEST/db-$STAMP.dump" ] || { echo "empty dump"; exit 1; }

find "$DEST" -name 'db-*.dump' -mtime +14 -delete
find "$DEST" -name 'media-*.tar.gz' -mtime +14 -delete

if rclone listremotes 2>/dev/null | grep -q '^neponix-offsite:'; then
  rclone copy "$DEST" neponix-offsite:neponix-backups --include "*-$STAMP.*"
  echo "$STAMP copied offsite"
else
  echo "$STAMP local only (no offsite remote configured)"
fi
