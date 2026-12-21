import { Link } from "react-router-dom";
import { Page } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { useHealth } from "@/lib/hooks";
import { fmtDate } from "@/lib/utils";

function jobLabel(j: any) {
  if (j.kind === "seed_card") return `Seeded idea · ${j.payload.title ?? "untitled"}`;
  if (j.kind === "dump") return "Your mind dump";
  if (j.kind === "taste") return "Your taste summary";
  if (j.kind === "more_like") return `More like · ${j.payload.title ?? ""}`;
  const n = (j.payload.pairs ?? []).length;
  return `${String(j.payload.industry_id ?? "").replace("ind:", "")} · ${n} path${n === 1 ? "" : "s"}`;
}

export function Health() {
  const q = useHealth();
  const h = q.data;
  const last = h?.runs?.[0];
  return (
    <Page title="Harness" subtitle="The hourly job on the laptop. Refreshes every 30 seconds.">
      {h && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Queued" v={h.queue.queued} />
            <Stat label="Analysing" v={h.queue.analysing} />
            <Stat label="Last run" v={last ? (last.finished_at ? fmtDate(last.finished_at) : "running") : "never"} small />
          </div>
          {h.failed.length > 0 && (
            <section className="surface p-4">
              <h2 className="display text-base font-semibold mb-2">Failed ideas</h2>
              <ul className="space-y-2 text-sm">{h.failed.map((f: any) => <li key={f.id}><Link to={`/ideas/${f.id}`} className="text-me">{f.title}</Link><div className="text-xs text-no break-words">{f.error}</div></li>)}</ul>
            </section>
          )}
          <section className="surface p-4">
            <h2 className="display text-base font-semibold mb-2">Jobs</h2>
            {h.jobs.length === 0 && <p className="text-sm text-ink-3">None yet.</p>}
            <ul className="space-y-1.5 text-sm">{h.jobs.map((j: any) => <li key={j.id} className="flex items-center gap-2"><Badge tone={j.status === "done" ? "yes" : j.status === "failed" ? "no" : "warn"}>{j.status}</Badge><span className="truncate">{jobLabel(j)}</span><span className="ml-auto text-xs text-ink-3 whitespace-nowrap">{fmtDate(j.created_at)}</span>{j.error && <span className="text-xs text-no">{j.error}</span>}</li>)}</ul>
          </section>
          <section className="surface p-4">
            <h2 className="display text-base font-semibold mb-2">Runs</h2>
            {h.runs.length === 0 && <p className="text-sm text-ink-3">No runs yet. Start one on the laptop with <code>npm run harness</code>.</p>}
            <ul className="space-y-1.5 text-sm">{h.runs.map((r: any) => <li key={r.id} className="flex items-center gap-2"><span className="text-xs text-ink-3 whitespace-nowrap">{fmtDate(r.started_at)}</span><span className="truncate text-xs text-ink-2">{r.summary ? JSON.stringify(r.summary) : r.finished_at ? "" : "running"}</span></li>)}</ul>
          </section>
        </div>
      )}
    </Page>
  );
}
function Stat({ label, v, small }: { label: string; v: any; small?: boolean }) {
  return <div className="surface p-3"><div className="text-xs text-ink-3">{label}</div><div className={small ? "text-sm font-medium mt-1" : "display text-2xl font-semibold"}>{v}</div></div>;
}
