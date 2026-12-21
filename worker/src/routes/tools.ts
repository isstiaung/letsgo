import type { Hono } from "hono";
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { DumpInput, FaceoffInput, StepInput, StepUpdate } from "@letsgo/shared";
import type { Env } from "../env";
import type { Vars } from "./app";
import { makeDb, schema, j, uid, nowIso, type Db } from "../db";
import { ideaVisible, isUnlocked, loadSwipes, pos } from "../lib/funnel";

const MIN_SWIPES_FOR_TASTE = 20;
const open = ["queued", "running"];

/** Mind dump, more like this, taste summary, validation steps, refresh and face-off. Single-idea routes sit behind seesIdea in app.ts. */
export function registerTools(app: Hono<{ Bindings: Env; Variables: Vars }>) {
  const latestJob = (db: Db, kind: string, userId: string, status: string[]) =>
    db.select().from(schema.jobs).where(and(eq(schema.jobs.kind, kind), eq(schema.jobs.created_by, userId), inArray(schema.jobs.status, status))).orderBy(desc(schema.jobs.created_at), desc(schema.jobs.finished_at)).get();

  /* ---------- mind dump: private to whoever wrote it ---------- */
  app.get("/dumps", async (c) => {
    const db = makeDb(c.env.DB);
    const rows = await db.select().from(schema.jobs).where(and(eq(schema.jobs.kind, "dump"), eq(schema.jobs.created_by, c.get("user").id))).orderBy(desc(schema.jobs.created_at)).limit(50);
    return c.json(rows.map((r) => ({ id: r.id, status: r.status, error: r.error, created_at: r.created_at, ...j<any>(r.payload, {}), result: j<any>(r.result, null) })));
  });
  app.post("/dumps", async (c) => {
    const body = DumpInput.safeParse(await c.req.json());
    if (!body.success) return c.json({ error: body.error.flatten() }, 400);
    const db = makeDb(c.env.DB);
    const me = c.get("user");
    if (body.data.parent_id) {
      const parent = await db.select({ kind: schema.jobs.kind, by: schema.jobs.created_by }).from(schema.jobs).where(eq(schema.jobs.id, body.data.parent_id)).get();
      if (parent?.kind !== "dump" || parent.by !== me.id) return c.json({ error: "not found" }, 404);
    }
    const id = uid();
    await db.insert(schema.jobs).values({ id, kind: "dump", payload: JSON.stringify({ text: body.data.text, parent_id: body.data.parent_id ?? null }), created_by: me.id });
    return c.json({ ok: true, job_id: id });
  });

  /* ---------- more like this ---------- */
  app.post("/nodes/:id/more", async (c) => {
    const db = makeDb(c.env.DB);
    const me = c.get("user"), nodeId = c.req.param("id");
    const node = await db.select().from(schema.nodes).where(eq(schema.nodes.id, nodeId)).get();
    if (!node || node.kind !== "opportunity" || !(await isUnlocked(db, nodeId, me, c.get("other")))) return c.json({ error: "not found" }, 404);
    if (!pos((await loadSwipes(db, [me.id], [nodeId])).get(nodeId)?.get(me.id)?.direction)) return c.json({ error: "say yes to this card first" }, 409);
    const mine = await db.select({ payload: schema.jobs.payload }).from(schema.jobs).where(and(eq(schema.jobs.kind, "more_like"), eq(schema.jobs.created_by, me.id), inArray(schema.jobs.status, open)));
    if (mine.some((r) => j<any>(r.payload, {}).node_id === nodeId)) return c.json({ error: "already queued for this card" }, 409);
    await db.insert(schema.jobs).values({ id: uid(), kind: "more_like", payload: JSON.stringify({ node_id: nodeId, title: node.label }), created_by: me.id });
    return c.json({ ok: true });
  });

  /* ---------- taste summary: private unless shared ---------- */
  app.get("/taste", async (c) => {
    const db = makeDb(c.env.DB);
    const me = c.get("user"), other = c.get("other");
    const [mine, pending, theirs, n] = await Promise.all([
      latestJob(db, "taste", me.id, ["done"]),
      latestJob(db, "taste", me.id, open),
      other ? latestJob(db, "taste", other.id, ["done"]) : undefined,
      db.select({ n: sql<number>`count(*)` }).from(schema.swipes).where(eq(schema.swipes.user_id, me.id)).get(),
    ]);
    const view = (r?: typeof schema.jobs.$inferSelect) => (r ? { ...j<any>(r.result, {}), created_at: r.finished_at } : null);
    const t = view(theirs);
    return c.json({ mine: view(mine), pending: !!pending, theirs: t?.shared ? t : null, swipes: Number(n?.n ?? 0), needs: MIN_SWIPES_FOR_TASTE });
  });
  app.post("/taste", async (c) => {
    const db = makeDb(c.env.DB);
    const me = c.get("user");
    if (await latestJob(db, "taste", me.id, open)) return c.json({ error: "already queued" }, 409);
    const n = await db.select({ n: sql<number>`count(*)` }).from(schema.swipes).where(eq(schema.swipes.user_id, me.id)).get();
    if (Number(n?.n ?? 0) < MIN_SWIPES_FOR_TASTE) return c.json({ error: `swipe at least ${MIN_SWIPES_FOR_TASTE} cards first` }, 409);
    await db.insert(schema.jobs).values({ id: uid(), kind: "taste", created_by: me.id });
    return c.json({ ok: true });
  });
  app.put("/taste/share", async (c) => {
    const db = makeDb(c.env.DB);
    const body = await c.req.json().catch(() => ({}));
    const row = await latestJob(db, "taste", c.get("user").id, ["done"]);
    if (!row) return c.json({ error: "not found" }, 404);
    await db.update(schema.jobs).set({ result: JSON.stringify({ ...j<any>(row.result, {}), shared: body.shared === true }) }).where(eq(schema.jobs.id, row.id));
    return c.json({ ok: true });
  });

  /* ---------- validation steps ---------- */
  app.post("/ideas/:id/steps", async (c) => {
    const body = StepInput.safeParse(await c.req.json());
    if (!body.success) return c.json({ error: body.error.flatten() }, 400);
    const id = uid();
    await makeDb(c.env.DB).insert(schema.validationSteps).values({ id, idea_id: c.req.param("id"), ...body.data, sort: 100, updated_by: c.get("user").id });
    return c.json({ ok: true, id });
  });
  app.patch("/ideas/:id/steps/:step", async (c) => {
    const body = StepUpdate.safeParse(await c.req.json());
    if (!body.success) return c.json({ error: body.error.flatten() }, 400);
    const r = await makeDb(c.env.DB).update(schema.validationSteps).set({ ...body.data, updated_by: c.get("user").id, updated_at: nowIso() })
      .where(and(eq(schema.validationSteps.id, c.req.param("step")), eq(schema.validationSteps.idea_id, c.req.param("id")))).returning({ id: schema.validationSteps.id });
    return r.length ? c.json({ ok: true }) : c.json({ error: "not found" }, 404);
  });
  app.delete("/ideas/:id/steps/:step", async (c) => {
    await makeDb(c.env.DB).delete(schema.validationSteps).where(and(eq(schema.validationSteps.id, c.req.param("step")), eq(schema.validationSteps.idea_id, c.req.param("id"))));
    return c.json({ ok: true });
  });

  /* ---------- monthly refresh ---------- */
  app.put("/ideas/:id/watch", async (c) => {
    const body = await c.req.json().catch(() => ({}));
    await makeDb(c.env.DB).update(schema.ideas).set({ watch: body.watch === true ? 1 : 0 }).where(eq(schema.ideas.id, c.req.param("id")));
    return c.json({ ok: true });
  });

  /* ---------- face-off ---------- */
  /** Ideas I can see that have a report, whatever state a re-run is in. */
  const contenders = async (db: Db, meId: string) => {
    const [ideas, reps] = await Promise.all([db.select().from(schema.ideas), db.select({ idea_id: schema.reports.idea_id, verdict: schema.reports.verdict }).from(schema.reports).orderBy(schema.reports.version)]);
    const verdict = new Map(reps.map((r) => [r.idea_id, r.verdict]));
    const sw = await loadSwipes(db, [meId], ideas.map((i) => i.node_id));
    return ideas.filter((i) => verdict.has(i.id) && ideaVisible(sw, i, meId)).map((i) => ({ id: i.id, title: i.title, body: i.body.slice(0, 400), verdict: verdict.get(i.id) ?? null }));
  };
  app.get("/faceoff", async (c) => {
    const db = makeDb(c.env.DB);
    const me = c.get("user");
    const [ideas, votes] = await Promise.all([contenders(db, me.id), db.select().from(schema.faceoffs)]);
    const ids = new Set(ideas.map((i) => i.id));
    const key = (v: { idea_a: string; idea_b: string }) => `${v.idea_a}|${v.idea_b}`;
    const valid = votes.filter((v) => ids.has(v.idea_a) && ids.has(v.idea_b));
    const mine = valid.filter((v) => v.user_id === me.id);
    const judged = new Map(mine.map((v) => [key(v), v]));
    // Blind: their pick on a pair counts, and shows, only once I have judged that pair too.
    const theirs = valid.filter((v) => v.user_id !== me.id && judged.has(key(v)));
    const tally = (vs: typeof votes) => {
      const t = new Map(ideas.map((i) => [i.id, { won: 0, played: 0 }]));
      for (const v of vs) for (const id of [v.idea_a, v.idea_b]) { const x = t.get(id)!; x.played++; x.won += v.winner_id === null ? 0.5 : v.winner_id === id ? 1 : 0; }
      return t;
    };
    const mineT = tally(mine), bothT = tally([...mine, ...theirs]);
    const rate = (x: { won: number; played: number }) => (x.won + 1) / (x.played + 2); // smoothed, so one win doesn't beat nine out of ten
    const sorted = [...ideas].sort((a, b) => (a.id < b.id ? -1 : 1));
    const pairs = sorted.flatMap((a, i) => sorted.slice(i + 1).map((b) => ({ a, b }))).filter((p) => !judged.has(`${p.a.id}|${p.b.id}`));
    // Next: the pair I know least about; among those, the closest.
    const cost = (p: { a: { id: string }; b: { id: string } }) => { const x = mineT.get(p.a.id)!, y = mineT.get(p.b.id)!; return x.played + y.played + Math.abs(rate(x) - rate(y)); };
    pairs.sort((p, q) => cost(p) - cost(q));
    return c.json({
      next: pairs[0] ?? null,
      done: mine.length,
      total: (ideas.length * (ideas.length - 1)) / 2,
      agree: theirs.length ? { same: theirs.filter((v) => judged.get(key(v))!.winner_id === v.winner_id).length, of: theirs.length } : null,
      ranking: ideas.map((i) => ({ id: i.id, title: i.title, played: mineT.get(i.id)!.played, won: mineT.get(i.id)!.won, score: rate(bothT.get(i.id)!) })).filter((r) => r.played > 0).sort((a, b) => b.score - a.score),
    });
  });
  app.post("/faceoff", async (c) => {
    const body = FaceoffInput.safeParse(await c.req.json());
    if (!body.success) return c.json({ error: body.error.flatten() }, 400);
    const db = makeDb(c.env.DB);
    const me = c.get("user");
    const [a, b] = [body.data.a, body.data.b].sort();
    const ids = new Set((await contenders(db, me.id)).map((i) => i.id));
    if (a === b || !ids.has(a!) || !ids.has(b!) || (body.data.winner !== null && body.data.winner !== a && body.data.winner !== b)) return c.json({ error: "not a pair you can judge" }, 400);
    const winner_id = body.data.winner;
    await db.insert(schema.faceoffs).values({ user_id: me.id, idea_a: a!, idea_b: b!, winner_id })
      .onConflictDoUpdate({ target: [schema.faceoffs.user_id, schema.faceoffs.idea_a, schema.faceoffs.idea_b], set: { winner_id, created_at: nowIso() } });
    return c.json({ ok: true });
  });
}
