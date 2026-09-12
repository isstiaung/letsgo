/** Runbooks are bundled at build time from docs/runbooks/*.md. Adding one is dropping a file there. */
const files = import.meta.glob("../../../docs/runbooks/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export interface Runbook { slug: string; title: string; description: string; audience: string[]; order: number; body: string }

function parse(path: string, raw: string): Runbook | null {
  const slug = path.split("/").pop()!.replace(/\.md$/, "");
  if (slug.toLowerCase() === "readme") return null;
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const fm: Record<string, string> = {};
  if (m) for (const line of m[1].split("\n")) { const i = line.indexOf(":"); if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  let body = m ? raw.slice(m[0].length) : raw;
  body = body.replace(/^# .*\n/, "").trim(); // the frontmatter title is the page header
  body = body.replace(/\]\(\.\/([a-z0-9-]+)\.md\)/g, "](/help/$1)"); // cross-links → in-app routes
  return {
    slug,
    title: fm.title ?? slug,
    description: fm.description ?? "",
    audience: (fm.audience ?? "").replace(/[\[\]]/g, "").split(",").map((s) => s.trim()).filter(Boolean),
    order: Number(fm.order ?? 999),
    body,
  };
}

export const runbooks: Runbook[] = Object.entries(files).map(([p, raw]) => parse(p, raw)).filter((r): r is Runbook => !!r).sort((a, b) => a.order - b.order);
