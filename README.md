# letsgo

A two-founder tool for narrowing from "what are we interested in" to "which idea do we validate next".

- Swipe Tinder-style on industries, then on sub-sectors and customer types inside every industry you both liked, then on generated opportunity cards inside every path you both liked.
- Write ideas on opportunity cards you said yes to, without waiting for your cofounder. They see an idea only once they have answered its card.
- Mind dump: write something messy and get back threads, questions and new cards.
- Ask for more cards like one you liked, track validation on each idea, refresh reports monthly, and rank ideas two at a time.
- An hourly job on a laptop analyses queued ideas with Claude, either through `claude -p` (your Claude Code login) or the Anthropic API with your own key (`LETSGO_PROVIDER=api` and `ANTHROPIC_API_KEY` in `harness/.env`). It writes a fixed-format report with a stable scorecard, and posts it back.
- Both founders score each idea blind on discretionary and excitement. A shortlist ranks everything.

Runs on your own Cloudflare account (free plan), behind Cloudflare Access. Setup: `docs/SETUP.md`.

## Video

A 66-second walk through the funnel: swiping an industry blind, a match, an opportunity card with a note, where the two founders split, writing an idea, the hourly run, the report and scorecard, and the shortlist. The two founders and their answers are made up. No sound.

https://github.com/user-attachments/assets/47284051-9d3f-460c-9557-62fc28323f2a

## Screenshots

| Swipe (home) | Swipe an industry | Swipe an opportunity card |
|---|---|---|
| ![Overview](docs/screenshots/overview.png) | ![Industries deck](docs/screenshots/swipe-industries.png) | ![Opportunity deck](docs/screenshots/swipe-opportunities.png) |

| Matches | Opportunities | Card detail, change an answer |
|---|---|---|
| ![Matches](docs/screenshots/matches.png) | ![Opportunities](docs/screenshots/opportunities.png) | ![Card detail](docs/screenshots/card-detail.png) |

| Ideas with report scores | Report | Scorecard |
|---|---|---|
| ![Ideas](docs/screenshots/ideas.png) | ![Idea report](docs/screenshots/idea-report.png) | ![Scorecard](docs/screenshots/idea-scorecard.png) |

| Shortlist | Activity | Add a card |
|---|---|---|
| ![Shortlist](docs/screenshots/shortlist.png) | ![Activity](docs/screenshots/activity.png) | ![Add a card](docs/screenshots/add-card.png) |

| Mind dump | Validation steps | Face-off |
|---|---|---|
| ![Mind dump](docs/screenshots/dump.png) | ![Validation](docs/screenshots/validation.png) | ![Face-off](docs/screenshots/faceoff.png) |

| Founder profile | How it works | Dark mode |
|---|---|---|
| ![Profile](docs/screenshots/profile.png) | ![Help](docs/screenshots/help.png) | ![Dark](docs/screenshots/swipe-dark.png) |

Also: [your taste](docs/screenshots/taste.png). Desktop: [matches](docs/screenshots/desktop-matches.png), [opportunities](docs/screenshots/desktop-opportunities.png), [idea with report](docs/screenshots/desktop-idea.png).

Everything in these screenshots is sample data: two made-up founders with hand-written cards, reports and results. `npm run shots` rebuilds every screenshot from `shots/sample.json`.

## Docs

- [docs/DESIGN.md](docs/DESIGN.md) — the funnel, swipe rules, data model, hosting, harness, scorecard, decisions.
- [docs/userflow.md](docs/userflow.md) — mermaid diagrams of the funnel, lifecycles, architecture, and one harness run.
- [docs/SETUP.md](docs/SETUP.md) — Cloudflare, Access, D1, R2, launchd.
- [docs/runbooks/](docs/runbooks/README.md) — how to use it, one flow per file. Rendered in-app under "How it works".

## Layout

```
shared/    zod schemas, shared types, founder-profile questions, taxonomy JSON (seed content)
worker/    Cloudflare Worker: Hono API, D1 via Drizzle, R2, Access JWT verification, serves web/dist
web/       React + Vite + Tailwind + shadcn + framer-motion PWA
harness/   laptop job: claims work from the Worker, runs claude -p, posts results; launchd plist
docs/      design and setup
```

## Commands

```
npm install
npm run dev            # web on :5173 proxied to worker on :8787, local D1
npm run seed:local     # load shared/taxonomy into local D1
npm run deploy         # build web, deploy worker
npm run seed:remote    # load taxonomy into production D1
npm run harness        # one harness run against production (needs harness/.env)
```

## Status

Built and deployed. Remaining by hand: the Cloudflare Access application and its three secrets
(docs/SETUP.md, "Cloudflare Access"), then `harness/.env` and `npm -w harness run install:launchd`
on the laptop.

Verified end to end locally on 2026-09-12: industries → sub-sector/customer decks → generate button →
harness deck job (42 opportunity cards for 4 paths) → mutual card match → idea → analyse → report.

## License

Code: MIT (`LICENSE`). Industry taxonomy in `shared/taxonomy/`: CC BY 4.0 (`shared/taxonomy/LICENSE.md`). Contributions: `CONTRIBUTING.md`.
