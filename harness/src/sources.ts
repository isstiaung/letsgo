/** Structured sources the harness pulls itself and hands to Claude as pre-fetched signals. Add more here as reports need them. */

export interface Signal { source: string; title: string; url: string; meta?: string }

export async function hackerNews(query: string, limit = 8): Promise<Signal[]> {
  try {
    const u = new URL("https://hn.algolia.com/api/v1/search");
    u.searchParams.set("query", query);
    u.searchParams.set("tags", "story");
    u.searchParams.set("hitsPerPage", String(limit));
    const r = await fetch(u, { signal: AbortSignal.timeout(10_000) });
    if (!r.ok) return [];
    const j: any = await r.json();
    return (j.hits ?? []).filter((h: any) => h?.title && (h.url || h.objectID)).map((h: any) => ({
      source: "Hacker News",
      title: h.title,
      url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
      meta: `${h.points ?? 0} points, ${h.num_comments ?? 0} comments, ${String(h.created_at ?? "").slice(0, 10)}`,
    }));
  } catch {
    return [];
  }
}

export async function signalsFor(queries: string[]): Promise<Signal[]> {
  const seen = new Set<string>();
  const out: Signal[] = [];
  for (const q of queries.slice(0, 3)) {
    for (const s of await hackerNews(q)) {
      if (seen.has(s.url)) continue;
      seen.add(s.url);
      out.push(s);
    }
  }
  return out.slice(0, 15);
}

export function formatSignals(s: Signal[]) {
  if (!s.length) return "(none fetched)";
  return s.map((x) => `- [${x.source}] ${x.title} — ${x.url}${x.meta ? ` (${x.meta})` : ""}`).join("\n");
}
