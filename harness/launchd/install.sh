#!/usr/bin/env bash
# Installs the hourly launchd agent. launchd runs missed jobs after wake, unlike cron.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
mkdir -p "$HOME/Library/LaunchAgents" "$repo/harness/out"
node_bin="$(dirname "$(command -v node)")"
claude_bin="$(dirname "$(command -v claude)")"
path="$node_bin:$claude_bin:/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin"
if pgrep -f "tsx src/run.ts" >/dev/null; then echo "a harness run is in progress; wait for it to finish, then re-run this installer"; exit 1; fi
prefix="${LETSGO_LAUNCHD_PREFIX:-app.letsgo}"
for job in harness backup; do
  label="$prefix.$job"
  dest="$HOME/Library/LaunchAgents/$label.plist"
  sed -e "s|__REPO__|$repo|g" -e "s|__PATH__|$path|g" -e "s|__LABEL__|$prefix|g" "$here/letsgo.$job.plist" > "$dest"
  launchctl bootout "gui/$(id -u)/$label" 2>/dev/null || true
  launchctl bootstrap "gui/$(id -u)" "$dest"
  echo "installed $dest"
done
echo "harness: hourly, runs once now. Logs: $repo/harness/out/launchd.log"
echo "backup: Sundays 09:00, runs once now. Files: $repo/harness/backups/"
echo "check: launchctl print gui/$(id -u)/$prefix.harness | head -20"
