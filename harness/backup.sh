#!/usr/bin/env bash
# Weekly export of the production D1 database to harness/backups/. Free: it reads every row once.
# Restore: npx wrangler d1 execute letsgo-db --remote --file backups/<file>.sql  (on an empty database)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$here/backups"
out="$here/backups/letsgo-$(date +%Y-%m-%d).sql"
cd "$here/../worker"
npx wrangler d1 export letsgo-db --remote --output "$out"
gzip -f "$out"
# keep the last 12
ls -1t "$here"/backups/letsgo-*.sql.gz 2>/dev/null | tail -n +13 | xargs -r rm -f
echo "backup written: $out.gz"
