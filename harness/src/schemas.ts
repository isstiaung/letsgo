import { CLAUDE_SCORE_DIMENSIONS, L3_CARDS_PER_PATH, L3_EXTEND_CARDS_PER_PATH, MARKET_IDS } from "@letsgo/shared";

/**
 * Build the deck schema with the exact ids the job allows, so the model cannot echo a malformed subsector id.
 * Extend jobs take fewer cards per path and also return a market for each existing card (`retagIds`).
 */
export const deckSchemaFor = (subsectorIds: string[], customerTypes: string[], opts: { extend?: boolean; retagIds?: string[] } = {}) => {
  const range = opts.extend ? L3_EXTEND_CARDS_PER_PATH : L3_CARDS_PER_PATH;
  const retag = opts.extend && opts.retagIds?.length;
  return {
    type: "object",
    additionalProperties: false,
    required: retag ? ["paths", "retag"] : ["paths"],
    properties: {
      paths: {
        type: "array",
        minItems: 1,
        items: {
          type: "object",
          additionalProperties: false,
          required: ["subsector_id", "customer_type", "cards"],
          properties: {
            subsector_id: { type: "string", enum: subsectorIds },
            customer_type: { type: "string", enum: customerTypes },
            cards: {
              type: "array",
              minItems: range.min,
              maxItems: range.max,
              items: {
                type: "object",
                additionalProperties: false,
                required: ["title", "who", "today", "changed", "adjacent", "tags", "market"],
                properties: {
                  title: { type: "string" },
                  who: { type: "string" },
                  today: { type: "string" },
                  changed: { type: "string" },
                  adjacent: { type: "array", items: { type: "string" } },
                  tags: { type: "array", items: { type: "string" } },
                  market: { type: "string", enum: MARKET_IDS },
                },
              },
            },
          },
        },
      },
      ...(retag
        ? { retag: { type: "array", items: { type: "object", additionalProperties: false, required: ["id", "market"], properties: { id: { type: "string", enum: opts.retagIds }, market: { type: "string", enum: MARKET_IDS } } } } }
        : {}),
    },
  };
};

const score = { type: "object", additionalProperties: false, required: ["score", "comment"], properties: { score: { type: "integer", minimum: 1, maximum: 5 }, comment: { type: "string" } } };
export const reportSchema = {
  type: "object",
  additionalProperties: false,
  required: ["markdown", "scores", "sources", "verdict"],
  properties: {
    markdown: { type: "string", description: "The full report in markdown with the 11 numbered sections." },
    verdict: { type: "string", description: "One sentence, under 200 characters: the analyst's bottom line on whether to validate this idea next." },
    scores: {
      type: "object",
      additionalProperties: false,
      required: CLAUDE_SCORE_DIMENSIONS.map((d) => d.id),
      properties: Object.fromEntries(CLAUDE_SCORE_DIMENSIONS.map((d) => [d.id, score])),
    },
    sources: {
      type: "array",
      items: { type: "object", additionalProperties: false, required: ["title", "url"], properties: { title: { type: "string" }, url: { type: "string" }, note: { type: "string" } } },
    },
  },
};

export const seedCardSchema = {
  type: "object",
  additionalProperties: false,
  required: ["title", "who", "today", "changed", "adjacent", "tags", "industry_id", "subsector_id", "customer_type", "fit", "fit_note", "axis_tags"],
  properties: {
    title: { type: "string" }, who: { type: "string" }, today: { type: "string" }, changed: { type: "string" },
    adjacent: { type: "array", items: { type: "string" } }, tags: { type: "array", items: { type: "string" } },
    industry_id: { type: ["string", "null"] }, subsector_id: { type: ["string", "null"] }, customer_type: { type: ["string", "null"] },
    fit: { type: "string", enum: ["exact", "stretch", "none"] }, fit_note: { type: "string" },
    axis_tags: { type: "array", items: { type: "string" } },
  },
};
