import Anthropic from "@anthropic-ai/sdk";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { cfg } from "./config";
import { ClaudeError, extractJson, type ClaudeResult } from "./claude";

/** Keywords the structured-output JSON schema subset may not accept; the harness validates these itself with zod. */
const UNSUPPORTED = new Set(["minItems", "maxItems", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "minLength", "maxLength", "pattern"]);
/** Models that accept server-side refusal fallbacks (a declined request is re-run on a fallback model). */
const FALLBACK_MODELS = /^claude-(fable-5-[12]|opus-5(-5)?|sonnet-5-5)$/;
function stripSchema(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(stripSchema);
  if (node && typeof node === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(node)) if (!UNSUPPORTED.has(k)) out[k] = stripSchema(v);
    return out;
  }
  return node;
}

let client: Anthropic | null = null;

/** $ per million tokens (input, output) for an estimate in the run log; web searches are $10 per 1,000. */
const PRICE: Record<string, [number, number]> = { "claude-fable-5-2": [8, 40], "claude-fable-5-1": [10, 50], "claude-opus-5-5": [4, 20], "claude-sonnet-5-5": [2, 10], "claude-haiku-5-5": [0.1, 0.5] };
function estimateUsd(model: string, msgs: Anthropic.Beta.BetaMessage[]) {
  const [pin, pout] = PRICE[model] ?? [0, 0];
  let usd = 0;
  for (const m of msgs) {
    const u = m.usage as unknown as { input_tokens?: number; output_tokens?: number; cache_read_input_tokens?: number; cache_creation_input_tokens?: number; server_tool_use?: { web_search_requests?: number } };
    usd += ((u.input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0) * 1.25 + (u.cache_read_input_tokens ?? 0) * 0.1) * pin / 1e6 + (u.output_tokens ?? 0) * pout / 1e6 + (u.server_tool_use?.web_search_requests ?? 0) * 0.01;
  }
  return usd;
}

/**
 * Bring-your-own-key mode: the same job as `claude -p`, through the Messages API.
 * Web search and fetch are server tools; structured output constrains the final answer.
 */
export async function runAnthropicApi(opts: { prompt: string; system: string; schema?: object; label: string; tools?: boolean }): Promise<ClaudeResult> {
  client ??= new Anthropic({ timeout: cfg.timeoutMs, maxRetries: 2 });
  const started = Date.now();
  const tools = opts.tools === false ? [] : [
    { type: "web_search_20260209", name: "web_search", max_uses: 20 },
    { type: "web_fetch_20260209", name: "web_fetch", max_uses: 20 },
  ];
  const messages: Anthropic.Beta.BetaMessageParam[] = [{ role: "user", content: opts.prompt }];
  const transcript: unknown[] = [];
  let final: Anthropic.Beta.BetaMessage | null = null;
  try {
    // Server tools can pause a long turn (pause_turn); resend the conversation to resume, a few times at most.
    for (let i = 0; i < 6; i++) {
      const params = {
        model: cfg.model,
        max_tokens: 64000,
        system: opts.system,
        messages,
        ...(tools.length ? { tools } : {}),
        output_config: {
          effort: cfg.effort,
          ...(opts.schema ? { format: { type: "json_schema", schema: stripSchema(opts.schema) } } : {}),
        },
        ...(FALLBACK_MODELS.test(cfg.model) ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" } : {}),
      };
      const stream = client.beta.messages.stream(params as unknown as Anthropic.Beta.Messages.MessageCreateParamsStreaming);
      final = await stream.finalMessage();
      transcript.push(final);
      if (final.stop_reason !== "pause_turn") break;
      messages.push({ role: "assistant", content: final.content as unknown as Anthropic.Beta.BetaContentBlockParam[] });
    }
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) throw new ClaudeError(`rate limit: ${e.message}`);
    if (e instanceof Anthropic.AuthenticationError) throw new ClaudeError(`invalid ANTHROPIC_API_KEY: ${e.message}`);
    if (e instanceof Anthropic.APIError) throw new ClaudeError(`Anthropic API ${e.status}: ${e.message}`);
    throw e;
  }
  const raw = JSON.stringify(transcript);
  mkdirSync(resolve(cfg.outDir, "logs"), { recursive: true });
  writeFileSync(resolve(cfg.outDir, "logs", `${new Date().toISOString().replace(/[:.]/g, "-")}-${opts.label}.json`), raw);
  if (!final) throw new ClaudeError("no response from the Anthropic API");
  if (final.stop_reason === "refusal") throw new ClaudeError(`declined by the model (${(final as { stop_details?: { category?: string } }).stop_details?.category ?? "no category"})`);
  if (final.stop_reason === "max_tokens") throw new ClaudeError("response hit max_tokens before finishing");
  const text = final.content.filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text").map((b) => b.text).join("");
  return { raw, text, structured: opts.schema ? extractJson(text) : null, duration_ms: Date.now() - started, cost_usd: estimateUsd(cfg.model, transcript as Anthropic.Beta.BetaMessage[]) };
}
