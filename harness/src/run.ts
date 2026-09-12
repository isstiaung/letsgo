import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { DeckOutput, ReportSubmit } from "@letsgo/shared";
import { cfg } from "./config";
import { call, putArtifact } from "./client";
import { runClaude } from "./claude";
import { deckSchema, reportSchema } from "./schemas";
import { formatSignals, signalsFor } from "./sources";

const log = (...a: unknown[]) => console.log(new Date().toISOString().slice(11, 19), ...a);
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
  const jobs = await call<any[]>("/jobs/claim", { max: cfg.maxDeckJobs, peek: cfg.dry });
  log(`${jobs.length} deck job(s)`);
  let done = 0, failed = 0;
  for (const job of jobs) {
    const ind = job.industry;
    log(`deck job ${job.id} · ${ind.label} · ${job.pairs.length} path(s)`);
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
      "# Matched paths (produce 8–12 cards for EACH; use these exact ids)",
      ...job.pairs.map((p: any) => [
        `## subsector_id: ${p.subsector_id} · customer_type: ${p.customer_type}`,
        `Sub-sector: ${p.subsector.label} — ${p.subsector.description}`,
        `  Examples: ${(p.subsector.meta?.examples ?? []).join("; ")}`,
        `  Tailwinds: ${(p.subsector.meta?.tailwinds ?? []).join("; ")}`,
        `  Founder swipes: ${notesText(p.subsector.notes)}`,
        `Customer type: ${p.customer_label} — ${p.customer.description}`,
        `  Founder swipes: ${notesText(p.customer.notes)}`,
      ].join("\n")),
    ].join("\n");
    if (cfg.dry) { log(user.slice(0, 1500)); continue; }
    try {
      let output: DeckOutput | null = null, lastErr = "";
      for (let attempt = 1; attempt <= 2 && !output; attempt++) {
        const r = await runClaude({ prompt: attempt === 1 ? user : `${user}\n\nYour previous output was invalid: ${lastErr}. Output valid JSON matching the schema.`, system: prompt("deck"), schema: deckSchema, label: `deck-${job.id.slice(0, 8)}` });
        const parsed = DeckOutput.safeParse(r.structured);
        if (parsed.success) {
          output = parsed.data;
          const key = `runs/${runId}/deck-${job.id}.json`;
          await putArtifact(key, r.raw).catch((e) => log("artifact upload failed", e.message));
          const res = await call(`/jobs/${job.id}/complete`, { output, model: cfg.model, artifact_key: key });
          log(`  ✓ ${res.inserted} cards · ${((r.duration_ms ?? 0) / 1000).toFixed(0)}s · $${r.cost_usd?.toFixed(2) ?? "?"}`);
          done++;
        } else {
          lastErr = JSON.stringify(parsed.error.flatten().fieldErrors).slice(0, 800);
          log(`  attempt ${attempt} invalid: ${lastErr.slice(0, 200)}`);
        }
      }
      if (!output) throw new Error(`invalid deck output after 2 attempts: ${lastErr}`);
    } catch (e) {
      failed++;
      log(`  ✗ ${(e as Error).message.slice(0, 300)}`);
      await call(`/jobs/${job.id}/fail`, { error: (e as Error).message }).catch(() => {});
    }
  }
  return { done, failed };
}

async function ideaJobs(runId: string) {
  const ideas = await call<any[]>("/ideas/claim", { max: cfg.maxIdeas, peek: cfg.dry });
  log(`${ideas.length} idea(s)`);
  let done = 0, failed = 0;
  for (const idea of ideas) {
    log(`idea ${idea.id} · ${idea.title}`);
    const p = idea.path;
    const signals = await signalsFor([idea.title, idea.opportunity?.label, p.subsector?.label].filter(Boolean));
    const user = [
      `# Idea: ${idea.title}`,
      `Written by ${idea.author}.`,
      "",
      idea.body,
      "",
      "# How they got here",
      `Industry: ${p.industry?.label} — ${p.industry?.description}`,
      `  Founder swipes: ${notesText(p.industry?.notes)}`,
      `Sub-sector: ${p.subsector?.label} — ${p.subsector?.description}`,
      `  Founder swipes: ${notesText(p.subsector?.notes)}`,
      `Customer type: ${p.customer?.label} — ${p.customer?.description}`,
      `  Founder swipes: ${notesText(p.customer?.notes)}`,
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
      ...idea.siblings.map((s: any) => `## ${s.title}\n${s.body}\n${s.latest_report ? `### Their latest report\n${s.latest_report}` : "(no report yet)"}`),
      "",
      `# Other ideas in the same path: ${idea.cousins.length ? idea.cousins.join("; ") : "none"}`,
      "",
      "# Pre-fetched signals (verify before relying on them)",
      formatSignals(signals),
      "",
      idea.previous_report ? `# Previous version of this report (v${idea.previous_report.version}) — update it, note what changed\n${idea.previous_report.markdown}` : "",
    ].join("\n");
    if (cfg.dry) { log(user.slice(0, 2000)); continue; }
    try {
      let submit: ReportSubmit | null = null, lastErr = "";
      for (let attempt = 1; attempt <= 2 && !submit; attempt++) {
        const r = await runClaude({ prompt: attempt === 1 ? user : `${user}\n\nYour previous output was invalid: ${lastErr}. Output valid JSON matching the schema.`, system: prompt("report"), schema: reportSchema, label: `report-${idea.id.slice(0, 8)}` });
        const s: any = r.structured ?? {};
        const parsed = ReportSubmit.safeParse({ markdown: s.markdown, scores: s.scores, sources: s.sources ?? [], model: cfg.model, run_id: runId });
        if (parsed.success) {
          submit = parsed.data;
          const key = `runs/${runId}/report-${idea.id}.json`;
          await putArtifact(key, r.raw).catch((e) => log("artifact upload failed", e.message));
          const res = await call(`/ideas/${idea.id}/report`, { ...submit, artifact_key: key });
          log(`  ✓ v${res.version} · ${((r.duration_ms ?? 0) / 1000).toFixed(0)}s · $${r.cost_usd?.toFixed(2) ?? "?"}`);
          done++;
        } else {
          lastErr = JSON.stringify(parsed.error.flatten().fieldErrors).slice(0, 800);
          log(`  attempt ${attempt} invalid: ${lastErr.slice(0, 200)}`);
        }
      }
      if (!submit) throw new Error(`invalid report output after 2 attempts: ${lastErr}`);
    } catch (e) {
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
  const { id: runId } = cfg.dry ? { id: "dry" } : await call<{ id: string }>("/runs");
  const summary: Record<string, unknown> = {};
  try {
    summary.decks = await deckJobs(runId);
    summary.ideas = await ideaJobs(runId);
  } catch (e) {
    summary.error = (e as Error).message;
    log("run error", (e as Error).message);
  } finally {
    summary.seconds = Math.round((Date.now() - started) / 1000);
    if (!cfg.dry) await call(`/runs/${runId}`, { summary }, "PATCH").catch(() => {});
    writeFileSync(lock, "");
    log("run done", JSON.stringify(summary));
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
