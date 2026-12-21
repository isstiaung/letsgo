import { readFileSync, mkdirSync, writeFileSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { DeckOutput, ReportSubmit, SeedCardOutput, TASK_OUTPUTS } from "@letsgo/shared";
import { cfg } from "./config";
import { call, putArtifact } from "./client";
import { ClaudeError, runClaude } from "./claude";
import { deckSchemaFor, reportSchema, seedCardSchema, taskSchema } from "./schemas";
import { formatSignals, signalsFor } from "./sources";

const log = (...a: unknown[]) => console.log(new Date().toISOString().slice(11, 19), ...a);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const pendingDir = () => resolve(cfg.outDir, "pending");
const SIBLING_REPORT_CAP = 4000;

/**
 * Post a finished result to the Worker. Network/5xx failures are retried, then parked in out/pending
 * so the next run replays them instead of paying for the generation again. A 4xx means the Worker
 * rejected the content; that is returned to the caller to mark the item failed.
 */
async function postResult(kind: "deck" | "report" | "task", id: string, path: string, body: unknown): Promise<{ ok: true; res: any } | { ok: false; rejected: string }> {
  let lastErr = "";
  for (let i = 0; i < 3; i++) {
    try {
      return { ok: true, res: await call(path, body) };
    } catch (e) {
      lastErr = (e as Error).message;
      const m = lastErr.match(/→ (\d{3})/);
      const status = m ? Number(m[1]) : 0;
      if (status >= 400 && status < 500) return { ok: false, rejected: lastErr };
      log(`  post failed (${i + 1}/3): ${lastErr.slice(0, 160)}`);
      await sleep(3000 * (i + 1));
    }
  }
  mkdirSync(pendingDir(), { recursive: true });
  writeFileSync(resolve(pendingDir(), `${kind}-${id}.json`), JSON.stringify({ kind, id, path, body }));
  log(`  parked in out/pending for replay next run`);
  return { ok: true, res: { parked: true } };
}

async function replayPending() {
  if (!existsSync(pendingDir())) return;
  for (const f of readdirSync(pendingDir()).filter((x) => x.endsWith(".json"))) {
    const file = resolve(pendingDir(), f);
    const { path, body, kind, id } = JSON.parse(readFileSync(file, "utf8"));
    try {
      await call(path, body);
      log(`replayed ${kind} ${id}`);
      unlinkSync(file);
    } catch (e) {
      const msg = (e as Error).message;
      if (/→ 4\d\d/.test(msg)) { log(`replay of ${kind} ${id} rejected, dropping: ${msg.slice(0, 160)}`); unlinkSync(file); }
      else log(`replay of ${kind} ${id} still failing: ${msg.slice(0, 160)}`);
    }
  }
}

class RateLimited extends Error {}
const prompt = (name: string) => readFileSync(resolve(cfg.promptsDir, `${name}.md`), "utf8");
const profileText = (f: { name: string; profile: Record<string, any> }) => {
  const lines = Object.entries(f.profile ?? {}).map(([k, v]: [string, any]) => {
    const parts = [v?.selected && (Array.isArray(v.selected) ? v.selected.join(", ") : v.selected), v?.value, v?.text, v?.note && `(${v.note})`].filter(Boolean);
    return parts.length ? `  - ${k}: ${parts.join(" ")}` : null;
  }).filter(Boolean);
  return `${f.name}:\n${lines.length ? lines.join("\n") : "  (profile not filled in)"}`;
};
const notesText = (n: { founder: string; direction: string | null; note: string | null }[]) => (n?.length ? n.map((x) => `${x.founder}: ${x.direction}${x.note ? ` — "${x.note}"` : ""}`).join("; ") : "none");

async function deckJobs(runId: string) {
  let done = 0, failed = 0, seen = 0;
  // Claim one at a time so the lock is taken right before the work starts, not minutes earlier. With
  // DECK_CONCURRENCY > 1, several lanes run jobs side by side; claims are serialised so two lanes never take the same job.
  let claimLock: Promise<unknown> = Promise.resolve();
  const claimOne = () => { const p = claimLock.then(() => call<any[]>("/jobs/claim", { max: 1, peek: cfg.dry })); claimLock = p.catch(() => {}); return p; };
  const lane = async () => {
  while (seen < cfg.maxDeckJobs) {
    const jobs = await claimOne();
    if (!jobs.length) break;
    seen++;
    const job = jobs[0];
    const ind = job.industry;
    log(`deck job ${job.id} · ${ind.label} · ${job.pairs.length} path(s)${job.redo ? " · redo to the new bar" : job.extend ? " · extend with more markets" : ""}`);
    const user = [
      `# Industry: ${ind.label}`,
      ind.description,
      `Examples: ${(ind.meta?.examples ?? []).join("; ")}`,
      `Tailwinds: ${(ind.meta?.tailwinds ?? []).join("; ")}`,
      `Founder swipes on the industry: ${notesText(ind.notes)}`,
      "",
      "# Founders",
      ...job.founders.map(profileText),
      "",
      job.redo
        ? "# REDO MODE. Each path below lists the cards being replaced. Write 8–12 new opportunity spaces for EACH path to the bar and redo rules in your instructions. Use these exact ids."
        : job.extend
        ? "# EXTEND MODE. These paths already have cards (listed under each path). Produce 4–6 NEW cards for EACH path, following the extend rules in your instructions, and return a market for every existing card in `retag`. Use these exact ids."
        : "# Matched paths (produce 8–12 cards for EACH; use these exact ids)",
      ...job.pairs.map((p: any) => [
        `## subsector_id: ${p.subsector_id} · customer_type: ${p.customer_type}`,
        `Sub-sector: ${p.subsector.label} — ${p.subsector.description}`,
        `  Examples: ${(p.subsector.meta?.examples ?? []).join("; ")}`,
        `  Tailwinds: ${(p.subsector.meta?.tailwinds ?? []).join("; ")}`,
        `  Founder swipes: ${notesText(p.subsector.notes)}`,
        `Customer type: ${p.customer_label} — ${p.customer.description}`,
        `  Founder swipes: ${notesText(p.customer.notes)}`,
        ...(job.redo
          ? ["Cards being replaced on this path (too small; do not reuse their framing):", ...(p.existing ?? []).map((c: any) => `  - ${c.title} — ${c.who}`)]
          : job.extend
          ? ["Existing cards on this path (do not repeat these problems):", ...(p.existing ?? []).map((c: any) => `  - [${c.id}] ${c.title} — ${c.who}${c.market ? ` (market: ${c.market})` : ""}`)]
          : []),
      ].join("\n")),
    ].join("\n");
    if (cfg.dry) { log(user.slice(0, 1500)); if (seen >= 1) break; continue; }
    const retagIds: string[] = job.extend ? job.pairs.flatMap((p: any) => (p.existing ?? []).filter((c: any) => !c.market).map((c: any) => String(c.id))) : [];
    const schema = deckSchemaFor([...new Set<string>(job.pairs.map((p: any) => String(p.subsector_id)))], [...new Set<string>(job.pairs.map((p: any) => String(p.customer_type)))], { extend: !!job.extend, retagIds });
    try {
      let output: DeckOutput | null = null, lastErr = "";
      for (let attempt = 1; attempt <= 2 && !output; attempt++) {
        const r = await runClaude({ prompt: attempt === 1 ? user : `${user}\n\nYour previous output was invalid: ${lastErr}. Output valid JSON matching the schema.`, system: prompt("deck"), schema, label: `deck-${job.id.slice(0, 8)}` });
        const parsed = DeckOutput.safeParse(r.structured);
        if (parsed.success) {
          output = parsed.data;
          const key = `runs/${runId}/deck-${job.id}.json`;
          await putArtifact(key, r.raw).catch((e) => log("artifact upload failed", e.message));
          const posted = await postResult("deck", job.id, `/jobs/${job.id}/complete`, { output, model: cfg.model, artifact_key: key });
          if (!posted.ok) throw new Error(`worker rejected deck: ${posted.rejected}`);
          log(`  ✓ ${posted.res.inserted ?? "parked"} cards · ${((r.duration_ms ?? 0) / 1000).toFixed(0)}s · $${r.cost_usd?.toFixed(2) ?? "?"}`);
          done++;
        } else {
          lastErr = JSON.stringify(parsed.error.flatten().fieldErrors).slice(0, 800);
          log(`  attempt ${attempt} invalid: ${lastErr.slice(0, 200)}`);
        }
      }
      if (!output) throw new Error(`invalid deck output after 2 attempts: ${lastErr}`);
    } catch (e) {
      if (e instanceof ClaudeError && e.rateLimited) { log(`  rate limited, leaving job for the next run: ${e.message.slice(0, 160)}`); throw new RateLimited(e.message); }
      failed++;
      log(`  ✗ ${(e as Error).message.slice(0, 300)}`);
      await call(`/jobs/${job.id}/fail`, { error: (e as Error).message }).catch(() => {});
    }
  }
  };
  await Promise.all(Array.from({ length: cfg.dry ? 1 : Math.max(1, cfg.deckConcurrency) }, lane));
  return { done, failed };
}

/** Founder-seeded ideas: map each into a card. Cheap: one short call, no web tools. */
async function seedJobs(runId: string) {
  let done = 0, failed = 0, seen = 0;
  while (seen < 10) {
    const jobs = await call<any[]>("/seeds/claim", { peek: cfg.dry });
    if (!jobs.length) break;
    seen++;
    const job = jobs[0];
    log(`seed ${job.id} · ${job.title}`);
    const user = [
      `# Idea from ${job.by}: ${job.title}`, job.text, "",
      "# Founders", ...job.founders.map(profileText), "",
      "# Customer types (id | label)", job.customer_types, "",
      `# Axis tags: ${job.axis_tags.join(", ")}`, "",
      "# Taxonomy index (industry id | label, then its sub-sector ids)", job.taxonomy_index,
    ].join("\n");
    if (cfg.dry) { log(user.slice(0, 800)); break; }
    try {
      const r = await runClaude({ prompt: user, system: prompt("seed"), schema: seedCardSchema, label: `seed-${job.id.slice(0, 8)}`, tools: false });
      const parsed = SeedCardOutput.safeParse(r.structured);
      if (!parsed.success) throw new Error(`invalid seed card: ${JSON.stringify(parsed.error.flatten().fieldErrors).slice(0, 400)}`);
      const posted = await postResult("deck", job.id, `/seeds/${job.id}/complete`, { card: parsed.data, model: cfg.model });
      if (!posted.ok) throw new Error(`worker rejected seed: ${posted.rejected}`);
      log(`  ✓ ${parsed.data.fit} → ${parsed.data.industry_id ?? "none"} · ${((r.duration_ms ?? 0) / 1000).toFixed(0)}s`);
      done++;
    } catch (e) {
      if (e instanceof ClaudeError && e.rateLimited) throw new RateLimited(e.message);
      failed++;
      log(`  ✗ ${(e as Error).message.slice(0, 300)}`);
      await call(`/seeds/${job.id}/fail`, { error: (e as Error).message }).catch(() => {});
    }
  }
  return { done, failed };
}

const cardLine = (c: any) => `  - ${c.title} — ${c.who}`;
function taskBrief(t: any): string {
  const founders = ["# Founders", ...t.founders.map(profileText), ""];
  if (t.kind === "dump") {
    return [
      ...founders,
      ...t.earlier.flatMap((e: any, i: number) => [`# Earlier dump ${i + 1}`, e.text, `Your summary then: ${e.summary}`, `You asked: ${e.questions.join(" / ") || "nothing"}`, ""]),
      `# ${t.earlier.length ? "Follow-up" : "Mind dump"} from ${t.by}`, t.text, "",
      "# Customer types (id | label)", t.customer_types, "", `# Axis tags: ${t.axis_tags.join(", ")}`, "",
      "# Taxonomy index (industry id | label, then its sub-sector ids)", t.taxonomy_index,
    ].join("\n");
  }
  if (t.kind === "more_like") {
    const m = t.card.meta;
    return [
      "# MORE LIKE THIS MODE", `Path: ${t.path_label}`, "", `# The card: ${t.card.label}`,
      `Who: ${m.who}`, `Today: ${m.today}`, `Changed: ${m.changed}`, `Adjacent: ${(m.adjacent ?? []).join("; ")}`, `Tags: ${(m.tags ?? []).join(", ")}`, `Market: ${m.market ?? "not set"}`,
      `Their note on it: ${t.note ?? "none"}`, "", ...founders, "# Existing cards on this path (do not repeat)", ...t.existing.map(cardLine),
    ].join("\n");
  }
  const kinds = [["industry", "Industries"], ["subsector", "Sub-sectors"], ["customer", "Customer types"], ["opportunity", "Opportunity cards"]];
  return [
    `# Founder: ${t.by}`, profileText(t.founders.find((f: any) => f.name === t.by) ?? { name: t.by, profile: {} }), "",
    ...kinds.flatMap(([k, title]) => {
      const rows = t.swipes.filter((s: any) => s.kind === k);
      return rows.length ? [`# ${title}`, ...rows.map((s: any) => `- ${s.direction}: ${s.label}${s.in ? ` (${s.in})` : ""}${s.note ? ` — "${s.note}"` : ""}`), ""] : [];
    }),
  ].join("\n");
}

/**
 * Mind dumps, "more like this" and taste summaries. Each belongs to one founder, so unlike decks and reports
 * their transcripts stay on this machine and are not uploaded, and the log never prints their content.
 */
async function privateTasks() {
  let done = 0, failed = 0, seen = 0;
  while (seen < 10) {
    // This folder can be ahead of the deployed Worker, which then has no such route
    // (it falls through to the founder routes: "user required"). Skip, so ideas still get their turn.
    const [task] = await call<any[]>("/tasks/claim", { peek: cfg.dry }).catch((e) => { if (/→ (404|403: .*user required)/.test((e as Error).message)) { log("the deployed app has no private tasks yet, skipping"); return []; } throw e; });
    if (!task) break;
    seen++;
    log(`${task.kind} ${task.id}`);
    if (cfg.dry) break;
    try {
      const kind = task.kind as keyof typeof TASK_OUTPUTS;
      const system = kind === "dump" ? prompt("dump") : kind === "taste" ? prompt("taste") : `${prompt("deck")}\n${prompt("more-like")}`;
      const r = await runClaude({ prompt: taskBrief(task), system, schema: taskSchema(kind), label: `${kind}-${task.id.slice(0, 8)}`, tools: kind !== "taste" });
      const parsed = TASK_OUTPUTS[kind].safeParse(r.structured);
      if (!parsed.success) throw new Error(`invalid ${kind} output: ${JSON.stringify(parsed.error.flatten().fieldErrors).slice(0, 400)}`);
      const posted = await postResult("task", task.id, `/tasks/${task.id}/complete`, { output: parsed.data, model: cfg.model });
      if (!posted.ok) throw new Error(`worker rejected ${kind}: ${posted.rejected}`);
      log(`  ✓ ${posted.res.cards ?? 0} cards · ${((r.duration_ms ?? 0) / 1000).toFixed(0)}s · $${r.cost_usd?.toFixed(2) ?? "?"}`);
      done++;
    } catch (e) {
      if (e instanceof ClaudeError && e.rateLimited) throw new RateLimited(e.message);
      failed++;
      log(`  ✗ ${(e as Error).message.slice(0, 300)}`);
      await call(`/tasks/${task.id}/fail`, { error: (e as Error).message }).catch(() => {});
    }
  }
  return { done, failed };
}

async function ideaJobs(runId: string) {
  let done = 0, failed = 0, seen = 0;
  while (seen < cfg.maxIdeas) {
    const ideas = await call<any[]>("/ideas/claim", { max: 1, peek: cfg.dry });
    if (!ideas.length) break;
    seen++;
    const idea = ideas[0];
    log(`idea ${idea.id} · ${idea.title}`);
    const p = idea.path;
    const signals = !cfg.signals ? [] : await signalsFor([idea.title, idea.opportunity?.label, p.subsector?.label].filter(Boolean));
    const cap = (t: string | null) => (t && t.length > SIBLING_REPORT_CAP ? t.slice(0, SIBLING_REPORT_CAP) + "\n…(truncated)" : t);
    const user = [
      `# Idea: ${idea.title}`,
      `Written by ${idea.author}.`,
      "",
      idea.body,
      "",
      ...(idea.focus ? ["# They want you to look into", idea.focus, ""] : []),
      ...(idea.steps?.length
        ? ["# Validation steps so far", ...idea.steps.map((s: any) => `- [${s.count >= s.target ? "done" : `${s.count} of ${s.target}`}] ${s.kind}: ${s.text}${s.learned ? `\n  What they learned: ${s.learned}` : ""}`), ""]
        : []),
      "# How they got here",
      ...(p.seeded_from
        ? [
            `A founder brought this in directly rather than swiping to it. Their original text${p.seeded_from.title ? ` ("${p.seeded_from.title}")` : ""}:`,
            p.seeded_from.text ?? "(none)",
            `Mapped to the taxonomy with fit: ${p.seeded_from.fit ?? "unknown"}${p.seeded_from.fit_note ? ` (${p.seeded_from.fit_note})` : ""}.`,
          ]
        : []),
      ...(p.industry ? [`Industry: ${p.industry.label} — ${p.industry.description}`, `  Founder swipes: ${notesText(p.industry.notes)}`] : ["Industry: not mapped to one."]),
      ...(p.subsector ? [`Sub-sector: ${p.subsector.label} — ${p.subsector.description}`, `  Founder swipes: ${notesText(p.subsector.notes)}`] : ["Sub-sector: not mapped to one."]),
      ...(p.customer ? [`Customer type: ${p.customer.label}${p.customer.description ? ` — ${p.customer.description}` : ""}`, `  Founder swipes: ${notesText(p.customer.notes)}`] : ["Customer type: not specified."]),
      `Opportunity card: ${idea.opportunity?.label}`,
      `  Who: ${idea.opportunity?.meta?.who}`,
      `  Today: ${idea.opportunity?.meta?.today}`,
      `  What changed: ${idea.opportunity?.meta?.changed}`,
      `  Adjacent: ${(idea.opportunity?.meta?.adjacent ?? []).join("; ")}`,
      `  Founder swipes: ${notesText(idea.opportunity?.notes)}`,
      "",
      "# Founders",
      ...idea.founders.map(profileText),
      "",
      `# Sibling ideas on the same opportunity card (${idea.siblings.length})`,
      ...idea.siblings.map((s: any) => `## ${s.title}\n${s.body}\n${s.latest_report ? `### Their latest report (excerpt)\n${cap(s.latest_report)}` : "(no report yet)"}`),
      "",
      `# Other ideas in the same path: ${idea.cousins.length ? idea.cousins.join("; ") : "none"}`,
      "",
      "# Pre-fetched signals (verify before relying on them)",
      formatSignals(signals),
      "",
      idea.previous_report ? `# Previous version of this report (v${idea.previous_report.version}, ${idea.previous_report.date}; today is ${new Date().toISOString().slice(0, 10)}) — update it, note what changed\n${idea.previous_report.markdown}` : "",
    ].join("\n");
    if (cfg.dry) { log(user.slice(0, 2000)); break; }
    try {
      let submit: ReportSubmit | null = null, lastErr = "";
      for (let attempt = 1; attempt <= 2 && !submit; attempt++) {
        const r = await runClaude({ prompt: attempt === 1 ? user : `${user}\n\nYour previous output was invalid: ${lastErr}. Output valid JSON matching the schema.`, system: prompt("report"), schema: reportSchema, label: `report-${idea.id.slice(0, 8)}` });
        const s: any = r.structured ?? {};
        const parsed = ReportSubmit.safeParse({ markdown: s.markdown, scores: s.scores, sources: s.sources ?? [], verdict: s.verdict ?? null, next_steps: s.next_steps ?? [], changed: s.changed ?? null, model: cfg.model, run_id: runId });
        if (parsed.success) {
          submit = parsed.data;
          const key = `runs/${runId}/report-${idea.id}.json`;
          await putArtifact(key, r.raw).catch((e) => log("artifact upload failed", e.message));
          const posted = await postResult("report", idea.id, `/ideas/${idea.id}/report`, { ...submit, artifact_key: key });
          if (!posted.ok) throw new Error(`worker rejected report: ${posted.rejected}`);
          log(`  ✓ v${posted.res.version ?? "?"} · ${((r.duration_ms ?? 0) / 1000).toFixed(0)}s · $${r.cost_usd?.toFixed(2) ?? "?"}`);
          done++;
        } else {
          lastErr = JSON.stringify(parsed.error.flatten().fieldErrors).slice(0, 800);
          log(`  attempt ${attempt} invalid: ${lastErr.slice(0, 200)}`);
        }
      }
      if (!submit) throw new Error(`invalid report output after 2 attempts: ${lastErr}`);
    } catch (e) {
      if (e instanceof ClaudeError && e.rateLimited) { log(`  rate limited, leaving idea for the next run: ${e.message.slice(0, 160)}`); throw new RateLimited(e.message); }
      failed++;
      log(`  ✗ ${(e as Error).message.slice(0, 300)}`);
      await call(`/ideas/${idea.id}/fail`, { error: (e as Error).message }).catch(() => {});
    }
  }
  return { done, failed };
}

async function main() {
  mkdirSync(cfg.outDir, { recursive: true });
  // One run at a time. The lock holds the PID; a lock whose process is gone is stale.
  const lock = resolve(cfg.outDir, "run.lock");
  try {
    const pid = Number(readFileSync(lock, "utf8"));
    if (pid > 0) { process.kill(pid, 0); log(`run ${pid} is in progress, exiting`); return; }
  } catch { /* no lock, or the process is gone */ }
  writeFileSync(lock, String(process.pid));
  const started = Date.now();
  log(`run start · ${cfg.url} · ${cfg.model}${cfg.dry ? " · DRY" : ""}`);
  const summary: Record<string, unknown> = {};
  let runId = "dry";
  try {
    if (!cfg.dry) { await replayPending(); runId = (await call<{ id: string }>("/runs")).id; }
    summary.decks = await deckJobs(runId);
    summary.seeds = await seedJobs(runId);
    summary.tasks = await privateTasks();
    summary.ideas = await ideaJobs(runId);
  } catch (e) {
    summary.error = (e as Error).message;
    if (e instanceof RateLimited) summary.stopped = "rate limited";
    log("run error", (e as Error).message);
  } finally {
    summary.seconds = Math.round((Date.now() - started) / 1000);
    if (!cfg.dry && runId !== "dry") await call(`/runs/${runId}`, { summary }, "PATCH").catch(() => {});
    writeFileSync(lock, "");
    log("run done", JSON.stringify(summary));
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
