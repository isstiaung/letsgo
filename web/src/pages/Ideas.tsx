import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { CLAUDE_SCORE_DIMENSIONS } from "@letsgo/shared";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { useIdeas, useInvalidate, useMe } from "@/lib/hooks";
import { api } from "@/lib/api";
import { cn, fmtDate } from "@/lib/utils";

export const statusTone: Record<string, "neutral" | "yes" | "no" | "warn" | "me"> = { draft: "neutral", queued: "warn", analysing: "me", analysed: "yes", failed: "no" };
export const standingLabel = (s: string | null | undefined, name = "your cofounder") => (s === "waiting" ? `Waiting for ${name} to answer the card` : s === "declined" ? `${name} said no to the card` : null);
export const statusHelp: Record<string, string> = {
  draft: "Written, not yet sent for analysis.",
  queued: "Waiting for the next hourly harness run.",
  analysing: "The harness is writing the report now.",
  analysed: "Report ready. Score it.",
  failed: "The last run hit an error. Open the idea to retry.",
};
const FILTERS = ["all", "draft", "queued", "analysed", "failed"] as const;

/** Every idea, with its latest report's scores and verdict inline so reports are visible without opening each one. */
export function Ideas() {
  const [sp] = useSearchParams();
  const node = sp.get("node") ?? undefined;
  const q = useIdeas(node);
  const me = useMe();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const rows = (q.data ?? []).filter((i) => filter === "all" || i.status === filter || (filter === "queued" && i.status === "analysing"));
  const count = (f: string) => (q.data ?? []).filter((i) => f === "all" || i.status === f || (f === "queued" && i.status === "analysing")).length;

  return (
    <Page title="Ideas" subtitle={node ? "Ideas on this opportunity card." : "Written on opportunity cards you said yes to. Each analysed idea shows its report's scores here."}>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter by status">
        {FILTERS.map((f) => <button key={f} className="chip" data-on={filter === f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === "all" ? "All" : f === "queued" ? "In queue" : f.charAt(0).toUpperCase() + f.slice(1)} · {count(f)}</button>)}
      </div>
      {q.isLoading && <p className="text-sm text-ink-3">Loading…</p>}
      {!q.isLoading && (q.data?.length ?? 0) === 0 && (
        <div className="surface p-5 text-sm">
          <p className="font-medium">No ideas yet.</p>
          <p className="text-ink-2 mt-1">Ideas are written on an opportunity card you've said yes to; your cofounder doesn't have to answer first. Find one on the <Link to="/opportunities" className="text-me underline">Opportunities</Link> tab or in <Link to="/matches" className="text-me underline">Matches</Link>, open it, and press "Idea".</p>
        </div>
      )}
      {!q.isLoading && (q.data?.length ?? 0) > 0 && rows.length === 0 && <p className="text-sm text-ink-3">Nothing with this status.</p>}
      <ul className="space-y-2">
        {rows.map((i) => {
          const r = i.latest_report;
          const mine = i.author_id === me.data?.me.id;
          return (
            <li key={i.id}>
              <Link to={`/ideas/${i.id}`} className="surface p-4 block hover:border-ink-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me">
                <div className="flex items-start gap-2">
                  <span className={cn("h-2 w-2 rounded-full mt-2 shrink-0", mine ? "bg-me" : "bg-them")} title={`by ${i.author_name}`} aria-hidden="true" /><span className="sr-only">by {i.author_name}</span>
                  <span className="font-medium leading-snug flex-1 min-w-0">{i.title}</span>
                  <Badge tone={statusTone[i.status]} className="shrink-0 mt-0.5" title={statusHelp[i.status]}>{i.status}</Badge>
                </div>
                <div className="text-xs text-ink-3 mt-1 pl-4 truncate">{i.industry_label} › {i.node_label}</div>
                {standingLabel(i.standing, me.data?.other?.name) && <div className="text-xs text-ink-2 mt-1 pl-4">{standingLabel(i.standing, me.data?.other?.name)}</div>}
                {r?.verdict && <p className="text-sm text-ink-2 mt-2 pl-4 leading-snug">{r.verdict}</p>}
                {r && (
                  <div className="mt-2 pl-4 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-ink-2" aria-label="Report scores">
                    {CLAUDE_SCORE_DIMENSIONS.map((d) => <span key={d.id}>{d.label} <span className="font-medium text-ink">{r.scores?.[d.id] ?? "–"}</span></span>)}
                    <span className="text-ink-3">v{r.version} · {fmtDate(r.created_at)}</span>
                  </div>
                )}
                {i.status === "failed" && i.error && <p className="text-xs text-no mt-2 pl-4 line-clamp-2">{i.error}</p>}
                {!r && i.status !== "failed" && <div className="text-xs text-ink-3 mt-1 pl-4">{statusHelp[i.status]} · {fmtDate(i.updated_at)}</div>}
              </Link>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}

export function NewIdeaDialog({ nodeId, nodeLabel }: { nodeId: string; nodeLabel: string }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const inv = useInvalidate();
  const m = useMutation({
    mutationFn: () => api("/ideas", { method: "POST", json: { node_id: nodeId, title, body } }),
    onSuccess: () => { setOpen(false); setTitle(""); setBody(""); inv("ideas", "matches", "opportunities", "node"); },
  });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button size="sm" variant="secondary" className="shrink-0" aria-label={`Write an idea on ${nodeLabel}`}><Plus size={14} aria-hidden="true" /> Idea</Button></DialogTrigger>
      <DialogContent title="New idea">
        <p className="text-xs text-ink-3 mb-3">On: {nodeLabel}</p>
        <div className="space-y-3">
          <label className="block text-xs text-ink-2">Title<Input className="mt-1" placeholder="Short and concrete" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} /></label>
          <label className="block text-xs text-ink-2">The idea<Textarea className="mt-1 min-h-[160px]" placeholder="What would you build, for whom, and why would they pay. Write it like you're telling a friend. The analysis works from this text, so more detail gives a better report." value={body} onChange={(e) => setBody(e.target.value)} /></label>
          {m.isError && <p className="text-sm text-no" role="alert">{(m.error as Error).message}</p>}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button className="btn-gloss" onClick={() => m.mutate()} disabled={!title.trim() || m.isPending}>Save draft</Button>
          </div>
          <p className="text-[11px] text-ink-3">Saving makes a draft. Analysis only starts when you press "Analyse" on the idea page.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
