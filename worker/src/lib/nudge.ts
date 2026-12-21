import { and, eq, gt } from "drizzle-orm";
import type { Env } from "../env";
import { makeDb, schema, uid, nowIso } from "../db";
import { listDecks, loadSwipes, waitingIdeas } from "./funnel";

const DAY = 86_400_000;
const sqlTime = (ms: number) => new Date(ms).toISOString().replace("T", " ").slice(0, 19);

/**
 * Weekly email with what is waiting for each founder. Off unless the EMAIL binding, NUDGE_FROM and NUDGE_TO are all
 * set. Runs from the 15-minute cron, sends on Mondays from 04:00 UTC, at most once per founder per week: the
 * notification row it writes is the record. Only counts go in the email, never what the other founder answered.
 */
export async function weeklyNudge(env: Env, now: number) {
  if (!env.EMAIL || !env.NUDGE_FROM || !env.NUDGE_TO) return;
  const at = new Date(now);
  if (at.getUTCDay() !== 1 || at.getUTCHours() < 4) return;
  const to = env.NUDGE_TO.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
  const allowed = env.ALLOWED_EMAILS.split(",").map((e) => e.trim().toLowerCase());
  const db = makeDb(env.DB);
  const users = (await db.select().from(schema.users)).filter((u) => allowed.includes(u.email.toLowerCase()));
  for (const me of users.filter((u) => to.includes(u.email.toLowerCase()))) {
    const recent = await db.select({ id: schema.notifications.id }).from(schema.notifications)
      .where(and(eq(schema.notifications.user_id, me.id), eq(schema.notifications.kind, "nudge"), gt(schema.notifications.created_at, sqlTime(now - 6 * DAY)))).get();
    if (recent) continue;
    const other = users.find((u) => u.id !== me.id) ?? null;
    const decks = await listDecks(db, me, other);
    const left = decks.reduce((a, d) => a + Math.max(0, d.total - d.mine_done), 0);
    const ideas = await db.select().from(schema.ideas).where(eq(schema.ideas.status, "analysed"));
    const [scores, sw] = await Promise.all([db.select().from(schema.ideaScores).where(eq(schema.ideaScores.user_id, me.id)), loadSwipes(db, [me.id], ideas.map((i) => i.node_id))]);
    const toScore = ideas.filter((i) => (i.author_id === me.id || sw.get(i.node_id)?.has(me.id)) && !scores.some((s) => s.idea_id === i.id && s.discretionary != null)).length;
    if (!left && !toScore) continue;
    const parts = [left && `${left} card${left === 1 ? "" : "s"} to swipe`, toScore && `${toScore} report${toScore === 1 ? "" : "s"} to score`].filter(Boolean).join(" and ");
    const waiting = await waitingIdeas(db, me, other, decks);
    const text = [`Hi ${me.name},`, "", `You have ${parts} in letsgo.`, waiting ? `${waiting} idea${waiting === 1 ? " is" : "s are"} waiting on cards you haven't answered.` : "", left > 15 ? "A Quick 15 takes a few minutes." : "", env.APP_URL ? `\n${env.APP_URL}` : "", "", "This is a weekly reminder. To stop it, ask whoever runs your letsgo to take your address off NUDGE_TO."].filter((l, i, a) => l || a[i - 1]).join("\n");
    // Recorded before sending, so a crash can cost one reminder but never sends two; undone if the send fails.
    const id = uid();
    await db.insert(schema.notifications).values({ id, user_id: me.id, kind: "nudge", title: `Weekly reminder emailed: ${parts}`, body: "", link: "/", created_at: sqlTime(now), read_at: nowIso() });
    try {
      await env.EMAIL.send({ to: me.email, from: { email: env.NUDGE_FROM, name: "letsgo" }, subject: `letsgo: ${parts}`, text });
    } catch (e) {
      await db.delete(schema.notifications).where(eq(schema.notifications.id, id));
      console.error("nudge failed", (e as Error).message);
    }
  }
}
