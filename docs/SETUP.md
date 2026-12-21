# Setup

Everything runs on the Cloudflare free plan plus one laptop for the harness. You need Node 22+, a Cloudflare account, and either Claude Code (logged in) or an Anthropic API key.

## Fresh install (once)

```
git clone <this repo> letsgo && cd letsgo
npm install
cp worker/wrangler.example.toml worker/wrangler.toml   # wrangler.toml is git-ignored
cp harness/.env.example harness/.env
npx wrangler login
npx wrangler d1 create letsgo-db        # paste the printed database_id into worker/wrangler.toml
npx wrangler r2 bucket create letsgo-artifacts
```

Then edit `worker/wrangler.toml`:

- `ALLOWED_EMAILS`: the two founders' emails. Nobody else can use the app.
- `FOUNDER_NAMES`: display names, as `email:Name` pairs.
- `routes`: your domain on Cloudflare. To use the free `*.workers.dev` URL instead, delete the line and set `workers_dev = true`.

Create the tables, load the taxonomy, deploy:

```
npm -w worker run migrate:remote
npm run seed:remote      # re-run after editing anything in shared/taxonomy/; it is idempotent
npm run deploy
```

**Free plan or Workers Paid.** The free plan limits each request to 10 ms of CPU. Several pages load the whole taxonomy and both founders' swipes, and after a few thousand swipes they can exceed that and fail with error 1102 ("Worker exceeded resource limits"). Workers Paid ($5/month) removes the problem; uncomment `[limits]` in `wrangler.toml` after upgrading. The reference deployment runs on Workers Paid.

The Worker refuses every request until Cloudflare Access is set up (next section), so nothing is exposed in between.

To try it on your laptop first, without Cloudflare: copy the wrangler file as above (no database id needed locally), run `npm run seed:local` once, then `npm run dev` and open the printed URL. Local mode skips Access and lets you switch between the two founders.

## Cloudflare Access (once, by hand in the dashboard)

The Worker refuses every request until Access is configured, because it verifies the Access JWT itself. Nothing is exposed while you do this.

1. Zero Trust → Settings → note your **team domain** (looks like `something.cloudflareaccess.com`).
2. Zero Trust → Access → Applications → Add an application → Self-hosted.
   - Application name: `letsgo`
   - Application domain: `letsgo.example.com`
   - Session duration: 1 month is fine.
3. Policies:
   - Policy 1, name `founders`, action **Allow**, include rule **Emails**: your two emails (the same ones as `ALLOWED_EMAILS` in `worker/wrangler.toml`).
   - Policy 2, name `harness`, action **Service Auth**, include rule **Service Token**: the token from step 4.
4. Zero Trust → Access → Service auth → Service Tokens → Create. Name it `letsgo-harness`. Copy the **Client ID** and **Client Secret** now; the secret is shown once.
5. Back on the application, Overview tab, copy the **Application Audience (AUD) tag**.
6. Give the Worker the three values:

```
cd worker
wrangler secret put ACCESS_TEAM_DOMAIN        # e.g. yourteam.cloudflareaccess.com
wrangler secret put ACCESS_AUD                # the AUD tag
wrangler secret put HARNESS_SERVICE_TOKEN_ID  # the service token's Client ID
```

7. Open `https://letsgo.example.com`. Access asks for an email, sends a one-time code, and you're in. Your cofounder does the same with their email.

Login method: Access's default is a one-time PIN by email, which needs no identity provider. Add Google or GitHub under Settings → Authentication if you'd rather.

## Share page (once, by hand)

`/share` must be reachable without login so WhatsApp and friends can build a preview, and so phones can fetch
the home-screen icons and `manifest.json` when someone installs the app. Add a second
Access application: Zero Trust → Access controls → Applications → Add → Self-hosted, name
`letsgo-share`, domain `letsgo.example.com`, path `share`, one policy with action **Bypass** and
rule **Everyone**. Access picks the most specific path, so this covers `/share` and `/share/*`
only. The Worker serves just the static share files on that path; the app itself stays protected.

## Deploy (day to day)

```
npm run deploy          # builds web/dist, deploys the Worker with it
```

## Laptop harness

```
cd harness
cp .env.example .env    # fill in CF_ACCESS_CLIENT_ID and CF_ACCESS_CLIENT_SECRET from step 4
npm run dry             # prints what would be sent to claude, sends nothing
npm run once            # one real run now
npm run install:launchd # hourly harness plus a Sunday 09:00 database backup; both run once immediately
```

The backup is `harness/backup.sh`: `wrangler d1 export` of the production database to
`harness/backups/letsgo-YYYY-MM-DD.sql.gz`, last twelve kept. Run it by hand with
`npm -w harness run backup`. Restore into an empty database with
`npx wrangler d1 execute letsgo-db --remote --file <unzipped file>`.

launchd rather than cron: launchd runs a missed job when the laptop wakes; cron silently skips it. Logs land in `harness/out/launchd.log`, every `claude -p` transcript in `harness/out/logs/`, and the same transcript goes to R2 under `runs/<run id>/`.

To stop: `npm run uninstall:launchd`.

What a run costs, measured 2026-09-12 with Fable and web search: one deck job for an industry
with 4 matched paths took about 6 minutes and produced 42 cards; one idea report took about
8 minutes and cited 44 sources. Both show up as `total_cost_usd` in the transcript (roughly
$2 and $4 respectively), which is informational under a subscription. With the 5-ideas-per-run
cap, a busy hour is under an hour of laptop time.

Every `claude -p` call is capped by `CLAUDE_MAX_BUDGET_USD` (default 8) and `CLAUDE_TIMEOUT_MIN`.
If Claude reports a rate or usage limit, the run stops and leaves the item queued for the next hour.
If the Worker is unreachable when a result is ready, the result is parked in `harness/out/pending/`
and replayed at the start of the next run, so a generation is never paid for twice.

Transcripts in `harness/out/logs/` and in R2 under `runs/<run id>/` contain the full prompt: both
founder profiles, swipe notes, idea text, and every page fetched. No secrets are in them, and the
subprocess only receives PATH, HOME and locale variables, never the Access token. They are readable
only by the two founders via the app's `/api/artifacts/` route.

### Optional: weekly reminder email

Off by default. Once a week, on Monday from 04:00 UTC, it emails each listed founder how many cards and reports are waiting.

1. Turn on sending for a domain or subdomain on your Cloudflare account: `npx wrangler email sending enable mail.example.com`.
2. In `worker/wrangler.toml`, uncomment the `[[send_email]]` block and set `NUDGE_FROM`, `NUDGE_TO` and `APP_URL`.
3. Deploy. To stop it for one founder, take them off `NUDGE_TO` and deploy.

On the Workers Free plan, Cloudflare only sends to verified destination addresses.

### Claude Code login or your own API key

The harness talks to Claude one of two ways, set in `harness/.env`:

- **cli** (the default): runs `claude -p` with this machine's Claude Code login, so it uses a Claude subscription. Details below.
- **api**: set `ANTHROPIC_API_KEY` and `LETSGO_PROVIDER=api` (a key alone does not switch modes). Deck jobs run four at a time in this mode (`DECK_CONCURRENCY`). The harness calls the Anthropic API directly with web search and web fetch, defaulting to `claude-opus-5-5` at `CLAUDE_EFFORT=high`. API usage is billed per token to your Anthropic account, separately from any Claude subscription. `CLAUDE_MAX_BUDGET_USD` only applies to cli mode; in api mode each call is bounded by 20 searches, 20 fetches and the output limit, so set a monthly spend limit in the Anthropic Console as the hard cap.

The harness needs `claude` on the PATH of the logged-in user (the installer captures the current PATH) and an active Claude subscription. It runs `claude -p` with `--tools WebSearch,WebFetch`, no MCP servers, no settings from this repo, in a scratch cwd, so nothing from your other projects leaks into the analysis.

## Local development

```
npm install
npm run seed:local      # migrate + load taxonomy into the local D1
npm run dev             # web on :5173 (proxied to the worker), worker on :8787
```

Local auth: `worker/.dev.vars` sets `DEV_USER_EMAIL`, and requests can carry an `x-dev-user` header to act as the other founder. The harness can talk to the local worker with `LETSGO_URL=http://localhost:8787` and `DEV_HARNESS_SECRET` matching `.dev.vars`.

## Editing the taxonomy

`shared/taxonomy/<industry>.json`, one file per industry. Schema is enforced by `TaxonomyIndustry` in `shared/src/schemas.ts`. Ids are stable keys: an industry `foo` with sub-sector `bar` becomes nodes `ind:foo`, `sub:foo/bar`, and `cust:foo/<customer type>`. Renaming an id creates a new node and orphans swipes on the old one, so change labels freely but keep ids.

## Free plan headroom

| Thing | Free limit | Expected use |
|---|---|---|
| Worker requests | 100k/day | a few hundred |
| D1 reads | 5M rows/day | tens of thousands |
| D1 writes | 100k rows/day | hundreds |
| R2 storage | 10 GB | a few MB per run |
| Access users | 50 | 2 |
