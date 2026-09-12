import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

export type Db = ReturnType<typeof makeDb>;
export function makeDb(d1: D1Database) {
  return drizzle(d1, { schema });
}
export { schema };

export const j = <T = Record<string, unknown>>(s: string | null | undefined, fallback: T): T => {
  if (!s) return fallback;
  try {
    return JSON.parse(s) as T;
  } catch {
    return fallback;
  }
};
export const nowIso = () => new Date().toISOString().replace("T", " ").slice(0, 19);
export const uid = () => crypto.randomUUID();
