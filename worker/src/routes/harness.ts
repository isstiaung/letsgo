import { Hono } from "hono";
import { and, desc, eq, inArray, lt, sql } from "drizzle-orm";
import { DeckComplete, FailInput, ReportSubmit, SeedComplete, MAX_IDEAS_PER_RUN, LOCK_STALE_MINUTES, CUSTOMER_TYPE_LABEL, SEEDED_PATH_ID, AXIS_TAGS, ANY_BUYER } from "@letsgo/shared";
import type { Env } from "../env";
import { makeDb, schema, j, uid, nowIso } from "../db";
import { custNodeId, ideaVisible, industrySlug, loadSwipes } from "../lib/funnel";
import { allUserIds, notify, whoAnswered } from "../lib/notify";

export const harness = new Hono<{ Bindings: Env }>();

const staleCutoff = () => new Date(Date.now() - LOCK_STALE_MINUTES * 60_000).toISOString().replace("T", " ").slice(0, 19);

async function founders(db: ReturnType<typeof makeDb>) {
  const [users, profs] = await Promise.all([db.select().from(schema.users), db.select().from(schema.profiles)]);
  return users.map((u) => ({ id: u.id, name: u.name, email: u.email, profile: j(profs.find((p) => p.user_id === u.id)?.answers, {}) }));
}
function nodeLite(n: typeof schema.nodes.$inferSelect | undefined) {
  return n ? { id: n.id, kind: n.kind, label: n.label, description: n.description, meta: j(n.meta, {}) } : null;
}

/* ---------- runs ---------- */
harness.post("/runs", async (c) => {
  const db = makeDb(c.env.DB);
  const id = uid();
  await db.insert(schema.runs).values({ id });
  return c.json({ id });
});
harness.patch("/runs/:id", async (c) => {
  const db = makeDb(c.env.DB);
  const body = await c.req.json().catch(() => ({}));
  await db.update(schema.runs).set({ finished_at: nowIso(), summary: JSON.stringify(body.summary ?? body) }).where(eq(schema.runs.id, c.req.param("id")));
  return c.json({ ok: true });
});

/* ---------- deck jobs ---------- */
const extPathId = (industryId: string, subsectorId: string, ct: string) => `path:${industrySlug(industryId)}/${subsectorId.replace(/^sub:[^/]+\//, "")}/${ct}`;
harness.post("/jobs/claim", async (c) => {
  const db = makeDb(c.env.DB);
  const body = await c.req.json().catch(() => ({}));
  const max = Math.max(1, Math.min(Number.isFinite(Number(body.max)) ? Number(body.max) : 1, 10));
  const peek = !!body.peek; // dry runs read the bundle without locking
  const candidates = await db
    .select()
    .from(schema.jobs)
    .where(and(eq(schema.jobs.kind, "generate_deck"), sql`(${schema.jobs.status} = 'queued' OR (${schema.jobs.status} = 'running' AND ${schema.jobs.locked_at} < ${staleCutoff()}))`))
    .orderBy(schema.jobs.created_at)
    .limit(max);
  const fs = await founders(db);
  const out = [];
  for (const job of candidates) {
    if (!peek) await db.update(schema.jobs).set({ status: "running", locked_at: nowIso() }).where(eq(schema.jobs.id, job.id));
    const payload = j<{ industry_id: string; extend?: boolean; redo?: boolean; pairs: { subsector_id: string; customer_type: string }[] }>(job.payload, { industry_id: "", pairs: [] });
    const ind = await db.select().from(schema.nodes).where(eq(schema.nodes.id, payload.industry_id)).get();
    // Extend jobs add cards to decks that exist; the model needs the existing cards to avoid repeating them.
    const existing = payload.extend || payload.redo
      ? await db.select({ id: schema.nodes.id, parent_id: schema.nodes.parent_id, label: schema.nodes.label, description: schema.nodes.description, meta: schema.nodes.meta }).from(schema.nodes)
          .where(and(eq(schema.nodes.kind, "opportunity"), eq(schema.nodes.industry_id, payload.industry_id), eq(schema.nodes.hidden, 0)))
      : [];
    const subIds = [...new Set(payload.pairs.map((p) => p.subsector_id))];
    const custIds = [...new Set(payload.pairs.map((p) => custNodeId(payload.industry_id, p.customer_type)))];
    const [subs, custs, sw] = await Promise.all([
      subIds.length ? db.select().from(schema.nodes).where(inArray(schema.nodes.id, subIds)) : [],
      custIds.length ? db.select().from(schema.nodes).where(inArray(schema.nodes.id, custIds)) : [],
      loadSwipes(db, fs.map((f) => f.id)),
    ]);
    const notes = (nodeId: string) => fs.map((f) => ({ founder: f.name, direction: sw.get(nodeId)?.get(f.id)?.direction ?? null, note: sw.get(nodeId)?.get(f.id)?.note ?? null })).filter((n) => n.direction);
    out.push({
      id: job.id,
      industry: { ...nodeLite(ind), notes: notes(payload.industry_id) },
      pairs: payload.pairs.map((p) => {
        const s = subs.find((x) => x.id === p.subsector_id);
        const cu = custs.find((x) => x.id === custNodeId(payload.industry_id, p.customer_type));
        return {
          subsector_id: p.subsector_id,
          customer_type: p.customer_type,
          customer_label: CUSTOMER_TYPE_LABEL[p.customer_type] ?? p.customer_type,
          subsector: { ...nodeLite(s), notes: notes(p.subsector_id) },
          customer: cu ? { ...nodeLite(cu), notes: notes(cu.id) } : { id: null, kind: "customer", label: "Any buyer", description: "The founders agreed on this sub-sector but on no customer type in this industry. Spread the cards across buyer types and name the buyer in each card's tags.", meta: {}, notes: [] },
          ...(payload.extend || payload.redo
            ? { existing: existing.filter((e) => e.parent_id === extPathId(payload.industry_id, p.subsector_id, p.customer_type)).map((e) => ({ id: e.id, title: e.label, who: e.description, market: j<any>(e.meta, {}).market ?? null })) }
            : {}),
        };
      }),
      founders: fs.map((f) => ({ name: f.name, profile: f.profile })),
      extend: !!payload.extend,
      redo: !!payload.redo,
    });
  }
  return c.json(out);
});

harness.post("/jobs/:id/complete", async (c) => {
  const body = DeckComplete.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const job = await db.select().from(schema.jobs).where(eq(schema.jobs.id, c.req.param("id"))).get();
  if (!job) return c.json({ error: "not found" }, 404);
  if (job.status !== "running") return c.json({ error: `job is ${job.status}, not running` }, 409);
  const payload = j<{ industry_id: string; extend?: boolean; redo?: boolean; pairs: { subsector_id: string; customer_type: string }[] }>(job.payload, { industry_id: "", pairs: [] });
  const allowed = new Set(payload.pairs.map((p) => `${p.subsector_id}|${p.customer_type}`));
  // The job is still running, so anything it already wrote is from an earlier attempt that failed partway
  // (writes go in chunks). Clear it so this attempt lands whole instead of being skipped as "already generated".
  await db.delete(schema.nodes).where(and(eq(schema.nodes.job_id, job.id), eq(schema.nodes.kind, "opportunity")));
  await db.delete(schema.nodes).where(and(eq(schema.nodes.job_id, job.id), eq(schema.nodes.kind, "path")));
  const existingCounts = await db
    .select({ parent_id: schema.nodes.parent_id, n: sql<number>`count(*)` })
    .from(schema.nodes)
    .where(eq(schema.nodes.kind, "opportunity"))
    .groupBy(schema.nodes.parent_id);
  const hasCards = new Set(existingCounts.filter((r) => Number(r.n) > 0).map((r) => r.parent_id));
  const subIds = [...new Set(payload.pairs.map((p) => p.subsector_id))];
  const subs = subIds.length ? await db.select().from(schema.nodes).where(inArray(schema.nodes.id, subIds)) : [];
  const pathIdFor = (subsectorId: string, ct: string) => `path:${industrySlug(payload.industry_id)}/${subsectorId.replace(/^sub:[^/]+\//, "")}/${ct}`;
  // Every allowed pair already has cards: a duplicate or replayed job. Nothing to write, but it is not a failure.
  const adds = !!payload.extend || !!payload.redo; // writes into decks that already exist
  if (!adds && payload.pairs.every((p) => hasCards.has(pathIdFor(p.subsector_id, p.customer_type)))) {
    await db.update(schema.jobs).set({ status: "done", finished_at: nowIso(), result: JSON.stringify({ inserted: 0, skipped: payload.pairs.length, model: body.data.model, note: "already generated" }) }).where(eq(schema.jobs.id, job.id));
    return c.json({ ok: true, inserted: 0, skipped: payload.pairs.length });
  }
  const writes: any[] = [];
  let inserted = 0, skipped = 0;
  for (const p of body.data.output.paths) {
    if (!allowed.has(`${p.subsector_id}|${p.customer_type}`)) { skipped++; continue; }
    const pathId = pathIdFor(p.subsector_id, p.customer_type);
    if (hasCards.has(pathId) && !adds) { skipped++; continue; } // a duplicate job for the same industry: keep the first deck
    if (adds && !hasCards.has(pathId)) { skipped++; continue; } // extend and redo only work on decks that exist
    const sub = subs.find((x) => x.id === p.subsector_id);
    writes.push(db
      .insert(schema.nodes)
      .values({
        id: pathId,
        level: 2,
        kind: "path",
        parent_id: p.subsector_id,
        industry_id: payload.industry_id,
        label: `${sub?.label ?? p.subsector_id} × ${CUSTOMER_TYPE_LABEL[p.customer_type] ?? p.customer_type}`,
        description: "",
        meta: JSON.stringify({ customer_type: p.customer_type }),
        generated: 1,
        job_id: job.id,
      })
      .onConflictDoNothing());
    // New cards go after the existing ones, so a deck you've finished reopens with just the new cards.
    let i = adds ? Number(existingCounts.find((r) => r.parent_id === pathId)?.n ?? 0) + 100 : 0;
    for (const card of p.cards) {
      writes.push(db.insert(schema.nodes).values({
        id: `opp:${uid()}`,
        level: 3,
        kind: "opportunity",
        parent_id: pathId,
        industry_id: payload.industry_id,
        label: card.title,
        description: card.who,
        meta: JSON.stringify({ who: card.who, today: card.today, changed: card.changed, adjacent: card.adjacent, tags: card.tags, customer_type: p.customer_type, market: card.market ?? null, ...(payload.extend ? { added_for_markets: true } : {}), ...(payload.redo ? { redo: true } : {}) }),
        sort: i++,
        generated: 1,
        job_id: job.id,
      }));
      inserted++;
    }
  }
  if (inserted === 0) return c.json({ error: `no cards inserted: ${skipped} path(s) skipped (unknown pair or already generated)` }, 422);
  // Batched so a deck lands whole; chunked to stay under D1's per-batch size.
  for (let i = 0; i < writes.length; i += 40) await db.batch(writes.slice(i, i + 40) as [any, ...any[]]);
  await db
    .update(schema.jobs)
    .set({ status: "done", finished_at: nowIso(), result: JSON.stringify({ inserted, skipped, model: body.data.model, artifact_key: body.data.artifact_key ?? null }) })
    .where(eq(schema.jobs.id, job.id));
  // Extend jobs also tag existing cards with their market; only cards in this industry, and only untagged ones.
  let retagged = 0;
  if (payload.extend && body.data.output.retag.length) {
    const ids = body.data.output.retag.map((r) => r.id);
    const rows = await db.select({ id: schema.nodes.id, meta: schema.nodes.meta }).from(schema.nodes)
      .where(and(inArray(schema.nodes.id, ids.slice(0, 90)), eq(schema.nodes.industry_id, payload.industry_id), eq(schema.nodes.kind, "opportunity")));
    const updates = rows.flatMap((r) => {
      const m = j<any>(r.meta, {});
      const market = body.data.output.retag.find((x) => x.id === r.id)?.market;
      return m.market || !market ? [] : [db.update(schema.nodes).set({ meta: JSON.stringify({ ...m, market }) }).where(eq(schema.nodes.id, r.id))];
    });
    for (let i = 0; i < updates.length; i += 40) await db.batch(updates.slice(i, i + 40) as [any, ...any[]]);
    retagged = updates.length;
  }
  // Redo: retire the older cards on the paths just rewritten. Keep any card either founder said yes to or that has
  // an idea on it. Hidden, not deleted, so swipe history stays intact.
  let retired = 0;
  if (payload.redo) {
    const pathIds = [...new Set(body.data.output.paths.map((p) => pathIdFor(p.subsector_id, p.customer_type)))];
    const fs = await founders(db);
    const sw = await loadSwipes(db, fs.map((f) => f.id));
    const old = await db.select({ id: schema.nodes.id }).from(schema.nodes)
      .where(and(eq(schema.nodes.kind, "opportunity"), eq(schema.nodes.hidden, 0), inArray(schema.nodes.parent_id, pathIds), sql`(${schema.nodes.job_id} IS NULL OR ${schema.nodes.job_id} != ${job.id})`));
    const withIdeas = new Set((old.length ? await db.select({ node_id: schema.ideas.node_id }).from(schema.ideas) : []).map((r) => r.node_id));
    // Keep anything either founder said yes or super to: a liked card is signal even if the other hasn't swiped it.
    const liked = (id: string) => fs.some((f) => ["yes", "super"].includes(String(sw.get(id)?.get(f.id)?.direction)));
    const toHide = old.map((o) => o.id).filter((id) => !withIdeas.has(id) && !liked(id));
    const hides = [];
    for (let i = 0; i < toHide.length; i += 90) hides.push(db.update(schema.nodes).set({ hidden: 1 }).where(inArray(schema.nodes.id, toHide.slice(i, i + 90))));
    if (hides.length) await db.batch(hides as [any, ...any[]]);
    retired = toHide.length;
  }
  const indRow = await db.select({ label: schema.nodes.label }).from(schema.nodes).where(eq(schema.nodes.id, payload.industry_id)).get();
  await notify(db, await allUserIds(db), payload.redo
    ? { kind: "deck_ready", title: `Bigger opportunity decks for ${indRow?.label ?? "an industry"}`, body: `${inserted} new cards written to a higher bar. ${retired} older cards retired; any either of you said yes to, or wrote an idea on, stay.`, link: "/opportunities" }
    : payload.extend
    ? { kind: "deck_ready", title: `${inserted} new India and global cards in ${indRow?.label ?? "an industry"}`, body: "Added to decks you already have. Swipe them.", link: "/opportunities" }
    : { kind: "deck_ready", title: `Opportunity decks are ready for ${indRow?.label ?? "an industry"}`, body: `${inserted} cards across ${body.data.output.paths.length - skipped} paths. Swipe them.`, link: "/opportunities" });
  return c.json({ ok: true, inserted, skipped, retagged, retired });
});

harness.post("/jobs/:id/fail", async (c) => {
  const body = FailInput.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const job = await db.select({ status: schema.jobs.status }).from(schema.jobs).where(eq(schema.jobs.id, c.req.param("id"))).get();
  if (!job) return c.json({ error: "not found" }, 404);
  // A late or duplicate failure report must never undo a job that has since completed or been reclaimed.
  if (job.status !== "running") return c.json({ ok: true, ignored: `job is ${job.status}` });
  await db.delete(schema.nodes).where(and(eq(schema.nodes.job_id, c.req.param("id")), eq(schema.nodes.kind, "opportunity")));
  await db.delete(schema.nodes).where(and(eq(schema.nodes.job_id, c.req.param("id")), eq(schema.nodes.kind, "path")));
  await db.update(schema.jobs).set({ status: "failed", error: body.data.error.slice(0, 4000), finished_at: nowIso() }).where(and(eq(schema.jobs.id, c.req.param("id")), eq(schema.jobs.status, "running")));
  await notify(db, await allUserIds(db), { kind: "deck_failed", title: "A deck generation failed", body: "The Generate decks button is back; press it again. Details on the Harness page.", link: "/health" });
  return c.json({ ok: true });
});

/* ---------- seed cards ---------- */
harness.post("/seeds/claim", async (c) => {
  const db = makeDb(c.env.DB);
  const body = await c.req.json().catch(() => ({}));
  const peek = !!body.peek;
  const job = await db
    .select()
    .from(schema.jobs)
    .where(and(eq(schema.jobs.kind, "seed_card"), sql`(${schema.jobs.status} = 'queued' OR (${schema.jobs.status} = 'running' AND ${schema.jobs.locked_at} < ${staleCutoff()}))`))
    .orderBy(schema.jobs.created_at)
    .limit(1)
    .get();
  if (!job) return c.json([]);
  if (!peek) await db.update(schema.jobs).set({ status: "running", locked_at: nowIso() }).where(eq(schema.jobs.id, job.id));
  // Compact taxonomy index so the model can map the idea: every industry with its sub-sector ids and labels.
  const rows = await db.select({ id: schema.nodes.id, kind: schema.nodes.kind, label: schema.nodes.label, industry_id: schema.nodes.industry_id }).from(schema.nodes).where(and(inArray(schema.nodes.kind, ["industry", "subsector"]), eq(schema.nodes.hidden, 0)));
  const index = rows.filter((r) => r.kind === "industry").map((i) => `${i.id} | ${i.label}\n` + rows.filter((r) => r.kind === "subsector" && r.industry_id === i.id).map((s) => `  ${s.id} | ${s.label}`).join("\n")).join("\n");
  const fs = await founders(db);
  return c.json([{ id: job.id, ...j<any>(job.payload, {}), taxonomy_index: index, customer_types: Object.entries(CUSTOMER_TYPE_LABEL).map(([k, v]) => `${k} | ${v}`).join("\n"), axis_tags: AXIS_TAGS, founders: fs.map((f) => ({ name: f.name, profile: f.profile })) }]);
});
harness.post("/seeds/:id/complete", async (c) => {
  const body = SeedComplete.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const job = await db.select().from(schema.jobs).where(eq(schema.jobs.id, c.req.param("id"))).get();
  if (!job) return c.json({ error: "not found" }, 404);
  if (job.status !== "running") return c.json({ error: `job is ${job.status}, not running` }, 409);
  const payload = j<any>(job.payload, {});
  const card = { ...body.data.card };
  // The model picks ids from the taxonomy; drop any that don't exist rather than store a dangling reference.
  const exists = async (id: string | null | undefined) => !!id && !!(await db.select({ id: schema.nodes.id }).from(schema.nodes).where(eq(schema.nodes.id, id)).get());
  if (!(await exists(card.industry_id))) card.industry_id = null as any;
  if (!(await exists(card.subsector_id)) || !String(card.subsector_id).startsWith(`sub:${String(card.industry_id ?? "").slice(4)}/`)) card.subsector_id = null as any;
  await db.insert(schema.nodes).values({ id: SEEDED_PATH_ID, level: 2, kind: "path", parent_id: null, industry_id: null, label: "Seeded ideas", description: "Ideas either founder brought in directly.", meta: JSON.stringify({ seeded: true }), sort: 0 }).onConflictDoNothing();
  const nodeId = `opp:${uid()}`;
  await db.insert(schema.nodes).values({
    id: nodeId, level: 3, kind: "opportunity", parent_id: SEEDED_PATH_ID, industry_id: card.industry_id, label: card.title, description: card.who,
    meta: JSON.stringify({ who: card.who, today: card.today, changed: card.changed, adjacent: card.adjacent, tags: [...card.tags, "seeded"], seeded: true, seeded_by: payload.by, seeded_by_id: payload.by_id, source_title: payload.title, source_text: payload.text, mapped: { industry_id: card.industry_id, subsector_id: card.subsector_id, customer_type: card.customer_type, fit: card.fit, fit_note: card.fit_note }, axis_tags: card.axis_tags }),
    generated: 1, job_id: job.id, created_by: payload.by_id ?? null,
  });
  await db.update(schema.jobs).set({ status: "done", finished_at: nowIso(), result: JSON.stringify({ node_id: nodeId, model: body.data.model, artifact_key: body.data.artifact_key ?? null }) }).where(eq(schema.jobs.id, job.id));
  await notify(db, await allUserIds(db), { kind: "deck_ready", title: `Seeded idea is ready to swipe: ${card.title}`, body: card.fit === "none" ? "Not industry-shaped; tagged instead." : `Mapped to ${card.industry_id ?? "no industry"} (${card.fit}).`, link: "/opportunities" });
  return c.json({ ok: true, node_id: nodeId });
});
harness.post("/seeds/:id/fail", async (c) => {
  const body = FailInput.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  await db.update(schema.jobs).set({ status: "failed", error: body.data.error.slice(0, 4000), finished_at: nowIso() }).where(and(eq(schema.jobs.id, c.req.param("id")), eq(schema.jobs.status, "running")));
  return c.json({ ok: true });
});

/* ---------- ideas ---------- */
harness.post("/ideas/claim", async (c) => {
  const db = makeDb(c.env.DB);
  const body = await c.req.json().catch(() => ({}));
  const max = Math.max(1, Math.min(Number.isFinite(Number(body.max)) ? Number(body.max) : 1, MAX_IDEAS_PER_RUN));
  const peek = !!body.peek;
  const candidates = await db
    .select()
    .from(schema.ideas)
    .where(sql`(${schema.ideas.status} = 'queued' OR (${schema.ideas.status} = 'analysing' AND ${schema.ideas.locked_at} < ${staleCutoff()}))`)
    .orderBy(schema.ideas.updated_at)
    .limit(max);
  const fs = await founders(db);
  const sw = await loadSwipes(db, fs.map((f) => f.id));
  const notes = (nodeId: string) => fs.map((f) => ({ founder: f.name, direction: sw.get(nodeId)?.get(f.id)?.direction ?? null, note: sw.get(nodeId)?.get(f.id)?.note ?? null })).filter((n) => n.direction);
  const out = [];
  for (const idea of candidates) {
    if (!peek) await db.update(schema.ideas).set({ status: "analysing", locked_at: nowIso() }).where(eq(schema.ideas.id, idea.id));
    const opp = await db.select().from(schema.nodes).where(eq(schema.nodes.id, idea.node_id)).get();
    const path = opp?.parent_id ? await db.select().from(schema.nodes).where(eq(schema.nodes.id, opp.parent_id)).get() : undefined;
    // Seeded cards hang off one shared path; their industry, sub-sector and customer type come from the harness's mapping.
    const seeded = path?.id === SEEDED_PATH_ID;
    const mapped = seeded ? (j<any>(opp?.meta, {}).mapped ?? {}) : {};
    const nodeById = async (id: unknown) => (typeof id === "string" && id ? await db.select().from(schema.nodes).where(eq(schema.nodes.id, id)).get() : undefined);
    const sub = seeded ? await nodeById(mapped.subsector_id) : await nodeById(path?.parent_id);
    const ind = await nodeById(seeded ? mapped.industry_id : sub?.industry_id);
    const ct = String((seeded ? mapped.customer_type : j<any>(path?.meta, {}).customer_type) ?? "");
    const cust = ind && ct && ct !== ANY_BUYER ? await nodeById(custNodeId(ind.id, ct)) : undefined;

    const siblingsRows = await db.select().from(schema.ideas).where(and(eq(schema.ideas.node_id, idea.node_id), sql`${schema.ideas.id} != ${idea.id}`));
    const siblings = [];
    for (const s of siblingsRows) {
      const rep = await db.select().from(schema.reports).where(eq(schema.reports.idea_id, s.id)).orderBy(desc(schema.reports.version)).get();
      siblings.push({ title: s.title, body: s.body, latest_report: rep?.markdown ?? null });
    }
    const cousinCards = path && !seeded ? await db.select({ id: schema.nodes.id }).from(schema.nodes).where(and(eq(schema.nodes.parent_id, path.id), sql`${schema.nodes.id} != ${idea.node_id}`)) : [];
    // The report is read by this idea's author, so leave out ideas they may not see yet.
    const cousins = cousinCards.length
      ? (await db.select({ title: schema.ideas.title, node_id: schema.ideas.node_id, author_id: schema.ideas.author_id }).from(schema.ideas).where(inArray(schema.ideas.node_id, cousinCards.map((x) => x.id)))).filter((x) => ideaVisible(sw, x, idea.author_id))
      : [];
    const prev = await db.select().from(schema.reports).where(eq(schema.reports.idea_id, idea.id)).orderBy(desc(schema.reports.version)).get();
    const author = fs.find((f) => f.id === idea.author_id);

    out.push({
      id: idea.id,
      title: idea.title,
      body: idea.body,
      author: author?.name ?? "",
      opportunity: { ...nodeLite(opp), notes: opp ? notes(opp.id) : [] },
      path: {
        industry: ind ? { ...nodeLite(ind), notes: notes(ind.id) } : null,
        subsector: sub ? { ...nodeLite(sub), notes: notes(sub.id) } : null,
        customer: cust
          ? { ...nodeLite(cust), notes: notes(cust.id), type: ct, label: CUSTOMER_TYPE_LABEL[ct] ?? ct }
          : ct
            ? { id: null, label: CUSTOMER_TYPE_LABEL[ct] ?? ct, description: ct === ANY_BUYER ? "The founders agreed on the sub-sector but on no single customer type." : "", meta: {}, notes: [], type: ct }
            : null,
        seeded_from: seeded ? { title: j<any>(opp?.meta, {}).source_title ?? null, text: j<any>(opp?.meta, {}).source_text ?? null, fit: mapped.fit ?? null, fit_note: mapped.fit_note ?? null } : null,
      },
      founders: fs.map((f) => ({ name: f.name, profile: f.profile })),
      siblings,
      cousins: cousins.map((x) => x.title),
      previous_report: prev ? { version: prev.version, markdown: prev.markdown } : null,
    });
  }
  return c.json(out);
});

harness.post("/ideas/:id/report", async (c) => {
  const body = ReportSubmit.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const id = c.req.param("id");
  const idea = await db.select().from(schema.ideas).where(eq(schema.ideas.id, id)).get();
  if (!idea) return c.json({ error: "not found" }, 404);
  if (idea.status !== "analysing") return c.json({ error: `idea is ${idea.status}, not analysing` }, 409);
  const prev = await db.select({ v: sql<number>`coalesce(max(${schema.reports.version}), 0)` }).from(schema.reports).where(eq(schema.reports.idea_id, id)).get();
  const version = Number(prev?.v ?? 0) + 1;
  await db.insert(schema.reports).values({
    id: uid(),
    idea_id: id,
    version,
    markdown: body.data.markdown,
    scores: JSON.stringify(body.data.scores),
    sources: JSON.stringify(body.data.sources),
    verdict: body.data.verdict ?? null,
    model: body.data.model,
    run_id: body.data.run_id ?? null,
    artifact_key: body.data.artifact_key ?? null,
  });
  await db.update(schema.ideas).set({ status: "analysed", locked_at: null, error: null, updated_at: nowIso() }).where(eq(schema.ideas.id, id));
  await notify(db, await whoAnswered(db, idea.node_id, undefined, idea.author_id), { kind: "report_ready", title: `Report ready: ${idea.title}`, body: body.data.verdict ?? `Version ${version}. Read it and score it.`, link: `/ideas/${id}` });
  return c.json({ ok: true, version });
});

harness.post("/ideas/:id/fail", async (c) => {
  const body = FailInput.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const idea = await db.select({ status: schema.ideas.status }).from(schema.ideas).where(eq(schema.ideas.id, c.req.param("id"))).get();
  if (!idea) return c.json({ error: "not found" }, 404);
  // Only an idea still being analysed by this run can be failed; a re-analyse request in the meantime wins.
  if (idea.status !== "analysing") return c.json({ ok: true, ignored: `idea is ${idea.status}` });
  await db.update(schema.ideas).set({ status: "failed", locked_at: null, error: body.data.error.slice(0, 4000), updated_at: nowIso() }).where(and(eq(schema.ideas.id, c.req.param("id")), eq(schema.ideas.status, "analysing")));
  const failedIdea = await db.select().from(schema.ideas).where(eq(schema.ideas.id, c.req.param("id"))).get();
  if (failedIdea) await notify(db, await whoAnswered(db, failedIdea.node_id, undefined, failedIdea.author_id), { kind: "report_failed", title: `Analysis failed: ${failedIdea.title}`, body: "Open it and press Re-analyse. The error is on the idea page.", link: `/ideas/${c.req.param("id")}` });
  return c.json({ ok: true });
});

/* ---------- artifacts (R2) ---------- */
harness.put("/artifacts/:key{.+}", async (c) => {
  const key = c.req.param("key");
  await c.env.ARTIFACTS.put(key, await c.req.arrayBuffer(), { httpMetadata: { contentType: c.req.header("content-type") ?? "application/octet-stream" } });
  return c.json({ ok: true, key });
});
