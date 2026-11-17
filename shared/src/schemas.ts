import { z } from "zod";
import { CLAUDE_SCORE_DIMENSIONS, CUSTOMER_TYPES, MARKET_IDS, SWIPE_DIRECTIONS } from "./constants";

/* ---------- taxonomy (seed content) ---------- */
export const TaxonomySubsector = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  description: z.string().min(1),
  examples: z.array(z.string()).default([]),
  tailwinds: z.array(z.string()).default([]),
});
export const TaxonomyIndustry = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  description: z.string().min(1),
  examples: z.array(z.string()).default([]),
  tailwinds: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  subsectors: z.array(TaxonomySubsector).min(1),
  customer_types: z.record(z.string(), z.string()),
});
export type TaxonomyIndustry = z.infer<typeof TaxonomyIndustry>;

/* ---------- API payloads ---------- */
export const SwipeInput = z.object({
  node_id: z.string().min(1),
  direction: z.enum(SWIPE_DIRECTIONS),
  note: z.string().max(500).optional().nullable(),
});

export const ProfileInput = z.object({
  answers: z.record(z.string(), z.any()),
});

export const IdeaInput = z.object({
  node_id: z.string().min(1),
  title: z.string().min(1).max(200),
  body: z.string().max(20000).default(""),
});
export const IdeaUpdate = z.object({
  title: z.string().min(1).max(200).optional(),
  body: z.string().max(20000).optional(),
});
export const IdeaScoreInput = z.object({
  discretionary: z.number().int().min(1).max(5).nullable(),
  excitement: z.number().int().min(1).max(5).nullable(),
  comment: z.string().max(2000).optional().nullable(),
});

export const CustomCardInput = z.object({
  kind: z.enum(["industry", "subsector"]),
  industry_id: z.string().optional(),
  label: z.string().min(2).max(80),
  description: z.string().min(1).max(500),
  examples: z.array(z.string().max(160)).max(5).optional(),
  tailwinds: z.array(z.string().max(240)).max(3).optional(),
});

export const SeedInput = z.object({ title: z.string().min(2).max(160), text: z.string().min(20).max(8000) });
export const SeedCardOutput = z.object({
  title: z.string().min(1).max(120),
  who: z.string().min(1),
  today: z.string().min(1),
  changed: z.string().min(1),
  adjacent: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  industry_id: z.string().nullable(),
  subsector_id: z.string().nullable(),
  customer_type: z.string().nullable(),
  axis_tags: z.array(z.string()).default([]),
  fit: z.enum(["exact", "stretch", "none"]),
  fit_note: z.string().default(""),
});
export const SeedComplete = z.object({ card: SeedCardOutput, model: z.string(), artifact_key: z.string().optional().nullable() });

/* ---------- harness: deck generation output ---------- */
export const GeneratedCard = z.object({
  title: z.string().min(1).max(120),
  who: z.string().min(1),
  today: z.string().min(1),
  changed: z.string().min(1),
  adjacent: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  market: z.enum(MARKET_IDS).optional(),
});
export const GeneratedPath = z.object({
  subsector_id: z.string(),
  customer_type: z.enum(["any", ...CUSTOMER_TYPES.map((c) => c.id as string)] as [string, ...string[]]),
  cards: z.array(GeneratedCard).min(1),
});
export const DeckOutput = z.object({
  paths: z.array(GeneratedPath).min(1),
  /** Extend jobs only: the market of each existing card, so older untagged cards can be filtered too. */
  retag: z.array(z.object({ id: z.string(), market: z.enum(MARKET_IDS) })).optional().default([]),
});
export type DeckOutput = z.infer<typeof DeckOutput>;

/* ---------- harness: report output ---------- */
const scoreEntry = z.object({ score: z.number().int().min(1).max(5), comment: z.string().min(1) });
export const ReportScores = z.object(
  Object.fromEntries(CLAUDE_SCORE_DIMENSIONS.map((d) => [d.id, scoreEntry])) as Record<
    (typeof CLAUDE_SCORE_DIMENSIONS)[number]["id"],
    typeof scoreEntry
  >,
);
export type ReportScores = z.infer<typeof ReportScores>;
export const ReportSource = z.object({ title: z.string(), url: z.string(), note: z.string().optional() });
export const ReportSubmit = z.object({
  markdown: z.string().min(1),
  scores: ReportScores,
  sources: z.array(ReportSource).default([]),
  verdict: z.string().max(400).optional().nullable(),
  model: z.string(),
  run_id: z.string().optional().nullable(),
  artifact_key: z.string().optional().nullable(),
});
export type ReportSubmit = z.infer<typeof ReportSubmit>;

export const DeckComplete = z.object({ output: DeckOutput, model: z.string(), artifact_key: z.string().optional().nullable() });
export const FailInput = z.object({ error: z.string().min(1) });
