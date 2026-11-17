import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import type { DeckSummary } from "@letsgo/shared";
import { Button } from "@/components/ui/button";
import { useDecks, useInvalidate, useMe } from "@/lib/hooks";
import { api } from "@/lib/api";

const LEVEL_NAME: Record<number, string> = { 1: "Industries", 2: "Sub-sectors", 3: "Opportunities" };
const left = (d: DeckSummary) => Math.max(0, d.total - d.mine_done);
const ready = (d: DeckSummary) => !!d.gate?.both_finished && (d.gate?.new_pairs ?? 0) > 0 && !d.gate?.pending_job;

/** Pick where to go after finishing `cur`: same industry first, then the same level, then any level with cards left. */
function nextDeck(all: DeckSummary[], cur: DeckSummary | undefined, deckId: string) {
  const open = all.filter((d) => d.id !== deckId && left(d) > 0);
  const level = cur?.level ?? 1;
  return (
    open.find((d) => d.level === level && cur?.industry_id && d.industry_id === cur.industry_id) ??
    open.find((d) => d.level === level) ??
    open.find((d) => d.level > level) ??
    open.sort((a, b) => a.level - b.level)[0]
  );
}

/** What the swipe screen shows once you've answered every card in a deck: where things stand and one obvious next step. */
export function DeckDone({ deckId }: { deckId: string }) {
  const decks = useDecks();
  const me = useMe();
  const inv = useInvalidate();
  const all = decks.data ?? [];
  const cur = all.find((d) => d.id === deckId);
  const next = nextDeck(all, cur, deckId);
  const otherName = me.data?.other?.name ?? "Your cofounder";
  const gen = useMutation({
    mutationFn: (id: string) => api(`/industries/${encodeURIComponent(id)}/generate`, { method: "POST" }),
    onSuccess: () => inv("decks", "health", "opportunities"),
  });

  const theirsDone = !!cur && cur.theirs_done >= cur.total;
  const status = !cur
    ? null
    : theirsDone
      ? cur.matched > 0
        ? `${otherName} has finished too. You both said yes to ${cur.matched} card${cur.matched === 1 ? "" : "s"} here.`
        : `${otherName} has finished too. No mutual yes in this deck.`
      : `${otherName} has done ${cur.theirs_done} of ${cur.total}.${cur.matched > 0 ? ` ${cur.matched} mutual yes so far.` : ""}`;

  // The single most useful thing to do next, in priority order.
  let primary: ReactNode = null;
  if (cur?.level === 2 && ready(cur)) {
    primary = gen.isSuccess ? (
      <p className="text-sm text-ink-2">Queued. The harness builds the opportunity decks on its next run, and you'll both get an Activity item.</p>
    ) : (
      <Button size="lg" className="btn-gloss w-full" onClick={() => gen.mutate(cur.industry_id!)} disabled={gen.isPending}>
        {gen.isPending ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Sparkles size={18} aria-hidden="true" />}
        Generate opportunity decks
      </Button>
    );
  } else if (cur?.level === 3 && cur.matched > 0) {
    primary = (
      <Button asChild size="lg" className="btn-gloss w-full">
        <Link to="/opportunities">Write an idea on a match <ArrowRight size={18} aria-hidden="true" /></Link>
      </Button>
    );
  }
  const nextLink = next && (
    <Button asChild size="lg" variant={primary ? "secondary" : "default"} className={primary ? "w-full" : "btn-gloss w-full"}>
      {/* A full page load on purpose: it can't be swallowed by in-app routing state, and it picks up the latest app version. */}
      <a href={`/swipe/${encodeURIComponent(next.id)}`} className="min-w-0">
        <span className="truncate">Next: {next.title}</span>
        <span className="shrink-0 opacity-70 tabular-nums">· {left(next)}</span>
        <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
      </a>
    </Button>
  );

  return (
    <div className="surface absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-6 sm:p-8">
      <div className="h-12 w-12 rounded-full bg-yes/15 text-yes flex items-center justify-center mb-4"><Check size={24} aria-hidden="true" /></div>
      <h2 className="display text-2xl font-semibold">Deck finished</h2>
      {status && <p className="text-sm text-ink-2 mt-2 max-w-xs">{status}</p>}
      {cur?.level === 2 && cur.gate?.pending_job && <p className="text-sm text-ink-2 mt-2 max-w-xs">Its opportunity decks are being generated.</p>}
      {cur?.level === 2 && !theirsDone && <p className="text-xs text-ink-3 mt-1 max-w-xs">Opportunity decks unlock once you've both finished.</p>}
      {gen.isError && <p className="text-sm text-no mt-2">{(gen.error as Error).message}</p>}

      <div className="w-full max-w-xs mt-6 space-y-2">
        {primary}
        {nextLink}
        {!next && !primary && (
          <>
            <p className="text-sm text-ink-2 mb-2">That was your last deck. Nothing left to swipe for now.</p>
            <Button asChild size="lg" className="btn-gloss w-full"><Link to="/matches">See your matches <ArrowRight size={18} aria-hidden="true" /></Link></Button>
          </>
        )}
        <div className="flex justify-center gap-4 pt-2 text-sm">
          <Link to={`/?level=${cur?.level ?? 1}`} className="text-ink-2 underline underline-offset-4 tap">All {LEVEL_NAME[cur?.level ?? 1].toLowerCase()}</Link>
          {(next || primary) && <Link to="/matches" className="text-ink-2 underline underline-offset-4 tap">Matches</Link>}
        </div>
      </div>
    </div>
  );
}
