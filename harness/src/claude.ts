import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { cfg } from "./config";

/** A failure of the claude process itself, as opposed to invalid output. */
export class ClaudeError extends Error {
  get rateLimited() { return /rate.?limit|usage.?limit|overloaded|too many requests|quota/i.test(this.message); }
}

export interface ClaudeResult {
  raw: string;
  text: string;
  structured: unknown | null;
  cost_usd?: number;
  duration_ms?: number;
  num_turns?: number;
}

/**
 * Run `claude -p` non-interactively with web tools only, in a scratch cwd so no project
 * context leaks in. Returns the structured output when a schema was given.
 */
export async function runClaude(opts: { prompt: string; system: string; schema?: object; label: string; tools?: boolean }): Promise<ClaudeResult> {
  if (cfg.provider === "api") {
    const { runAnthropicApi } = await import("./anthropic-api");
    return runAnthropicApi(opts);
  }
  const cwd = resolve(cfg.outDir, "sandbox");
  mkdirSync(cwd, { recursive: true });
  const args = [
    "-p",
    "--model", cfg.model,
    "--output-format", "json",
    "--system-prompt", opts.system,
    "--tools", opts.tools === false ? "" : "WebSearch,WebFetch",
    "--allowedTools", opts.tools === false ? "" : "WebSearch,WebFetch",
    "--permission-mode", "dontAsk",
    "--no-session-persistence",
    "--disable-slash-commands",
    "--strict-mcp-config",
    "--setting-sources", "",
  ];
  if (opts.schema) args.push("--json-schema", JSON.stringify(opts.schema));
  if (cfg.maxBudgetUsd > 0) args.push("--max-budget-usd", String(cfg.maxBudgetUsd));
  // Only what the CLI needs. Keeps the Access secret and any stray API key out of the subprocess.
  const env: Record<string, string> = {};
  for (const k of ["PATH", "HOME", "USER", "SHELL", "TMPDIR", "LANG", "LC_ALL", "TERM"]) if (process.env[k]) env[k] = process.env[k]!;
  const started = Date.now();
  const raw = await new Promise<string>((res, rej) => {
    const child = spawn(cfg.claudeBin, args, { cwd, env, stdio: ["pipe", "pipe", "pipe"] });
    let out = "", err = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (err += d));
    const t = setTimeout(() => { child.kill("SIGKILL"); rej(new Error(`claude timed out after ${cfg.timeoutMs / 60000} min`)); }, cfg.timeoutMs);
    child.on("error", (e) => { clearTimeout(t); rej(e); });
    child.on("close", (code) => { clearTimeout(t); code === 0 ? res(out) : rej(new ClaudeError(`claude exited ${code}: ${err.slice(-2000) || out.slice(-2000)}`)); });
    child.stdin.write(opts.prompt);
    child.stdin.end();
  });
  const logPath = resolve(cfg.outDir, "logs", `${new Date().toISOString().replace(/[:.]/g, "-")}-${opts.label}.json`);
  mkdirSync(resolve(cfg.outDir, "logs"), { recursive: true });
  writeFileSync(logPath, raw);
  // `--output-format json` emits either one result object or an array of messages ending in a `type: "result"` entry.
  let parsed: any = null;
  try {
    const j = JSON.parse(raw);
    parsed = Array.isArray(j) ? [...j].reverse().find((m: any) => m?.type === "result") ?? null : j;
  } catch { /* keep raw */ }
  if (parsed?.is_error) throw new ClaudeError(`claude error: ${String(parsed.result ?? "").slice(0, 500)}`);
  const text = typeof parsed?.result === "string" ? parsed.result : raw;
  let structured = parsed?.structured_output ?? null;
  if (!structured && opts.schema) structured = extractJson(text);
  return { raw, text, structured, cost_usd: parsed?.total_cost_usd, duration_ms: Date.now() - started, num_turns: parsed?.num_turns };
}

export function extractJson(text: string): unknown | null {
  const fence = text.match(/```json\s*([\s\S]*?)```/);
  const candidates = [fence?.[1], text, text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)];
  for (const c of candidates) {
    if (!c) continue;
    try { return JSON.parse(c); } catch { /* next */ }
  }
  return null;
}
