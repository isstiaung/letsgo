import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Heart, Sparkles, FileText, Lightbulb, Star, PlusSquare, AlertTriangle } from "lucide-react";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useNotifications } from "@/lib/hooks";
import { api } from "@/lib/api";
import { cn, fmtDay, fmtTime } from "@/lib/utils";

const icon: Record<string, any> = { match: Heart, deck_ready: Sparkles, deck_failed: AlertTriangle, report_ready: FileText, report_failed: AlertTriangle, idea_new: Lightbulb, scored: Star, card_added: PlusSquare };

/** Everything the other founder or the harness did that you haven't caught up on. Opening the page marks it all read. */
export function Activity() {
  const q = useNotifications();
  const qc = useQueryClient();
  const read = useMutation({ mutationFn: (body: any) => api("/notifications/read", { method: "POST", json: body }), onSuccess: (_d, body: any) => { qc.invalidateQueries({ queryKey: ["unread"] }); if (body?.refresh) qc.invalidateQueries({ queryKey: ["notifications"] }); } });
  const items: any[] = q.data?.items ?? [];
  const unread = items.filter((i) => !i.read_at);
  // Mark read when the page has been seen; keep the unread styling for this visit so you can tell what was new.
  useEffect(() => { if (unread.length) read.mutate({ ids: unread.slice(0, 90).map((i) => i.id) }); }, [q.data]); // eslint-disable-line react-hooks/exhaustive-deps
  const groups = new Map<string, any[]>();
  for (const i of items) { const day = fmtDay(i.created_at); if (!groups.has(day)) groups.set(day, []); groups.get(day)!.push(i); }
  return (
    <Page title="Activity" subtitle={unread.length ? `${unread.length} new since you last looked.` : "You're caught up."}>
      {q.isLoading && <p className="text-sm text-ink-3">Loading…</p>}
      {!q.isLoading && items.length === 0 && (
        <div className="surface p-5 text-sm">
          <p className="font-medium">Nothing yet.</p>
          <p className="text-ink-2 mt-1">Matches, new decks, finished reports, new ideas, scores, and cards your cofounder adds all land here.</p>
        </div>
      )}
      {[...groups.entries()].map(([day, list], gi) => (
        <section key={day} className="mb-5" aria-labelledby={`day-${gi}`}>
          <h2 id={`day-${gi}`} className="text-xs text-ink-3 mb-2">{day}</h2>
          <ul className="space-y-2">
            {list.map((n) => {
              const Icon = icon[n.kind] ?? Sparkles;
              const isNew = !n.read_at;
              const inner = (
                <>
                  <span className={cn("h-8 w-8 rounded-full flex items-center justify-center shrink-0", n.kind.endsWith("failed") ? "bg-no/10 text-no" : isNew ? "bg-me/10 text-me" : "bg-paper text-ink-3")}><Icon size={16} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-sm leading-snug", isNew ? "font-medium" : "")}>{n.title}</span>
                    {n.body && <span className="block text-xs text-ink-2 mt-0.5">{n.body}</span>}
                    <span className="block text-[11px] text-ink-3 mt-1">{fmtTime(n.created_at)}</span>
                  </span>
                  {isNew && <span className="h-2 w-2 rounded-full bg-me shrink-0 mt-2" aria-label="new" />}
                </>
              );
              return (
                <li key={n.id}>
                  {n.link ? <Link to={n.link} className="surface p-3 flex items-start gap-3 hover:border-ink-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me">{inner}</Link> : <div className="surface p-3 flex items-start gap-3">{inner}</div>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {items.length > 0 && <div className="flex justify-end"><Button variant="ghost" size="sm" onClick={() => read.mutate({ all: true, refresh: true })}>Mark everything read</Button></div>}
    </Page>
  );
}
