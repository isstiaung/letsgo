import { eq, inArray } from "drizzle-orm";
import { schema, uid, type Db } from "../db";

export type NotifyKind = "match" | "deck_ready" | "deck_failed" | "report_ready" | "report_failed" | "idea_new" | "scored" | "card_added" | "nudge";

/** Write one activity item per recipient. `to` is a list of user ids; pass everyone except the actor for "the other founder should catch up on this". */
export async function notify(db: Db, to: string[], n: { kind: NotifyKind; title: string; body?: string; link?: string }) {
  const rows = [...new Set(to)].map((user_id) => ({ id: uid(), user_id, kind: n.kind, title: n.title, body: n.body ?? "", link: n.link ?? null }));
  if (rows.length) await db.insert(schema.notifications).values(rows);
}

export async function allUserIds(db: Db) {
  return (await db.select({ id: schema.users.id }).from(schema.users)).map((u) => u.id);
}

export async function othersThan(db: Db, actorId: string) {
  return (await allUserIds(db)).filter((id) => id !== actorId);
}

/**
 * Who may hear about an idea on this card: founders who have answered the card, plus its author. Anyone else
 * would learn from the message that their cofounder said yes.
 */
export async function whoAnswered(db: Db, nodeId: string, except?: string, authorId?: string) {
  const rows = await db.select({ id: schema.swipes.user_id }).from(schema.swipes).where(eq(schema.swipes.node_id, nodeId));
  return [...new Set([...rows.map((r) => r.id), ...(authorId ? [authorId] : [])])].filter((id) => id !== except);
}

export async function markRead(db: Db, userId: string, ids: string[] | "all") {
  const now = new Date().toISOString().replace("T", " ").slice(0, 19);
  if (ids === "all") {
    await db.run(sqlAll(userId, now));
    return;
  }
  if (ids.length) await db.update(schema.notifications).set({ read_at: now }).where(inArray(schema.notifications.id, ids));
}
import { sql } from "drizzle-orm";
const sqlAll = (userId: string, now: string) => sql`UPDATE notifications SET read_at = ${now} WHERE user_id = ${userId} AND read_at IS NULL`;
