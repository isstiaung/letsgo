import { useState } from "react";
import { Link } from "react-router-dom";
import { CLAUDE_SCORE_DIMENSIONS } from "@letsgo/shared";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useShortlist } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { statusTone } from "./Ideas";

type SortKey = "blend" | "claude_avg" | "mine" | "theirs" | (typeof CLAUDE_SCORE_DIMENSIONS)[number]["id"];

export function Shortlist() {
  const q = useShortlist();
  const [sort, setSort] = useState<SortKey>("blend");
  const rows = (q.data ?? []).map((r) => {
    const md = r.mine?.discretionary ?? null, td = r.theirs?.discretionary ?? null;
    const humans = [md, td].filter((x): x is number => typeof x === "number");
    const blend = r.claude_avg != null ? (humans.length ? (r.claude_avg + humans.reduce((a, b) => a + b, 0) / humans.length) / 2 : r.claude_avg) : null;
    return { ...r, blend, mine_d: md, theirs_d: td };
  });
  const val = (r: any): number => {
    if (sort === "blend") return r.blend ?? -1;
    if (sort === "claude_avg") return r.claude_avg ?? -1;
    if (sort === "mine") return r.mine_d ?? -1;
    if (sort === "theirs") return r.theirs_d ?? -1;
    return r.claude?.[sort]?.score ?? -1;
  };
  rows.sort((a, b) => val(b) - val(a));
  const opts: { id: SortKey; label: string }[] = [
    { id: "blend", label: "Blend" }, { id: "claude_avg", label: "Claude avg" }, { id: "mine", label: "My discretionary" }, { id: "theirs", label: "Their discretionary" },
    ...CLAUDE_SCORE_DIMENSIONS.map((d) => ({ id: d.id as SortKey, label: d.label })),
  ];
  return (
    <Page title="Shortlist" subtitle="Every analysed idea, ranked. Blend is Claude's average and both discretionary scores, equally weighted." wide actions={rows.length > 1 ? <Button asChild size="sm" variant="secondary"><Link to="/faceoff">Face-off</Link></Button> : undefined}>
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-3">{opts.map((o) => <button key={o.id} className="chip whitespace-nowrap" data-on={sort === o.id} aria-pressed={sort === o.id} onClick={() => setSort(o.id)}>{o.label}</button>)}</div>
      {rows.length === 0 && <p className="text-sm text-ink-3">Nothing analysed yet.</p>}
      <div className="space-y-2">
        {rows.map((r, i) => (
          <Link key={r.id} to={`/ideas/${r.id}`} className="surface p-4 flex items-center gap-4 hover:border-ink-3">
            <span className="display text-2xl font-semibold text-ink-3 w-8 tabular-nums">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start gap-2"><span className="font-medium leading-snug line-clamp-2">{r.title}</span><Badge tone={statusTone[r.status]} className="shrink-0 mt-0.5">{r.status}</Badge></div>
              <div className="text-xs text-ink-3 truncate">{r.node_label}</div>
              {r.verdict && <p className="text-xs text-ink-2 mt-1 line-clamp-2">{r.verdict}</p>}
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-ink-2">
                {CLAUDE_SCORE_DIMENSIONS.map((d) => <span key={d.id} className={cn(sort === d.id && "text-ink font-medium")}>{d.label} {r.claude?.[d.id]?.score ?? "–"}</span>)}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="display text-2xl font-semibold tabular-nums">{val(r) >= 0 ? val(r).toFixed(1) : "–"}</div>
              <div className="text-[11px] text-ink-3 flex items-center justify-end gap-2">
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-me" />{r.mine_d ?? "–"}</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-them" />{r.theirs_d ?? "–"}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Page>
  );
}
