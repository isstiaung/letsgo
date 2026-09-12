import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { useInvalidate } from "@/lib/hooks";
import { api } from "@/lib/api";

/** Add an industry, or a sub-sector inside one. It goes into both founders' decks like a seeded card. */
export function AddCardDialog({ kind, industryId, industryLabel, size = "sm" }: { kind: "industry" | "subsector"; industryId?: string; industryLabel?: string; size?: "sm" | "default" }) {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState("");
  const [description, setDescription] = useState("");
  const [examples, setExamples] = useState("");
  const [tailwind, setTailwind] = useState("");
  const inv = useInvalidate();
  const m = useMutation({
    mutationFn: () => api("/nodes", { method: "POST", json: { kind, industry_id: industryId, label: label.trim(), description: description.trim(), examples: examples.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 5), tailwinds: tailwind.trim() ? [tailwind.trim()] : [] } }),
    onSuccess: () => { setOpen(false); setLabel(""); setDescription(""); setExamples(""); setTailwind(""); inv("decks", "deck", "matches", "opportunities"); },
  });
  const noun = kind === "industry" ? "industry" : "sub-sector";
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button size={size} variant="secondary" aria-label={`Add ${kind === "industry" ? "an industry" : `a sub-sector to ${industryLabel ?? "this industry"}`}`}><Plus size={14} aria-hidden="true" /> Add {noun}</Button></DialogTrigger>
      <DialogContent title={kind === "industry" ? "Add an industry" : `Add a sub-sector to ${industryLabel ?? ""}`}>
        <div className="space-y-3">
          <label className="block text-xs text-ink-2">Name<Input className="mt-1" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={80} placeholder={kind === "industry" ? "e.g. Space logistics" : "e.g. Dental clinics"} /></label>
          <label className="block text-xs text-ink-2">One sentence on what it covers<Textarea className="mt-1 min-h-[72px]" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} /></label>
          <label className="block text-xs text-ink-2">Examples, one per line (optional)<Textarea className="mt-1 min-h-[72px]" value={examples} onChange={(e) => setExamples(e.target.value)} placeholder={"Company — what it does"} /></label>
          <label className="block text-xs text-ink-2">Why now (optional)<Input className="mt-1" value={tailwind} onChange={(e) => setTailwind(e.target.value)} maxLength={240} /></label>
          {m.isError && <p className="text-sm text-no" role="alert">{(m.error as Error).message}</p>}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button className="btn-gloss" onClick={() => m.mutate()} disabled={label.trim().length < 2 || !description.trim() || m.isPending}>Add to both decks</Button>
          </div>
          <p className="text-[11px] text-ink-3">{kind === "industry" ? "Both of you will see it in the Industries deck. If you've both finished that deck, it reopens with this one card." : "Both of you will see it in this industry's deck. If you'd both finished it, the deck reopens with this one card and any generate button waits until it's swiped."}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
