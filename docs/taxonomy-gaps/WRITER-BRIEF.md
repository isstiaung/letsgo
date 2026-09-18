# Brief for taxonomy writers

You are writing new sector files for `shared/taxonomy/<id>.json`. Read `DECISION.md` first, then
the lens reports named for your sectors (`lens-*.md`), which contain draft sub-sector blocks.
Merge, improve and verify; do not copy blindly.

Schema (exact key order, no extra keys):
```json
{
  "id": "<sector id from DECISION.md>",
  "label": "<label from DECISION.md>",
  "description": "One plain sentence saying what this sector covers.",
  "examples": ["Name — what it does", "Name — what it does", "Name — what it does"],
  "tailwinds": ["Concrete change with a date, number, regulation or cost figure", "another", "optional third"],
  "tags": ["2-4 from: regulated, capital-intensive, fast-moving, winner-take-most, fragmented, india-strong, us-strong, global, hardware, services-heavy, ai-native, long-sales-cycle, consumer-scale"],
  "subsectors": [
    { "id": "<kebab-case, unique across the WHOLE taxonomy>", "label": "≤5 words", "description": "1-2 sentences: what activity, who operates in it today, scale or money where useful.", "examples": ["Name — what it does", "Name — what it does"], "tailwinds": ["One concrete dated change"] }
  ],
  "customer_types": { "b2b-enterprise": "…", "b2b-mid-market": "…", "b2b-smb": "…", "b2c": "…", "b2b2c": "…", "prosumer": "…", "government": "…", "marketplace": "…" }
}
```

Rules:
- 11 to 14 sub-sectors per sector, spanning the sector the way an operator would carve it, including the unglamorous operational corners.
- Sub-sector ids must not collide with any id in any existing file. Check with: `grep -rho '"id": "[^"]*"' shared/taxonomy/*.json | sort | uniq -d` after writing; also grep your proposed ids against existing files before choosing them.
- Examples: real companies only, 2 per sub-sector and 3 per sector, verified by web search when not certain. Mix global, US and India where real companies exist; never invent an Indian example. Format exactly "Name — what it does".
- Tailwinds: dated, numbered, named regulation or cost figure. No "AI is growing".
- customer_types: all 8 keys in that order; each sentence names concrete buyer archetypes in THIS sector; "Rare here: …" with a reason is fine.
- Plain ASCII except the " — " separator.
- Where the sector absorbs a topic that already exists as a sub-sector elsewhere (see the consolidation rule in DECISION.md), write the fuller entry here and do NOT edit the other file.
- Validate every file at the end: parses; 11-14 sub-sectors; unique ids; 8 customer keys in order; every example contains " — ".

Report back: per sector, the sub-sector count and the three examples you verified by search. Do not paste file contents.
