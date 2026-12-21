import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Check, ChevronDown, ChevronRight, CornerDownRight, Loader2 } from "lucide-react";
import { SEEDED_PATH_ID } from "@letsgo/shared";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { useCardDetail } from "@/components/CardDetail";
import { useDumps, useInvalidate, useMe } from "@/lib/hooks";
import { api } from "@/lib/api";
import { fmtDate } from "@/lib/utils";

const DRAFT = "letsgo-dump-draft";
const readDraft = () => { try { return localStorage.getItem(DRAFT) ?? ""; } catch { return ""; } };

/** Empty your head. The harness sorts out the threads, says what's missing, and writes cards from whatever holds up. */
export function Dump() {
  const q = useDumps();
  const me = useMe();
  const detail = useCardDetail();
  const dumps: any[] = q.data ?? [];
  return (
    <Page title="Mind dump" subtitle={`Write it messy. Only you can read this; ${me.data?.other?.name ?? "your cofounder"} sees just the cards that come out of it.`}>
      <Composer draftKey />
      {q.isLoading && <p className="text-sm text-ink-3 mt-6">Loading…</p>}
      <div className="space-y-4 mt-6">{dumps.map((d, i) => <DumpCard key={d.id} d={d} startOpen={i === 0} onCard={detail.open} />)}</div>
      {detail.dialog}
    </Page>
  );
}

function Composer({ parentId, draftKey, onDone, placeholder }: { parentId?: string; draftKey?: boolean; onDone?: () => void; placeholder?: string }) {
  const inv = useInvalidate();
  const [text, setText] = useState(() => (draftKey ? readDraft() : ""));
  // Kept on this device until it's sent, so a phone call or a closed tab doesn't lose it.
  useEffect(() => { if (!draftKey) return; try { text ? localStorage.setItem(DRAFT, text) : localStorage.removeItem(DRAFT); } catch { /* private mode */ } }, [text, draftKey]);
  const m = useMutation({ mutationFn: () => api("/dumps", { method: "POST", json: { text: text.trim(), parent_id: parentId ?? null } }), onSuccess: () => { setText(""); inv("dumps", "health"); onDone?.(); } });
  return (
    <div className={parentId ? "" : "surface p-4"}>
      <Textarea aria-label={parentId ? "Your reply" : "Mind dump"} value={text} onChange={(e) => setText(e.target.value)} maxLength={20000} className={parentId ? "min-h-[110px]" : "min-h-[200px]"}
        placeholder={placeholder ?? "Things you noticed, half-ideas, what annoyed you this week, links, what someone said at dinner. No order needed. On a phone, tap the microphone on your keyboard and just talk."} />
      <div className="flex items-center gap-3 mt-3">
        <span className="text-xs text-ink-3 flex-1">{m.isError ? <span className="text-no" role="alert">{(m.error as Error).message}</span> : "Processed on the next hourly run."}</span>
        <Button className="btn-gloss" onClick={() => m.mutate()} disabled={text.trim().length < 20 || m.isPending}>{parentId ? "Send reply" : "Make sense of this"}</Button>
      </div>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items?.length) return null;
  return <div><h3 className="text-sm font-medium mb-1">{title}</h3><ul className="space-y-1 text-sm text-ink-2 list-disc pl-5">{items.map((x, i) => <li key={i}>{x}</li>)}</ul></div>;
}

function DumpCard({ d, startOpen, onCard }: { d: any; startOpen: boolean; onCard: (id: string) => void }) {
  const [open, setOpen] = useState(startOpen);
  const [raw, setRaw] = useState(false);
  const [reply, setReply] = useState(false);
  const r = d.result;
  return (
    <section className="surface p-4 md:p-5">
      <button className="flex items-start gap-2 w-full text-left rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? <ChevronDown size={16} className="text-ink-3 mt-1 shrink-0" aria-hidden="true" /> : <ChevronRight size={16} className="text-ink-3 mt-1 shrink-0" aria-hidden="true" />}
        <span className="min-w-0 flex-1">
          <span className="text-xs text-ink-3 flex items-center gap-1.5">{d.parent_id && <><CornerDownRight size={12} aria-hidden="true" />Follow-up · </>}{fmtDate(d.created_at)}{r && ` · ${r.cards.length} card${r.cards.length === 1 ? "" : "s"}`}</span>
          {!open && <span className="block text-sm line-clamp-2 mt-0.5">{r?.summary ?? d.text}</span>}
        </span>
      </button>
      {open && (
        <div className="mt-2 space-y-4">
          {!r && d.status !== "failed" && <p className="text-sm text-ink-2 flex items-center gap-2"><Loader2 size={14} className="animate-spin" aria-hidden="true" />{d.status === "running" ? "Being worked through now." : "Waiting for the next hourly run."}</p>}
          {d.status === "failed" && <p className="text-sm text-no break-words">That run failed: {d.error}. Your text is safe below; paste it in again to retry.</p>}
          {r && (
            <>
              <p className="display text-lg leading-snug">{r.summary}</p>
              {r.threads.length > 0 && <div><h3 className="text-sm font-medium mb-1">What's in there</h3><ul className="space-y-2 text-sm">{r.threads.map((t: any, i: number) => <li key={i}><span className="font-medium">{t.title}.</span> <span className="text-ink-2">{t.note}</span></li>)}</ul></div>}
              {r.cards.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2"><h3 className="text-sm font-medium">Cards it made</h3><Link to={`/swipe/${encodeURIComponent(`l3:${SEEDED_PATH_ID}`)}`} className="text-xs text-me underline tap">Swipe them</Link></div>
                  <ul className="space-y-2">{r.cards.map((c: any) => <CardRow key={c.node_id} c={c} onCard={onCard} />)}</ul>
                </div>
              )}
              <List title="What it needs next" items={r.needed} />
              <List title="Questions for you" items={r.questions} />
              {reply ? <Composer parentId={d.id} onDone={() => setReply(false)} placeholder="Answer the questions, correct what it got wrong, or add more." /> : <Button variant="secondary" size="sm" onClick={() => setReply(true)}>{r.questions.length ? "Answer or add more" : "Add more"}</Button>}
            </>
          )}
          <div className="pt-3 border-t border-line">
            <button className="text-xs text-ink-3 underline tap" aria-expanded={raw || d.status === "failed"} onClick={() => setRaw((v) => !v)}>What you wrote</button>
            {(raw || d.status === "failed") && <p className="text-sm text-ink-2 whitespace-pre-wrap [overflow-wrap:anywhere] mt-2">{d.text}</p>}
          </div>
        </div>
      )}
    </section>
  );
}

function CardRow({ c, onCard }: { c: any; onCard: (id: string) => void }) {
  const inv = useInvalidate();
  const [show, setShow] = useState(false);
  // An idea needs your yes on its card, so saving one gives that yes. The button says so.
  const save = useMutation({
    mutationFn: async () => { await api("/swipes", { method: "POST", json: { node_id: c.node_id, direction: "yes" } }); return api<any>("/ideas", { method: "POST", json: { node_id: c.node_id, title: c.idea.title.slice(0, 200), body: c.idea.body } }); },
    onSuccess: () => inv("ideas", "decks", "matches", "opportunities", "node"),
  });
  return (
    <li className="rounded-xl border border-line bg-paper/60 p-3">
      <button onClick={() => onCard(c.node_id)} className="text-left w-full rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me"><span className="block text-sm font-medium leading-snug">{c.title}</span><span className="block text-xs text-ink-3 line-clamp-2 mt-0.5">{c.who}</span></button>
      {c.idea && (
        <div className="mt-2 pt-2 border-t border-line text-sm">
          <button className="text-xs text-me underline tap" aria-expanded={show} onClick={() => setShow((v) => !v)}>Your idea, written up: {c.idea.title}</button>
          {show && (
            <div className="mt-1.5">
              <p className="text-ink-2 whitespace-pre-wrap">{c.idea.body}</p>
              <div className="mt-2">{save.data ? <Link to={`/ideas/${save.data.id}`} className="text-sm text-me inline-flex items-center gap-1"><Check size={14} aria-hidden="true" />Saved. Open the draft</Link> : <Button size="sm" variant="secondary" onClick={() => save.mutate()} disabled={save.isPending}>Say yes and save as a draft</Button>}</div>
              {save.isError && <p className="text-xs text-no mt-1" role="alert">{(save.error as Error).message}</p>}
            </div>
          )}
        </div>
      )}
    </li>
  );
}
