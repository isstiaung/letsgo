import { Hono, type Context, type Next } from "hono";
import { and, desc, eq, inArray, ne, notInArray, or, sql } from "drizzle-orm";
import { AnalyseInput, PRIVATE_JOB_KINDS, IdeaInput, IdeaScoreInput, IdeaUpdate, ProfileInput, SwipeInput, CustomCardInput, SeedInput, CLAUDE_SCORE_DIMENSIONS, CUSTOMER_TYPES } from "@letsgo/shared";
import { markRead, notify, othersThan, whoAnswered } from "../lib/notify";
import { registerTools } from "./tools";
import type { Env } from "../env";
import { makeDb, schema, j, uid, nowIso } from "../db";
import { DeckLocked, deckCards, gateFor, ideaVisible, isUnlocked, standing, listDecks, loadStructure, loadSwipes, matchTree, matched, nodeDetail, opportunityCounts, opportunityIndex, pendingJobIndustries, waitingIdeas } from "../lib/funnel";

export type Vars = { user: { id: string; email: string; name: string }; other: { id: string; email: string; name: string } | null };
export const app = new Hono<{ Bindings: Env; Variables: Vars }>();

app.get("/me", async (c) => {
  const db = makeDb(c.env.DB);
  const me = c.get("user"), other = c.get("other");
  const profs = await db.select().from(schema.profiles);
  const has = (id?: string) => !!id && profs.some((p) => p.user_id === id && Object.keys(j(p.answers, {})).length > 0);
  return c.json({ me, other, profile_complete: { mine: has(me.id), theirs: has(other?.id) } });
});

app.get("/profile", async (c) => {
  const db = makeDb(c.env.DB);
  const me = c.get("user"), other = c.get("other");
  const rows = await db.select().from(schema.profiles);
  const get = (id?: string) => (id ? j(rows.find((r) => r.user_id === id)?.answers, {}) : null);
  return c.json({ mine: get(me.id) ?? {}, theirs: other ? get(other.id) : null });
});
app.put("/profile", async (c) => {
  const body = ProfileInput.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const me = c.get("user");
  await db
    .insert(schema.profiles)
    .values({ user_id: me.id, answers: JSON.stringify(body.data.answers), updated_at: nowIso() })
    .onConflictDoUpdate({ target: schema.profiles.user_id, set: { answers: JSON.stringify(body.data.answers), updated_at: nowIso() } });
  return c.json({ ok: true });
});

app.get("/decks", async (c) => c.json(await listDecks(makeDb(c.env.DB), c.get("user"), c.get("other"))));
app.get("/waiting-ideas", async (c) => {
  const db = makeDb(c.env.DB);
  const me = c.get("user"), other = c.get("other");
  return c.json({ count: await waitingIdeas(db, me, other, await listDecks(db, me, other)) });
});
app.get("/deck-cards", async (c) => {
  try {
    return c.json(await deckCards(makeDb(c.env.DB), c.req.query("id") ?? "l1", c.get("user"), c.get("other")));
  } catch (e) {
    if (e instanceof DeckLocked) return c.json({ error: e.message }, 403);
    throw e;
  }
});

app.post("/swipes", async (c) => {
  const body = SwipeInput.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const me = c.get("user");
  const node = await db.select({ id: schema.nodes.id, kind: schema.nodes.kind, hidden: schema.nodes.hidden }).from(schema.nodes).where(eq(schema.nodes.id, body.data.node_id)).get();
  if (!node || node.hidden || node.kind === "path") return c.json({ error: "not a swipeable card" }, 404);
  if (!(await isUnlocked(db, node.id, me, c.get("other")))) return c.json({ error: "this card isn't unlocked yet" }, 403);
  const other0 = c.get("other");
  const pair = [me.id, other0?.id].filter(Boolean) as string[];
  const before = await loadSwipes(db, pair, [body.data.node_id]);
  const wasMatch = matched(before, body.data.node_id, me.id, other0?.id);
  // Leaving `note` out keeps the note already on this card; null clears it.
  await db
    .insert(schema.swipes)
    .values({ user_id: me.id, node_id: body.data.node_id, direction: body.data.direction, note: body.data.note ?? null, updated_at: nowIso() })
    .onConflictDoUpdate({ target: [schema.swipes.user_id, schema.swipes.node_id], set: { direction: body.data.direction, ...(body.data.note !== undefined ? { note: body.data.note } : {}), updated_at: nowIso() } });
  // Report whether this swipe completed a mutual match (for the "it's a match" moment).
  const other = c.get("other");
  const sw = await loadSwipes(db, pair, [body.data.node_id]);
  const isMatch = matched(sw, body.data.node_id, me.id, other?.id);
  if (isMatch && !wasMatch && other) {
    const n = await db.select({ label: schema.nodes.label, kind: schema.nodes.kind }).from(schema.nodes).where(eq(schema.nodes.id, body.data.node_id)).get();
    const link = n?.kind === "opportunity" ? "/opportunities" : "/matches";
    await notify(db, [other.id], { kind: "match", title: `You both said yes to ${n?.label ?? "a card"}`, body: n?.kind === "industry" ? "Its sub-sector deck is open." : n?.kind === "opportunity" ? "Either of you can write an idea on it." : "", link });
  }
  // Ideas already written here were hidden until now; say so once, on the first answer.
  if (!before.get(body.data.node_id)?.has(me.id)) {
    const waiting = await db.select().from(schema.ideas).where(and(eq(schema.ideas.node_id, body.data.node_id), ne(schema.ideas.author_id, me.id)));
    const told = waiting.length ? await db.select({ link: schema.notifications.link }).from(schema.notifications).where(and(eq(schema.notifications.user_id, me.id), eq(schema.notifications.kind, "idea_new"))) : [];
    for (const i of waiting.filter((w) => !told.some((t) => t.link === `/ideas/${w.id}`))) await notify(db, [me.id], { kind: "idea_new", title: `${other?.name ?? "Your cofounder"} wrote an idea on a card you just answered: ${i.title}`, link: `/ideas/${i.id}` });
  }
  return c.json({ ok: true, matched: isMatch });
});
app.delete("/swipes/:nodeId", async (c) => {
  const db = makeDb(c.env.DB);
  await db.delete(schema.swipes).where(and(eq(schema.swipes.user_id, c.get("user").id), eq(schema.swipes.node_id, c.req.param("nodeId"))));
  return c.json({ ok: true });
});

app.get("/matches", async (c) => c.json(await matchTree(makeDb(c.env.DB), c.get("user"), c.get("other"))));
app.get("/opportunities", async (c) => c.json(await opportunityIndex(makeDb(c.env.DB), c.get("user"), c.get("other"))));
app.get("/nodes/:id", async (c) => {
  const db = makeDb(c.env.DB);
  if (!(await isUnlocked(db, c.req.param("id"), c.get("user"), c.get("other")))) return c.json({ error: "not found" }, 404);
  const d = await nodeDetail(db, c.req.param("id"), c.get("user"), c.get("other"));
  return d ? c.json(d) : c.json({ error: "not found" }, 404);
});

/** Press the button: queue a generate_deck job for an industry whose L2 both have finished. */
app.post("/industries/:id/generate", async (c) => {
  const db = makeDb(c.env.DB);
  const me = c.get("user"), other = c.get("other");
  const industryId = c.req.param("id");
  const [structure, sw, pending, oppCounts] = await Promise.all([loadStructure(db), loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[]), pendingJobIndustries(db), opportunityCounts(db)]);
  if (!matched(sw, industryId, me.id, other?.id)) return c.json({ error: "this industry isn't a match" }, 409);
  const g = gateFor(industryId, structure, sw, me, other, pending, oppCounts);
  if (!g.both_finished) return c.json({ error: "both founders must finish this industry's deck first" }, 409);
  if (g.pending_job) return c.json({ error: "a job is already pending for this industry" }, 409);
  if (!g.newPairs.length) return c.json({ error: "nothing new to generate" }, 409);
  const id = uid();
  await db.insert(schema.jobs).values({
    id,
    kind: "generate_deck",
    payload: JSON.stringify({ industry_id: industryId, pairs: g.newPairs.map((p) => ({ subsector_id: p.subsector.id, customer_type: p.customer.meta.customer_type })) }),
    status: "queued",
    created_by: me.id,
  });
  return c.json({ ok: true, job_id: id, pairs: g.newPairs.length });
});

/* ---------- ideas ---------- */
/** Blind scoring: the other founder's scores are only revealed once you have given a discretionary score yourself. The UI mirrors this rule. */
function blind<T extends { user_id: string; discretionary: number | null; excitement: number | null }>(scores: T[], meId: string): T[] {
  const mine = scores.find((s) => s.user_id === meId);
  const iScored = !!mine && mine.discretionary != null;
  return scores.filter((s) => s.user_id === meId || iScored);
}
const theirsScored = (scores: { user_id: string; discretionary: number | null }[], meId: string) => scores.some((s) => s.user_id !== meId && s.discretionary != null);

async function ideaView(db: ReturnType<typeof makeDb>, id: string, meId: string, otherId?: string) {
  const idea = await db.select().from(schema.ideas).where(eq(schema.ideas.id, id)).get();
  if (!idea) return null;
  const [node, reps, scores, author] = await Promise.all([
    db.select().from(schema.nodes).where(eq(schema.nodes.id, idea.node_id)).get(),
    db.select().from(schema.reports).where(eq(schema.reports.idea_id, id)).orderBy(desc(schema.reports.version)),
    db.select().from(schema.ideaScores).where(eq(schema.ideaScores.idea_id, id)),
    db.select({ name: schema.users.name }).from(schema.users).where(eq(schema.users.id, idea.author_id)).get(),
  ]);
  const sw = await loadSwipes(db, [meId, otherId].filter(Boolean) as string[], [idea.node_id]);
  const steps = await db.select().from(schema.validationSteps).where(eq(schema.validationSteps.idea_id, id)).orderBy(schema.validationSteps.sort, schema.validationSteps.created_at);
  // breadcrumbs
  const path: { id: string; kind: string; label: string }[] = [];
  let cur = node;
  while (cur?.parent_id) {
    const p = await db.select().from(schema.nodes).where(eq(schema.nodes.id, cur.parent_id)).get();
    if (!p) break;
    path.unshift({ id: p.id, kind: p.kind, label: p.kind === "path" ? String(j<any>(p.meta, {}).customer_type ?? "") : p.label });
    cur = p;
  }
  return {
    ...idea,
    author_name: author?.name ?? "",
    standing: standing(sw, idea.node_id, meId, otherId),
    node: node ? { id: node.id, label: node.label, description: node.description, meta: j(node.meta, {}), kind: node.kind } : null,
    path,
    reports: reps.map((r) => ({ ...r, scores: j(r.scores, {}), sources: j(r.sources, []) })),
    scores: blind(scores, meId),
    theirs_scored: theirsScored(scores, meId),
    steps,
  };
}

/** An idea the caller may not see yet looks the same as one that doesn't exist. Covers every route on a single idea. */
const seesIdea = async (c: Context<{ Bindings: Env; Variables: Vars }>, next: Next) => {
  const db = makeDb(c.env.DB);
  const me = c.get("user");
  const idea = await db.select({ node_id: schema.ideas.node_id, author_id: schema.ideas.author_id }).from(schema.ideas).where(eq(schema.ideas.id, c.req.param("id")!)).get();
  if (!idea || !ideaVisible(await loadSwipes(db, [me.id], [idea.node_id]), idea, me.id)) return c.json({ error: "not found" }, 404);
  await next();
};
app.use("/ideas/:id", seesIdea);
app.use("/ideas/:id/*", seesIdea);

app.get("/ideas", async (c) => {
  const db = makeDb(c.env.DB);
  const me = c.get("user"), other = c.get("other");
  const nodeId = c.req.query("node_id");
  const all = nodeId
    ? await db.select().from(schema.ideas).where(eq(schema.ideas.node_id, nodeId)).orderBy(desc(schema.ideas.updated_at))
    : await db.select().from(schema.ideas).orderBy(desc(schema.ideas.updated_at));
  const sw = await loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[], all.map((r) => r.node_id));
  const rows = all.filter((r) => ideaVisible(sw, r, me.id));
  const nodeIds = [...new Set(rows.map((r) => r.node_id))];
  const [nodes, users, reps] = await Promise.all([
    nodeIds.length ? db.select().from(schema.nodes).where(inArray(schema.nodes.id, nodeIds)) : [],
    db.select().from(schema.users),
    rows.length ? db.select().from(schema.reports).where(inArray(schema.reports.idea_id, rows.map((r) => r.id))).orderBy(desc(schema.reports.version)) : [],
  ]);
  const indIds = [...new Set(nodes.map((n) => n.industry_id).filter(Boolean))] as string[];
  const inds = indIds.length ? await db.select({ id: schema.nodes.id, label: schema.nodes.label }).from(schema.nodes).where(inArray(schema.nodes.id, indIds)) : [];
  const imap = new Map(inds.map((i) => [i.id, i.label]));
  const nmap = new Map(nodes.map((n) => [n.id, n]));
  const umap = new Map(users.map((u) => [u.id, u.name]));
  const latest = new Map<string, (typeof reps)[number]>();
  for (const r of reps) if (!latest.has(r.idea_id)) latest.set(r.idea_id, r);
  return c.json(
    rows.map((r) => {
      const rep = latest.get(r.id);
      const sc = rep ? j<Record<string, { score: number }>>(rep.scores, {}) : {};
      return {
        ...r,
        standing: standing(sw, r.node_id, me.id, other?.id),
        author_name: umap.get(r.author_id) ?? "",
        node_label: nmap.get(r.node_id)?.label ?? "",
        industry_id: nmap.get(r.node_id)?.industry_id ?? null,
        industry_label: imap.get(nmap.get(r.node_id)?.industry_id ?? "") ?? "",
        latest_report: rep ? { version: rep.version, verdict: rep.verdict, created_at: rep.created_at, scores: Object.fromEntries(Object.entries(sc).map(([k, v]) => [k, v?.score ?? null])) } : null,
      };
    }),
  );
});
app.post("/ideas", async (c) => {
  const body = IdeaInput.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const me = c.get("user"), other = c.get("other");
  const node = await db.select().from(schema.nodes).where(eq(schema.nodes.id, body.data.node_id)).get();
  if (!node || node.kind !== "opportunity") return c.json({ error: "ideas attach to opportunity cards only" }, 400);
  const st = standing(await loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[], [node.id]), node.id, me.id, other?.id);
  if (st === null) return c.json({ error: "say yes to this card first" }, 409);
  if (st === "declined") return c.json({ error: `${other?.name ?? "your cofounder"} said no to this card` }, 409);
  const id = uid();
  await db.insert(schema.ideas).values({ id, node_id: node.id, title: body.data.title, body: body.data.body, author_id: me.id, status: "draft" });
  await notify(db, await whoAnswered(db, node.id, me.id), { kind: "idea_new", title: `${me.name} wrote an idea: ${body.data.title}`, body: `On ${node.label}.`, link: `/ideas/${id}` });
  return c.json(await ideaView(db, id, me.id, other?.id));
});
app.get("/ideas/:id", async (c) => {
  const v = await ideaView(makeDb(c.env.DB), c.req.param("id"), c.get("user").id, c.get("other")?.id);
  return v ? c.json(v) : c.json({ error: "not found" }, 404);
});
app.patch("/ideas/:id", async (c) => {
  const body = IdeaUpdate.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const exists = await db.select({ id: schema.ideas.id }).from(schema.ideas).where(eq(schema.ideas.id, c.req.param("id"))).get();
  if (!exists) return c.json({ error: "not found" }, 404);
  await db.update(schema.ideas).set({ ...body.data, updated_at: nowIso() }).where(eq(schema.ideas.id, c.req.param("id")));
  return c.json(await ideaView(db, c.req.param("id"), c.get("user").id, c.get("other")?.id));
});
app.post("/ideas/:id/analyse", async (c) => {
  const db = makeDb(c.env.DB);
  const idea = await db.select().from(schema.ideas).where(eq(schema.ideas.id, c.req.param("id"))).get();
  if (!idea) return c.json({ error: "not found" }, 404);
  if (idea.status === "analysing" || idea.status === "queued") return c.json({ error: "already queued" }, 409);
  if (!idea.body.trim()) return c.json({ error: "write the idea before analysing" }, 400);
  const body = AnalyseInput.safeParse(await c.req.json().catch(() => ({})));
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  await db.update(schema.ideas).set({ status: "queued", focus: body.data.focus || null, error: null, locked_at: null, updated_at: nowIso() }).where(eq(schema.ideas.id, idea.id));
  return c.json(await ideaView(db, idea.id, c.get("user").id, c.get("other")?.id));
});
app.put("/ideas/:id/score", async (c) => {
  const body = IdeaScoreInput.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const me = c.get("user");
  const set = { discretionary: body.data.discretionary, excitement: body.data.excitement, comment: body.data.comment ?? null, updated_at: nowIso() };
  await db
    .insert(schema.ideaScores)
    .values({ idea_id: c.req.param("id"), user_id: me.id, ...set })
    .onConflictDoUpdate({ target: [schema.ideaScores.idea_id, schema.ideaScores.user_id], set });
  if (body.data.discretionary != null) {
    const idea = await db.select().from(schema.ideas).where(eq(schema.ideas.id, c.req.param("id"))).get();
    if (idea) await notify(db, (await whoAnswered(db, idea.node_id, me.id, idea.author_id)), { kind: "scored", title: `${me.name} scored ${idea?.title ?? "an idea"}`, body: "Their numbers show once you've given a discretionary score.", link: `/ideas/${c.req.param("id")}` });
  }
  return c.json(await ideaView(db, c.req.param("id"), me.id, c.get("other")?.id));
});
app.delete("/ideas/:id", async (c) => {
  const db = makeDb(c.env.DB);
  const id = c.req.param("id");
  const idea = await db.select().from(schema.ideas).where(eq(schema.ideas.id, id)).get();
  if (!idea) return c.json({ error: "not found" }, 404);
  if (idea.author_id !== c.get("user").id) return c.json({ error: "only the author can delete" }, 403);
  await db.delete(schema.validationSteps).where(eq(schema.validationSteps.idea_id, id));
  await db.delete(schema.faceoffs).where(or(eq(schema.faceoffs.idea_a, id), eq(schema.faceoffs.idea_b, id)));
  await db.delete(schema.reports).where(eq(schema.reports.idea_id, id));
  await db.delete(schema.ideaScores).where(eq(schema.ideaScores.idea_id, id));
  await db.delete(schema.ideas).where(eq(schema.ideas.id, id));
  return c.json({ ok: true });
});

/** Every analysed idea with latest report scores and both humans' scores. */
app.get("/shortlist", async (c) => {
  const db = makeDb(c.env.DB);
  const me = c.get("user"), other = c.get("other");
  const every = await db.select().from(schema.ideas).where(inArray(schema.ideas.status, ["analysed", "queued", "analysing", "failed"]));
  const sw = await loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[], every.map((i) => i.node_id));
  const ideas = every.filter((i) => ideaVisible(sw, i, me.id));
  const ids = ideas.map((i) => i.id);
  if (!ids.length) return c.json([]);
  const [reps, scores, nodes] = await Promise.all([
    db.select().from(schema.reports).where(inArray(schema.reports.idea_id, ids)).orderBy(desc(schema.reports.version)),
    db.select().from(schema.ideaScores).where(inArray(schema.ideaScores.idea_id, ids)),
    db.select().from(schema.nodes).where(inArray(schema.nodes.id, [...new Set(ideas.map((i) => i.node_id))])),
  ]);
  const latest = new Map<string, (typeof reps)[number]>();
  for (const r of reps) if (!latest.has(r.idea_id)) latest.set(r.idea_id, r);
  const nmap = new Map(nodes.map((n) => [n.id, n]));
  return c.json(
    ideas.map((i) => {
      const r = latest.get(i.id);
      const sc = r ? j<Record<string, { score: number }>>(r.scores, {}) : {};
      const vals = CLAUDE_SCORE_DIMENSIONS.map((d) => sc[d.id]?.score).filter((x): x is number => typeof x === "number");
      const human = blind(scores.filter((s) => s.idea_id === i.id), me.id);
      return {
        id: i.id,
        title: i.title,
        status: i.status,
        standing: standing(sw, i.node_id, me.id, other?.id),
        node_label: nmap.get(i.node_id)?.label ?? "",
        industry_id: nmap.get(i.node_id)?.industry_id ?? null,
        version: r?.version ?? 0,
        verdict: r?.verdict ?? null,
        claude: sc,
        claude_avg: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null,
        mine: human.find((s) => s.user_id === me.id) ?? null,
        theirs: human.find((s) => s.user_id !== me.id) ?? null,
        updated_at: r?.created_at ?? i.updated_at,
      };
    }),
  );
});

/* ---------- custom cards ---------- */
const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "card";

/** Either founder can add an industry or a sub-sector. It appears in the other founder's deck like any seeded card. */
app.post("/nodes", async (c) => {
  const body = CustomCardInput.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const me = c.get("user");
  const d = body.data;
  const meta = JSON.stringify({ examples: d.examples ?? [], tailwinds: d.tailwinds ?? [], tags: ["custom"] });
  if (d.kind === "industry") {
    const slug = `custom-${slugify(d.label)}`;
    const id = `ind:${slug}`;
    if (await db.select({ id: schema.nodes.id }).from(schema.nodes).where(eq(schema.nodes.id, id)).get()) return c.json({ error: "an industry with that name already exists" }, 409);
    const writes: any[] = [db.insert(schema.nodes).values({ id, level: 1, kind: "industry", parent_id: null, industry_id: id, label: d.label, description: d.description, meta, sort: 1000, created_by: me.id })];
    let i = 100;
    for (const ct of CUSTOMER_TYPES) {
      writes.push(db.insert(schema.nodes).values({ id: `cust:${slug}/${ct.id}`, level: 2, kind: "customer", parent_id: id, industry_id: id, label: ct.label, description: `${ct.label} buyers in ${d.label}.`, meta: JSON.stringify({ customer_type: ct.id }), sort: i++, created_by: me.id }));
    }
    await db.batch(writes as [any, ...any[]]);
    await notify(db, await othersThan(db, me.id), { kind: "card_added", title: `${me.name} added an industry: ${d.label}`, body: "It's in your Industries deck now.", link: "/swipe/l1" });
    return c.json({ ok: true, id });
  }
  const ind = await db.select().from(schema.nodes).where(and(eq(schema.nodes.id, d.industry_id ?? ""), eq(schema.nodes.kind, "industry"))).get();
  if (!ind) return c.json({ error: "no such industry" }, 404);
  const id = `sub:${ind.id.replace(/^ind:/, "")}/custom-${slugify(d.label)}`;
  if (await db.select({ id: schema.nodes.id }).from(schema.nodes).where(eq(schema.nodes.id, id)).get()) return c.json({ error: "a sub-sector with that name already exists here" }, 409);
  await db.insert(schema.nodes).values({ id, level: 2, kind: "subsector", parent_id: ind.id, industry_id: ind.id, label: d.label, description: d.description, meta, sort: 99, created_by: me.id });
  await notify(db, await othersThan(db, me.id), { kind: "card_added", title: `${me.name} added a sub-sector to ${ind.label}: ${d.label}`, body: "It's in that industry's deck now.", link: `/swipe/${encodeURIComponent(`l2:${ind.id}`)}` });
  return c.json({ ok: true, id });
});

/* ---------- seed inbox: bring your own idea ---------- */
/** Either founder pastes an idea. The harness maps it to the taxonomy and writes it as a card in the always-open Seeded deck. */
app.post("/seeds", async (c) => {
  const body = SeedInput.safeParse(await c.req.json());
  if (!body.success) return c.json({ error: body.error.flatten() }, 400);
  const db = makeDb(c.env.DB);
  const me = c.get("user");
  const id = uid();
  await db.insert(schema.jobs).values({ id, kind: "seed_card", payload: JSON.stringify({ title: body.data.title, text: body.data.text, by: me.name, by_id: me.id }), status: "queued", created_by: me.id });
  await notify(db, await othersThan(db, me.id), { kind: "idea_new", title: `${me.name} seeded an idea: ${body.data.title}`, body: "The next harness run maps it into a card you can both swipe.", link: "/opportunities" });
  return c.json({ ok: true, job_id: id });
});
app.get("/seeds", async (c) => {
  const db = makeDb(c.env.DB);
  const rows = await db.select().from(schema.jobs).where(and(eq(schema.jobs.kind, "seed_card"), inArray(schema.jobs.status, ["queued", "running", "failed"]))).orderBy(desc(schema.jobs.created_at));
  return c.json(rows.map((r) => ({ id: r.id, status: r.status, error: r.error, created_at: r.created_at, ...j<any>(r.payload, {}) })));
});

/* ---------- activity ---------- */
app.get("/notifications", async (c) => {
  const db = makeDb(c.env.DB);
  const me = c.get("user");
  const rows = await db.select().from(schema.notifications).where(eq(schema.notifications.user_id, me.id)).orderBy(desc(schema.notifications.created_at)).limit(100);
  return c.json({ items: rows, unread: rows.filter((r) => !r.read_at).length });
});
app.get("/notifications/unread", async (c) => {
  const db = makeDb(c.env.DB);
  const r = await db.select({ n: sql<number>`count(*)` }).from(schema.notifications).where(and(eq(schema.notifications.user_id, c.get("user").id), sql`${schema.notifications.read_at} IS NULL`)).get();
  return c.json({ unread: Number(r?.n ?? 0) });
});
app.post("/notifications/read", async (c) => {
  const db = makeDb(c.env.DB);
  const body = await c.req.json().catch(() => ({}));
  const me = c.get("user");
  if (body.all) await markRead(db, me.id, "all");
  else if (Array.isArray(body.ids)) {
    const mine = await db.select({ id: schema.notifications.id }).from(schema.notifications).where(and(eq(schema.notifications.user_id, me.id), inArray(schema.notifications.id, body.ids.map(String))));
    await markRead(db, me.id, mine.map((r) => r.id));
  }
  return c.json({ ok: true });
});

app.get("/health", async (c) => {
  const db = makeDb(c.env.DB);
  const [runsRows, queued, analysing, failed, jobsRows] = await Promise.all([
    db.select().from(schema.runs).orderBy(desc(schema.runs.started_at)).limit(10),
    db.select({ n: sql<number>`count(*)` }).from(schema.ideas).where(eq(schema.ideas.status, "queued")).get(),
    db.select({ n: sql<number>`count(*)` }).from(schema.ideas).where(eq(schema.ideas.status, "analysing")).get(),
    db.select().from(schema.ideas).where(eq(schema.ideas.status, "failed")),
    db.select().from(schema.jobs).where(or(notInArray(schema.jobs.kind, [...PRIVATE_JOB_KINDS]), eq(schema.jobs.created_by, c.get("user").id))).orderBy(desc(schema.jobs.created_at)).limit(20),
  ]);
  const seen = await loadSwipes(db, [c.get("user").id], failed.map((f) => f.node_id));
  return c.json({
    runs: runsRows.map((r) => ({ ...r, summary: j(r.summary, null) })),
    queue: { queued: Number(queued?.n ?? 0), analysing: Number(analysing?.n ?? 0) },
    failed: failed.filter((f) => ideaVisible(seen, f, c.get("user").id)).map((f) => ({ id: f.id, title: f.title, error: f.error })),
    jobs: jobsRows.map(({ result: _result, ...jb }) => ({ ...jb, payload: jb.kind === "dump" ? {} : j(jb.payload, {}) })),
  });
});

registerTools(app);
