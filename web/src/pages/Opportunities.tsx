import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Lightbulb, Loader2 } from "lucide-react";
import { ANY_BUYER, CUSTOMER_TYPE_LABEL, CUSTOMER_TYPES, MARKETS } from "@letsgo/shared";
import { Page } from "@/components/Layout";
import { DotsLegend } from "@/components/Legend";
import { FounderDots } from "@/components/FounderDots";
import { useCardDetail } from "@/components/CardDetail";
import { useOpportunities, useSeeds } from "@/lib/hooks";
import { SeedIdeaDialog } from "@/components/SeedIdeaDialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * Level 3 home. Every generated opportunity card, grouped by industry and path, with both founders'
 * swipes. Tap a card for the full text, notes, and the ideas on it.
 */
export function Opportunities() {
  const q = useOpportunities();
  const seeds = useSeeds();
  const detail = useCardDetail();
  const [industry, setIndustry] = useState<string>("all");
  const [customer, setCustomer] = useState<string>("all");
  const [show, setShow] = useState<"all" | "matched" | "mine">("all");
  const [market, setMarket] = useState<string>("all");
  const industries: any[] = q.data?.industries ?? [];
  const visible = useMemo(() =>
    industries
      .filter((i) => industry === "all" || i.id === industry)
      .map((i) => ({ ...i, paths: i.paths.filter((p: any) => customer === "all" || p.customer_type === customer).map((p: any) => ({ ...p, cards: p.cards.filter((c: any) => (show === "all" || (show === "matched" ? c.matched : c.standing === "match" || c.standing === "waiting")) && (market === "all" || (c.meta?.market ?? "untagged") === market)) })) })),
  [industries, industry, customer, show, market]);
  // Markets present on the cards, in the fixed order, with counts; older cards may not have one yet.
  const marketCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const i of industries) for (const p of i.paths) for (const c of p.cards) { const k = c.meta?.market ?? "untagged"; m.set(k, (m.get(k) ?? 0) + 1); }
    return [...MARKETS.map((x) => ({ id: x.id as string, label: x.label as string })), { id: "untagged", label: "Not tagged yet" }].filter((x) => m.has(x.id)).map((x) => ({ ...x, n: m.get(x.id)! }));
  }, [industries]);
  const totals = industries.reduce((a, i) => { for (const p of i.paths) { a.cards += p.total; a.matched += p.matched; a.mine += p.cards.filter((c: any) => c.standing === "match" || c.standing === "waiting").length; } return a; }, { cards: 0, matched: 0, mine: 0 });

  return (
    <Page title="Opportunities" subtitle="Concrete problems, generated for every path you both liked, plus ideas either of you seeded directly. Swipe them from the Swipe tab; browse them here." wide actions={<SeedIdeaDialog />}>
      <DotsLegend />
      {(seeds.data?.length ?? 0) > 0 && (
        <div className="surface p-3 mb-4 text-sm">
          <div className="font-medium mb-1">Seeded, waiting for the harness</div>
          <ul className="space-y-1">{seeds.data!.map((s: any) => <li key={s.id} className="flex items-center gap-2"><Badge tone={s.status === "failed" ? "no" : "warn"}>{s.status}</Badge><span className="truncate">{s.title}</span><span className="text-xs text-ink-3 ml-auto">by {s.by}</span>{s.error && <span className="text-xs text-no">{s.error}</span>}</li>)}</ul>
        </div>
      )}
      {q.isLoading && <p className="text-sm text-ink-3">Loading…</p>}
      {!q.isLoading && industries.length === 0 && (seeds.data?.length ?? 0) === 0 && (
        <div className="surface p-5 text-sm">
          <p className="font-medium">No opportunity decks yet.</p>
          <p className="text-ink-2 mt-1">They're generated per industry once you've both finished that industry's sub-sector deck and one of you presses "Generate decks" on the <Link to="/" className="text-me underline">Swipe</Link> tab. The next hourly harness run writes them.</p>
        </div>
      )}
      {industries.length > 0 && (
        <>
          <div className="flex flex-wrap gap-2 mb-2" role="group" aria-label="Filter by industry">
            <button className="chip" data-on={industry === "all"} aria-pressed={industry === "all"} onClick={() => setIndustry("all")}>All industries</button>
            {industries.map((i) => <button key={i.id} className="chip" data-on={industry === i.id} aria-pressed={industry === i.id} onClick={() => setIndustry(i.id)}>{i.label}</button>)}
          </div>
          {marketCounts.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-2" role="group" aria-label="Filter by market">
              <button className="chip" data-on={market === "all"} aria-pressed={market === "all"} onClick={() => setMarket("all")}>All markets</button>
              {marketCounts.map((m) => <button key={m.id} className="chip" data-on={market === m.id} aria-pressed={market === m.id} onClick={() => setMarket(m.id)}>{m.label} · {m.n}</button>)}
            </div>
          )}
          <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter by customer type and match">
            <button className="chip" data-on={customer === "all"} aria-pressed={customer === "all"} onClick={() => setCustomer("all")}>All customer types</button>
            {[...CUSTOMER_TYPES, { id: ANY_BUYER, label: CUSTOMER_TYPE_LABEL[ANY_BUYER] }].filter((ct) => industries.some((i) => i.paths.some((p: any) => p.customer_type === ct.id))).map((ct) => (
              <button key={ct.id} className="chip" data-on={customer === ct.id} aria-pressed={customer === ct.id} onClick={() => setCustomer(ct.id)}>{ct.label}</button>
            ))}
            <span className="w-px h-6 bg-line mx-1 hidden sm:block" />
            <button className="chip" data-on={show === "mine"} aria-pressed={show === "mine"} onClick={() => setShow((v) => (v === "mine" ? "all" : "mine"))}>Ready for my ideas · {totals.mine}</button>
            <button className="chip" data-on={show === "matched"} aria-pressed={show === "matched"} onClick={() => setShow((v) => (v === "matched" ? "all" : "matched"))}>Matched only · {totals.matched} of {totals.cards}</button>
          </div>
          <div className="space-y-4">
            {visible.map((i) => (
              <section key={i.id} className="surface p-4" aria-labelledby={`ind-${i.id}`}>
                <h2 id={`ind-${i.id}`} className="display text-lg font-semibold flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-l1" aria-hidden="true" />{i.label}
                  {i.pending_job && <span className="text-xs font-normal text-ink-2 flex items-center gap-1"><Loader2 size={12} className="animate-spin" aria-hidden="true" /> decks generating, next harness run</span>}
                </h2>
                {i.paths.length === 0 && <p className="text-xs text-ink-3 mt-2">Nothing matches these filters.</p>}
                <div className="mt-3 space-y-4">
                  {i.paths.map((p: any) => (
                    <div key={p.id}>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm mb-2">
                        <span className="font-medium flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-l2" aria-hidden="true" />{p.subsector_label} × {p.customer_label}</span>
                        <span className="text-xs text-ink-2">{p.matched} matched · you {p.mine_done}/{p.total} · they {p.theirs_done}/{p.total}</span>
                        {p.unlocked && p.mine_done < p.total && <Link to={`/swipe/${encodeURIComponent(p.deck_id)}`} className="text-xs text-me underline tap">Swipe the rest</Link>}
                        {!p.unlocked && <span className="text-xs text-ink-3">no longer unlocked, a swipe above changed</span>}
                      </div>
                      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {p.cards.map((c: any) => (
                          <li key={c.id}>
                            <button onClick={() => detail.open(c.id)} className={cn("w-full text-left rounded-xl border bg-card p-3 hover:border-ink-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me transition-colors", c.matched ? "border-l3/50" : "border-line")} aria-label={`${c.label}. ${c.matched ? "Matched." : ""} Open details`}>
                              <div className="flex items-start gap-2">
                                <span className="h-2 w-2 rounded-full bg-l3 shrink-0 mt-1.5" aria-hidden="true" />
                                <div className="min-w-0 flex-1">
                                  <div className="text-sm font-medium leading-snug">{c.label}</div>
                                  <div className="text-xs text-ink-3 line-clamp-2 mt-0.5">{String(c.meta.who ?? "")}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 mt-2 pl-4">
                                <FounderDots mine={c.mine} theirs={c.theirs} />
                                {c.matched && <span className="text-[11px] text-l3 font-medium">match</span>}
                                {c.idea_count > 0 && <span className="ml-auto text-[11px] text-me flex items-center gap-1"><Lightbulb size={11} aria-hidden="true" /> {c.idea_count} idea{c.idea_count === 1 ? "" : "s"}</span>}
                              </div>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </>
      )}
      {detail.dialog}
    </Page>
  );
}
