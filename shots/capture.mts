/**
 * README screenshots. Starts a throwaway local copy of the app (the same one the tests use), fills it with the
 * made-up state in sample.json, and writes docs/screenshots/*.png. Phone shots are 390×844 at 2x, desktop 1280×800.
 * Run with `npm run shots`. Nothing here calls Claude: this script plays the harness and posts the sample results.
 */
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { BrowserContext, Page } from "playwright";
import { IND, SUB, finishDeck, openBrowser, startServer, type Founder, type Res } from "../test/server";

const S = JSON.parse(readFileSync(new URL("./sample.json", import.meta.url), "utf8"));
const OUT = fileURLToPath(new URL("../docs/screenshots/", import.meta.url));
const PATH = "path:physical-security/ai-video-analytics-remote-guarding/any";
const DECK = `/swipe/${encodeURIComponent(`l3:${PATH}`)}`;
const MODEL = "sample";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const ok = (r: Res, what: string) => { if (r.status >= 400) throw new Error(`${what}: ${r.status} ${JSON.stringify(r.body).slice(0, 300)}`); return r.body; };
const enc = encodeURIComponent;

mkdirSync(OUT, { recursive: true });
const s = await startServer();
const browser = await openBrowser();
try {
  const phoneSize = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
  const phone = await browser.newContext(phoneSize);
  const dark = await browser.newContext({ ...phoneSize, colorScheme: "dark" });
  const desk = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const shot = async (ctx: BrowserContext, name: string, path: string, before?: (p: Page) => Promise<unknown>, fullPage = false) => {
    const page = await ctx.newPage();
    await page.goto(s.url + path);
    await page.waitForLoadState("networkidle");
    await sleep(900);
    if (before) { await before(page); await sleep(700); }
    await page.screenshot({ path: `${OUT}${name}.png`, fullPage });
    await page.close();
    console.log("shot", name);
  };
  /** Scroll so the first element with this text sits a little below the header. */
  const scrollTo = (text: string, gap = 90) => (page: Page) => page.getByText(text, { exact: false }).first().evaluate((e, g) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY - g), gap);
  const swipe = async (f: Founder, id: string, direction: string, note?: string) => ok(await f.swipe(id, direction, note), `swipe ${id}`);
  const harness = (path: string, body: unknown = {}) => s.harness.post(`/harness${path}`, body);
  /** Play the harness for one private task (mind dump, taste, more like this). */
  const task = async (output: unknown) => {
    const [t] = ok(await harness("/tasks/claim"), "claim task");
    ok(await harness(`/tasks/${t.id}/complete`, { output, model: MODEL }), `complete ${t.kind}`);
  };
  /** Play the harness for every queued idea: post its sample report. */
  const analyse = async (extra: (title: string) => object = () => ({})) => {
    const run = ok(await harness("/runs"), "run");
    const claimed = ok(await harness("/ideas/claim", { max: 5 }), "claim ideas");
    const list: any[] = claimed.ideas ?? claimed;
    for (const c of list) {
      const title = c.title ?? c.idea?.title;
      const it = S.ideas.find((x: any) => x.title === title);
      const base = { markdown: it.markdown, scores: it.scores, sources: [], verdict: it.verdict, next_steps: it.next_steps, model: MODEL };
      ok(await harness(`/ideas/${c.id ?? c.idea.id}/report`, { ...base, ...extra(title) }), `report ${title}`);
    }
    ok(await s.harness.patch(`/harness/runs/${run.id}`, { summary: { decks: { done: 0, failed: 0 }, seeds: { done: 0, failed: 0 }, tasks: { done: 0, failed: 0 }, ideas: { done: list.length, failed: 0 }, seconds: 1460 } }), "end run");
  };

  // 1. Industries. Asha has swiped every card before Physical security, so it is her next one; Rohan has swiped them all.
  const l1: { id: string }[] = ok(await s.asha.get("/deck-cards?id=l1"), "industries").cards;
  const yes = (who: "asha" | "rohan", id: string) => [...S.industries.both, ...S.industries[who]].includes(id.slice(4));
  for (const c of l1.slice(0, l1.findIndex((c) => c.id === IND))) await swipe(s.asha, c.id, yes("asha", c.id) ? "yes" : "no");
  for (const c of l1) await swipe(s.rohan, c.id, c.id === IND || yes("rohan", c.id) ? "yes" : "no");
  for (const f of [s.asha, s.rohan]) ok(await f.put("/profile", { answers: { build_for: { selected: ["india", "us", "uk_eu"] }, build_from: { selected: ["india"] } } }), "profile");
  await shot(phone, "swipe-industries", "/swipe/l1");

  // 2. Both say yes to one sub-sector and share no customer type, so the app opens a single "any buyer" deck.
  await swipe(s.asha, IND, "yes");
  await finishDeck(s.asha, `l2:${IND}`, [SUB, "cust:physical-security/b2b-enterprise"]);
  await finishDeck(s.rohan, `l2:${IND}`, [SUB, "cust:physical-security/b2c"]);
  ok(await s.asha.post(`/industries/${enc(IND)}/generate`), "generate");
  const [job] = ok(await harness("/jobs/claim", { max: 1 }), "claim deck");
  ok(await harness(`/jobs/${job.id}/complete`, { model: MODEL, output: { paths: [{ subsector_id: SUB, customer_type: "any", cards: S.deck }] } }), "deck");
  const cards: { id: string; label: string }[] = ok(await s.asha.get(`/deck-cards?id=${enc(`l3:${PATH}`)}`), "deck cards").cards;
  const card = (prefix: string) => { const c = cards.find((c) => c.label.startsWith(prefix)); if (!c) throw new Error(`no card: ${prefix}`); return c.id; };
  const answer = (set: Record<string, [string, string?]>, label: string) => Object.entries(set).find(([prefix]) => label.startsWith(prefix))?.[1] ?? ["no"];
  const [lastCard, lastDirection, lastNote] = S.swipes.asha_last as [string, string, string];
  for (const c of cards) {
    const [d, note] = answer(S.swipes.rohan, c.label);
    await swipe(s.rohan, c.id, d, note);
    if (c.label.startsWith(lastCard)) continue;
    const [d2, note2] = answer(S.swipes.asha, c.label);
    await swipe(s.asha, c.id, d2, note2);
  }
  // Asha's last card, in light and dark.
  await shot(phone, "swipe-opportunities", DECK);
  await shot(dark, "swipe-dark", DECK);
  await swipe(s.asha, card(lastCard), lastDirection, lastNote);

  // 3. Three ideas, their reports, a validation step in progress, a follow-up question and blind scores.
  const ideaId: Record<string, string> = {};
  for (const it of S.ideas) {
    const idea = ok(await s.asha.post("/ideas", { node_id: card(it.card), title: it.title, body: it.body }), `idea ${it.title}`);
    ideaId[it.card] = idea.id ?? idea.idea.id;
    ok(await s.asha.post(`/ideas/${ideaId[it.card]}/analyse`), "queue");
  }
  await analyse();
  const main = ideaId[lastCard]!;
  const talk = ok(await s.asha.get(`/ideas/${main}`), "idea").steps.find((x: any) => x.kind === "talk");
  ok(await s.asha.patch(`/ideas/${main}/steps/${talk.id}`, S.validation), "step");
  ok(await s.asha.post(`/ideas/${main}/analyse`, { focus: S.follow_up.focus }), "ask");
  await analyse((title) => { const it = S.ideas.find((x: any) => x.title === title); return { changed: S.follow_up.changed, markdown: it.markdown.replace(/^(## 1\.[^\n]*\n)/, `$1${S.follow_up.answer}`) }; });
  ok(await s.asha.put(`/ideas/${main}/watch`, { watch: true }), "watch");
  for (const [prefix, by] of Object.entries(S.human_scores) as [string, Record<"asha" | "rohan", [number, number]>][]) {
    for (const who of ["asha", "rohan"] as const) ok(await s[who].put(`/ideas/${ideaId[prefix]}/score`, { discretionary: by[who][0], excitement: by[who][1] }), "score");
  }
  // Face-off: Rohan has judged every pair, Asha all but one, so her page shows a pair and a ranking.
  const [a, b, c] = S.ideas.map((it: any) => ideaId[it.card]) as [string, string, string];
  for (const [x, y] of [[a, b], [a, c], [b, c]]) ok(await s.rohan.post("/faceoff", { a: x, b: y, winner: x }), "face-off");
  for (const [x, y] of [[a, b], [a, c]]) ok(await s.asha.post("/faceoff", { a: x, b: y, winner: x }), "face-off");

  // 4. A mind dump and a taste summary, both Asha's.
  ok(await s.asha.post("/dumps", { text: S.dump.text }), "dump");
  await task(S.dump.output);
  ok(await s.asha.post("/taste"), "taste");
  await task(S.taste);

  const collapse = async (page: Page) => {
    for (const name of ["AI infrastructure & tooling", "Climate & sustainability", "Elder care & aging", "Healthcare delivery & services"]) {
      const t = page.getByText(name, { exact: true });
      if (await t.count()) { await t.first().click(); await sleep(200); }
    }
  };
  await shot(phone, "matches", "/matches", collapse);
  await shot(phone, "opportunities", "/opportunities");
  await shot(phone, "card-detail", "/opportunities", (p) => p.getByText("Sellers and couriers cannot prove what was in the parcel").first().click());
  await shot(phone, "ideas", "/ideas");
  await shot(phone, "idea-report", `/ideas/${main}`);
  await shot(phone, "validation", `/ideas/${main}`, scrollTo("Write down what you learn", 130));
  await shot(phone, "idea-scorecard", `/ideas/${main}`, scrollTo("Your scores", 260));
  await shot(phone, "shortlist", "/shortlist");
  await shot(phone, "faceoff", "/faceoff");
  await shot(phone, "dump", "/dump", scrollTo(S.dump.output.summary.slice(0, 30), 150));
  await shot(phone, "taste", "/taste");
  await shot(phone, "activity", "/activity");
  await shot(phone, "add-card", "/?level=1", (p) => p.getByRole("button", { name: /Add (an )?industry/ }).click());
  await shot(phone, "profile", "/profile");
  await shot(phone, "help", "/help", undefined, true);
  await shot(desk, "desktop-matches", "/matches", collapse);
  await shot(desk, "desktop-opportunities", "/opportunities");
  await shot(desk, "desktop-idea", `/ideas/${main}`);

  // 5. Rohan asks for more cards like the parcels one and writes an idea on a new card alone. Asha's home page
  //    then says an idea is waiting, without saying where.
  ok(await s.rohan.post(`/nodes/${enc(card(lastCard))}/more`), "more like this");
  await task({ cards: S.more_like.cards });
  const fresh: { id: string; label: string }[] = ok(await s.rohan.get(`/deck-cards?id=${enc(`l3:${PATH}`)}`), "new cards").cards;
  const solo = fresh.find((x) => x.label === S.more_like.cards[0].title)!;
  await swipe(s.rohan, solo.id, "yes");
  ok(await s.rohan.post("/ideas", { node_id: solo.id, ...S.more_like.solo_idea }), "solo idea");
  await shot(phone, "overview", "/");
} finally {
  await browser.close();
  await s.stop();
}
