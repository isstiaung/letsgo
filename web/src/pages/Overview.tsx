import { Link, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Brain, Lightbulb } from "lucide-react";
import { Page } from "@/components/Layout";
import { DeckCard } from "@/components/DeckCard";
import { useDecks, useIdeas, useInvalidate, useMe, useWaitingIdeas } from "@/lib/hooks";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DotsLegend } from "@/components/Legend";
import { AddCardDialog } from "@/components/AddCardDialog";
import { SeedIdeaDialog } from "@/components/SeedIdeaDialog";
import { QUICK_DECK_ID, QUICK_DECK_SIZE, type DeckSummary } from "@letsgo/shared";
import { cn } from "@/lib/utils";

type Level = 1 | 2 | 3;
const LEVELS: { level: Level; label: string; hint: string }[] = [
  { level: 1, label: "Industries", hint: "Which industries you'd work in" },
  { level: 2, label: "Sub-sectors", hint: "Inside the industries you both liked" },
  { level: 3, label: "Opportunities", hint: "Concrete problems generated for paths you both liked" },
];

export function Overview() {
  const me = useMe();
  const decks = useDecks();
  const waiting = useWaitingIdeas().data?.count ?? 0;
  const ideas = useIdeas();
  const inv = useInvalidate();
  const gen = useMutation({ mutationFn: (id: string) => api(`/industries/${encodeURIComponent(id)}/generate`, { method: "POST" }), onSuccess: () => inv("decks", "health", "opportunities") });

  const all = decks.data ?? [];
  const [params, setParams] = useSearchParams();
  const left = (lv: Level) => all.filter((d) => d.level === lv).reduce((a, d) => a + Math.max(0, d.total - d.mine_done), 0);
  const readyToGenerate = all.filter((d) => d.level === 2 && d.gate?.both_finished && (d.gate?.new_pairs ?? 0) > 0 && !d.gate?.pending_job).length;
  const has = (lv: Level) => all.some((d) => d.level === lv);
  // Default to the top-most level that still has cards for me; otherwise the deepest level that exists.
  const fallback: Level = ([1, 2, 3] as Level[]).find((lv) => left(lv) > 0) ?? (has(3) ? 3 : has(2) ? 2 : 1);
  const asked = Number(params.get("level"));
  const level: Level = asked === 1 || asked === 2 || asked === 3 ? (asked as Level) : fallback;
  const pick = (lv: Level) => setParams((p) => { p.set("level", String(lv)); return p; }, { replace: true });
  const atLevel = all.filter((d) => d.level === level);
  const next = atLevel.find((d) => d.mine_done < d.total);
  // A big pile of opportunity cards opens as a short round instead of one long deck after another.
  const quick = level === 3 && left(3) > QUICK_DECK_SIZE;
  const byStatus = (s: string) => (ideas.data ?? []).filter((i) => i.status === s).length;
  // Opportunity decks grouped by industry, unfinished first.
  const l3Groups = level === 3
    ? Object.entries(atLevel.reduce<Record<string, DeckSummary[]>>((g, d) => { (g[d.subtitle ?? "Other"] ??= []).push(d); return g; }, {}))
        .map(([ind, ds]) => [ind, [...ds].sort((a, b) => Number(a.mine_done >= a.total) - Number(b.mine_done >= b.total))] as const)
        .sort((a, b) => Number(a[1].every((d) => d.mine_done >= d.total)) - Number(b[1].every((d) => d.mine_done >= d.total)) || a[0].localeCompare(b[0]))
    : [];
  const l2Sorted = level === 2
    ? [...atLevel].sort((a, b) => {
        const rank = (d: DeckSummary) => (d.gate?.both_finished && (d.gate?.new_pairs ?? 0) > 0 && !d.gate?.pending_job ? 0 : d.mine_done < d.total ? 1 : 2);
        return rank(a) - rank(b) || a.title.localeCompare(b.title);
      })
    : [];

  return (
    <Page title={me.data ? `Hey ${me.data.me.name}` : "letsgo"} subtitle={me.data?.other ? `You and ${me.data.other.name}, narrowing it down.` : "Waiting for your cofounder to sign in."}>
      {me.data && !me.data.profile_complete.mine && (
        <div className="surface p-4 mb-5 flex items-center justify-between gap-3">
          <div className="text-sm"><span className="font-medium">Fill in your founder profile first.</span><br /><span className="text-ink-2">Reports use it to judge founder fit.</span></div>
          <Button asChild size="sm"><Link to="/profile">Profile</Link></Button>
        </div>
      )}

      {waiting > 0 && (
        <Link to={`/swipe/${encodeURIComponent(QUICK_DECK_ID)}`} className="surface p-4 mb-3 flex items-center gap-3 hover:border-ink-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me">
          <Lightbulb size={20} className="text-them shrink-0" aria-hidden="true" />
          <span className="text-sm min-w-0"><span className="font-medium">{waiting} idea{waiting === 1 ? " is" : "s are"} waiting on cards you haven't answered.</span><span className="block text-ink-2">Swipe a Quick {QUICK_DECK_SIZE}. {waiting === 1 ? "It opens" : "Each one opens"} once you answer its card.</span></span>
        </Link>
      )}
      <Link to="/dump" className="surface p-4 mb-5 flex items-center gap-3 hover:border-ink-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me">
        <Brain size={20} className="text-me shrink-0" aria-hidden="true" />
        <span className="text-sm min-w-0"><span className="font-medium">Something on your mind?</span><span className="block text-ink-2">Dump it here, messy. It comes back as cards.</span></span>
      </Link>

      <div role="tablist" aria-label="What you're swiping" className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-card border border-line mb-5">
        {LEVELS.map(({ level: lv, label }) => {
          const n = left(lv);
          const on = lv === level;
          return (
            <button key={lv} role="tab" aria-selected={on} onClick={() => pick(lv)}
              className={cn("rounded-xl px-1 sm:px-2 py-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me", on ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper")}>
              <span className="block text-xs sm:text-sm font-medium">{label}</span>
              <span className={cn("block text-[11px] tabular-nums", on ? "opacity-80" : "text-ink-3")}>
                {!has(lv) ? "locked" : n > 0 ? `${n} left` : "done"}
                {lv === 2 && readyToGenerate > 0 && <span className={cn("ml-1 font-medium", on ? "" : "text-me")}>· {readyToGenerate} ready</span>}
              </span>
            </button>
          );
        })}
      </div>

      {quick && (
        <Link to={`/swipe/${encodeURIComponent(QUICK_DECK_ID)}`} className="block rounded-2xl bg-ink text-paper p-5 mb-6 btn-gloss">
          <div className="text-xs opacity-70">A few minutes</div>
          <div className="display text-2xl font-semibold mt-1">Quick {QUICK_DECK_SIZE}</div>
          <div className="text-sm opacity-80 mt-1">{QUICK_DECK_SIZE} cards from across your {left(3)}, starting with any {me.data?.other?.name ?? "your cofounder"} has already answered.</div>
        </Link>
      )}
      {next && !quick && (
        <Link to={`/swipe/${encodeURIComponent(next.id)}`} className="block rounded-2xl bg-ink text-paper p-5 mb-6 btn-gloss">
          <div className="text-xs opacity-70">Keep swiping</div>
          <div className="display text-2xl font-semibold mt-1">{next.title}</div>
          {next.subtitle && next.level === 3 && <div className="text-sm opacity-80">{next.subtitle}</div>}
          <div className="text-sm opacity-80 mt-1">{next.total - next.mine_done} cards left for you. Tap to swipe.</div>
        </Link>
      )}
      {gen.isError && <p className="text-sm text-no mb-3" role="alert">{(gen.error as Error).message}</p>}
      <DotsLegend levels />

      {level === 1 && (
        <Section title="Industries" action={<AddCardDialog kind="industry" />}>{all.filter((d) => d.level === 1).map((d) => <DeckCard key={d.id} d={d} />)}</Section>
      )}
      {level === 2 && (
        <Section title="Inside the industries you both liked" empty={l2Sorted.length === 0 ? "Nothing yet. Every industry you both say yes to opens a deck here." : undefined}>
          {readyToGenerate > 0 && <p className="text-sm text-ink-2 px-1">{readyToGenerate} {readyToGenerate === 1 ? "industry is" : "industries are"} ready for opportunity decks. They're listed first.</p>}
          {l2Sorted.map((d) => <DeckCard key={d.id} d={d} onGenerate={(id) => gen.mutate(id)} generating={gen.isPending && gen.variables === d.industry_id} />)}
        </Section>
      )}
      {level === 3 && (
        <Section title="Opportunity decks" action={<SeedIdeaDialog />} empty={atLevel.length === 0 ? "Generated once you both finish an industry's sub-sectors and one of you presses Generate decks. Or seed an idea of your own." : undefined}>
          {l3Groups.map(([ind, ds]) => (
            <div key={ind} className="space-y-3">
              <h3 className="text-sm font-medium text-ink-2 px-1 pt-1">{ind} <span className="text-ink-3 font-normal tabular-nums">· {ds.reduce((a, d) => a + Math.max(0, d.total - d.mine_done), 0)} left</span></h3>
              {ds.map((d) => <DeckCard key={d.id} d={d} />)}
            </div>
          ))}
        </Section>
      )}
      <Section title="Ideas">
        <div className="surface p-4 flex flex-wrap gap-2 items-center text-sm">
          <Badge>{byStatus("draft")} draft</Badge>
          <Badge tone="warn">{byStatus("queued") + byStatus("analysing")} in the queue</Badge>
          <Badge tone="yes">{byStatus("analysed")} analysed</Badge>
          {byStatus("failed") > 0 && <Badge tone="no">{byStatus("failed")} failed</Badge>}
          <Link to="/ideas" className="ml-auto text-me text-sm">All ideas</Link>
        </div>
      </Section>
      <p className="text-xs text-ink-3">New here? <Link to="/help" className="text-me underline">How it works</Link> walks through every step.</p>
    </Page>
  );
}
function Section({ title, children, empty, action }: { title: string; children: React.ReactNode; empty?: string; action?: React.ReactNode }) {
  return (
    <section className="mb-6">
      <div className="flex items-center justify-between mb-2"><h2 className="display text-base font-semibold">{title}</h2>{action}</div>
      <div className="space-y-3">{empty ? <p className="text-sm text-ink-3 px-1">{empty}</p> : children}</div>
    </section>
  );
}
