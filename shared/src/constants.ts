export const CUSTOMER_TYPES = [
  { id: "b2b-enterprise", label: "B2B enterprise" },
  { id: "b2b-mid-market", label: "B2B mid-market" },
  { id: "b2b-smb", label: "B2B SMB" },
  { id: "b2c", label: "B2C" },
  { id: "b2b2c", label: "B2B2C" },
  { id: "prosumer", label: "Prosumer" },
  { id: "government", label: "Government / public sector" },
  { id: "marketplace", label: "Marketplace / two-sided" },
] as const;
export type CustomerTypeId = (typeof CUSTOMER_TYPES)[number]["id"];
export const CUSTOMER_TYPE_LABEL: Record<string, string> = Object.fromEntries(
  CUSTOMER_TYPES.map((c) => [c.id, c.label]),
);

export const SWIPE_DIRECTIONS = ["yes", "no", "super"] as const;
export type SwipeDirection = (typeof SWIPE_DIRECTIONS)[number];
export const POSITIVE_SWIPES: readonly SwipeDirection[] = ["yes", "super"];

export const NODE_KINDS = ["industry", "subsector", "customer", "path", "opportunity"] as const;
export type NodeKind = (typeof NODE_KINDS)[number];

export const IDEA_STATUSES = ["draft", "queued", "analysing", "analysed", "failed"] as const;
export type IdeaStatus = (typeof IDEA_STATUSES)[number];

export const JOB_KINDS = ["generate_deck"] as const;
export type JobKind = (typeof JOB_KINDS)[number];
export const JOB_STATUSES = ["queued", "running", "done", "failed"] as const;
export type JobStatus = (typeof JOB_STATUSES)[number];

/** Claude-scored dimensions, in report order. */
export const CLAUDE_SCORE_DIMENSIONS = [
  { id: "market", label: "Market", hint: "Size and growth of the reachable market, with sources." },
  { id: "competition", label: "Competition", hint: "5 = open field, 1 = crowded with well-funded incumbents." },
  { id: "market_maturity", label: "Market maturity", hint: "Count of mature competitors (funded, revenue, >3 years old), named. 5 = none, 1 = many." },
  { id: "feasibility", label: "Feasibility", hint: "Can two people ship a credible v1 in ~3 months." },
  { id: "timing", label: "Timing", hint: "Why now; a tailwind that did not exist 2 years ago." },
  { id: "founder_fit", label: "Founder fit", hint: "Grounded in the founders' profiles and swipe notes." },
  { id: "risk_level", label: "Risk level", hint: "5 = low risk. Comment names the dominant risk: regulatory, technical, distribution, platform dependence, capital." },
] as const;
export type ClaudeScoreDimension = (typeof CLAUDE_SCORE_DIMENSIONS)[number]["id"];

/** Human-scored dimensions. Never pre-filled by Claude. */
export const HUMAN_SCORE_DIMENSIONS = [
  { id: "discretionary", label: "Discretionary", hint: "Your overall judgement after reading the report." },
  { id: "excitement", label: "Excitement", hint: "Gut level. How much do you want to build this." },
] as const;

export const MAX_IDEAS_PER_RUN = 5;
/** Must exceed one item's worst case: 2 attempts × CLAUDE_TIMEOUT_MIN (25). Items are claimed one at a time. */
export const LOCK_STALE_MINUTES = 60;
export const L3_CARDS_PER_PATH = { min: 8, max: 12 };
