import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useFaceoff, useInvalidate, useMe } from "@/lib/hooks";
import { api } from "@/lib/api";

/** Two analysed ideas at a time. Choosing between two is easier than scoring one, and it adds up to a ranking. */
export function Faceoff() {
  const q = useFaceoff();
  const me = useMe();
  const inv = useInvalidate();
  const d = q.data;
  const next = d?.next;
  const vote = useMutation({ mutationFn: (winner: string | null) => api("/faceoff", { method: "POST", json: { a: next.a.id, b: next.b.id, winner } }), onSuccess: () => inv("faceoff") });
  const busy = vote.isPending || q.isFetching;
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (!next || busy || (e.target as HTMLElement)?.closest?.("input,textarea,select")) return; if (e.key === "ArrowLeft") vote.mutate(next.a.id); if (e.key === "ArrowRight") vote.mutate(next.b.id); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });
  return (
    <Page title="Face-off" subtitle="If you could only build one of these, which would it be?" wide>
      {q.isLoading && <p className="text-sm text-ink-3">Loading…</p>}
      {d && d.total === 0 && <div className="surface p-5 text-sm"><p className="font-medium">You need two analysed ideas.</p><p className="text-ink-2 mt-1">Write an idea on a card you like and press Analyse. See <Link to="/ideas" className="text-me underline">Ideas</Link>.</p></div>}
      {next && (
        <>
          <div className="grid md:grid-cols-2 gap-3">
            {[next.a, next.b].map((i: any) => (
              <div key={i.id} className="surface p-5 flex flex-col min-w-0">
                <h2 className="display text-lg font-semibold leading-snug [overflow-wrap:anywhere]">{i.title}</h2>
                <p className="text-sm text-ink-2 mt-2 line-clamp-4 flex-1">{i.verdict ?? i.body}</p>
                <Link to={`/ideas/${i.id}`} className="text-xs text-me underline tap mt-3 self-start">Read the report</Link>
                <Button size="lg" className="btn-gloss w-full mt-4" onClick={() => vote.mutate(i.id)} disabled={busy} aria-label={`Pick ${i.title}`}>This one</Button>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-3 text-sm"><span className="text-ink-3 tabular-nums">{d.done} of {d.total} pairs</span><Button variant="ghost" size="sm" onClick={() => vote.mutate(null)} disabled={busy}>Too close to call</Button></div>
        </>
      )}
      {vote.isError && <p className="text-sm text-no mt-2" role="alert">{(vote.error as Error).message}</p>}
      {d && d.total > 0 && !next && <p className="surface p-4 text-sm">You've judged every pair. New ones appear when another idea gets a report.</p>}
      {d?.ranking.length > 0 && (
        <section className="mt-8">
          <h2 className="display text-base font-semibold">Ranking so far</h2>
          <p className="text-xs text-ink-3 mb-2">{d.agree ? `Your picks, plus ${me.data?.other?.name ?? "your cofounder"}'s on pairs you've both judged. You agreed on ${d.agree.same} of ${d.agree.of}.` : `Your picks only. ${me.data?.other?.name ?? "Your cofounder"}'s count once you've judged the same pairs.`}</p>
          <ol className="space-y-2">{d.ranking.map((r: any, i: number) => <li key={r.id}><Link to={`/ideas/${r.id}`} className="surface p-3 flex items-center gap-3 hover:border-ink-3"><span className="display text-lg font-semibold text-ink-3 w-6 tabular-nums">{i + 1}</span><span className="text-sm font-medium flex-1 min-w-0 [overflow-wrap:anywhere]">{r.title}</span><span className="text-xs text-ink-3 tabular-nums whitespace-nowrap">you {r.won}/{r.played}</span></Link></li>)}</ol>
        </section>
      )}
    </Page>
  );
}
