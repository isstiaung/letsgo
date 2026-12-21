import { config as dotenv } from "dotenv";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
export const ROOT = resolve(here, "..");
dotenv({ path: resolve(ROOT, ".env") });

const env = (k: string, d?: string) => process.env[k] ?? d;
export const cfg = {
  url: (env("LETSGO_URL", "http://localhost:8787") as string).replace(/\/$/, ""),
  accessId: env("CF_ACCESS_CLIENT_ID"),
  accessSecret: env("CF_ACCESS_CLIENT_SECRET"),
  devSecret: env("DEV_HARNESS_SECRET"),
  /** "cli" runs `claude -p` (uses a Claude subscription on this machine); "api" calls the Anthropic API with ANTHROPIC_API_KEY (bring your own key). */
  provider: env("LETSGO_PROVIDER", "cli") as "cli" | "api",
  model: env("CLAUDE_MODEL", env("LETSGO_PROVIDER", "cli") === "api" ? "claude-opus-5-5" : "claude-fable-5-1") as string,
  effort: env("CLAUDE_EFFORT", "high") as "low" | "medium" | "high" | "xhigh" | "max",
  claudeBin: env("CLAUDE_BIN", "claude") as string,
  maxIdeas: Number(env("MAX_IDEAS", "5")),
  maxDeckJobs: Number(env("MAX_DECK_JOBS", "3")),
  /** Deck jobs run side by side. Useful in api mode; keep 1 for cli mode so one subscription isn't hit four times at once. */
  deckConcurrency: Number(env("DECK_CONCURRENCY", env("LETSGO_PROVIDER", "cli") === "api" ? "4" : "1")),
  timeoutMs: Number(env("CLAUDE_TIMEOUT_MIN", "45")) * 60_000,
  maxBudgetUsd: Number(env("CLAUDE_MAX_BUDGET_USD", "8")),
  /** Logs, the run lock and parked results. Tests point it elsewhere so they never touch real ones. */
  outDir: resolve(env("LETSGO_OUT_DIR", resolve(ROOT, "out")) as string),
  promptsDir: resolve(ROOT, "prompts"),
  /** "off" skips the pre-fetched Hacker News results. Tests use it so they never depend on the network. */
  signals: env("LETSGO_SIGNALS", "on") !== "off",
  dry: process.argv.includes("--dry"),
};
