import { Link } from "react-router-dom";
import { ChevronRight, Sparkles, Loader2 } from "lucide-react";
import type { DeckSummary } from "@letsgo/shared";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AddCardDialog } from "@/components/AddCardDialog";

export function DeckCard({ d, onGenerate, generating }: { d: DeckSummary; onGenerate?: (industryId: string) => void; generating?: boolean }) {
  const mineDone = d.total > 0 && d.mine_done >= d.total;
  const tone = d.level === 1 ? "bg-l1" : d.level === 2 ? "bg-l2" : "bg-l3";
  const g = d.gate;
  const showButton = d.level === 2 && g && g.both_finished && g.new_pairs > 0 && !g.pending_job;
  return (
    <div className="surface p-4">
      <Link to={`/swipe/${encodeURIComponent(d.id)}`} className="flex items-center gap-3">
        <span className={cn("h-2.5 w-2.5 rounded-full shrink-0", tone)} />
        <div className="min-w-0 flex-1">
          <div className="font-medium truncate">{d.title}</div>
          {d.subtitle && <div className="text-xs text-ink-3 truncate">{d.subtitle}</div>}
          <div className="mt-2 flex items-center gap-3 text-xs text-ink-2">
            <Bar label="you" done={d.mine_done} total={d.total} color="var(--color-me)" />
            <Bar label="them" done={d.theirs_done} total={d.total} color="var(--color-them)" />
            <span className="ml-auto whitespace-nowrap">{d.matched} matched</span>
          </div>
        </div>
        {!mineDone && <ChevronRight className="text-ink-3 shrink-0" size={18} />}
      </Link>
      {d.level === 2 && g && (
        <div className="mt-3 pt-3 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-ink-2">
          <span>
            {g.pending_job ? "Opportunity decks are being generated. Next harness run." :
             !g.both_finished ? "Opportunity decks unlock when you both finish this deck." :
             g.new_pairs > 0 ? `${g.new_pairs} new matched path${g.new_pairs === 1 ? "" : "s"} ready for opportunity cards.` :
             g.generated_pairs > 0 ? `${g.generated_pairs} path${g.generated_pairs === 1 ? "" : "s"} generated.` : "No matched paths yet."}
          </span>
          <span className="flex items-center gap-2 shrink-0 flex-wrap">
            <AddCardDialog kind="subsector" industryId={d.industry_id!} industryLabel={d.title} />
            {showButton && (
              <Button size="sm" className="btn-gloss" onClick={() => onGenerate?.(d.industry_id!)} disabled={generating}>
                {generating ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <Sparkles size={14} aria-hidden="true" />} Generate decks
              </Button>
            )}
          </span>
        </div>
      )}
    </div>
  );
}
function Bar({ label, done, total, color }: { label: string; done: number; total: number; color: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="h-1.5 w-16 rounded-full bg-line overflow-hidden"><span className="block h-full" style={{ width: `${total ? (done / total) * 100 : 0}%`, background: color }} /></span>
      <span className="tabular-nums">{done}/{total}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
