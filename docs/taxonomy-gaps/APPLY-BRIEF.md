# Brief for applying ADDITIONS.md to existing sector files

Read `DECISION.md`, `ADDITIONS.md` (your sectors' blocks, the "Dedupe and re-home" section, and
the "Moved to new sectors" table), and `WRITER-BRIEF.md` for the schema and quality bar.

For each of your sectors:
1. Append every row from its ADDITIONS block as a new sub-sector object: `id` exactly as
   proposed, `label`, a 1-2 sentence `description` written to the WRITER-BRIEF bar, `examples`
   (the two companies from the row, "Name — what it does"), one dated `tailwind`. Verify a company
   with WebFetch of its site or a reference page if you are not certain it exists and does that;
   drop or replace anything you cannot confirm. Do not exceed 20 sub-sectors in a file; if a block
   would push past 20, keep the Definite rows and the strongest Probable rows and list what you
   left out in your report.
2. Apply the "Dedupe and re-home" items that name your sectors: the designated home keeps its
   full text; every other copy gets exactly one added sentence at the end of its description
   pointing to the home ("Fuller entry: <sector>/<sub-sector id>."). Never delete or rename an
   existing id.
3. Apply the "Moved to new sectors" pointers that name your sectors the same way: one sentence
   at the end of the existing sub-sector's description ("Fuller entry: <new sector id>/<id>.").
   The `rooftop-distributed-solar` case is only a same-name across two files; sub-sector ids are
   namespaced by sector in the database, so treat it as an ordinary pointer, energy-utilities is
   the home.
4. Keep all existing ids, key order, ASCII rule, and the 8 customer_types. Do not touch other
   sectors' files.
5. Validate each file: parses, 9-20 sub-sectors, unique ids within the file, 8 customer keys in
   order, every example contains " — ". Then run
   `python3 -c "import json,glob;[json.load(open(f)) for f in glob.glob('shared/taxonomy/*.json')]"`
   from the repo root to be sure nothing else broke.

Report: per sector, sub-sectors before → after, pointers added, rows left out and why. Do not
paste file contents.
