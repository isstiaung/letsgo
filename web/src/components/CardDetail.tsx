import { useEffect, useRef, useState } from "react";
import { Check, X as XIcon, Star, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSwipe } from "@/lib/hooks";
import type { SwipeDirection } from "@letsgo/shared";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useMe, useNode } from "@/lib/hooks";
import { CardBody } from "@/components/SwipeDeck";
import { FounderDots } from "@/components/FounderDots";
import { Badge } from "@/components/ui/badge";
import { NewIdeaDialog, statusTone } from "@/pages/Ideas";
import { cn } from "@/lib/utils";

/**
 * Any card, opened from anywhere: the full card content, both founders' swipes and notes,
 * and for opportunity cards the ideas written on it.
 */
export function CardDetail({ nodeId, onClose, returnFocusTo }: { nodeId: string | null; onClose: () => void; returnFocusTo?: HTMLElement | null }) {
  const q = useNode(nodeId);
  const me = useMe();
  const d = q.data;
  const kindLabel = d ? (d.kind === "industry" ? "Industry" : d.kind === "subsector" ? "Sub-sector" : d.kind === "customer" ? "Customer type" : "Opportunity") : "Card";
  return (
    <D.Root open={!!nodeId} onOpenChange={(o) => { if (!o) onClose(); }}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]" />
        <D.Content className="fixed z-50 left-1/2 -translate-x-1/2 bottom-0 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 w-full sm:max-w-lg bg-card rounded-t-2xl sm:rounded-2xl border border-line shadow-xl max-h-[92vh] flex flex-col" aria-describedby={undefined}
          onCloseAutoFocus={(e) => { if (returnFocusTo) { e.preventDefault(); returnFocusTo.focus(); } }}>
          <div className="flex items-center justify-end px-5 pt-3">
            <D.Title className="sr-only">{kindLabel}{d ? `: ${d.label}` : ""}</D.Title>
            <D.Close className="rounded-full p-1 text-ink-3 hover:text-ink focus-visible:ring-2 focus-visible:ring-me" aria-label="Close"><X size={18} /></D.Close>
          </div>
          <div className="px-5 pb-5 overflow-y-auto">
            {q.isLoading && <p className="text-sm text-ink-3 py-6">Loading…</p>}
            {q.isError && <p className="text-sm text-no py-6">{(q.error as Error).message}</p>}
            {d && (
              <>
                <div className="h-[48vh] min-h-[220px] flex flex-col overflow-hidden"><CardBody card={d} compact /></div>
                <div className="mt-4 pt-4 border-t border-line">
                  <div className="flex items-center gap-2 text-sm">
                    <FounderDots mine={d.mine?.direction ?? null} theirs={d.theirs?.direction ?? null} size="md" />
                    <span className="text-ink-2">{d.matched ? "You both said yes." : d.mine && d.theirs ? "Not a match." : d.mine ? `Waiting for ${me.data?.other?.name ?? "your cofounder"}.` : d.theirs_swiped ? `${me.data?.other?.name ?? "Your cofounder"} has swiped this. Theirs shows once you do.` : "Neither of you has swiped this yet."}</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-sm">
                    <SwipeLine name={me.data?.me.name ?? "You"} color="bg-me" s={d.mine} />
                    {me.data?.other && <SwipeLine name={me.data.other.name} color="bg-them" s={d.theirs} hidden={!d.mine} />}
                  </ul>
                  {d.kind !== "path" && <ChangeAnswer nodeId={d.id} current={d.mine} />}
                  {d.kind === "opportunity" && d.standing && <MoreLikeThis key={d.id} nodeId={d.id} other={me.data?.other?.name ?? "your cofounder"} />}
                </div>
                {d.kind === "opportunity" && (
                  <div className="mt-4 pt-4 border-t border-line">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Ideas on this card</span>
                      {(d.standing === "match" || d.standing === "waiting") && <NewIdeaDialog nodeId={d.id} nodeLabel={d.label} />}
                    </div>
                    {d.ideas.length === 0 && <p className="text-xs text-ink-3">{d.standing === "match" ? "None yet. Either of you can write one." : d.standing === "waiting" ? `None yet. You can write one now; ${me.data?.other?.name ?? "your cofounder"} sees it once they answer this card.` : d.standing === "declined" ? `${me.data?.other?.name ?? "Your cofounder"} said no, so new ideas are closed here.` : "Say yes to this card to write an idea on it."}</p>}
                    <ul className="space-y-1">
                      {d.ideas.map((i: any) => (
                        <li key={i.id}><Link to={`/ideas/${i.id}`} className="flex items-center gap-2 text-sm text-me hover:underline" onClick={onClose}>{i.title}<Badge tone={statusTone[i.status]}>{i.status}</Badge></Link></li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

/** Ask the harness for a few cards that share whatever made this one appealing. */
function MoreLikeThis({ nodeId, other }: { nodeId: string; other: string }) {
  const m = useMutation({ mutationFn: () => api(`/nodes/${encodeURIComponent(nodeId)}/more`, { method: "POST" }) });
  return (
    <div className="mt-3">
      {m.isSuccess ? <p className="text-sm text-ink-2" role="status">Queued. Four to six new cards join this deck on the next hourly run.</p> : (
        <>
          <Button variant="secondary" size="sm" onClick={() => m.mutate()} disabled={m.isPending}><WandSparkles size={14} aria-hidden="true" /> More like this</Button>
          <p className="text-[11px] text-ink-3 mt-1">You get the new cards on the next run. {other} gets them after answering this card, so they can't tell you liked it.</p>
        </>
      )}
      {m.isError && <p className="text-xs text-no mt-1" role="alert">{(m.error as Error).message}</p>}
    </div>
  );
}

/** Change an earlier swipe (or make a first one) from the detail view. Same rules as the deck: it's your answer, blind, and re-evaluates matches. */
function ChangeAnswer({ nodeId, current }: { nodeId: string; current: { direction: string; note: string | null } | null }) {
  const swipe = useSwipe();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState(current?.note ?? "");
  useEffect(() => { setNote(current?.note ?? ""); setOpen(false); }, [nodeId, current?.direction, current?.note]);
  const fire = (d: SwipeDirection) => swipe.mutate({ node_id: nodeId, direction: d, note: note.trim() || null }, { onSuccess: () => setOpen(false) });
  return (
    <div className="mt-3">
      {!open ? (
        <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>{current ? "Change my answer" : "Answer this card"}</Button>
      ) : (
        <div className="rounded-xl border border-line bg-paper/60 p-3">
          <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note (optional). Why?" maxLength={500} className="field w-full text-sm px-3 py-2 min-h-[56px] resize-none bg-transparent mb-2" />
          <div className="flex items-center gap-2">
            <Button variant="no" size="sm" className="btn-gloss" onClick={() => fire("no")} disabled={swipe.isPending}><XIcon size={14} aria-hidden="true" /> No</Button>
            <Button variant="super" size="sm" className="btn-gloss" onClick={() => fire("super")} disabled={swipe.isPending}><Star size={14} aria-hidden="true" /> Super yes</Button>
            <Button variant="yes" size="sm" className="btn-gloss" onClick={() => fire("yes")} disabled={swipe.isPending}><Check size={14} aria-hidden="true" /> Yes</Button>
            <Button variant="ghost" size="sm" className="ml-auto" onClick={() => setOpen(false)}>Cancel</Button>
          </div>
          {swipe.isError && <p className="text-xs text-no mt-2" role="alert">{(swipe.error as Error).message}</p>}
          <p className="text-[11px] text-ink-3 mt-2">Changing a yes to a no on an industry or sub-sector hides everything under it until it matches again.</p>
        </div>
      )}
    </div>
  );
}

function SwipeLine({ name, color, s, hidden }: { name: string; color: string; s: { direction: string; note: string | null } | null; hidden?: boolean }) {
  const word = s?.direction === "super" ? "super yes" : s?.direction ?? "not yet";
  return (
    <li className="flex items-start gap-2">
      <span className={cn("h-2 w-2 rounded-full mt-1.5 shrink-0", color)} />
      <span><span className="font-medium">{name}</span>: {hidden ? <span className="text-ink-3">hidden until you swipe</span> : <>{word}{s?.note && <span className="text-ink-2"> — "{s.note}"</span>}</>}</span>
    </li>
  );
}

/** Small hook so any list can open the detail dialog with one line. */
export function useCardDetail() {
  const [id, setId] = useState<string | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const open = (nodeId: string) => { trigger.current = document.activeElement as HTMLElement | null; setId(nodeId); };
  return { open, dialog: <CardDetail nodeId={id} onClose={() => setId(null)} returnFocusTo={trigger.current} /> };
}
