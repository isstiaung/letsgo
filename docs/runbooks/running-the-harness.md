---
title: Running the harness
description: The hourly job on the laptop that generates decks and writes reports.
audience: [laptop-owner]
order: 8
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
- **Stop the schedule**: `npm -w harness run uninstall:launchd`.

## Reading the Harness page

- **Queued / Analysing**: ideas waiting and in progress.
- **Last run**: finish time of the most recent run, or "running".
- **Failed ideas**: with the error text. Founders can press **Re-analyse** on the idea.
- **Deck jobs**: each job's status and path count.
- **Runs**: each run's summary (decks done/failed, ideas done/failed, seconds, and "rate limited" if it stopped early).

## Recovery

| Symptom | What to do |
|---|---|
| An idea stuck in **analysing** for over an hour | The laptop died mid-run. The Worker's cron resets it to queued after 60 minutes; nothing to do. |
| A deck job stuck in **running** | Same rule. It becomes queued again after 60 minutes and the next run retakes it. |
| A run says "another run is in progress" | A previous run is still going, or crashed without cleaning up. `pgrep -f "tsx src/run.ts"`; if nothing, delete `harness/out/run.lock`. |
| Reports never arrive but the dry run works | Check `harness/out/launchd.log`. Most often `claude` isn't on the PATH captured at install time; re-run the installer after fixing PATH. |
| "worker rejected report" or "… → 409" in the log | The idea changed state while the report was being written (someone pressed Re-analyse). The run's result was discarded; the next run redoes it. |

## What the transcripts contain

The full prompt: both profiles, swipe notes, idea text, and every page fetched. No secrets. The subprocess is given only PATH, HOME and locale, never the Access token.
