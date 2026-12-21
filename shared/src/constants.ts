/** The eight kinds of buyer. Swiped once per matched industry: "would you sell to this kind of buyer here?" */
export const CUSTOMER_TYPES = [
  { id: "b2b-enterprise", label: "B2B enterprise", definition: "Large organisations, thousands of staff, buying through procurement.", sell: "Sales-led: 6 to 12 month cycles, security and legal reviews, contracts in the six figures. Few customers, each one big." },
  { id: "b2b-mid-market", label: "B2B mid-market", definition: "Companies of roughly 100 to 2,000 people with real budgets but no procurement army.", sell: "Inside sales with demos, 1 to 3 month cycles, annual contracts in the tens of thousands." },
  { id: "b2b-smb", label: "B2B SMB", definition: "Small businesses, owner-run, 1 to 100 people.", sell: "High-velocity: self-serve or a short call, monthly pricing, churn is the enemy. Thousands of customers needed." },
  { id: "b2c", label: "B2C", definition: "Individuals paying for themselves.", sell: "Consumer growth: app stores, content, paid acquisition or virality. Small tickets, huge volume, retention is everything." },
  { id: "b2b2c", label: "B2B2C", definition: "You sell to a business that puts you in front of its customers.", sell: "Partnership-led: one deal opens a whole customer base, but the partner owns the relationship and the pace." },
  { id: "prosumer", label: "Prosumer", definition: "Individuals who buy like professionals: serious hobbyists, freelancers, power users.", sell: "Product-led: credit card, community and word of mouth, expanding into teams later." },
  { id: "government", label: "Government / public sector", definition: "Ministries, agencies, states, municipalities, public institutions.", sell: "Tenders and empanelment, long cycles, relationships and compliance matter more than product polish. Very sticky once in." },
  { id: "marketplace", label: "Marketplace / two-sided", definition: "You match supply and demand and take a cut.", sell: "Liquidity first: seed one side by hand in one city or niche, then the other. Take rate, not subscription." },
] as const;
export type CustomerTypeId = (typeof CUSTOMER_TYPES)[number]["id"];
/** Used only on paths: when both founders liked a sub-sector but agreed on no customer type in that industry. */
export const ANY_BUYER = "any";
export const CUSTOMER_TYPE_LABEL: Record<string, string> = {
  ...Object.fromEntries(CUSTOMER_TYPES.map((c) => [c.id, c.label])),
  [ANY_BUYER]: "Any buyer",
};

export const SWIPE_DIRECTIONS = ["yes", "no", "super"] as const;
export type SwipeDirection = (typeof SWIPE_DIRECTIONS)[number];
export const POSITIVE_SWIPES: readonly SwipeDirection[] = ["yes", "super"];

export const NODE_KINDS = ["industry", "subsector", "customer", "path", "opportunity"] as const;
export type NodeKind = (typeof NODE_KINDS)[number];

export const IDEA_STATUSES = ["draft", "queued", "analysing", "analysed", "failed"] as const;
export type IdeaStatus = (typeof IDEA_STATUSES)[number];

export const JOB_KINDS = ["generate_deck", "seed_card", "dump", "more_like", "taste"] as const;
/** Jobs only the founder who asked may see: each one gives away their answers or private notes. */
export const PRIVATE_JOB_KINDS = ["dump", "more_like", "taste"] as const;
/** A watched idea is analysed again once its latest report is this old. */
export const REFRESH_DAYS = 30;
export const STEP_KINDS = [
  { id: "talk", label: "Talk to people" },
  { id: "test", label: "Run a test" },
  { id: "research", label: "Find out" },
] as const;
/** The container every founder-seeded card hangs off. Always unlocked. */
export const SEEDED_PATH_ID = "path:seeded";
/** A short round of opportunity cards drawn from every open deck. A view, not a stored deck. */
export const QUICK_DECK_ID = "l3:quick";
export const QUICK_DECK_SIZE = 15;
export const AXIS_TAGS = ["rollup-holdco", "outcome-based-pricing", "embedded-bundle", "income-share-financing", "materials-science", "horizontal-ai-capability", "consumer-hardware-invention", "marketplace-play", "services-first", "moonshot"] as const;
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
/** Must exceed one item's worst case: 2 attempts × CLAUDE_TIMEOUT_MIN (45). Items are claimed one at a time. */
export const LOCK_STALE_MINUTES = 100;
export const L3_CARDS_PER_PATH = { min: 8, max: 12 };
/** Cards per path when an existing deck is extended with more markets. */
export const L3_EXTEND_CARDS_PER_PATH = { min: 4, max: 6 };

/** The market an opportunity card is about: where its first paying customers are. Ids match the profile's "Markets we'd build for". */
export const MARKETS = [
  { id: "india", label: "India" },
  { id: "us", label: "US" },
  { id: "uk_eu", label: "UK / EU" },
  { id: "sea", label: "Southeast Asia" },
  { id: "mena", label: "Middle East" },
  { id: "latam", label: "Latin America" },
  { id: "africa", label: "Africa" },
  { id: "global", label: "Global" },
] as const;
export const MARKET_IDS = MARKETS.map((m) => m.id) as unknown as [string, ...string[]];
export const MARKET_LABEL: Record<string, string> = Object.fromEntries(MARKETS.map((m) => [m.id, m.label]));
