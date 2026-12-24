import { and, eq, inArray, ne, sql } from "drizzle-orm";
import { POSITIVE_SWIPES, CUSTOMER_TYPE_LABEL, SEEDED_PATH_ID, QUICK_DECK_ID, QUICK_DECK_SIZE, ANY_BUYER, type SwipeDirection, type DeckSummary, type CardView, type MatchNode, type NodeRow } from "@letsgo/shared";
import { schema, j, type Db } from "../db";

type U = { id: string; email: string; name: string };

/** Industry node ids are "ind:<slug>"; customer-type node ids are "cust:<slug>/<type>". */
export const industrySlug = (industryId: string | null) => (industryId ?? "").replace(/^ind:/, "");
/** A path's customer side is matched if both said yes to that customer type, or if it is the "any buyer" fallback. */
export const custMatched = (sw: SwipeMap, industryId: string | null, ct: unknown, a: string, b?: string) =>
  String(ct) === ANY_BUYER || matched(sw, custNodeId(industryId, ct), a, b);
export const custNodeId = (industryId: string | null, customerType: unknown) => `cust:${industrySlug(industryId)}/${String(customerType)}`;
type SwipeMap = Map<string, Map<string, { direction: SwipeDirection; note: string | null }>>; // node -> user -> swipe

export function rowToNode(r: typeof schema.nodes.$inferSelect): NodeRow {
  return {
    id: r.id,
    level: r.level,
    kind: r.kind as NodeRow["kind"],
    parent_id: r.parent_id,
    industry_id: r.industry_id,
    label: r.label,
    description: r.description,
    meta: j(r.meta, {}),
    sort: r.sort,
    generated: !!r.generated,
    hidden: !!r.hidden,
  };
}

/** Every swipe by these users, or only those on `nodeIds` when given (cheap: single-card routes must stay under the CPU limit). */
export async function loadSwipes(db: Db, userIds: string[], nodeIds?: string[]): Promise<SwipeMap> {
  if (!userIds.length || (nodeIds && !nodeIds.length)) return new Map();
  let rows: (typeof schema.swipes.$inferSelect)[];
  if (nodeIds) {
    // D1 allows 100 bound parameters per query, so filter in chunks.
    const ids = [...new Set(nodeIds)];
    rows = [];
    for (let i = 0; i < ids.length; i += 90) rows.push(...(await db.select().from(schema.swipes).where(and(inArray(schema.swipes.user_id, userIds), inArray(schema.swipes.node_id, ids.slice(i, i + 90))))));
  } else rows = await db.select().from(schema.swipes).where(inArray(schema.swipes.user_id, userIds));
  const m: SwipeMap = new Map();
  for (const r of rows) {
    if (!m.has(r.node_id)) m.set(r.node_id, new Map());
    m.get(r.node_id)!.set(r.user_id, { direction: r.direction as SwipeDirection, note: r.note });
  }
  return m;
}

export const pos = (d?: SwipeDirection | null) => !!d && POSITIVE_SWIPES.includes(d);
export const matched = (sw: SwipeMap, nodeId: string, a: string, b?: string) =>
  !!b && pos(sw.get(nodeId)?.get(a)?.direction) && pos(sw.get(nodeId)?.get(b)?.direction);

/**
 * Solo mode: a founder may write ideas on an opportunity card they said yes to, unless the other has said no.
 * "waiting" = the other hasn't answered yet; "declined" = they said no; null = my own answer isn't a yes.
 */
export type Standing = "match" | "waiting" | "declined" | null;
export function standing(sw: SwipeMap, nodeId: string, me: string, other?: string): Standing {
  if (!pos(sw.get(nodeId)?.get(me)?.direction)) return null;
  const theirs = other ? sw.get(nodeId)?.get(other)?.direction : undefined;
  return !theirs ? "waiting" : pos(theirs) ? "match" : "declined";
}
/** Blind: an idea gives away its author's yes, so others see it only once they have answered its card. */
export const ideaVisible = (sw: SwipeMap, idea: { node_id: string; author_id: string }, me: string) => idea.author_id === me || !!sw.get(idea.node_id)?.has(me);

/**
 * Cards made by "More like this" that this founder may not see yet. Such cards resemble the card they came from,
 * so they would give away the asker's yes: the other founder gets them only after answering that source card.
 * Every list of opportunity cards and every single-card check goes through this. A hidden source releases its cards.
 */
export async function heldFrom(db: Db, userId: string): Promise<Set<string>> {
  const h = schema.heldCards;
  const rows = await db.select({ id: h.node_id }).from(h).innerJoin(schema.nodes, eq(schema.nodes.id, h.source_id))
    .where(and(ne(h.asked_by, userId), eq(schema.nodes.hidden, 0), sql`NOT EXISTS (SELECT 1 FROM swipes s WHERE s.node_id = ${h.source_id} AND s.user_id = ${userId})`));
  return new Set(rows.map((r) => r.id));
}

/** All nodes except opportunities (those are loaded per deck). */
export async function loadStructure(db: Db) {
  const rows = await db
    .select()
    .from(schema.nodes)
    .where(and(eq(schema.nodes.hidden, 0), sql`${schema.nodes.kind} != 'opportunity'`))
    .orderBy(schema.nodes.sort, schema.nodes.label);
  return rows.map(rowToNode);
}

export async function opportunityCounts(db: Db) {
  const rows = await db
    .select({ parent_id: schema.nodes.parent_id, n: sql<number>`count(*)` })
    .from(schema.nodes)
    .where(and(eq(schema.nodes.kind, "opportunity"), eq(schema.nodes.hidden, 0)))
    .groupBy(schema.nodes.parent_id);
  return new Map(rows.map((r) => [r.parent_id ?? "", Number(r.n)]));
}

export function gateFor(industryId: string, structure: NodeRow[], sw: SwipeMap, me: U, other: U | null, pendingJobIndustries: Set<string>, oppCounts?: Map<string, number>) {
  const l2 = structure.filter((n) => n.industry_id === industryId && (n.kind === "subsector" || n.kind === "customer"));
  const doneBy = (uid: string) => l2.every((n) => sw.get(n.id)?.has(uid));
  const both_finished = !!other && l2.length > 0 && doneBy(me.id) && doneBy(other.id);
  const subs = l2.filter((n) => n.kind === "subsector" && matched(sw, n.id, me.id, other?.id));
  const custs = l2.filter((n) => n.kind === "customer" && matched(sw, n.id, me.id, other?.id));
  // A path only counts as generated once it has cards, so a failed job never hides the button for good.
  const existing = new Set(
    structure
      .filter((n) => n.kind === "path" && n.industry_id === industryId && (!oppCounts || (oppCounts.get(n.id) ?? 0) > 0))
      .map((n) => `${n.parent_id}|${n.meta.customer_type}`),
  );
  // Relaxed rule: if no customer type is shared in this industry, each shared sub-sector still gets one "any buyer" deck.
  const custTypes: { meta: Record<string, unknown> }[] = custs.length ? custs : subs.length ? [{ meta: { customer_type: ANY_BUYER } }] : [];
  const pairs = subs.flatMap((s) => custTypes.map((c) => ({ subsector: s, customer: c, key: `${s.id}|${c.meta.customer_type}` })));
  const newPairs = pairs.filter((p) => !existing.has(p.key));
  return {
    both_finished,
    pending_job: pendingJobIndustries.has(industryId),
    new_pairs: newPairs.length,
    generated_pairs: pairs.length - newPairs.length,
    pairs,
    newPairs,
  };
}

export async function pendingJobIndustries(db: Db) {
  const rows = await db
    .select({ payload: schema.jobs.payload })
    .from(schema.jobs)
    .where(and(eq(schema.jobs.kind, "generate_deck"), inArray(schema.jobs.status, ["queued", "running"])));
  return new Set(rows.map((r) => String(j<{ industry_id?: string }>(r.payload, {}).industry_id ?? "")));
}

export async function listDecks(db: Db, me: U, other: U | null): Promise<DeckSummary[]> {
  const [structure, sw, oppCounts, pending] = await Promise.all([loadStructure(db), loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[]), opportunityCounts(db), pendingJobIndustries(db)]);
  const byId = new Map(structure.map((n) => [n.id, n]));
  const progress = (ids: string[]) => ({
    total: ids.length,
    mine_done: ids.filter((id) => sw.get(id)?.has(me.id)).length,
    theirs_done: other ? ids.filter((id) => sw.get(id)?.has(other.id)).length : 0,
    matched: ids.filter((id) => matched(sw, id, me.id, other?.id)).length,
  });

  const decks: DeckSummary[] = [];
  const industries = structure.filter((n) => n.kind === "industry");
  decks.push({ id: "l1", level: 1, title: "Industries", industry_id: null, ...progress(industries.map((n) => n.id)) });

  for (const ind of industries) {
    if (!matched(sw, ind.id, me.id, other?.id)) continue;
    const l2 = structure.filter((n) => n.industry_id === ind.id && (n.kind === "subsector" || n.kind === "customer"));
    const g = gateFor(ind.id, structure, sw, me, other, pending, oppCounts);
    decks.push({
      id: `l2:${ind.id}`,
      level: 2,
      title: ind.label,
      subtitle: "Sub-sectors and customer types",
      industry_id: ind.id,
      ...progress(l2.map((n) => n.id)),
      gate: { both_finished: g.both_finished, pending_job: g.pending_job, new_pairs: g.new_pairs, generated_pairs: g.generated_pairs },
    });
  }

  // L3 decks: one per path whose subsector and customer type are both matched.
  const oppRows = await db
    .select({ id: schema.nodes.id, parent_id: schema.nodes.parent_id })
    .from(schema.nodes)
    .where(and(eq(schema.nodes.kind, "opportunity"), eq(schema.nodes.hidden, 0)));
  const held = await heldFrom(db, me.id);
  const oppByPath = new Map<string, string[]>();
  for (const r of oppRows) {
    if (held.has(r.id)) continue;
    if (!oppByPath.has(r.parent_id!)) oppByPath.set(r.parent_id!, []);
    oppByPath.get(r.parent_id!)!.push(r.id);
  }
  for (const p of structure.filter((n) => n.kind === "path")) {
    if (p.id === SEEDED_PATH_ID) {
      const ids = oppByPath.get(p.id) ?? [];
      if (ids.length) decks.push({ id: `l3:${p.id}`, level: 3, title: "Seeded ideas", subtitle: "Brought in by either of you, mapped by the harness", industry_id: null, ...progress(ids) });
      continue;
    }
    const sub = byId.get(p.parent_id!);
    if (!sub || !matched(sw, sub.id, me.id, other?.id) || !custMatched(sw, p.industry_id, p.meta.customer_type, me.id, other?.id)) continue;
    const ids = oppByPath.get(p.id) ?? [];
    if (!ids.length && !oppCounts.get(p.id)) continue;
    const ind = byId.get(p.industry_id!);
    decks.push({
      id: `l3:${p.id}`,
      level: 3,
      title: `${sub.label} × ${CUSTOMER_TYPE_LABEL[String(p.meta.customer_type)] ?? p.meta.customer_type}`,
      subtitle: ind?.label,
      industry_id: p.industry_id,
      ...progress(ids),
    });
  }
  return decks;
}

function breadcrumbs(n: NodeRow, byId: Map<string, NodeRow>) {
  const out: CardView["path"] = [];
  let cur = n.parent_id ? byId.get(n.parent_id) : undefined;
  while (cur) {
    out.unshift({ id: cur.id, kind: cur.kind, label: cur.label });
    cur = cur.parent_id ? byId.get(cur.parent_id) : undefined;
  }
  return out;
}

export class DeckLocked extends Error {}

/**
 * Whether a founder may see or answer this card yet: industries always; sub-sectors and customer types once
 * the industry is a match; opportunity cards once their deck is unlocked (seeded cards always). Mirrors deckCards.
 */
export async function isUnlocked(db: Db, nodeId: string, me: U, other: U | null): Promise<boolean> {
  const n = await db.select().from(schema.nodes).where(eq(schema.nodes.id, nodeId)).get();
  if (!n || n.hidden) return false;
  if (n.kind === "industry") return true;
  if (n.kind === "opportunity" && (await heldFrom(db, me.id)).has(n.id)) return false;
  if (n.kind === "opportunity" && n.parent_id === SEEDED_PATH_ID) return true;
  const path = n.kind === "opportunity" && n.parent_id ? await db.select().from(schema.nodes).where(eq(schema.nodes.id, n.parent_id)).get() : undefined;
  // Only the swipes this decision needs: the industry, and for opportunity cards the sub-sector and customer type.
  const need = [n.industry_id, path?.parent_id, path ? custNodeId(path.industry_id, j<any>(path.meta, {}).customer_type) : null].filter(Boolean) as string[];
  const sw = await loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[], need);
  const indOk = !!n.industry_id && matched(sw, n.industry_id, me.id, other?.id);
  if (n.kind === "subsector" || n.kind === "customer") return indOk;
  if (n.kind !== "opportunity") return false;
  if (!path?.parent_id || !indOk) return false;
  return matched(sw, path.parent_id, me.id, other?.id) && custMatched(sw, path.industry_id, j<any>(path.meta, {}).customer_type, me.id, other?.id);
}

/** Cards for one deck. Throws DeckLocked if the deck has not been unlocked by a mutual match, so nobody can swipe ahead. */
export async function deckCards(db: Db, deckId: string, me: U, other: U | null): Promise<{ cards: CardView[]; total: number; title: string }> {
  if (deckId === QUICK_DECK_ID) return quickDeck(db, me, other);
  const structure = await loadStructure(db);
  const byId = new Map(structure.map((n) => [n.id, n]));
  const pair = [me.id, other?.id].filter(Boolean) as string[];
  // Swipes are loaded only for the cards in this deck and the parents that unlock it, never the whole history:
  // the free plan's CPU limit is 10 ms per request.
  let gate: SwipeMap = new Map();
  let pool: NodeRow[] = [];
  let title = "";
  if (deckId === "l1") {
    pool = structure.filter((n) => n.kind === "industry");
    title = "Industries";
  } else if (deckId.startsWith("l2:")) {
    const ind = deckId.slice(3);
    gate = await loadSwipes(db, pair, [ind]);
    if (!matched(gate, ind, me.id, other?.id)) throw new DeckLocked("both founders must say yes to this industry first");
    pool = structure.filter((n) => n.industry_id === ind && (n.kind === "subsector" || n.kind === "customer"));
    title = byId.get(ind)?.label ?? ind;
  } else if (deckId.startsWith("l3:")) {
    const pathId = deckId.slice(3);
    const pathNode = byId.get(pathId);
    const subNode = pathNode ? byId.get(pathNode.parent_id ?? "") : undefined;
    const seeded = pathId === SEEDED_PATH_ID;
    if (!seeded) {
      gate = await loadSwipes(db, pair, [subNode?.id, pathNode ? custNodeId(pathNode.industry_id, pathNode.meta.customer_type) : null].filter(Boolean) as string[]);
      if (!pathNode || !subNode || !matched(gate, subNode.id, me.id, other?.id) || !custMatched(gate, pathNode.industry_id, pathNode.meta.customer_type, me.id, other?.id)) {
        throw new DeckLocked("this deck is not unlocked yet");
      }
    }
    const rows = await db
      .select()
      .from(schema.nodes)
      .where(and(eq(schema.nodes.parent_id, pathId), eq(schema.nodes.kind, "opportunity"), eq(schema.nodes.hidden, 0)))
      .orderBy(schema.nodes.sort);
    const held = await heldFrom(db, me.id);
    pool = rows.filter((r) => !held.has(r.id)).map(rowToNode);
    for (const p of pool) byId.set(p.id, p);
    const path = byId.get(pathId);
    title = pathId === SEEDED_PATH_ID ? "Seeded ideas" : path ? `${byId.get(path.parent_id!)?.label ?? ""} × ${CUSTOMER_TYPE_LABEL[String(path.meta.customer_type)] ?? ""}` : "Opportunities";
  }
  const mine = await loadSwipes(db, [me.id], pool.map((n) => n.id));
  const cards = pool.filter((n) => !mine.get(n.id)?.has(me.id)).map((n) => ({ ...n, path: breadcrumbs(n, byId) }));
  return { cards, total: pool.length, title };
}

/**
 * The next few unanswered cards from every open opportunity deck. Cards the other founder has already answered
 * come first, because my answer settles those at once. Yes and no answers are treated alike and the order never
 * says which cards those are, so it gives nothing away. Within each group it takes one card per deck in turn.
 */
async function quickDeck(db: Db, me: U, other: U | null) {
  const [structure, sw, opp, held] = await Promise.all([
    loadStructure(db),
    loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[]),
    db.select().from(schema.nodes).where(and(eq(schema.nodes.kind, "opportunity"), eq(schema.nodes.hidden, 0))).orderBy(schema.nodes.sort, schema.nodes.id),
    heldFrom(db, me.id),
  ]);
  const byId = new Map(structure.map((n) => [n.id, n]));
  const open = new Set(structure.filter((p) => p.kind === "path" && (p.id === SEEDED_PATH_ID
    || (!!p.parent_id && byId.has(p.parent_id) && matched(sw, p.parent_id, me.id, other?.id) && custMatched(sw, p.industry_id, p.meta.customer_type, me.id, other?.id)))).map((p) => p.id));
  const seen = new Map<string, number>();
  const ranked = opp
    .filter((r) => open.has(r.parent_id ?? "") && !held.has(r.id) && !sw.get(r.id)?.has(me.id))
    .map((r) => {
      const answered = !!other && !!sw.get(r.id)?.has(other.id);
      const k = `${answered}|${r.parent_id}`;
      const turn = seen.get(k) ?? 0;
      seen.set(k, turn + 1);
      return { r, group: answered ? 0 : 1, turn };
    })
    .sort((a, b) => a.group - b.group || a.turn - b.turn);
  const cards = ranked.slice(0, QUICK_DECK_SIZE).map(({ r }) => { const n = rowToNode(r); byId.set(n.id, n); return { ...n, path: breadcrumbs(n, byId) }; });
  return { cards, total: cards.length, title: `Quick ${QUICK_DECK_SIZE}` };
}

/** With fewer unanswered cards than this, saying that ideas are waiting would nearly point at the card. */
const MIN_CARDS_TO_HINT = 5;
/** How many of the other founder's ideas sit on cards I can reach but haven't answered. A count only: never which cards. */
export async function waitingIdeas(db: Db, me: U, other: U | null, decks: DeckSummary[]): Promise<number> {
  if (!other) return 0;
  const left = decks.filter((d) => d.level === 3).reduce((a, d) => a + Math.max(0, d.total - d.mine_done), 0);
  if (left < MIN_CARDS_TO_HINT) return 0;
  const ideas = await db.select({ node_id: schema.ideas.node_id }).from(schema.ideas).where(eq(schema.ideas.author_id, other.id));
  const sw = await loadSwipes(db, [me.id], ideas.map((i) => i.node_id));
  let n = 0;
  for (const node_id of new Set(ideas.map((i) => i.node_id))) {
    if (!sw.get(node_id)?.has(me.id) && (await isUnlocked(db, node_id, me, other))) n += ideas.filter((i) => i.node_id === node_id).length;
  }
  return n;
}

export async function matchTree(db: Db, me: U, other: U | null): Promise<{ tree: MatchNode[]; seeded: MatchNode[]; disagreements: MatchNode[] }> {
  const [structure, sw] = await Promise.all([loadStructure(db), loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[])]);
  const ideaCounts = new Map<string, number>();
  const ic = await db.select({ node_id: schema.ideas.node_id, n: sql<number>`count(*)` }).from(schema.ideas).groupBy(schema.ideas.node_id);
  for (const r of ic) ideaCounts.set(r.node_id, Number(r.n));

  const opp = await db
    .select()
    .from(schema.nodes)
    .where(and(eq(schema.nodes.kind, "opportunity"), eq(schema.nodes.hidden, 0)))
    .orderBy(schema.nodes.sort);
  const held = await heldFrom(db, me.id);
  const all = [...structure, ...opp.filter((r) => !held.has(r.id)).map(rowToNode)];

  const toMatch = (n: NodeRow): MatchNode => ({
    ...n,
    mine: sw.get(n.id)?.get(me.id)?.direction ?? null,
    theirs: other ? (sw.get(n.id)?.get(other.id)?.direction ?? null) : null,
    mine_note: sw.get(n.id)?.get(me.id)?.note ?? null,
    theirs_note: other ? (sw.get(n.id)?.get(other.id)?.note ?? null) : null,
    idea_count: ideaCounts.get(n.id) ?? 0,
    children: [],
  });
  const byParent = new Map<string | null, NodeRow[]>();
  for (const n of all) {
    const k = n.parent_id ?? null;
    if (!byParent.has(k)) byParent.set(k, []);
    byParent.get(k)!.push(n);
  }
  const isMatched = (n: NodeRow) => matched(sw, n.id, me.id, other?.id);
  const byIdMap = new Map(all.map((n) => [n.id, n]));
  const build = (n: NodeRow): MatchNode => {
    const m = toMatch(n);
    const kids = byParent.get(n.id) ?? [];
    m.children = kids
      .filter((k) => {
        if (k.kind === "path") {
          const sub = byIdMap.get(k.parent_id ?? "");
          return !!sub && isMatched(sub) && custMatched(sw, k.industry_id, k.meta.customer_type, me.id, other?.id);
        }
        return isMatched(k);
      })
      .map(build);
    return m;
  };
  // customers hang off industry; we show them as a flat list under the industry too.
  const tree = all.filter((n) => n.kind === "industry" && isMatched(n)).map(build);

  const disagreements = all
    .filter((n) => n.kind !== "path" && !isMatched(n))
    .filter((n) => {
      const a = sw.get(n.id)?.get(me.id)?.direction;
      const b = other ? sw.get(n.id)?.get(other.id)?.direction : undefined;
      return a && b && pos(a) !== pos(b);
    })
    .map(toMatch);
  // Seeded cards have no industry above them, so they get their own list.
  const seededPath = all.find((n) => n.id === SEEDED_PATH_ID);
  const seeded = seededPath ? build(seededPath).children : [];
  return { tree, seeded, disagreements };
}


/** Level 3 home: every generated opportunity card, grouped industry → path, with both founders' swipes. */
export async function opportunityIndex(db: Db, me: U, other: U | null) {
  const [structure, sw, pending, opp, ic, held] = await Promise.all([
    loadStructure(db),
    loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[]),
    pendingJobIndustries(db),
    db.select().from(schema.nodes).where(and(eq(schema.nodes.kind, "opportunity"), eq(schema.nodes.hidden, 0))).orderBy(schema.nodes.sort),
    db.select({ node_id: schema.ideas.node_id, n: sql<number>`count(*)` }).from(schema.ideas).groupBy(schema.ideas.node_id),
    heldFrom(db, me.id),
  ]);
  const byId = new Map(structure.map((n) => [n.id, n]));
  const ideaCounts = new Map(ic.map((r) => [r.node_id, Number(r.n)]));
  const swipeOf = (nodeId: string, uid?: string) => (uid ? sw.get(nodeId)?.get(uid) : undefined);
  const cardsByPath = new Map<string, NodeRow[]>();
  for (const r of opp) {
    if (held.has(r.id)) continue;
    const n = rowToNode(r);
    if (!cardsByPath.has(n.parent_id!)) cardsByPath.set(n.parent_id!, []);
    cardsByPath.get(n.parent_id!)!.push(n);
  }
  const seededCards = (cardsByPath.get(SEEDED_PATH_ID) ?? []).map((c) => {
    const mine = swipeOf(c.id, me.id);
    const theirs = mine ? swipeOf(c.id, other?.id) : undefined;
    return { ...c, mine: mine?.direction ?? null, theirs: theirs?.direction ?? null, mine_note: mine?.note ?? null, theirs_note: theirs?.note ?? null, matched: matched(sw, c.id, me.id, other?.id), standing: standing(sw, c.id, me.id, other?.id), idea_count: mine ? (ideaCounts.get(c.id) ?? 0) : 0 };
  });
  const seededGroup = seededCards.length
    ? [{ id: "seeded", label: "Seeded ideas", pending_job: false, seeded: true, paths: [{ id: SEEDED_PATH_ID, deck_id: `l3:${SEEDED_PATH_ID}`, subsector_id: null, subsector_label: "Brought in by either of you", customer_type: "", customer_label: "mapped by the harness", unlocked: true, total: seededCards.length, mine_done: seededCards.filter((c) => c.mine).length, theirs_done: other ? seededCards.filter((c) => sw.get(c.id)?.has(other.id)).length : 0, matched: seededCards.filter((c) => c.matched).length, cards: seededCards }] }]
    : [];
  const industries = structure
    .filter((n) => n.kind === "industry")
    .map((ind) => {
      const paths = structure
        .filter((p) => p.kind === "path" && p.industry_id === ind.id && cardsByPath.has(p.id))
        .map((p) => {
          const sub = byId.get(p.parent_id!);
          const unlocked = !!sub && matched(sw, sub.id, me.id, other?.id) && custMatched(sw, p.industry_id, p.meta.customer_type, me.id, other?.id);
          // Blind: the other founder's answer on a card is only exposed once I have swiped it myself.
          const cards = (cardsByPath.get(p.id) ?? []).map((c) => {
            const mine = swipeOf(c.id, me.id);
            const theirs = mine ? swipeOf(c.id, other?.id) : undefined;
            return {
              ...c,
              mine: mine?.direction ?? null,
              theirs: theirs?.direction ?? null,
              mine_note: mine?.note ?? null,
              theirs_note: theirs?.note ?? null,
              matched: matched(sw, c.id, me.id, other?.id),
              standing: standing(sw, c.id, me.id, other?.id), idea_count: mine ? (ideaCounts.get(c.id) ?? 0) : 0,
            };
          });
          return {
            id: p.id,
            deck_id: `l3:${p.id}`,
            subsector_id: sub?.id ?? null,
            subsector_label: sub?.label ?? "",
            customer_type: String(p.meta.customer_type ?? ""),
            customer_label: CUSTOMER_TYPE_LABEL[String(p.meta.customer_type)] ?? String(p.meta.customer_type ?? ""),
            unlocked,
            total: cards.length,
            mine_done: cards.filter((c) => c.mine).length,
            theirs_done: other ? cards.filter((c) => sw.get(c.id)?.has(other.id)).length : 0,
            matched: cards.filter((c) => c.matched).length,
            cards,
          };
        });
      return { id: ind.id, label: ind.label, pending_job: pending.has(ind.id), paths };
    })
    .filter((i) => i.paths.length > 0 || i.pending_job);
  return { industries: [...seededGroup, ...industries] };
}

/** One card with its ancestry, both founders' swipes, and the ideas on it. */
export async function nodeDetail(db: Db, nodeId: string, me: U, other: U | null) {
  const row = await db.select().from(schema.nodes).where(eq(schema.nodes.id, nodeId)).get();
  if (!row) return null;
  const node = rowToNode(row);
  const [structure, sw] = await Promise.all([loadStructure(db), loadSwipes(db, [me.id, other?.id].filter(Boolean) as string[], [node.id])]);
  const byId = new Map(structure.map((n) => [n.id, n]));
  const path: { id: string; kind: string; label: string }[] = [];
  let cur = node.parent_id ? byId.get(node.parent_id) : undefined;
  while (cur) {
    path.unshift({ id: cur.id, kind: cur.kind, label: cur.kind === "path" ? (CUSTOMER_TYPE_LABEL[String(cur.meta.customer_type)] ?? cur.label) : cur.label });
    cur = cur.parent_id ? byId.get(cur.parent_id) : undefined;
  }
  const mine = sw.get(node.id)?.get(me.id) ?? null;
  const ideas = node.kind === "opportunity" && mine
    ? await db.select({ id: schema.ideas.id, title: schema.ideas.title, status: schema.ideas.status, author_id: schema.ideas.author_id }).from(schema.ideas).where(eq(schema.ideas.node_id, nodeId))
    : [];
  return {
    ...node,
    standing: standing(sw, node.id, me.id, other?.id),
    path,
    mine,
    // Blind: hidden until I have swiped this card.
    theirs: mine && other ? (sw.get(node.id)?.get(other.id) ?? null) : null,
    theirs_swiped: !!other && !!sw.get(node.id)?.has(other.id),
    matched: matched(sw, node.id, me.id, other?.id),
    ideas,
  };
}
