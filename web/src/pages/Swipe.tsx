import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import type { CardView, SwipeDirection } from "@letsgo/shared";
import { SwipeDeck } from "@/components/SwipeDeck";
import { useDeckCards, useSwipe } from "@/lib/hooks";
import { api } from "@/lib/api";
import { AnimatePresence, motion } from "framer-motion";

export function Swipe() {
  const { deckId = "l1" } = useParams();
  const q = useDeckCards(deckId);
  const swipe = useSwipe();
  const qc = useQueryClient();
  const [cards, setCards] = useState<CardView[]>([]);
  const [history, setHistory] = useState<CardView[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => { if (q.data) setCards(q.data.cards); }, [q.data]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); }, [toast]);

  const onSwipe = async (card: CardView, d: SwipeDirection, note: string | null) => {
    setCards((cs) => cs.filter((c) => c.id !== card.id));
    setHistory((h) => [...h, card]);
    try {
      const r = await swipe.mutateAsync({ node_id: card.id, direction: d, note });
      if (r.matched) setToast(`You both said yes to ${card.label}`);
    } catch (e) {
      setCards((cs) => [card, ...cs]);
      setToast((e as Error).message);
    }
  };
  const undo = async () => {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((h) => h.slice(0, -1));
    await api(`/swipes/${encodeURIComponent(last.id)}`, { method: "DELETE" });
    setCards((cs) => [last, ...cs]);
    qc.invalidateQueries({ queryKey: ["decks"] });
  };

  return (
    <div className="px-4 py-4 md:px-8 md:py-6 mx-auto max-w-md">
      <div className="flex items-center gap-2 mb-3">
        <Link to="/" className="text-ink-3 hover:text-ink p-1 -ml-1" aria-label="Back"><ArrowLeft size={20} /></Link>
        <h1 className="display text-lg font-semibold truncate">{q.data?.title ?? "…"}</h1>
      </div>
      {q.isLoading && <div className="swipe-card h-[62dvh] min-h-[420px] animate-pulse" />}
      {q.isError && <p className="text-sm text-no">{(q.error as Error).message}</p>}
      {q.data && <SwipeDeck cards={cards} total={q.data.total} onSwipe={onSwipe} onUndo={undo} canUndo={history.length > 0} busy={swipe.isPending} />}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="fixed bottom-24 md:bottom-8 inset-x-0 flex justify-center z-40 pointer-events-none">
            <div className="rounded-full bg-ink text-paper px-4 py-2 text-sm shadow-lg flex items-center gap-2">
              <span className="inline-flex"><span className="h-2.5 w-2.5 rounded-full bg-me" /><span className="h-2.5 w-2.5 rounded-full bg-them -ml-1" /></span>{toast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
