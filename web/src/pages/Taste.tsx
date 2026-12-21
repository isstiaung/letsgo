import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useInvalidate, useMe, useTaste } from "@/lib/hooks";
import { api } from "@/lib/api";
import { fmtDate } from "@/lib/utils";

const PARTS = [["leans_towards", "You lean towards"], ["steers_away", "You steer away from"], ["tensions", "Where you pull against yourself"], ["try_next", "Worth trying"]] as const;

/** What your swipes say about you. Private until you share it. */
export function Taste() {
  const q = useTaste();
  const me = useMe();
  const inv = useInvalidate();
  const [view, setView] = useState<"mine" | "theirs">("mine");
  const run = useMutation({ mutationFn: () => api("/taste", { method: "POST" }), onSuccess: () => inv("taste", "health") });
  const share = useMutation({ mutationFn: (shared: boolean) => api("/taste/share", { method: "PUT", json: { shared } }), onSuccess: () => inv("taste") });
  const d = q.data;
  const other = me.data?.other?.name ?? "your cofounder";
  const t = view === "theirs" && d?.theirs ? d.theirs : d?.mine;
  const mine = t === d?.mine;
  return (
    <Page title="Your taste" subtitle="Claude reads every answer and note you've given and tells you what they have in common.">
      {d?.theirs && (
        <div className="flex gap-2 mb-4">
          <button className="chip flex items-center gap-2" data-on={mine} aria-pressed={mine} onClick={() => setView("mine")}><span className="h-2 w-2 rounded-full bg-me" />{me.data?.me.name}</button>
          <button className="chip flex items-center gap-2" data-on={!mine} aria-pressed={!mine} onClick={() => setView("theirs")}><span className="h-2 w-2 rounded-full bg-them" />{other}</button>
        </div>
      )}
      {q.isLoading && <p className="text-sm text-ink-3">Loading…</p>}
      {t && (
        <article className="surface p-5 md:p-6 mb-4">
          <p className="display text-xl md:text-2xl font-semibold leading-snug">{t.headline}</p>
          <div className="mt-5 space-y-5">
            {PARTS.filter(([k]) => t[k]?.length).map(([k, title]) => (
              <section key={k}><h2 className="text-sm font-medium mb-1.5">{mine ? title : title.replace("You ", `${other} `).replace("lean ", "leans ").replace("steer ", "steers ").replace("Where you pull against yourself", "Where it pulls both ways").replace(`${other} pull`, `${other} pulls`)}</h2><ul className="space-y-2 text-sm text-ink-2 list-disc pl-5">{t[k].map((x: string, i: number) => <li key={i}>{x}</li>)}</ul></section>
            ))}
          </div>
          <p className="text-xs text-ink-3 mt-5 pt-3 border-t border-line">Written {fmtDate(t.created_at)}</p>
        </article>
      )}
      {d && mine && (
        <div className="surface p-4 space-y-3 text-sm">
          {d.mine && (
            <label className="flex items-start gap-3"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--color-me)]" checked={!!d.mine.shared} disabled={share.isPending} onChange={(e) => share.mutate(e.target.checked)} /><span><span className="font-medium">Share this with {other}</span><span className="block text-xs text-ink-3">It names cards you said yes and no to, including ones they haven't answered.</span></span></label>
          )}
          <div className="flex items-center justify-between gap-3">
            <span className="text-ink-2">{d.pending ? <span className="flex items-center gap-2"><Loader2 size={14} className="animate-spin" aria-hidden="true" />On the next hourly run.</span> : d.swipes < d.needs ? `Swipe ${d.needs - d.swipes} more cards first.` : `Based on ${d.swipes} answers.`}</span>
            {!d.pending && <Button size="sm" className={d.mine ? "" : "btn-gloss"} variant={d.mine ? "secondary" : "default"} onClick={() => run.mutate()} disabled={d.swipes < d.needs || run.isPending}>{d.mine ? "Write it again" : "Read my swipes"}</Button>}
          </div>
          {(run.isError || share.isError) && <p className="text-no text-xs" role="alert">{((run.error ?? share.error) as Error).message}</p>}
        </div>
      )}
    </Page>
  );
}
