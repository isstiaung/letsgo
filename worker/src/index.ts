import { Hono } from "hono";
import { sql } from "drizzle-orm";
import type { Env } from "./env";
import { assetAuth, authMiddleware, requireHarness, requireUser } from "./lib/auth";
import { app as appRoutes } from "./routes/app";
import { harness as harnessRoutes } from "./routes/harness";
import { refreshWatched } from "./lib/refresh";
import { weeklyNudge } from "./lib/nudge";
import { makeDb, schema } from "./db";
import { LOCK_STALE_MINUTES } from "@letsgo/shared";

const api = new Hono<{ Bindings: Env; Variables: any }>();
api.use("*", authMiddleware);
api.route("/harness", new Hono<{ Bindings: Env; Variables: any }>().use("*", requireHarness).route("/", harnessRoutes));
api.route("/", new Hono<{ Bindings: Env; Variables: any }>().use("*", requireUser).route("/", appRoutes));

// Founders can read harness transcripts from R2. Behind the same auth as everything else.
api.get("/artifacts/:key{.+}", requireUser, async (c) => {
  const key = c.req.param("key") ?? "";
  if (!key.startsWith("runs/")) return c.text("not found", 404);
  const obj = await c.env.ARTIFACTS.get(key);
  if (!obj) return c.text("not found", 404);
  return new Response(obj.body, { headers: { "content-type": obj.httpMetadata?.contentType ?? "application/octet-stream" } });
});

const root = new Hono<{ Bindings: Env; Variables: any }>();
root.route("/api", api);
root.get("/api/*", (c) => c.json({ error: "not found" }, 404));
// Public share page for link previews: /share and /share/* carry the OG tags and image. Access has a Bypass
// application for this path; the Worker serves only these static files without a founder check.
// Serve the directory form directly so a crawler never has to follow a redirect.
// The share page needs absolute URLs for link previews; fill in this deployment's origin.
const sharePage = async (c: { env: Env; req: { url: string; raw: Request } }) => {
  const res = await c.env.ASSETS.fetch(new Request(new URL("/share/", c.req.url), c.req.raw));
  const html = (await res.text()).replaceAll("__ORIGIN__", new URL(c.req.url).origin);
  return new Response(html, { status: res.status, headers: { "content-type": "text/html; charset=utf-8" } });
};
root.get("/share", (c) => sharePage(c));
root.get("/share/", (c) => sharePage(c));
root.get("/share/*", (c) => c.env.ASSETS.fetch(c.req.raw));
// The SPA itself is only served to an authenticated founder, so nothing is public before Access is configured.
root.get("*", assetAuth, (c) => c.env.ASSETS.fetch(c.req.raw));

export default {
  fetch: root.fetch,
  /** Housekeeping: reclaim locks older than LOCK_STALE_MINUTES so a crashed laptop run never wedges the queue. */
  async scheduled(ctrl: ScheduledController, env: Env) {
    const db = makeDb(env.DB);
    const cutoff = new Date(Date.now() - LOCK_STALE_MINUTES * 60_000).toISOString().replace("T", " ").slice(0, 19);
    await db.run(sql`UPDATE ideas SET status='queued', locked_at=NULL WHERE status='analysing' AND locked_at < ${cutoff}`);
    await db.run(sql`UPDATE jobs SET status='queued', locked_at=NULL WHERE status='running' AND locked_at < ${cutoff}`);
    await refreshWatched(db, ctrl.scheduledTime);
    await weeklyNudge(env, ctrl.scheduledTime);
  },
} satisfies ExportedHandler<Env>;
