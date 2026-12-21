import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Loader2, Play, RefreshCw, Trash2 } from "lucide-react";
import { CLAUDE_SCORE_DIMENSIONS, HUMAN_SCORE_DIMENSIONS, CUSTOMER_TYPE_LABEL } from "@letsgo/shared";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Textarea } from "@/components/ui/input";
import { useIdea, useInvalidate, useMe } from "@/lib/hooks";
import { api } from "@/lib/api";
import { cn, fmtDate } from "@/lib/utils";
import { standingLabel, statusHelp, statusTone } from "./Ideas";
import { Validation } from "@/components/Validation";
import { useCardDetail } from "@/components/CardDetail";

export function Idea() {
  const { id = "" } = useParams();
  const q = useIdea(id);
  const me = useMe();
  const inv = useInvalidate();
  const nav = useNavigate();
  const detail = useCardDetail();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editing, setEditing] = useState(false);
  const [version, setVersion] = useState<number | null>(null);
  useEffect(() => { if (q.data && !editing) { setTitle(q.data.title); setBody(q.data.body); } }, [q.data, editing]);

  const save = useMutation({ mutationFn: () => api(`/ideas/${id}`, { method: "PATCH", json: { title, body } }), onSuccess: () => { setEditing(false); inv("idea", "ideas"); } });
  const [asking, setAsking] = useState(false);
  const [focus, setFocus] = useState("");
  const watch = useMutation({ mutationFn: (on: boolean) => api(`/ideas/${id}/watch`, { method: "PUT", json: { watch: on } }), onSuccess: () => inv("idea") });
  const analyse = useMutation({ mutationFn: () => api(`/ideas/${id}/analyse`, { method: "POST", json: { focus: focus.trim() || null } }), onSuccess: () => { setAsking(false); setFocus(""); inv("idea", "ideas", "health", "shortlist"); } });
  const del = useMutation({ mutationFn: () => api(`/ideas/${id}`, { method: "DELETE" }), onSuccess: () => { inv("ideas", "matches", "shortlist", "opportunities", "node"); nav("/ideas"); } });

  if (q.isLoading) return <div className="p-6 text-sm text-ink-3">Loading…</div>;
  if (q.isError || !q.data) return <div className="p-6 text-sm text-no">Not found.</div>;
  const idea = q.data;
  const reports: any[] = idea.reports ?? [];
  const current = version ? reports.find((r) => r.version === version) : reports[0];
  const isAuthor = me.data?.me.id === idea.author_id;
  const canAnalyse = ["draft", "analysed", "failed"].includes(idea.status) && idea.body.trim();

  return (
    <div className="px-4 py-5 md:px-8 md:py-8 mx-auto max-w-3xl">
      <Link to="/ideas" className="inline-flex items-center gap-1 text-sm text-ink-3 hover:text-ink mb-3"><ArrowLeft size={16} /> Ideas</Link>
      <div className="text-xs text-ink-3 mb-1">
        {idea.path.map((p: any, i: number) => <span key={p.id}>{i > 0 && " › "}{p.kind === "path" ? CUSTOMER_TYPE_LABEL[p.label] ?? p.label : p.label}</span>)}
        {idea.node && <> › <button className="text-me underline tap" onClick={() => detail.open(idea.node.id)}>{idea.node.label}</button></>}
      </div>
      <div className="flex items-start gap-3 mb-4">
        {editing ? <Input value={title} onChange={(e) => setTitle(e.target.value)} className="text-xl font-semibold display" /> : <h1 className="display text-2xl md:text-3xl font-semibold leading-tight flex-1">{idea.title}</h1>}
        <Badge tone={statusTone[idea.status]} className="mt-2 shrink-0" title={statusHelp[idea.status]}>{idea.status}</Badge>
      </div>
      <p className="text-xs text-ink-3 -mt-2 mb-4 flex items-center gap-1.5"><span className={cn("h-2 w-2 rounded-full", idea.author_id === me.data?.me.id ? "bg-me" : "bg-them")} aria-hidden="true" />Written by {idea.author_name} · {statusHelp[idea.status]}{standingLabel(idea.standing, me.data?.other?.name) && ` ${standingLabel(idea.standing, me.data?.other?.name)}.`}</p>

      <section className="surface p-4 mb-4">
        {editing ? (
          <>
            <Textarea value={body} onChange={(e) => setBody(e.target.value)} className="min-h-[200px]" />
            <div className="flex justify-end gap-2 mt-3">
              <Button variant="ghost" onClick={() => { setEditing(false); setTitle(idea.title); setBody(idea.body); }}>Cancel</Button>
              <Button onClick={() => save.mutate()} disabled={save.isPending}>Save</Button>
            </div>
          </>
        ) : (
          <>
            <p className="text-sm whitespace-pre-wrap leading-relaxed">{idea.body || <span className="text-ink-3">No body yet.</span>}</p>
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-line">
              <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>Edit</Button>
              {canAnalyse && (
                <Button size="sm" className="btn-gloss" onClick={() => analyse.mutate()} disabled={analyse.isPending}>
                  {idea.status === "draft" ? <><Play size={14} /> Analyse</> : <><RefreshCw size={14} /> Re-analyse</>}
                </Button>
              )}
              {canAnalyse && idea.status !== "draft" && !asking && <Button size="sm" variant="secondary" onClick={() => setAsking(true)}>Ask it to look into…</Button>}
              {(idea.status === "queued" || idea.status === "analysing") && <span className="text-xs text-ink-2 flex items-center gap-1"><Loader2 size={12} className="animate-spin" /> {idea.status === "queued" ? "Queued for the next hourly run." : "Being analysed now."}</span>}
              {idea.status === "failed" && <span className="text-xs text-no">{idea.error}</span>}
              {isAuthor && <Button variant="ghost" size="sm" className="ml-auto text-no" aria-label="Delete idea" onClick={() => { if (confirm("Delete this idea and its reports?")) del.mutate(); }}><Trash2 size={14} aria-hidden="true" /></Button>}
            </div>
            {asking && canAnalyse && (
              <div className="mt-3 space-y-2">
                <Textarea aria-label="What should it look into?" autoFocus value={focus} onChange={(e) => setFocus(e.target.value)} maxLength={1000} className="min-h-[72px]" placeholder="One question, answered at the top of a fresh report. For example: has anyone tried this in Indonesia, and why did they stop?" />
                <div className="flex justify-end gap-2"><Button variant="ghost" size="sm" onClick={() => { setAsking(false); setFocus(""); }}>Cancel</Button><Button size="sm" className="btn-gloss" onClick={() => analyse.mutate()} disabled={!focus.trim() || analyse.isPending}>Research this</Button></div>
              </div>
            )}
            {reports.length > 0 && (
              <label className="flex items-start gap-3 mt-3 text-sm"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--color-me)]" checked={!!idea.watch} disabled={watch.isPending} onChange={(e) => watch.mutate(e.target.checked)} /><span>Refresh every month<span className="block text-xs text-ink-3">Looks for new competitors, funding and rule changes, and updates the report. Each refresh is a full analysis.</span></span></label>
            )}
            {idea.focus && <p className="text-xs text-ink-2 mt-3">Looking into: {idea.focus}</p>}
            {analyse.isError && <p className="text-sm text-no mt-2">{(analyse.error as Error).message}</p>}
          </>
        )}
      </section>

      {reports.length > 0 && current && (
        <>
          {current.changed && <section className="surface p-4 mb-4 border-l-4 border-l-me"><h2 className="text-sm font-medium">What changed since v{current.version - 1}</h2><p className="text-sm text-ink-2 mt-1">{current.changed}</p></section>}
          <Validation idea={idea} />
          <Scorecard idea={idea} report={current} />
          <section className="surface p-4 md:p-6 mb-4">
            {current.verdict && <p className="display text-lg font-medium leading-snug mb-3">{current.verdict}</p>}
            <div className="flex items-center gap-2 mb-3 text-xs text-ink-3">
              <span>Report v{current.version} · {current.model} · {fmtDate(current.created_at)}{current.artifact_key && <> · <a className="underline tap" href={`/api/artifacts/${current.artifact_key}`} target="_blank" rel="noreferrer">raw transcript</a></>}</span>
              {reports.length > 1 && (
                <select className="ml-auto field px-2 py-1 text-xs" value={current.version} onChange={(e) => setVersion(Number(e.target.value))}>
                  {reports.map((r) => <option key={r.version} value={r.version}>v{r.version}</option>)}
                </select>
              )}
            </div>
            <div className="prose-report text-sm"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{ table: ({ node, ...props }) => <div className="table-wrap"><table {...props} /></div> }}>{current.markdown}</ReactMarkdown></div>
            {current.sources?.length > 0 && (
              <div className="mt-5 pt-4 border-t border-line">
                <div className="text-xs text-ink-3 mb-2">Sources</div>
                <ul className="space-y-2 text-xs [overflow-wrap:anywhere]">{current.sources.map((s: any, i: number) => <li key={i}><a className="text-me underline tap" href={s.url} target="_blank" rel="noreferrer">{s.title || s.url}</a>{s.note && <span className="text-ink-3"> · {s.note}</span>}</li>)}</ul>
              </div>
            )}
          </section>
        </>
      )}
      {reports.length === 0 && idea.status === "analysed" && <p className="text-sm text-ink-3">Analysed but no report stored. Re-analyse.</p>}
      {detail.dialog}
    </div>
  );
}

function ScoreDots({ v, color }: { v: number | null | undefined; color?: string }) {
  return <span className="inline-flex gap-0.5">{[1, 2, 3, 4, 5].map((i) => <span key={i} className={cn("h-2 w-2 rounded-full", v && i <= v ? "" : "bg-line")} style={v && i <= v ? { background: color ?? "var(--color-ink)" } : {}} />)}</span>;
}

function Scorecard({ idea, report }: { idea: any; report: any }) {
  const me = useMe();
  const inv = useInvalidate();
  const mine = (idea.scores ?? []).find((s: any) => s.user_id === me.data?.me.id);
  const theirs = (idea.scores ?? []).find((s: any) => s.user_id !== me.data?.me.id);
  const [d, setD] = useState<number | null>(mine?.discretionary ?? null);
  const [x, setX] = useState<number | null>(mine?.excitement ?? null);
  const [comment, setComment] = useState(mine?.comment ?? "");
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => { setD(mine?.discretionary ?? null); setX(mine?.excitement ?? null); setComment(mine?.comment ?? ""); }, [mine?.updated_at]);
  const save = useMutation({ mutationFn: () => api(`/ideas/${idea.id}/score`, { method: "PUT", json: { discretionary: d, excitement: x, comment } }), onSuccess: () => inv("idea", "shortlist") });
  const bothScored = mine?.discretionary && theirs?.discretionary;
  const dirty = d !== (mine?.discretionary ?? null) || x !== (mine?.excitement ?? null) || comment !== (mine?.comment ?? "");

  return (
    <section className="surface p-4 md:p-6 mb-4">
      <h2 className="display text-base font-semibold mb-3">Scorecard</h2>
      <div className="grid gap-x-6 gap-y-2 md:grid-cols-2">
        {CLAUDE_SCORE_DIMENSIONS.map((dim) => {
          const s = report.scores?.[dim.id];
          return (
            <div key={dim.id}>
              <button className="w-full flex items-center gap-3 text-left py-1" aria-expanded={open === dim.id} onClick={() => setOpen(open === dim.id ? null : dim.id)}>
                <span className="text-sm w-32 shrink-0">{dim.label}</span>
                <ScoreDots v={s?.score} />
                <span className="text-xs text-ink-3 ml-auto tabular-nums">{s?.score ?? "–"}/5</span>
              </button>
              {open === dim.id && <p className="text-xs text-ink-2 leading-relaxed pb-2 pl-1">{s?.comment ?? dim.hint}</p>}
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-line">
        <div className="text-xs text-ink-3 mb-2">Your scores. Claude never fills these in. {!bothScored && idea.theirs_scored ? `${me.data?.other?.name} has scored; theirs shows once you give a discretionary score.` : ""}</div>
        <div className="grid gap-3 md:grid-cols-2">
          {HUMAN_SCORE_DIMENSIONS.map((h) => {
            const val = h.id === "discretionary" ? d : x, set = h.id === "discretionary" ? setD : setX;
            return (
              <div key={h.id}>
                <div className="text-sm">{h.label}</div>
                <div className="text-xs text-ink-3 mb-1.5">{h.hint}</div>
                <div className="flex gap-1.5">{[1, 2, 3, 4, 5].map((i) => <button key={i} aria-pressed={val === i} aria-label={`${h.label} ${i} of 5`} className={cn("h-9 flex-1 rounded-lg border text-sm font-medium", val === i ? "bg-me text-white border-me" : "bg-card border-line hover:border-ink-3")} onClick={() => set(val === i ? null : i)}>{i}</button>)}</div>
                {bothScored && <div className="text-xs mt-1 flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-them" />{me.data?.other?.name}: {h.id === "discretionary" ? theirs.discretionary : theirs.excitement}/5</div>}
              </div>
            );
          })}
        </div>
        <Textarea className="mt-3 min-h-[64px]" placeholder="Why these scores. Optional, but the other founder will read it." value={comment} onChange={(e) => setComment(e.target.value)} />
        {bothScored && theirs.comment && <p className="text-xs text-ink-2 mt-2"><span className="inline-block h-2 w-2 rounded-full bg-them mr-1.5" />{theirs.comment}</p>}
        <div className="flex justify-end mt-3"><Button size="sm" onClick={() => save.mutate()} disabled={!dirty || save.isPending}>Save scores</Button></div>
      </div>
    </section>
  );
}
