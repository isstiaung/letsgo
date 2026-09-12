import { useState } from "react";
import { Link } from "react-router-dom";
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
export function CardDetail({ nodeId, onClose }: { nodeId: string | null; onClose: () => void }) {
  const q = useNode(nodeId);
  const me = useMe();
  const d = q.data;
  return (
    <D.Root open={!!nodeId} onOpenChange={(o) => { if (!o) onClose(); }}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]" />
        <D.Content className="fixed z-50 left-1/2 -translate-x-1/2 bottom-0 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 w-full sm:max-w-lg bg-card rounded-t-2xl sm:rounded-2xl border border-line shadow-xl max-h-[92vh] flex flex-col" aria-describedby={undefined}>
          <div className="flex items-center justify-between px-5 pt-4">
            <D.Title className="text-xs text-ink-2">Card details</D.Title>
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
                </div>
                {d.kind === "opportunity" && (
                  <div className="mt-4 pt-4 border-t border-line">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Ideas on this card</span>
                      {d.matched && <NewIdeaDialog nodeId={d.id} nodeLabel={d.label} />}
                    </div>
                    {d.ideas.length === 0 && <p className="text-xs text-ink-3">{d.matched ? "None yet. Either of you can write one." : "Ideas unlock when you both say yes."}</p>}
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
  return { open: setId, dialog: <CardDetail nodeId={id} onClose={() => setId(null)} /> };
}
