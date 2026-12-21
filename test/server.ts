/** Starts the real Worker on a fresh local database seeded with the shipped taxonomy, and gives tests small clients for it. */
import { execFileSync, spawn } from "node:child_process";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const CONFIG = join(ROOT, "test/wrangler.toml");
const env = { ...process.env, CI: "1", WRANGLER_SEND_METRICS: "false" };

const freePort = () => new Promise<number>((ok) => { const s = createServer().listen(0, "127.0.0.1", () => { const p = (s.address() as { port: number }).port; s.close(() => ok(p)); }); });

const TEMPLATE = join(ROOT, "test/.wrangler/template");
/** Runs once before the test files (see prepare.ts): they run side by side, and each copies this database. */
export function prepareDatabase() {
  rmSync(TEMPLATE, { recursive: true, force: true });
  const at = ["--config", CONFIG, "--persist-to", TEMPLATE];
  execFileSync("npx", ["wrangler", "d1", "migrations", "apply", "letsgo-db", "--local", ...at], { cwd: ROOT, env, stdio: "pipe" });
  execFileSync("npx", ["tsx", "worker/scripts/seed.ts", "--local", ...at], { cwd: ROOT, env, stdio: "pipe" });
}

/** Playwright's own Chromium, or an installed browser such as `chrome` when TEST_BROWSER names one. */
export const openBrowser = () => chromium.launch({ channel: process.env.TEST_BROWSER || undefined });

export type Res = { status: number; body: any };
export async function startServer() {
  // Two files can be handed the same free port before either has bound it, so try again if that happens.
  for (let i = 0; ; i++) {
    try { return await startOnce(); } catch (e) { if (i >= 3 || !/Address already in use/.test(String(e))) throw e; }
  }
}
async function startOnce() {
  const state = mkdtempSync(join(tmpdir(), "letsgo-test-"));
  cpSync(TEMPLATE, state, { recursive: true });
  const at = ["--config", CONFIG, "--persist-to", state];
  const port = await freePort();
  const url = `http://127.0.0.1:${port}`;
  let log = "";
  // Its own process group, so stopping it also stops the workerd child.
  const proc = spawn("npx", ["wrangler", "dev", "--local", "--ip", "127.0.0.1", "--port", String(port), "--inspector-port", String(await freePort()), "--show-interactive-dev-session=false", ...at], { cwd: ROOT, env, detached: true });
  proc.stdout.on("data", (d) => (log += d));
  proc.stderr.on("data", (d) => (log += d));
  const stop = async () => {
    const gone = proc.exitCode === null ? new Promise((r) => proc.once("exit", r)) : null;
    try { process.kill(-proc.pid!, "SIGTERM"); } catch { /* already gone */ }
    await gone;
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
    patch: (p: string, b: unknown) => request("PATCH", p, headers, b),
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
  /** Fires the cron handler as if it were `at`. */
  const cron = async (at: string) => (await fetch(`${url}/cdn-cgi/handler/scheduled?cron=*/15+*+*+*+*&time=${Date.parse(at)}`)).status;
  /** One real harness run against this server. `claude` is the stand-in below unless a test run asks for the real one. */
  const runHarness = async (extra: Record<string, string> = {}) => {
    const out = join(state, "harness-out");
    const child = spawn("npx", ["tsx", "src/run.ts"], {
      cwd: join(ROOT, "harness"),
      // Empty Access values win over harness/.env, so production credentials are never sent here.
      env: { ...env, LETSGO_URL: url, LETSGO_OUT_DIR: out, CF_ACCESS_CLIENT_ID: "", CF_ACCESS_CLIENT_SECRET: "", ANTHROPIC_API_KEY: "", DEV_HARNESS_SECRET: "test-only", LETSGO_PROVIDER: "cli", LETSGO_SIGNALS: "off", CLAUDE_BIN: join(ROOT, "test/fake-claude.mjs"), ...extra },
    });
    let text = "";
    child.stdout.on("data", (d) => (text += d));
    child.stderr.on("data", (d) => (text += d));
    await new Promise((r) => child.once("exit", r));
    return text;
  };
  return { url, stop, cron, runHarness, log: () => log, asha: founder("asha@example.com"), rohan: founder("rohan@example.com"), harness: client({ authorization: "Bearer test-only" }) };
}
export type Server = Awaited<ReturnType<typeof startServer>>;
export type Founder = Server["asha"];

export const IND = "ind:physical-security";
export const card = (title: string) => ({ title, who: "Small online sellers across India who pack their own orders.", today: "They film the packing table and search the clips by hand.", changed: "Phone cameras can now read order numbers.", adjacent: [], tags: ["ai-native"], market: "india" });
export const score = (n: number) => ({ score: n, comment: "Sample." });
export const report = () => ({ markdown: "## 1. The idea in one paragraph\nSample report.", scores: { market: score(4), competition: score(4), market_maturity: score(4), feasibility: score(4), timing: score(5), founder_fit: score(4), risk_level: score(3) }, sources: [], verdict: "Worth a test.", model: "test" });

export const SUB = "sub:physical-security/ai-video-analytics-remote-guarding";
export const CUST = "cust:physical-security/b2b-smb";
export const L3 = "l3:path:physical-security/ai-video-analytics-remote-guarding/b2b-smb";
/** Both founders agree on one path and the harness writes its cards. */
export async function openDeck(s: Server, titles: string[]) {
  for (const f of [s.asha, s.rohan]) await f.swipe(IND, "yes");
  await Promise.all([s.asha, s.rohan].map((f) => finishDeck(f, `l2:${IND}`, [SUB, CUST])));
  await s.asha.post(`/industries/${encodeURIComponent(IND)}/generate`);
  const [job] = (await s.harness.post("/harness/jobs/claim", { max: 1 })).body;
  await s.harness.post(`/harness/jobs/${job.id}/complete`, { model: "test", output: { paths: [{ subsector_id: SUB, customer_type: "b2b-smb", cards: titles.map(card) }] } });
  return (await s.asha.get(`/deck-cards?id=${encodeURIComponent(L3)}`)).body.cards as { id: string; label: string }[];
}

/** Swipe every card left in a deck: yes to ids in `yes`, no to the rest. */
export async function finishDeck(f: Founder, deck: string, yes: string[]) {
  const d = await f.get(`/deck-cards?id=${encodeURIComponent(deck)}`);
  for (const c of d.body.cards) await f.swipe(c.id, yes.includes(c.id) ? "yes" : "no");
  return d.body.cards as { id: string; label: string }[];
}
