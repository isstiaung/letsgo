/** Level 0: founder profile questions. Answers are stored as JSON keyed by question id. */
export type ProfileQuestion =
  | { id: string; label: string; help?: string; type: "multi"; options: { id: string; label: string }[]; allowNote?: boolean }
  | { id: string; label: string; help?: string; type: "single"; options: { id: string; label: string }[]; allowNote?: boolean }
  | { id: string; label: string; help?: string; type: "scale"; min: number; max: number; minLabel: string; maxLabel: string; allowNote?: boolean }
  | { id: string; label: string; help?: string; type: "text"; placeholder?: string };

export const PROFILE_SECTIONS: { id: string; title: string; questions: ProfileQuestion[] }[] = [
  {
    id: "where",
    title: "Where",
    questions: [
      {
        id: "build_for",
        label: "Markets we'd build for",
        help: "Where the first paying customers live.",
        type: "multi",
        options: [
          { id: "india", label: "India" },
          { id: "us", label: "United States" },
          { id: "uk_eu", label: "UK / EU" },
          { id: "sea", label: "Southeast Asia" },
          { id: "mena", label: "Middle East" },
          { id: "latam", label: "Latin America" },
          { id: "africa", label: "Africa" },
          { id: "global", label: "Global from day one" },
        ],
        allowNote: true,
      },
      {
        id: "build_from",
        label: "Where I'd be based",
        type: "multi",
        options: [
          { id: "india", label: "India" },
          { id: "us", label: "United States" },
          { id: "uk_eu", label: "UK / EU" },
          { id: "remote", label: "Anywhere, fully remote" },
        ],
        allowNote: true,
      },
    ],
  },
  {
    id: "what",
    title: "What kind of company",
    questions: [
      {
        id: "tech_depth",
        label: "Tech depth I'm up for",
        type: "multi",
        options: [
          { id: "deep_tech", label: "Deep tech / research-heavy" },
          { id: "applied_ai", label: "Applied AI" },
          { id: "pure_software", label: "Pure software" },
          { id: "tech_enabled_services", label: "Tech-enabled services" },
          { id: "hardware", label: "Hardware" },
        ],
        allowNote: true,
      },
      {
        id: "capital_profile",
        label: "Capital and time profile I'd accept",
        type: "multi",
        options: [
          { id: "bootstrap", label: "Bootstrappable" },
          { id: "venture", label: "Venture-scale, raise early" },
          { id: "regulatory", label: "Needs regulatory approval" },
          { id: "long_rd", label: "Long R&D before revenue" },
        ],
        allowNote: true,
      },
      {
        id: "gtm",
        label: "Go-to-market I'm willing to do myself",
        type: "multi",
        options: [
          { id: "plg", label: "Product-led / self-serve" },
          { id: "sales_led", label: "Sales-led, enterprise deals" },
          { id: "smb_sales", label: "High-velocity SMB sales" },
          { id: "marketplace", label: "Building marketplace liquidity" },
          { id: "consumer", label: "Consumer growth / content" },
          { id: "channel", label: "Channel / partnerships" },
        ],
        allowNote: true,
      },
      {
        id: "time_to_revenue",
        label: "Longest I can stomach before first revenue",
        type: "single",
        options: [
          { id: "3m", label: "3 months" },
          { id: "6m", label: "6 months" },
          { id: "12m", label: "12 months" },
          { id: "24m", label: "2 years" },
          { id: "more", label: "Longer, if the prize is big" },
        ],
      },
      {
        id: "outcome",
        label: "Outcome I'm aiming for",
        type: "single",
        options: [
          { id: "lifestyle", label: "Profitable, small, ours" },
          { id: "venture", label: "Venture-scale or nothing" },
          { id: "either", label: "Either, depends on the idea" },
        ],
      },
    ],
  },
  {
    id: "who",
    title: "Who I am",
    questions: [
      { id: "skills", label: "What I'm unusually good at", type: "text", placeholder: "Two or three things. Be specific." },
      { id: "insider", label: "Domains where I have insider access or unfair advantage", type: "text", placeholder: "Industries, networks, past jobs, family businesses." },
      { id: "refuse", label: "Things I refuse to build", type: "text", placeholder: "Categories, business models, customers." },
      { id: "risk", label: "Risk tolerance", type: "scale", min: 1, max: 5, minLabel: "Need a paycheck soon", maxLabel: "All in, long runway" },
      {
        id: "commitment",
        label: "When I can go full time",
        type: "single",
        options: [
          { id: "now", label: "Now" },
          { id: "3m", label: "Within 3 months" },
          { id: "6m", label: "Within 6 months" },
          { id: "traction", label: "Once there's traction" },
        ],
        allowNote: true,
      },
    ],
  },
];

export const PROFILE_QUESTIONS: ProfileQuestion[] = PROFILE_SECTIONS.flatMap((s) => s.questions);
