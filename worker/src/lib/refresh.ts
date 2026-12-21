import { sql } from "drizzle-orm";
import { REFRESH_DAYS } from "@letsgo/shared";
import type { Db } from "../db";

/** Queue every watched idea whose latest report is at least REFRESH_DAYS old. A failed refresh waits for a person to retry it. */
export async function refreshWatched(db: Db, now: number) {
  const cutoff = new Date(now - REFRESH_DAYS * 86_400_000).toISOString().replace("T", " ").slice(0, 19);
  await db.run(sql`UPDATE ideas SET status = 'queued', error = NULL, focus = NULL, locked_at = NULL
    WHERE watch = 1 AND status = 'analysed' AND (SELECT max(created_at) FROM reports r WHERE r.idea_id = ideas.id) < ${cutoff}`);
}
