import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import type { DeckSummary, CardView, MatchNode, SwipeDirection } from "@letsgo/shared";

export const useMe = () => useQuery({ queryKey: ["me"], queryFn: () => api<{ me: { id: string; name: string; email: string }; other: { id: string; name: string; email: string } | null; profile_complete: { mine: boolean; theirs: boolean } }>("/me") });
export const useDecks = () => useQuery({ queryKey: ["decks"], queryFn: () => api<DeckSummary[]>("/decks") });
export const useDeckCards = (id: string) => useQuery({ queryKey: ["deck", id], queryFn: () => api<{ cards: CardView[]; total: number; title: string }>(`/deck-cards?id=${encodeURIComponent(id)}`), refetchOnWindowFocus: false, refetchOnMount: "always", gcTime: 0 });
export const useMatches = () => useQuery({ queryKey: ["matches"], queryFn: () => api<{ tree: MatchNode[]; seeded: MatchNode[]; disagreements: MatchNode[] }>("/matches") });
export const useIdeas = (nodeId?: string) => useQuery({ queryKey: ["ideas", nodeId ?? "all"], queryFn: () => api<any[]>(`/ideas${nodeId ? `?node_id=${encodeURIComponent(nodeId)}` : ""}`) });
export const useIdea = (id: string) => useQuery({ queryKey: ["idea", id], queryFn: () => api<any>(`/ideas/${id}`) });
export const useShortlist = () => useQuery({ queryKey: ["shortlist"], queryFn: () => api<any[]>("/shortlist") });
export const useProfile = () => useQuery({ queryKey: ["profile"], queryFn: () => api<{ mine: Record<string, any>; theirs: Record<string, any> | null }>("/profile") });
export const useOpportunities = () => useQuery({ queryKey: ["opportunities"], queryFn: () => api<any>("/opportunities") });
export const useNode = (id: string | null) => useQuery({ queryKey: ["node", id], queryFn: () => api<any>(`/nodes/${encodeURIComponent(id!)}`), enabled: !!id });
export const useNotifications = () => useQuery({ queryKey: ["notifications"], queryFn: () => api<{ items: any[]; unread: number }>("/notifications") });
export const useUnread = () => useQuery({ queryKey: ["unread"], queryFn: () => api<{ unread: number }>("/notifications/unread"), refetchInterval: 60_000 });
export const useSeeds = () => useQuery({ queryKey: ["seeds"], queryFn: () => api<any[]>("/seeds") });
export const useDumps = () => useQuery({ queryKey: ["dumps"], queryFn: () => api<any[]>("/dumps") });
export const useTaste = () => useQuery({ queryKey: ["taste"], queryFn: () => api<any>("/taste") });
export const useFaceoff = () => useQuery({ queryKey: ["faceoff"], queryFn: () => api<any>("/faceoff") });
export const useWaitingIdeas = () => useQuery({ queryKey: ["decks", "waiting-ideas"], queryFn: () => api<{ count: number }>("/waiting-ideas") });
export const useHealth = () => useQuery({ queryKey: ["health"], queryFn: () => api<any>("/health"), refetchInterval: 30_000 });

export function useSwipe() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: { node_id: string; direction: SwipeDirection; note?: string | null }) => api<{ ok: true; matched: boolean }>("/swipes", { method: "POST", json: v }),
    onSuccess: () => { for (const k of ["decks", "deck", "matches", "opportunities", "node"]) qc.invalidateQueries({ queryKey: [k] }); },
  });
}
export function useInvalidate() {
  const qc = useQueryClient();
  return (...keys: string[]) => keys.forEach((k) => qc.invalidateQueries({ queryKey: [k] }));
}
