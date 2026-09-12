#!/usr/bin/env bash
# Installs the hourly launchd agent. launchd runs missed jobs after wake, unlike cron.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
label="app.letsgo.harness"
dest="$HOME/Library/LaunchAgents/$label.plist"
mkdir -p "$HOME/Library/LaunchAgents" "$repo/harness/out"
node_bin="$(dirname "$(command -v node)")"
claude_bin="$(dirname "$(command -v claude)")"
path="$node_bin:$claude_bin:/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin"
sed -e "s|__REPO__|$repo|g" -e "s|__PATH__|$path|g" "$here/$label.plist" > "$dest"
launchctl bootout "gui/$(id -u)/$label" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$dest"
echo "installed $dest (hourly, runs once now). Logs: $repo/harness/out/launchd.log"
echo "check: launchctl print gui/$(id -u)/$label | head -20"
