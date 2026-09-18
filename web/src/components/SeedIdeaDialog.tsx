import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { useInvalidate } from "@/lib/hooks";
import { api } from "@/lib/api";

/** Bring your own idea. The harness maps it into the taxonomy and writes a card in the always-open Seeded deck. */
export function SeedIdeaDialog({ size = "sm" }: { size?: "sm" | "default" }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const inv = useInvalidate();
  const m = useMutation({
    mutationFn: () => api("/seeds", { method: "POST", json: { title: title.trim(), text: text.trim() } }),
    onSuccess: () => { setOpen(false); setTitle(""); setText(""); inv("seeds", "opportunities", "health"); },
  });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button size={size} variant="secondary" aria-label="Seed an idea of your own"><Sprout size={14} aria-hidden="true" /> Seed an idea</Button></DialogTrigger>
      <DialogContent title="Seed an idea">
        <p className="text-xs text-ink-2 mb-3">For ideas you already have. It skips the top of the funnel: the next harness run rewrites it as a card, maps it to the closest industry and sub-sector, and drops it in the Seeded deck for both of you to swipe blind. It only becomes analysable if you both say yes.</p>
        <div className="space-y-3">
          <label className="block text-xs text-ink-2">Title<Input className="mt-1" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={160} /></label>
          <label className="block text-xs text-ink-2">The idea, in your words<Textarea className="mt-1 min-h-[160px]" value={text} onChange={(e) => setText(e.target.value)} maxLength={8000} placeholder="What it is, who it's for, why now. Paste from your notes; it is not edited, only mapped." /></label>
          {m.isError && <p className="text-sm text-no" role="alert">{(m.error as Error).message}</p>}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button className="btn-gloss" onClick={() => m.mutate()} disabled={title.trim().length < 2 || text.trim().length < 20 || m.isPending}>Queue for mapping</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
