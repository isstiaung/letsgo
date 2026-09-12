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
  model: env("CLAUDE_MODEL", "claude-fable-5-1") as string,
  claudeBin: env("CLAUDE_BIN", "claude") as string,
  maxIdeas: Number(env("MAX_IDEAS", "5")),
  maxDeckJobs: Number(env("MAX_DECK_JOBS", "3")),
  timeoutMs: Number(env("CLAUDE_TIMEOUT_MIN", "25")) * 60_000,
  maxBudgetUsd: Number(env("CLAUDE_MAX_BUDGET_USD", "8")),
  outDir: resolve(ROOT, "out"),
  promptsDir: resolve(ROOT, "prompts"),
  dry: process.argv.includes("--dry"),
};
