---
title: Running the harness
description: The hourly job on the laptop that generates decks and writes reports.
audience: [laptop-owner]
order: 9
---
# Running the harness

Only the laptop owner does this. Founders just see the results and the **Harness** page.

## What it does, every hour

1. Replays any result that couldn't be delivered last time (`harness/out/pending/`).
2. Claims one queued deck job at a time, up to 3, and generates cards for each with `claude -p`.
3. Claims one queued idea at a time, up to 5, and writes a report for each.
4. Records a run row, visible on the **Harness** page.

Each `claude -p` call has a 25 minute wall clock and a spend cap (`CLAUDE_MAX_BUDGET_USD`). A rate or usage limit stops the run and leaves the item queued for next hour.

## Setup, once

Documented in `docs/SETUP.md`: `harness/.env` with the production URL and the Cloudflare Access service token, then:

```
npm -w harness run dry              # proves the token; sends nothing to Claude
npm -w harness run install:launchd  # hourly, runs once immediately, runs on wake if missed
```

## Day to day

- **Run now**: `npm run harness` from the repo root.
- **Preview what would be sent** without spending anything: `npm -w harness run dry`.
- **Logs**: `harness/out/launchd.log` for the schedule, `harness/out/logs/` for one JSON transcript per Claude call. The same transcript is uploaded to R2 and linked as "raw transcript" on the idea page.
- **Stop the schedule**: `npm -w harness run uninstall:launchd` (removes the backup schedule too).
- **Backups**: the installer also schedules `harness/backup.sh` for Sundays 09:00, which exports the whole production database to `harness/backups/` gzipped and keeps the last twelve. `npm -w harness run backup` runs it now. Restore into an empty database with `npx wrangler d1 execute letsgo-db --remote --file <unzipped file>`.

## Reading the Harness page

- **Queued / Analysing**: ideas waiting and in progress.
- **Last run**: finish time of the most recent run, or "running".
- **Failed ideas**: with the error text. Founders can press **Re-analyse** on the idea.
- **Jobs**: each deck job's status and path count, and each seeded idea by title. Your own mind dumps, taste summaries and More like this requests are listed for you only.
- **Runs**: each run's summary (decks done/failed, ideas done/failed, seconds, and "rate limited" if it stopped early). The page shows the last 10 runs and 20 jobs and refreshes every 30 seconds.

## Recovery

| Symptom | What to do |
|---|---|
| An idea stuck in **analysing** for over two hours | The laptop died mid-run. The Worker's cron (every 15 minutes) resets it to queued once the lock is 100 minutes old, so between 100 and 115 minutes; nothing to do. |
| A deck job stuck in **running** | Same rule. It becomes queued again after 60 to 75 minutes and the next run retakes it. |
| A run logs "run <pid> is in progress, exiting" | A previous run is still going. `pgrep -f "tsx src/run.ts"` shows it. A crashed run never blocks the next one; only delete `harness/out/run.lock` if the PID in it belongs to an unrelated process. |
| Reports never arrive but the dry run works | Check `harness/out/launchd.log`. Most often `claude` isn't on the PATH captured at install time; re-run the installer after fixing PATH. |
| "worker rejected report" or "… → 409" in the log | The idea's lock expired (over 100 minutes) and it was reset to queued before the report arrived, or it was deleted. The report was discarded. If it is queued, the next run redoes it; nothing else to do. |

## What the transcripts contain

The full prompt: both profiles, swipe notes, idea text, and every page fetched. No secrets. The subprocess is given only PATH, HOME, USER, SHELL, TMPDIR and locale variables, never the Access token.
