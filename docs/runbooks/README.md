# Runbooks

Task guides for the two people using letsgo. One flow per file, in the order a new founder meets them. They are rendered inside the app under **How it works** (account menu on a phone, sidebar on desktop), and readable here on GitHub.

| Order | File | Who acts |
|---|---|---|
| 1 | [getting-started.md](getting-started.md) | founder |
| 2 | [founder-profile.md](founder-profile.md) | founder |
| 3 | [swiping.md](swiping.md) | founder |
| 4 | [matches-and-disagreements.md](matches-and-disagreements.md) | founder |
| 5 | [opportunity-decks.md](opportunity-decks.md) | founder, laptop-owner |
| 6 | [ideas-and-analysis.md](ideas-and-analysis.md) | founder, laptop-owner |
| 7 | [scoring-and-shortlist.md](scoring-and-shortlist.md) | founder |
| 8 | [activity.md](activity.md) | founder |
| 9 | [running-the-harness.md](running-the-harness.md) | laptop-owner |
| 10 | [troubleshooting.md](troubleshooting.md) | founder, laptop-owner |
| 11 | [mind-dump.md](mind-dump.md) | founder |
| 12 | [taste.md](taste.md) | founder |

## Frontmatter contract

```yaml
---
title: Human-readable title
description: One line shown in the list
audience: [founder, laptop-owner]   # who ACTS in this flow; everyone signed in may read every runbook
order: 3
---
```

The first body line is an `# H1` repeating the title. Cross-links are relative (`./other.md`); the in-app renderer rewrites them to `/help/<slug>`.

## Convention

**If the UI, a label, or a permission changes, the runbook changes in the same commit.** The renderer is `web/src/lib/runbooks.ts` and `web/src/pages/Help.tsx`; it bundles every `.md` in this folder at build time except this README, so adding a runbook is adding a file.

Roles: **founder** is either of the two signed-in people. **laptop-owner** is the one whose laptop runs the hourly harness. Design and infrastructure docs live one folder up.
