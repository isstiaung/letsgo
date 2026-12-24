---
title: Opportunity decks
description: How the level-3 cards get generated, the button, and what "next harness run" means.
audience: [founder, laptop-owner]
order: 5
---
# Opportunity decks

Opportunity cards are concrete problems inside a path you both liked, for example "Cashless pre-auth paperwork blocks discharge for hours" inside Healthcare › Hospitals › B2B SMB. They're written by Claude, on the laptop, once per industry.

## Step by step

| Step | Who |
|---|---|
| 1. Both finish the industry's sub-sector and customer-type deck | both founders |
| 2. Press **Generate decks** on that industry's card in the **Swipe** tab | either founder |
| 3. The hourly harness picks up the job and writes the cards | laptop-owner's machine, automatically |
| 4. New decks appear on the Swipe tab under **Opportunities**, and on the **Opportunities** tab | everyone |

### Step 1: finishing the deck

On the Swipe tab, switch to **Sub-sectors**. Industries ready to generate are listed first, and each industry's card shows one of these lines:

- "Opportunity decks unlock when you both finish this deck." Someone still has cards left. The two bars show who.
- "N new matched paths ready for opportunity cards." Both finished, and there are sub-sector × customer-type pairs you both liked. The **Generate decks** button is showing.
- "No matched paths yet." Both finished, but you didn't both like any sub-sector. Nothing to generate.
- "Opportunity decks are being generated. Next harness run." A job is queued or running.
- "N paths generated." Done, nothing new.

### Step 2: the button

If you both liked a sub-sector but agreed on no customer type in that industry, the sub-sector still gets one deck, titled "Sub-sector × Any buyer", whose cards are spread across buyer types with the buyer named in each card's first tag. Where you did agree on a customer type, decks are per customer type as before.

One press is enough; it doesn't matter who. It queues one job carrying every new matched pair. Pressing it twice is refused with "a job is already pending for this industry". Out of sequence it is refused with "both founders must finish this industry's deck first" or "nothing new to generate"; the button is hidden in those states anyway.

### Step 3: waiting

The harness runs on the laptop every hour and takes about six minutes per industry. If the laptop is asleep, the job waits; launchd runs it on wake. The **Harness** page (avatar menu) lists deck jobs with their status: queued, running, done, or failed with the error.

### Step 4: the decks

Each matched path becomes its own deck of 8 to 12 cards, titled "Sub-sector × Customer type". Swipe them like any deck. The **Opportunities** tab shows every generated card whether or not you've swiped it, with filters by industry, customer type, and "Matched only", and "Swipe the rest" links into any deck you haven't finished.

## Swipes that change later

If a new sub-sector or customer type matches after decks were generated, the button reappears for that industry and the next job only covers the new pairs. If a pair stops matching, its deck is hidden from the lists, and the Opportunities tab labels it "no longer unlocked, a swipe above changed".

## More like this

Open any opportunity card you said yes to and press **More like this**. The next run works out what it has going for it, using your note if you left one, and adds four to six new cards to the same deck. You get the new cards straight away. Your cofounder gets them only after answering the card you liked, because cards that resemble it would give your yes away. The cards aren't marked with who asked or which card they came from.

## What does not exist

- No regeneration of an existing deck. A path gets its cards once. To get a different set you'd need the laptop owner to delete the path's cards and press the button again.
- No typing a card in directly. Every opportunity card comes from a job. **Seed an idea** and [Mind dump](./mind-dump.md) turn your own words into cards.

## It didn't work

1. Is the button visible? If not, read the line under the industry; it says why.
2. Pressed it, nothing after an hour? Ask the laptop owner whether the harness ran: **Harness** page, "Last run". See [Running the harness](./running-the-harness.md).
3. Job shows "failed" on the Harness page? The button reappears; press it again. The error text is next to the job.

## Markets, and the bar a card has to clear

Every opportunity card names its market (India, US, UK / EU, Southeast Asia, Middle East, Latin America, Africa or Global), shown as a small label on the card. Opportunities has a market filter.

Since 17 Nov 2026 every deck is written to a higher bar: each card must be real (many buyers already spend money on it), large (a route to $100M+ revenue or a new category), concrete (a buyer you could call) and startable (two engineers, a first paid product in 12–18 months). About a third of each deck is India-first where that holds up. The earlier, smaller cards were retired then; any card either of you had said yes or super to, or written an idea on, was kept.

To rewrite decks again, the operator queues `generate_deck` jobs with `"redo": true` (or `"extend": true` to add 4–6 cards to existing decks) and runs the harness. With an Anthropic API sign-in, `LETSGO_PROVIDER=api DECK_CONCURRENCY=4 npm run harness` runs four decks at once.
