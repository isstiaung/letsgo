import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { QUICK_DECK_ID, type CardView, type SwipeDirection } from "@letsgo/shared";
import { SwipeDeck } from "@/components/SwipeDeck";
import { DeckDone } from "@/components/DeckDone";
import { useDeckCards, useSwipe } from "@/lib/hooks";
import { api } from "@/lib/api";
import { AnimatePresence, motion } from "framer-motion";

export function Swipe({ deckId }: { deckId: string }) {
  const q = useDeckCards(deckId);
  const swipe = useSwipe();
  const qc = useQueryClient();
  const [cards, setCards] = useState<CardView[]>([]);
  const [history, setHistory] = useState<CardView[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [inFlight, setInFlight] = useState<Set<string>>(new Set());
  // A quick round is fixed when it opens: refetching after a swipe would keep topping it up and it would never end.
  const quick = deckId === QUICK_DECK_ID;
  const roundSize = useRef<number | null>(null);
  // Seed from the server, but never resurrect a card that is mid-flight or already swiped in this session.
  useEffect(() => { if (!q.data || (quick && roundSize.current !== null)) return; roundSize.current = q.data.total; setCards(q.data.cards.filter((c) => !inFlight.has(c.id) && !history.some((h) => h.id === c.id))); }, [q.data]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); }, [toast]);

  const onSwipe = async (card: CardView, d: SwipeDirection, note: string | null) => {
    if (inFlight.has(card.id)) return;
    setInFlight((f) => new Set(f).add(card.id));
    setCards((cs) => cs.filter((c) => c.id !== card.id));
    setHistory((h) => [...h, card]);
    try {
      const r = await swipe.mutateAsync({ node_id: card.id, direction: d, note });
      if (r.matched) setToast(`You both said yes to ${card.label}`);
    } catch (e) {
      // Put the card back and forget it from history so Undo cannot duplicate it.
      setHistory((h) => h.filter((c) => c.id !== card.id));
      setCards((cs) => (cs.some((c) => c.id === card.id) ? cs : [card, ...cs]));
      setToast((e as Error).message);
    } finally {
      setInFlight((f) => { const n = new Set(f); n.delete(card.id); return n; });
    }
  };
  const undo = async () => {
    const last = history[history.length - 1];
    if (!last || inFlight.has(last.id)) return;
    setHistory((h) => h.slice(0, -1));
    try {
      await api(`/swipes/${encodeURIComponent(last.id)}`, { method: "DELETE" });
      setCards((cs) => (cs.some((c) => c.id === last.id) ? cs : [last, ...cs]));
      qc.invalidateQueries({ queryKey: ["decks"] });
      qc.invalidateQueries({ queryKey: ["matches"] });
    } catch (e) {
      setHistory((h) => [...h, last]);
      setToast((e as Error).message);
    }
  };

  return (
    <div className="px-4 py-4 md:px-8 md:py-6 mx-auto max-w-md">
      <div className="flex items-center gap-2 mb-3">
        <Link to={`/?level=${deckId.startsWith("l3:") ? 3 : deckId.startsWith("l2:") ? 2 : 1}`} className="text-ink-3 hover:text-ink h-10 w-10 -ml-2 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me" aria-label="Back to decks"><ArrowLeft size={20} aria-hidden="true" /></Link>
        <h1 className="display text-lg font-semibold truncate">{q.data?.title ?? "…"}</h1>
      </div>
      {q.isLoading && <div className="swipe-card h-[62dvh] min-h-[420px] animate-pulse" />}
      {q.isError && <p className="text-sm text-no">{(q.error as Error).message}</p>}
      {q.isError && (q.error as any)?.status === 403 && <p className="text-sm text-ink-3 mt-1">This deck unlocks when you both say yes to its parent.</p>}
      {q.data && <SwipeDeck cards={cards} total={quick ? (roundSize.current ?? q.data.total) : q.data.total} onSwipe={onSwipe} onUndo={undo} canUndo={history.length > 0 && !inFlight.has(history[history.length - 1]?.id ?? "")} done={<DeckDone deckId={deckId} />} />}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="fixed bottom-24 md:bottom-8 inset-x-0 flex justify-center z-40 pointer-events-none">
            <div role="status" aria-live="polite" className="rounded-full bg-ink text-paper px-4 py-2 text-sm shadow-lg flex items-center gap-2">
              <span className="inline-flex"><span className="h-2.5 w-2.5 rounded-full bg-me" /><span className="h-2.5 w-2.5 rounded-full bg-them -ml-1" /></span>{toast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
