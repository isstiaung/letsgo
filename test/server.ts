/** Starts the real Worker on a fresh local database seeded with the shipped taxonomy, and gives tests small clients for it. */
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const CONFIG = join(ROOT, "test/wrangler.toml");
const env = { ...process.env, CI: "1", WRANGLER_SEND_METRICS: "false" };

const freePort = () => new Promise<number>((ok) => { const s = createServer().listen(0, "127.0.0.1", () => { const p = (s.address() as { port: number }).port; s.close(() => ok(p)); }); });

export type Res = { status: number; body: any };
export async function startServer() {
  const state = mkdtempSync(join(tmpdir(), "letsgo-test-"));
  const at = ["--config", CONFIG, "--persist-to", state];
  execFileSync("npx", ["wrangler", "d1", "migrations", "apply", "letsgo-db", "--local", ...at], { cwd: ROOT, env, stdio: "pipe" });
  execFileSync("npx", ["tsx", "worker/scripts/seed.ts", "--local", ...at], { cwd: ROOT, env, stdio: "pipe" });
  const port = await freePort();
  const url = `http://127.0.0.1:${port}`;
  let log = "";
  // Its own process group, so stopping it also stops the workerd child.
  const proc = spawn("npx", ["wrangler", "dev", "--local", "--ip", "127.0.0.1", "--port", String(port), "--show-interactive-dev-session=false", ...at], { cwd: ROOT, env, detached: true });
  proc.stdout.on("data", (d) => (log += d));
  proc.stderr.on("data", (d) => (log += d));
  const stop = async () => {
    const gone = new Promise((r) => proc.once("exit", r));
    try { process.kill(-proc.pid!, "SIGTERM"); await gone; } catch { /* already gone */ }
    rmSync(state, { recursive: true, force: true });
  };

  const request = async (method: string, path: string, headers: Record<string, string>, body?: unknown): Promise<Res> => {
    const r = await fetch(`${url}/api${path}`, { method, headers: { "content-type": "application/json", ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await r.text();
    try { return { status: r.status, body: JSON.parse(text) }; } catch { return { status: r.status, body: text }; }
  };
  const client = (headers: Record<string, string>) => ({
    get: (p: string) => request("GET", p, headers),
    post: (p: string, b: unknown = {}) => request("POST", p, headers, b),
    put: (p: string, b: unknown) => request("PUT", p, headers, b),
    del: (p: string) => request("DELETE", p, headers),
  });
  const founder = (email: string) => {
    const c = client({ "x-dev-user": email });
    return { ...c, swipe: (node_id: string, direction: string, note?: string | null) => c.post("/swipes", { node_id, direction, ...(note === undefined ? {} : { note }) }) };
  };

  for (let i = 0; ; i++) {
    if (await fetch(`${url}/api/me`).then((r) => r.ok, () => false)) break;
    if (i > 120 || proc.exitCode !== null) { await stop(); throw new Error(`worker did not start:\n${log}`); }
    await new Promise((r) => setTimeout(r, 500));
  }
  return { url, stop, asha: founder("asha@example.com"), rohan: founder("rohan@example.com"), harness: client({ authorization: "Bearer test-only" }) };
}
export type Server = Awaited<ReturnType<typeof startServer>>;
export type Founder = Server["asha"];

export const IND = "ind:physical-security";
export const card = (title: string) => ({ title, who: "Small online sellers across India who pack their own orders.", today: "They film the packing table and search the clips by hand.", changed: "Phone cameras can now read order numbers.", adjacent: [], tags: ["ai-native"], market: "india" });
export const score = (n: number) => ({ score: n, comment: "Sample." });
export const report = () => ({ markdown: "## 1. The idea in one paragraph\nSample report.", scores: { market: score(4), competition: score(4), market_maturity: score(4), feasibility: score(4), timing: score(5), founder_fit: score(4), risk_level: score(3) }, sources: [], verdict: "Worth a test.", model: "test" });

/** Swipe every card left in a deck: yes to ids in `yes`, no to the rest. */
export async function finishDeck(f: Founder, deck: string, yes: string[]) {
  const d = await f.get(`/deck-cards?id=${encodeURIComponent(deck)}`);
  for (const c of d.body.cards) await f.swipe(c.id, yes.includes(c.id) ? "yes" : "no");
  return d.body.cards as { id: string; label: string }[];
}
