/**
 * Loads shared/taxonomy/*.json into D1 as L1 industries, L2 sub-sectors and customer types.
 * Usage: tsx scripts/seed.ts --local | --remote
 * --config <file> and --persist-to <dir> are passed on to wrangler (used by the tests).
 * Idempotent: INSERT OR REPLACE by id, so hand edits to the JSON can be re-seeded.
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { resolve } from "node:path";
import { TaxonomyIndustry, CUSTOMER_TYPES } from "@letsgo/shared";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
const __dirname = dirname(fileURLToPath(import.meta.url));

const mode = process.argv.includes("--remote") ? "--remote" : "--local";
const dir = resolve(__dirname, "../../shared/taxonomy");
const files = readdirSync(dir).filter((f: string) => f.endsWith(".json")).sort();
const q = (s: unknown) => `'${String(s).replace(/'/g, "''")}'`;
const lines: string[] = [];
let sortI = 0;
for (const f of files) {
  const parsed = TaxonomyIndustry.safeParse(JSON.parse(readFileSync(resolve(dir, f), "utf8")));
  if (!parsed.success) {
    console.error(`invalid ${f}:`, parsed.error.flatten());
    process.exit(1);
  }
  const ind: TaxonomyIndustry = parsed.data;
  const indId = `ind:${ind.id}`;
  lines.push(
    `INSERT OR REPLACE INTO nodes (id, level, kind, parent_id, industry_id, label, description, meta, sort, generated, hidden) VALUES (${q(indId)}, 1, 'industry', NULL, ${q(indId)}, ${q(ind.label)}, ${q(ind.description)}, ${q(JSON.stringify({ examples: ind.examples, tailwinds: ind.tailwinds, tags: ind.tags }))}, ${sortI++}, 0, 0);`,
  );
  // Sub-sectors that were removed from the JSON are hidden, not deleted: swipes on them stay harmless and history intact.
  const keep = ind.subsectors.map((sub) => q(`sub:${ind.id}/${sub.id}`)).join(", ");
  lines.push(`UPDATE nodes SET hidden = 1 WHERE kind = 'subsector' AND industry_id = ${q(indId)} AND id NOT LIKE 'sub:%/custom-%' AND id NOT IN (${keep}) AND NOT EXISTS (SELECT 1 FROM nodes p WHERE p.parent_id = nodes.id AND p.kind = 'path');`);
  let s = 0;
  for (const sub of ind.subsectors) {
    const id = `sub:${ind.id}/${sub.id}`;
    lines.push(
      `INSERT OR REPLACE INTO nodes (id, level, kind, parent_id, industry_id, label, description, meta, sort, generated, hidden) VALUES (${q(id)}, 2, 'subsector', ${q(indId)}, ${q(indId)}, ${q(sub.label)}, ${q(sub.description)}, ${q(JSON.stringify({ examples: sub.examples, tailwinds: sub.tailwinds }))}, ${s++}, 0, 0);`,
    );
  }
  for (const ct of CUSTOMER_TYPES) {
    const id = `cust:${ind.id}/${ct.id}`;
    const desc = ind.customer_types[ct.id] ?? "";
    lines.push(
      `INSERT OR REPLACE INTO nodes (id, level, kind, parent_id, industry_id, label, description, meta, sort, generated, hidden) VALUES (${q(id)}, 2, 'customer', ${q(indId)}, ${q(indId)}, ${q(ct.label)}, ${q(desc)}, ${q(JSON.stringify({ customer_type: ct.id }))}, ${100 + s++}, 0, 0);`,
    );
  }
}
mkdirSync(resolve(__dirname, "../.seed"), { recursive: true });
const out = resolve(__dirname, "../.seed/taxonomy.sql");
writeFileSync(out, lines.join("\n") + "\n");
console.log(`${files.length} industries, ${lines.length} rows → ${out}`);
const passOn = ["--config", "--persist-to"].flatMap((f) => { const i = process.argv.indexOf(f); return i > 0 ? [f, JSON.stringify(process.argv[i + 1])] : []; }).join(" ");
execSync(`npx wrangler d1 execute letsgo-db ${mode} --file ${out} -y ${passOn}`, { stdio: "inherit", cwd: resolve(__dirname, "..") });
