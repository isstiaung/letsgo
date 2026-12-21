#!/usr/bin/env node
// Stands in for `claude -p` in tests: picks a canned answer from the shape it is asked for, and echoes the brief back
// inside it so tests can check what Claude would have been told.
let brief = "";
for await (const d of process.stdin) brief += d;
const schema = JSON.parse(process.argv[process.argv.indexOf("--json-schema") + 1]);
const card = (title) => ({ title, who: "Clinic managers.", today: "They phone round.", changed: "Records went digital.", adjacent: [], tags: ["wedge"], market: "india" });
const has = (k) => k in schema.properties;
let out;
if (has("headline")) out = { headline: "You like dull problems with rich buyers.", leans_towards: [brief], steers_away: [], tensions: [], try_next: [] };
else if (has("threads")) out = {
  summary: brief.includes("# Follow-up") ? "A follow-up." : "You keep coming back to clinics.", threads: [{ title: "Clinics", note: "Booking is manual." }], needed: ["Call a clinic."], questions: ["Which city?"],
  cards: [{ ...card("Clinics cannot fill cancelled slots"), industry_id: "ind:made-up", subsector_id: null, customer_type: "b2b-smb", fit: "stretch", fit_note: "Close enough.", axis_tags: [], idea: { title: "Slot filler", body: "Text people on the waiting list." } }],
};
else if (has("markdown")) {
  const s = { score: 4, comment: "Sample." };
  out = { markdown: brief, scores: Object.fromEntries(Object.keys(schema.properties.scores.properties).map((k) => [k, s])), sources: [], verdict: "Worth a test.", changed: brief.includes("# Previous version") ? "A rival raised money." : null, next_steps: [{ kind: "talk", text: "Ask five clinic managers about no-shows", target: 5 }, { kind: "test", text: "Put up a landing page", target: 1 }] };
} else out = { cards: [card("Labs cannot reuse idle machines"), card("Dentists cannot share a sterilising room")] };
console.log(JSON.stringify({ type: "result", result: "", structured_output: out, total_cost_usd: 0 }));
