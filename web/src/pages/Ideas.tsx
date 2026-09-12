import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { useIdeas, useInvalidate } from "@/lib/hooks";
import { api } from "@/lib/api";
import { fmtDate } from "@/lib/utils";

export const statusTone: Record<string, "neutral" | "yes" | "no" | "warn" | "me"> = { draft: "neutral", queued: "warn", analysing: "me", analysed: "yes", failed: "no" };

export function Ideas() {
  const [sp] = useSearchParams();
  const node = sp.get("node") ?? undefined;
  const q = useIdeas(node);
  return (
    <Page title="Ideas" subtitle={node ? "Ideas on this opportunity card." : "Every idea, newest first. Ideas are written from the matches view, on a card you both liked."}>
      {q.isLoading && <p className="text-sm text-ink-3">Loading…</p>}
      {q.data?.length === 0 && <p className="text-sm text-ink-3">Nothing here yet. Go to Matches, open an opportunity card you both liked, and write one.</p>}
      <div className="space-y-2">
        {q.data?.map((i) => (
          <Link key={i.id} to={`/ideas/${i.id}`} className="surface p-4 block hover:border-ink-3">
            <div className="flex items-center gap-2">
              <span className="font-medium truncate">{i.title}</span>
              <Badge tone={statusTone[i.status]} className="ml-auto shrink-0">{i.status}</Badge>
            </div>
            <div className="text-xs text-ink-3 mt-1 truncate">{i.node_label} · {fmtDate(i.updated_at)}</div>
          </Link>
        ))}
      </div>
    </Page>
  );
}

export function NewIdeaDialog({ nodeId, nodeLabel }: { nodeId: string; nodeLabel: string }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const inv = useInvalidate();
  const m = useMutation({
    mutationFn: () => api("/ideas", { method: "POST", json: { node_id: nodeId, title, body } }),
    onSuccess: () => { setOpen(false); setTitle(""); setBody(""); inv("ideas", "matches"); },
  });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button size="sm" variant="secondary" className="shrink-0" aria-label="Write an idea"><Plus size={14} /> Idea</Button></DialogTrigger>
      <DialogContent title="New idea">
        <p className="text-xs text-ink-3 mb-3">On: {nodeLabel}</p>
        <div className="space-y-3">
          <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} />
          <Textarea placeholder="What would you build, for whom, and why would they pay. Write it like you're telling a friend." value={body} onChange={(e) => setBody(e.target.value)} className="min-h-[160px]" />
          {m.isError && <p className="text-sm text-no">{(m.error as Error).message}</p>}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button className="btn-gloss" onClick={() => m.mutate()} disabled={!title.trim() || m.isPending}>Save draft</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
