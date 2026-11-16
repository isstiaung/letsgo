import { createRemoteJWKSet, jwtVerify } from "jose";
import type { Context, Next } from "hono";
import { eq } from "drizzle-orm";
import type { Env, Principal } from "../env";
import { makeDb, schema, uid } from "../db";

const jwksCache = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

function allowedEmails(env: Env) {
  return env.ALLOWED_EMAILS.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
}

function nameFor(env: Env, email: string) {
  const m = (env.FOUNDER_NAMES ?? "").split(",").map((p) => p.split(":")).find((p) => p[0]?.trim().toLowerCase() === email);
  return m?.[1]?.trim() || nameFromEmail(email);
}
function nameFromEmail(email: string) {
  const local = email.split("@")[0] ?? email;
  const first = local.split(/[._-]/)[0] ?? local;
  return first.charAt(0).toUpperCase() + first.slice(1);
}

/** Ensure both allowed users exist so "theirs" queries work before the other founder logs in. */
async function ensureUsers(env: Env) {
  const db = makeDb(env.DB);
  const rows = await db.select().from(schema.users);
  const have = new Map(rows.map((r) => [r.email.toLowerCase(), r]));
  for (const email of allowedEmails(env)) {
    const existing = have.get(email);
    if (existing && existing.name !== nameFor(env, email)) {
      await db.update(schema.users).set({ name: nameFor(env, email) }).where(eq(schema.users.id, existing.id));
    }
    if (!existing) {
      await db.insert(schema.users).values({ id: uid(), email, name: nameFor(env, email) }).onConflictDoNothing();
    }
  }
  const allowed = new Set(allowedEmails(env));
  return (await db.select().from(schema.users)).filter((u) => allowed.has(u.email.toLowerCase()));
}

async function principalFromRequest(c: Context<{ Bindings: Env; Variables: any }>): Promise<Principal | null> {
  const env = c.env;
  const auth = c.req.header("authorization");

  // Local dev only: bypass Access. Real traffic always arrives through Cloudflare's edge, which stamps
  // cf-ray; wrangler dev does not. So even if DEV_USER_EMAIL leaked into production vars, the bypass
  // would never apply to a request that came through the edge.
  if (env.DEV_USER_EMAIL && !c.req.header("cf-ray")) {
    if (auth && env.DEV_HARNESS_SECRET && auth === `Bearer ${env.DEV_HARNESS_SECRET}`) return { kind: "harness" };
    // x-dev-user lets local tests act as either founder without restarting the worker.
    const email = (c.req.header("x-dev-user") || env.DEV_USER_EMAIL).toLowerCase();
    return { kind: "user", id: "", email, name: nameFor(env, email) };
  }

  const jwt = c.req.header("cf-access-jwt-assertion");
  if (!jwt || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return null;
  let jwks = jwksCache.get(env.ACCESS_TEAM_DOMAIN);
  if (!jwks) {
    jwks = createRemoteJWKSet(new URL(`https://${env.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/certs`));
    jwksCache.set(env.ACCESS_TEAM_DOMAIN, jwks);
  }
  try {
    const { payload } = await jwtVerify(jwt, jwks, { issuer: `https://${env.ACCESS_TEAM_DOMAIN}`, audience: env.ACCESS_AUD });
    const email = typeof payload.email === "string" ? payload.email.toLowerCase() : null;
    const cn = typeof payload.common_name === "string" ? payload.common_name : null;
    if (email) {
      if (!allowedEmails(env).includes(email)) return null;
      return { kind: "user", id: "", email, name: nameFor(env, email) };
    }
    if (cn && env.HARNESS_SERVICE_TOKEN_ID && cn === env.HARNESS_SERVICE_TOKEN_ID) return { kind: "harness" };
    return null;
  } catch {
    return null;
  }
}

export async function authMiddleware(c: Context<{ Bindings: Env; Variables: any }>, next: Next) {
  const p = await principalFromRequest(c);
  if (!p) return c.json({ error: "unauthorized" }, 401);
  c.set("principal", p);
  const users = await ensureUsers(c.env);
  if (p.kind === "user") {
    const me = users.find((u) => u.email.toLowerCase() === p.email);
    if (!me) return c.json({ error: "unauthorized" }, 401);
    const other = users.find((u) => u.id !== me.id);
    c.set("user", { id: me.id, email: me.email, name: me.name });
    c.set("other", other ? { id: other.id, email: other.email, name: other.name } : null);
  } else {
    c.set("user", null);
    c.set("other", null);
  }
  await next();
}

/** For static assets: verify the principal is an allowed founder without touching D1. */
export async function assetAuth(c: Context<{ Bindings: Env; Variables: any }>, next: Next) {
  const p = await principalFromRequest(c);
  if (!p || p.kind !== "user") return c.text("unauthorized", 401);
  await next();
}

export async function requireUser(c: Context<{ Bindings: Env; Variables: any }>, next: Next) {
  const p = c.get("principal") as Principal;
  if (p.kind !== "user") return c.json({ error: "user required" }, 403);
  return next();
}
export async function requireHarness(c: Context<{ Bindings: Env; Variables: any }>, next: Next) {
  const p = c.get("principal") as Principal;
  if (p.kind !== "harness") return c.json({ error: "harness required" }, 403);
  return next();
}
