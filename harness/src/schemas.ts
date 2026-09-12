import { CLAUDE_SCORE_DIMENSIONS, CUSTOMER_TYPES, L3_CARDS_PER_PATH } from "@letsgo/shared";

export const deckSchema = {
  type: "object",
  additionalProperties: false,
  required: ["paths"],
  properties: {
    paths: {
      type: "array",
      minItems: 1,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["subsector_id", "customer_type", "cards"],
        properties: {
          subsector_id: { type: "string" },
          customer_type: { type: "string", enum: CUSTOMER_TYPES.map((c) => c.id) },
          cards: {
            type: "array",
            minItems: L3_CARDS_PER_PATH.min,
            maxItems: L3_CARDS_PER_PATH.max,
            items: {
              type: "object",
              additionalProperties: false,
              required: ["title", "who", "today", "changed", "adjacent", "tags"],
              properties: {
                title: { type: "string" },
                who: { type: "string" },
                today: { type: "string" },
                changed: { type: "string" },
                adjacent: { type: "array", items: { type: "string" } },
                tags: { type: "array", items: { type: "string" } },
              },
            },
          },
        },
      },
    },
  },
};

const score = { type: "object", additionalProperties: false, required: ["score", "comment"], properties: { score: { type: "integer", minimum: 1, maximum: 5 }, comment: { type: "string" } } };
export const reportSchema = {
  type: "object",
  additionalProperties: false,
  required: ["markdown", "scores", "sources"],
  properties: {
    markdown: { type: "string", description: "The full report in markdown with the 11 numbered sections." },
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
