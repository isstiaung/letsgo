# Contributing

Thanks for helping. letsgo is small on purpose: two founders, one Cloudflare account, one laptop.
Changes that keep it that way are the easiest to merge.

## Running it locally

```
npm install
cp worker/wrangler.example.toml worker/wrangler.toml
npm run seed:local
npm run dev
```

Local mode skips Cloudflare Access; the app lets you switch between the two founders so you can
test matching on your own. `npm run harness` processes queued jobs against your local Worker
(`LETSGO_URL=http://localhost:8787` in `harness/.env`).

## Before you open a pull request

- `npm run typecheck` and `npm test` pass (CI runs both). The tests build the app, start it on a throwaway local database
  and play both founders. First time: `npx playwright install --only-shell chromium`.
- User-facing changes update the matching runbook in `docs/runbooks/` and, for design decisions,
  `docs/DESIGN.md`.
- No personal data: emails, domains, database ids and API keys belong in `worker/wrangler.toml` and
  `harness/.env`, which are git-ignored.

## Taxonomy changes

The taxonomy (`shared/taxonomy/*.json`) is CC BY 4.0, separate from the MIT code. When you edit it:

- Never delete or rename a sub-sector id; people's swipes point at it. Hide it or add a sentence
  pointing to its replacement instead.
- Descriptions say what the market is, in plain words. No citations or reviewer notes in the text.
- Run `npm run seed:local` to check it loads.

## Reporting bugs

Open an issue with what you did, what you expected and what happened. Leave out anything private
from your own instance.

## Licence

By contributing, you agree your work is released under the [MIT licence](LICENSE), like the rest of the project. Changes to the taxonomy in `shared/taxonomy/` are released under [CC BY 4.0](shared/taxonomy/LICENSE.md), like the rest of it.
