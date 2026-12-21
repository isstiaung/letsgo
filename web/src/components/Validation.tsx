import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Check, Minus, Plus, Trash2 } from "lucide-react";
import { STEP_KINDS } from "@letsgo/shared";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { useInvalidate } from "@/lib/hooks";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

/** The report's next steps as a checklist both founders tick off. What they learn goes into the next analysis. */
export function Validation({ idea }: { idea: any }) {
  const inv = useInvalidate();
  const steps: any[] = idea.steps ?? [];
  const done = steps.filter((s) => s.count >= s.target).length;
  const [adding, setAdding] = useState(false);
  const [kind, setKind] = useState<string>("talk");
  const [text, setText] = useState("");
  const [target, setTarget] = useState(5);
  const add = useMutation({ mutationFn: () => api(`/ideas/${idea.id}/steps`, { method: "POST", json: { kind, text, target: kind === "talk" ? target : 1 } }), onSuccess: () => { setText(""); setAdding(false); inv("idea"); } });
  return (
    <section className="surface p-4 md:p-6 mb-4" aria-labelledby="validation">
      <div className="flex items-center justify-between mb-1"><h2 id="validation" className="display text-base font-semibold">Validation</h2>{steps.length > 0 && <span className="text-xs text-ink-3 tabular-nums">{done} of {steps.length} done</span>}</div>
      <p className="text-xs text-ink-3 mb-3">{steps.length ? "Write down what you learn. The next analysis reads it." : "No steps yet. An analysis suggests some, or add your own."}</p>
      <ul className="space-y-2">{steps.map((s) => <Step key={s.id} s={s} ideaId={idea.id} />)}</ul>
      {adding ? (
        <div className="mt-3 rounded-xl border border-line p-3 space-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Kind of step">{STEP_KINDS.map((k) => <button key={k.id} className="chip" data-on={kind === k.id} aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>{k.label}</button>)}</div>
          <Input aria-label="Step" value={text} onChange={(e) => setText(e.target.value)} maxLength={500} placeholder={kind === "talk" ? "Who, and what to ask them" : kind === "test" ? "What to try, and what would count as a yes" : "What you need to find out"} />
          {kind === "talk" && <label className="text-xs text-ink-2 flex items-center gap-2">How many<Input type="number" min={1} max={50} value={target} onChange={(e) => setTarget(Math.max(1, Math.min(50, Number(e.target.value) || 1)))} className="w-20" /></label>}
          {add.isError && <p className="text-xs text-no" role="alert">{(add.error as Error).message}</p>}
          <div className="flex justify-end gap-2"><Button variant="ghost" size="sm" onClick={() => setAdding(false)}>Cancel</Button><Button size="sm" onClick={() => add.mutate()} disabled={text.trim().length < 3 || add.isPending}>Add step</Button></div>
        </div>
      ) : <Button variant="secondary" size="sm" className="mt-3" onClick={() => setAdding(true)}><Plus size={14} aria-hidden="true" /> Add a step</Button>}
    </section>
  );
}

function Step({ s, ideaId }: { s: any; ideaId: string }) {
  const inv = useInvalidate();
  const [learned, setLearned] = useState(s.learned);
  const [open, setOpen] = useState(!!s.learned);
  const save = useMutation({ mutationFn: (body: any) => api(`/ideas/${ideaId}/steps/${s.id}`, { method: "PATCH", json: body }), onSuccess: () => inv("idea") });
  const del = useMutation({ mutationFn: () => api(`/ideas/${ideaId}/steps/${s.id}`, { method: "DELETE" }), onSuccess: () => inv("idea") });
  const done = s.count >= s.target;
  const many = s.target > 1;
  const dirty = learned !== s.learned;
  return (
    <li className="rounded-xl border border-line p-3">
      <div className="flex items-start gap-3">
        <button role="checkbox" aria-checked={done} aria-label={`Done: ${s.text}`} disabled={save.isPending} onClick={() => save.mutate({ count: done ? 0 : s.target })} className={cn("h-6 w-6 mt-0.5 rounded-full border shrink-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me", done ? "bg-yes border-yes text-white" : "border-ink-3")}>{done && <Check size={14} aria-hidden="true" />}</button>
        <div className="min-w-0 flex-1">
          <div className={cn("text-sm leading-snug [overflow-wrap:anywhere]", done && "text-ink-3")}>{s.text}</div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-ink-3">
            <span>{STEP_KINDS.find((k) => k.id === s.kind)?.label}</span>
            {many && (
              <span className="inline-flex items-center gap-1">
                <button aria-label="One fewer" disabled={s.count === 0 || save.isPending} onClick={() => save.mutate({ count: s.count - 1 })} className="h-7 w-7 rounded-full border border-line flex items-center justify-center disabled:opacity-40"><Minus size={12} aria-hidden="true" /></button>
                <span className="tabular-nums text-ink w-12 text-center">{s.count} of {s.target}</span>
                <button aria-label="One more" disabled={s.count >= 50 || save.isPending} onClick={() => save.mutate({ count: s.count + 1 })} className="h-7 w-7 rounded-full border border-line flex items-center justify-center disabled:opacity-40"><Plus size={12} aria-hidden="true" /></button>
              </span>
            )}
            <button className="text-me underline tap" aria-expanded={open} onClick={() => setOpen((v) => !v)}>What we learned</button>
            <button className="ml-auto text-ink-3 hover:text-no tap" aria-label={`Remove step: ${s.text}`} onClick={() => { if (!s.learned || confirm("Remove this step and what you learned?")) del.mutate(); }}><Trash2 size={13} aria-hidden="true" /></button>
          </div>
          {open && (
            <div className="mt-2">
              <Textarea aria-label="What we learned" value={learned} onChange={(e) => setLearned(e.target.value)} maxLength={4000} className="min-h-[72px]" placeholder="What people said, what happened, what surprised you." />
              {dirty && <div className="flex justify-end mt-2"><Button size="sm" onClick={() => save.mutate({ learned })} disabled={save.isPending}>Save</Button></div>}
            </div>
          )}
          {(save.isError || del.isError) && <p className="text-xs text-no mt-1" role="alert">{((save.error ?? del.error) as Error).message}</p>}
        </div>
      </div>
    </li>
  );
}
