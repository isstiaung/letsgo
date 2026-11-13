import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Page } from "@/components/Layout";
import { DeckCard } from "@/components/DeckCard";
import { useDecks, useIdeas, useInvalidate, useMe } from "@/lib/hooks";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DotsLegend } from "@/components/Legend";
import { AddCardDialog } from "@/components/AddCardDialog";
import { SeedIdeaDialog } from "@/components/SeedIdeaDialog";

export function Overview() {
  const me = useMe();
  const decks = useDecks();
  const ideas = useIdeas();
  const inv = useInvalidate();
  const gen = useMutation({ mutationFn: (id: string) => api(`/industries/${encodeURIComponent(id)}/generate`, { method: "POST" }), onSuccess: () => inv("decks", "health") });

  const all = decks.data ?? [];
  const l1 = all.find((d) => d.level === 1);
  const l2 = all.filter((d) => d.level === 2);
  const l3 = all.filter((d) => d.level === 3);
  const next = all.find((d) => d.mine_done < d.total);
  const byStatus = (s: string) => (ideas.data ?? []).filter((i) => i.status === s).length;

  return (
    <Page title={me.data ? `Hey ${me.data.me.name}` : "letsgo"} subtitle={me.data?.other ? `You and ${me.data.other.name}, narrowing it down.` : "Waiting for your cofounder to sign in."}>
      {me.data && !me.data.profile_complete.mine && (
        <div className="surface p-4 mb-5 flex items-center justify-between gap-3">
          <div className="text-sm"><span className="font-medium">Fill in your founder profile first.</span><br /><span className="text-ink-2">Reports use it to judge founder fit.</span></div>
          <Button asChild size="sm"><Link to="/profile">Profile</Link></Button>
        </div>
      )}
      {next && (
        <Link to={`/swipe/${encodeURIComponent(next.id)}`} className="block rounded-2xl bg-ink text-paper p-5 mb-6 btn-gloss">
          <div className="text-xs opacity-70">Keep swiping{next.level === 3 ? " · opportunity deck" : next.level === 2 ? " · sub-sectors and customer types" : ""}</div>
          <div className="display text-2xl font-semibold mt-1">{next.title}</div>
          {next.subtitle && next.level === 3 && <div className="text-sm opacity-80">{next.subtitle}</div>}
          <div className="text-sm opacity-80 mt-1">{next.total - next.mine_done} cards left for you. Tap to swipe.</div>
        </Link>
      )}
      {gen.isError && <p className="text-sm text-no mb-3" role="alert">{(gen.error as Error).message}</p>}
      <DotsLegend levels />

      <Section title="Industries" action={<AddCardDialog kind="industry" />}>{l1 && <DeckCard d={l1} />}</Section>
      <Section title="Inside the industries you both liked" empty={l2.length === 0 ? "Nothing yet. Every industry you both say yes to opens a deck here." : undefined}>
        {l2.map((d) => <DeckCard key={d.id} d={d} onGenerate={(id) => gen.mutate(id)} generating={gen.isPending} />)}
      </Section>
      <Section title="Opportunity decks" action={<SeedIdeaDialog />} empty={l3.length === 0 ? "Generated once you both finish an industry's deck and one of you presses the button. Or seed an idea of your own." : undefined}>
        {l3.map((d) => <DeckCard key={d.id} d={d} />)}
      </Section>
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
