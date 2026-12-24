import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "framer-motion";
import { Check, X, Star, MessageSquarePlus, Undo2 } from "lucide-react";
import type { CardView, SwipeDirection } from "@letsgo/shared";
import { CUSTOMER_TYPE_LABEL, CUSTOMER_TYPES, MARKET_LABEL } from "@letsgo/shared";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function CardBody({ card, compact }: { card: CardView; compact?: boolean }) {
  const meta = card.meta as any;
  const levelTone = card.kind === "industry" ? "bg-l1" : card.kind === "opportunity" ? "bg-l3" : "bg-l2";
  const kindLabel = card.kind === "industry" ? "Industry" : card.kind === "subsector" ? "Sub-sector" : card.kind === "customer" ? "Who you'd sell to" : "Opportunity";
  const ct = card.kind === "customer" ? CUSTOMER_TYPES.find((c) => c.id === String(meta.customer_type)) : undefined;
  const industryLabel = card.path.find((p) => p.kind === "industry")?.label ?? card.path[0]?.label;
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className={cn("h-2 w-2 rounded-full", levelTone)} />
        <span className="text-xs text-ink-2">{kindLabel}</span>
        {card.kind === "opportunity" && meta.market && MARKET_LABEL[meta.market] && <span className="text-[11px] rounded-full border border-line px-2 py-0.5 text-ink-2 shrink-0">{MARKET_LABEL[meta.market]}</span>}
        {card.path.length > 0 && <span className="text-xs text-ink-3 truncate">· {card.path.map((p) => p.kind === "path" ? CUSTOMER_TYPE_LABEL[String((card.meta as any).customer_type)] ?? p.label : p.label).filter(Boolean).join(" › ")}</span>}
      </div>
      {card.kind === "customer" && <p className="text-sm text-ink-2 mb-1">Would you sell to…</p>}
      <h2 className={cn("display font-semibold leading-tight", compact ? "text-xl" : "text-2xl md:text-3xl")}>{card.label}{card.kind === "customer" && industryLabel ? <span className="text-ink-3 font-medium"> in {industryLabel.toLowerCase()}?</span> : null}</h2>
      {card.kind === "customer" ? (
        <div className="card-scroll mt-4 space-y-3 text-sm leading-relaxed">
          {ct && <p className="text-ink-2">{ct.definition}</p>}
          <Row k="In this industry, that means" v={card.description} />
          {ct && <Row k="How you'd sell" v={ct.sell} />}
          <p className="text-xs text-ink-3">Yes means you'd be happy building for this kind of buyer here. It's not about the sub-sectors; those are their own cards.</p>
        </div>
      ) : card.kind === "opportunity" ? (
        <div className="card-scroll mt-4 space-y-3 text-sm leading-relaxed">
          <Row k="Who" v={meta.who} />
          <Row k="Today" v={meta.today} />
          <Row k="What changed" v={meta.changed} />
          {meta.adjacent?.length > 0 && <Row k="Adjacent" v={meta.adjacent.join(" · ")} />}
          {meta.seeded && (
            <div className="rounded-lg bg-paper/70 border border-line p-2 text-xs text-ink-2">
              {meta.seeded_by ? `Seeded by ${meta.seeded_by}. ` : ""}Mapped to {meta.mapped?.industry_id ? `${String(meta.mapped.industry_id).replace("ind:", "").replace(/-/g, " ")}${meta.mapped.subsector_id ? " › " + String(meta.mapped.subsector_id).split("/").pop()!.replace(/-/g, " ") : ""}` : "no industry"} ({meta.mapped?.fit}){meta.axis_tags?.length ? ` · ${meta.axis_tags.join(", ")}` : ""}.{meta.mapped?.fit_note ? ` ${meta.mapped.fit_note}` : ""}
            </div>
          )}
        </div>
      ) : (
        <div className="card-scroll mt-3 space-y-3 text-sm leading-relaxed">
          <p className="text-ink-2">{card.description}</p>
          {meta.examples?.length > 0 && (
            <div>
              <div className="text-xs text-ink-3 mb-1">For example</div>
              <ul className="space-y-0.5">{meta.examples.map((e: string) => <li key={e} className="text-ink">{e}</li>)}</ul>
            </div>
          )}
          {meta.tailwinds?.length > 0 && (
            <div>
              <div className="text-xs text-ink-3 mb-1">Why now</div>
              <ul className="space-y-0.5">{meta.tailwinds.map((e: string) => <li key={e} className="text-ink">{e}</li>)}</ul>
            </div>
          )}
        </div>
      )}
      {meta.tags?.length > 0 && <div className="shrink-0 pt-3 flex flex-wrap gap-1">{meta.tags.map((t: string) => <Badge key={t}>{t}</Badge>)}</div>}
    </div>
  );
}
function Row({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-xs text-ink-3">{k}</div>
      <div>{v}</div>
    </div>
  );
}

const SWIPE_X = 110, SWIPE_Y = 120;

const exitFor = (d: SwipeDirection | null) => ({ pointerEvents: "none" as const, ...exitTarget(d) });
const exitTarget = (d: SwipeDirection | null) => (d === "yes" ? { x: 600, rotate: 15, opacity: 0 } : d === "no" ? { x: -600, rotate: -15, opacity: 0 } : d === "super" ? { y: -700, opacity: 0 } : { opacity: 0 });

function TopCard({ card, onSwipe }: { card: CardView; onSwipe: (d: SwipeDirection) => void }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotate = useTransform(x, [-250, 250], [-12, 12]);
  const yesO = useTransform(x, [30, SWIPE_X], [0, 1]);
  const noO = useTransform(x, [-30, -SWIPE_X], [0, 1]);
  const superO = useTransform(y, [-30, -SWIPE_Y], [0, 1]);
  const onEnd = (_: unknown, info: PanInfo) => {
    const { x: dx, y: dy } = info.offset;
    const vx = info.velocity.x, vy = info.velocity.y;
    if (dy < -SWIPE_Y && Math.abs(dx) < SWIPE_X || vy < -900) return onSwipe("super");
    if (dx > SWIPE_X || vx > 900) return onSwipe("yes");
    if (dx < -SWIPE_X || vx < -900) return onSwipe("no");
  };
  return (
    <motion.div
      key={card.id}
      className="swipe-card absolute inset-0 z-10 p-5 md:p-7 cursor-grab active:cursor-grabbing touch-none select-none"
      style={{ x, y, rotate }}
      drag
      dragElastic={0.9}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={onEnd}
      initial={{ scale: 0.96, opacity: 0.6 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={exitFor as any}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 30 }}
      whileTap={{ scale: 1.01 }}
    >
      <motion.div style={{ opacity: yesO }} className="absolute top-5 left-5 rotate-[-12deg] rounded-lg border-4 border-yes px-3 py-1 text-yes display text-2xl font-bold">YES</motion.div>
      <motion.div style={{ opacity: noO }} className="absolute top-5 right-5 rotate-[12deg] rounded-lg border-4 border-no px-3 py-1 text-no display text-2xl font-bold">NO</motion.div>
      <motion.div style={{ opacity: superO }} className="absolute bottom-6 inset-x-0 text-center text-super display text-2xl font-bold">SUPER YES</motion.div>
      <CardBody card={card} />
    </motion.div>
  );
}

export function SwipeDeck({ cards, total, onSwipe, onUndo, canUndo, done: doneView }: {
  cards: CardView[];
  total: number;
  onSwipe: (card: CardView, d: SwipeDirection, note: string | null) => Promise<void> | void;
  onUndo?: () => void;
  canUndo?: boolean;
  /** Shown in place of the card once the deck is empty. */
  done?: ReactNode;
}) {
  const [exitDir, setExitDir] = useState<SwipeDirection | null>(null);
  const [note, setNote] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  const top = cards[0];
  const noteRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { setNote(""); setNoteOpen(false); }, [top?.id]);
  useEffect(() => { if (noteOpen) noteRef.current?.focus(); }, [noteOpen]);
  const done = total - cards.length;
  const fire = async (d: SwipeDirection) => {
    if (!top) return;
    setExitDir(d);
    await onSwipe(top, d, note.trim() || null);
  };
  const stack = useMemo(() => cards.slice(1, 3), [cards]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.repeat || (e.target as HTMLElement)?.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") fire("yes");
      if (e.key === "ArrowLeft") fire("no");
      if (e.key === "ArrowUp") fire("super");
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-xs text-ink-2" role="status" aria-live="polite">
        <span>{done} of {total}</span>
        <div className="h-1.5 flex-1 mx-3 rounded-full bg-line overflow-hidden"><div className="h-full bg-ink transition-all" style={{ width: `${total ? (done / total) * 100 : 0}%` }} /></div>
        <span>{cards.length} left</span>
      </div>
      <div className="relative h-[60dvh] min-h-[420px] max-h-[640px] mb-6">
        {stack.map((c, i) => (
          <div key={c.id} className="swipe-card absolute inset-0 p-5 md:p-7 pointer-events-none" style={{ transform: `translateY(${(i + 1) * 16}px) scale(${1 - (i + 1) * 0.045})`, opacity: 1 - (i + 1) * 0.15, zIndex: 5 - i }}>
            <CardBody card={c} />
          </div>
        ))}
        <AnimatePresence mode="popLayout" custom={exitDir}>{top && <TopCard key={top.id} card={top} onSwipe={fire} />}</AnimatePresence>
        {!top && doneView}
        {!top && !doneView && (
          <div className="surface absolute inset-0 flex flex-col items-center justify-center text-center p-8">
            <div className="display text-2xl font-semibold">Deck finished</div>
            <p className="text-sm text-ink-2 mt-2">Matches show up as soon as your cofounder finishes too.</p>
          </div>
        )}
      </div>
      {top && (
        <>
          {noteOpen && (
            <div className="field p-2">
              <textarea ref={noteRef} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Why? One line is enough. Goes into the report's founder-fit section." className="w-full bg-transparent text-sm outline-none resize-none min-h-[56px] px-1" maxLength={500} />
            </div>
          )}
          <div className="flex items-center justify-center gap-3">
            <Button variant="secondary" size="icon" onClick={onUndo} disabled={!canUndo} aria-label="Undo last swipe"><Undo2 size={18} /></Button>
            <Button variant="no" size="iconLg" className="btn-gloss" onClick={() => fire("no")} aria-label="No"><X size={26} /></Button>
            <Button variant="super" size="icon" className="btn-gloss h-12 w-12" onClick={() => fire("super")} aria-label="Super yes"><Star size={20} /></Button>
            <Button variant="yes" size="iconLg" className="btn-gloss" onClick={() => fire("yes")} aria-label="Yes"><Check size={26} /></Button>
            <Button variant={noteOpen || note ? "default" : "secondary"} size="icon" onClick={() => setNoteOpen((v) => !v)} aria-label="Add a note"><MessageSquarePlus size={18} /></Button>
          </div>
          <p className="text-center text-[11px] text-ink-3">Drag right for yes, left for no, up for super yes.</p>
        </>
      )}
    </div>
  );
}
