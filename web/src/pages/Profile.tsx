import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { PROFILE_SECTIONS, type ProfileQuestion } from "@letsgo/shared";
import { Page } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { useInvalidate, useMe, useProfile } from "@/lib/hooks";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export function Profile() {
  const q = useProfile();
  const me = useMe();
  const inv = useInvalidate();
  const [a, setA] = useState<Record<string, any>>({});
  const [touched, setTouched] = useState(false);
  const [view, setView] = useState<"mine" | "theirs">("mine");
  // Only sync from the server while there are no unsaved edits, so a background refetch never wipes the form.
  useEffect(() => { if (q.data && !touched) setA(q.data.mine ?? {}); }, [q.data, touched]);
  const save = useMutation({ mutationFn: () => api("/profile", { method: "PUT", json: { answers: a } }), onSuccess: () => { setTouched(false); inv("profile", "me"); } });
  const dirty = touched && JSON.stringify(a) !== JSON.stringify(q.data?.mine ?? {});
  const theirs = q.data?.theirs;
  const answers = view === "mine" ? a : theirs ?? {};
  const ro = view === "theirs";

  return (
    <Page title="Founder profiles" subtitle="What each of you is up for. Every report's founder-fit section reads these." actions={view === "mine" ? <Button className="btn-gloss" onClick={() => save.mutate()} disabled={save.isPending || !dirty}>{save.isPending ? "Saving…" : dirty ? "Save" : "Saved"}</Button> : undefined}>
      <div className="flex gap-2 mb-5">
        <button className="chip flex items-center gap-2" data-on={view === "mine"} onClick={() => setView("mine")}><span className="h-2 w-2 rounded-full bg-me" />{me.data?.me.name ?? "Me"}</button>
        <button className="chip flex items-center gap-2" data-on={view === "theirs"} onClick={() => setView("theirs")} disabled={!theirs}><span className="h-2 w-2 rounded-full bg-them" />{me.data?.other?.name ?? "Cofounder"}</button>
      </div>
      {view === "theirs" && theirs && Object.keys(theirs).length === 0 && <p className="text-sm text-ink-3">They haven't filled theirs in yet.</p>}
      <div className="space-y-6">
        {PROFILE_SECTIONS.map((s) => (
          <section key={s.id} className="surface p-4 md:p-5">
            <h2 className="display text-lg font-semibold mb-3">{s.title}</h2>
            <div className="space-y-5">{s.questions.map((qq) => <Question key={qq.id} q={qq} value={answers[qq.id]} ro={ro} onChange={(v) => { setTouched(true); setA((x) => ({ ...x, [qq.id]: v })); }} />)}</div>
          </section>
        ))}
      </div>
    </Page>
  );
}

function Question({ q, value, ro, onChange }: { q: ProfileQuestion; value: any; ro: boolean; onChange: (v: any) => void }) {
  const v = value ?? {};
  const note = q.type !== "text" && "allowNote" in q && q.allowNote;
  return (
    <div>
      <div className="text-sm font-medium">{q.label}</div>
      {q.help && <div className="text-xs text-ink-3 mb-1.5">{q.help}</div>}
      <div className="mt-1.5">
        {q.type === "multi" && <div className="flex flex-wrap gap-1.5">{q.options.map((o) => { const on = (v.selected ?? []).includes(o.id); return <button key={o.id} disabled={ro} className="chip" data-on={on} aria-pressed={on} onClick={() => onChange({ ...v, selected: on ? (v.selected ?? []).filter((x: string) => x !== o.id) : [...(v.selected ?? []), o.id] })}>{o.label}</button>; })}</div>}
        {q.type === "single" && <div className="flex flex-wrap gap-1.5">{q.options.map((o) => <button key={o.id} disabled={ro} className="chip" data-on={v.selected === o.id} aria-pressed={v.selected === o.id} onClick={() => onChange({ ...v, selected: v.selected === o.id ? null : o.id })}>{o.label}</button>)}</div>}
        {q.type === "scale" && (
          <div>
            <div className="flex gap-1.5">{Array.from({ length: q.max - q.min + 1 }, (_, i) => q.min + i).map((i) => <button key={i} disabled={ro} aria-pressed={v.value === i} className={cn("h-9 flex-1 rounded-lg border text-sm font-medium", v.value === i ? "bg-ink text-paper border-ink" : "bg-card border-line")} onClick={() => onChange({ ...v, value: i })}>{i}</button>)}</div>
            <div className="flex justify-between text-[11px] text-ink-3 mt-1"><span>{q.minLabel}</span><span>{q.maxLabel}</span></div>
          </div>
        )}
        {q.type === "text" && (ro ? <p className="text-sm whitespace-pre-wrap">{v.text || <span className="text-ink-3">—</span>}</p> : <Textarea placeholder={q.placeholder} value={v.text ?? ""} onChange={(e) => onChange({ ...v, text: e.target.value })} />)}
        {note && (ro ? (v.note && <p className="text-xs text-ink-2 mt-1.5">{v.note}</p>) : <input className="field mt-2 w-full px-3 py-1.5 text-sm bg-transparent" placeholder="Note (optional)" value={v.note ?? ""} onChange={(e) => onChange({ ...v, note: e.target.value })} />)}
      </div>
    </div>
  );
}
