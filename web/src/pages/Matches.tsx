import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, Lightbulb } from "lucide-react";
import type { MatchNode } from "@letsgo/shared";
import { CUSTOMER_TYPE_LABEL } from "@letsgo/shared";
import { Page } from "@/components/Layout";
import { FounderDots } from "@/components/FounderDots";
import { useMatches, useMe } from "@/lib/hooks";
import { NewIdeaDialog } from "@/pages/Ideas";
import { DotsLegend } from "@/components/Legend";
import { useCardDetail } from "@/components/CardDetail";
import { AddCardDialog } from "@/components/AddCardDialog";
import { createContext, useContext } from "react";

const DetailCtx = createContext<(id: string) => void>(() => {});

export function Matches() {
  const q = useMatches();
  const me = useMe();
  const [tab, setTab] = useState<"matches" | "disagreements">("matches");
  const tree = q.data?.tree ?? [];
  const seeded = q.data?.seeded ?? [];
  const dis = q.data?.disagreements ?? [];
  const detail = useCardDetail();
  return (
    <DetailCtx.Provider value={detail.open}>
    <Page title="Matches" subtitle="Everything you both said yes to, top to bottom. Tap any card for its full text and both your notes." wide>
      <DotsLegend levels />
      <div className="flex gap-2 mb-4">
        <button className="chip" data-on={tab === "matches"} aria-pressed={tab === "matches"} onClick={() => setTab("matches")}>Matches</button>
        <button className="chip" data-on={tab === "disagreements"} aria-pressed={tab === "disagreements"} onClick={() => setTab("disagreements")}>Disagreements {dis.length > 0 && `· ${dis.length}`}</button>
      </div>
      {q.isLoading && <p className="text-sm text-ink-3">Loading…</p>}
      {tab === "matches" && (tree.length === 0 && seeded.length === 0 ? <p className="text-sm text-ink-3">No mutual matches yet. Both of you need to say yes to the same industry.</p> : (
        <div className="space-y-3">
          {tree.map((n) => <IndustryBlock key={n.id} n={n} />)}
          {seeded.length > 0 && (
            <section className="surface p-4" aria-labelledby="seeded-matches">
              <h2 id="seeded-matches" className="display font-semibold mb-1">Seeded ideas</h2>
              <p className="text-xs text-ink-3 mb-2">Brought in by either of you, outside the industry decks. {seeded.length} matched card{seeded.length === 1 ? "" : "s"}.</p>
              <div className="space-y-1">{seeded.map((o) => <OpportunityRow key={o.id} o={o} />)}</div>
            </section>
          )}
        </div>
      ))}
      {tab === "disagreements" && (
        dis.length === 0 ? <p className="text-sm text-ink-3">No one-sided swipes yet.</p> : (
          <div className="space-y-2">
            <p className="text-xs text-ink-3 mb-2">One of you said yes, the other no. Worth a conversation.</p>
            {dis.map((n) => (
              <button key={n.id} onClick={() => detail.open(n.id)} className="surface p-3 flex items-start gap-3 w-full text-left hover:border-ink-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me">
                <FounderDots mine={n.mine} theirs={n.theirs} className="mt-1.5" />
                <div className="min-w-0">
                  <div className="font-medium">{n.label}</div>
                  <div className="text-xs text-ink-3">{n.kind}{n.industry_id && n.kind !== "industry" ? ` · ${n.industry_id.replace("ind:", "")}` : ""}</div>
                  {(n.mine_note || n.theirs_note) && (
                    <div className="mt-1.5 text-xs space-y-0.5">
                      {n.mine_note && <div><span className="text-me">{me.data?.me.name}:</span> {n.mine_note}</div>}
                      {n.theirs_note && <div><span className="text-[#8a5f00] dark:text-them">{me.data?.other?.name}:</span> {n.theirs_note}</div>}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        )
      )}
      {detail.dialog}
    </Page>
    </DetailCtx.Provider>
  );
}

function IndustryBlock({ n }: { n: MatchNode }) {
  const [open, setOpen] = useState(true);
  const subs = n.children.filter((c) => c.kind === "subsector");
  const custs = n.children.filter((c) => c.kind === "customer");
  return (
    <div className="surface p-4">
      <button className="flex items-center gap-2 w-full text-left" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? <ChevronDown size={16} className="text-ink-3" aria-hidden="true" /> : <ChevronRight size={16} className="text-ink-3" aria-hidden="true" />}
        <span className="h-2.5 w-2.5 rounded-full bg-l1" aria-hidden="true" />
        <span className="display text-lg font-semibold">{n.label}</span>
        <FounderDots mine={n.mine} theirs={n.theirs} className="ml-auto" />
      </button>
      {open && (
        <div className="mt-3 md:grid md:grid-cols-[minmax(0,1fr)_220px] md:gap-6">
          <div className="space-y-2">
            {subs.length === 0 && <p className="text-xs text-ink-3">No sub-sectors matched yet.</p>}
            {subs.map((s) => <SubsectorRow key={s.id} s={s} />)}
          </div>
          <div className="mt-4 md:mt-0">
            <div className="text-xs text-ink-3 mb-1">Customer types you both liked</div>
            {custs.length === 0 ? <p className="text-xs text-ink-3">None yet.</p> : <div className="flex flex-wrap gap-1.5">{custs.map((c) => <span key={c.id} className="rounded-full border border-line bg-paper px-2 py-0.5 text-xs">{c.label}</span>)}</div>}
            <div className="mt-3"><AddCardDialog kind="subsector" industryId={n.id} industryLabel={n.label} /></div>
          </div>
        </div>
      )}
    </div>
  );
}

function SubsectorRow({ s }: { s: MatchNode }) {
  const paths = s.children.filter((c) => c.kind === "path");
  const [open, setOpen] = useState(paths.length > 0);
  useEffect(() => { if (paths.length > 0) setOpen(true); }, [paths.length]);
  return (
    <div className="rounded-xl border border-line bg-paper/60 p-3">
      <button className="flex items-center gap-2 w-full text-left min-h-[40px]" aria-expanded={open} onClick={() => setOpen((v) => !v)} disabled={paths.length === 0}>
        {paths.length > 0 ? (open ? <ChevronDown size={14} className="text-ink-3" /> : <ChevronRight size={14} className="text-ink-3" />) : <span className="w-3.5" />}
        <span className="h-2 w-2 rounded-full bg-l2" />
        <span className="font-medium text-sm">{s.label}</span>
        <FounderDots mine={s.mine} theirs={s.theirs} className="ml-auto" />
      </button>
      {(s.mine_note || s.theirs_note) && <div className="text-xs text-ink-3 mt-1 pl-4">{[s.mine_note, s.theirs_note].filter(Boolean).join(" · ")}</div>}
      {open && paths.length > 0 && (
        <div className="mt-2 space-y-2 pl-1">
          {paths.map((p) => (
            <div key={p.id}>
              <div className="text-xs text-ink-2 mb-1">{CUSTOMER_TYPE_LABEL[String(p.meta.customer_type)] ?? p.label} · {p.children.length} matched card{p.children.length === 1 ? "" : "s"}</div>
              <div className="space-y-1">
                {p.children.length === 0 && <div className="text-xs text-ink-3">No mutual yes on this deck yet.</div>}
                {p.children.map((o) => <OpportunityRow key={o.id} o={o} />)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function OpportunityRow({ o }: { o: MatchNode }) {
  const open = useContext(DetailCtx);
  return (
    <div className="rounded-lg bg-card border border-line px-3 py-2">
      <button onClick={() => open(o.id)} className="flex items-start gap-2 w-full text-left rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me" aria-label={`${o.label}. Open details`}>
        <span className="h-2 w-2 rounded-full bg-l3 shrink-0 mt-1.5" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-medium leading-snug">{o.label}</div>
          <div className="text-xs text-ink-3 line-clamp-2">{String(o.meta.who ?? "")}</div>
        </div>
      </button>
      <div className="flex items-center gap-2 mt-2 pl-4">
        <FounderDots mine={o.mine} theirs={o.theirs} />
        {(o.mine_note || o.theirs_note) && <span className="text-[11px] text-ink-3 truncate">{[o.mine_note, o.theirs_note].filter(Boolean).join(" · ")}</span>}
        <span className="ml-auto flex items-center gap-2">
          {o.idea_count > 0 && <Link to={`/ideas?node=${encodeURIComponent(o.id)}`} className="text-xs text-me flex items-center gap-1 whitespace-nowrap tap"><Lightbulb size={12} /> {o.idea_count} idea{o.idea_count === 1 ? "" : "s"}</Link>}
          <NewIdeaDialog nodeId={o.id} nodeLabel={o.label} />
        </span>
      </div>
    </div>
  );
}
