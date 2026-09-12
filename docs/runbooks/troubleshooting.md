---
title: Troubleshooting
description: Things that look wrong, in the order they usually turn out to be.
audience: [founder, laptop-owner]
order: 10
---
# Troubleshooting

## I can't sign in

1. Did you type one of the two allowed addresses exactly? Access refuses anything else after the code step.
2. Did the code email arrive? It comes from Cloudflare; check spam.
3. Signed in but the app shows "unauthorized"? The Worker rejected the Access token. This is a configuration problem for the laptop owner (`ACCESS_AUD`, `ACCESS_TEAM_DOMAIN` secrets).

## A deck I expect isn't on the Swipe tab

1. Sub-sector decks need both dots filled on the industry. Check **Matches**.
2. Opportunity decks need the **Generate decks** button pressed and a harness run since. Check the line under the industry on the Swipe tab, then the **Harness** page.
3. Opening a deck by URL that isn't unlocked shows the reason and "This deck unlocks when you both say yes to its parent."

## The other founder's answer isn't showing

By design until you've swiped that card yourself (or scored that idea yourself). Blind is enforced by the server, not just hidden.

## My swipe didn't stick

A save failure puts the card back on top with a message. Swipe again. If it keeps happening, the Worker is unreachable; try the Swipe tab again in a minute.

## I pressed Analyse an hour ago and nothing happened

1. **Harness** page → "Last run". If it's older than an hour, the laptop hasn't run the job: asleep with the lid closed for a long time, or launchd isn't installed. Laptop owner: see [Running the harness](./running-the-harness.md).
2. Is the idea **failed**? The error is on the idea page. **Re-analyse**.
3. Is it still **analysing** after an hour? It resets to queued automatically once the lock is 60 minutes old, checked every 15 minutes.

## The report looks wrong or thin

- Empty profiles make the founder-fit section weak. Fill them in and **Re-analyse**.
- A one-line idea body gives a one-line-quality report. Edit, then **Re-analyse**.
- Sources are whatever the web search found in the time allowed. The "raw transcript" link shows what it looked at.

## Something else

Everything in the app is in the repo at `github.com/isstiaung/letsgo`. Design decisions are in `docs/DESIGN.md`, infrastructure in `docs/SETUP.md`. Screenshots of every screen are in `docs/screenshots/`.
