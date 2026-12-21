import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { openBrowser, card, CUST, finishDeck, IND, L3, report, startServer, SUB, type Server } from "./server";

let s: Server;
before(async () => { s = await startServer(); }, { timeout: 180_000 });
after(async () => { await s?.stop(); });

const LONG_NOTE = "A long note that must be cut off with dots, not push the page wider. ".repeat(6).trim();
let cardId = "", ideaId = "";

test("bad input gets a 400 that names the fields", async () => {
  const r = await s.asha.post("/swipes", { node_id: 5, direction: "sideways" });
  assert.equal(r.status, 400);
  assert.ok(r.body.error.fieldErrors.node_id && r.body.error.fieldErrors.direction);
});

test("harness routes refuse founders, and founder routes refuse the harness", async () => {
  assert.equal((await s.asha.post("/harness/runs")).status, 403);
  assert.equal((await s.harness.get("/decks")).status, 403);
});

test("a mutual yes on an industry is a match and opens its deck", async () => {
  assert.equal((await s.asha.swipe(SUB, "yes")).status, 403, "cards below an unswiped industry stay locked");
  assert.equal((await s.asha.swipe(IND, "yes")).body.matched, false);
  assert.equal((await s.rohan.swipe(IND, "yes")).body.matched, true);
  assert.equal((await s.asha.get(`/deck-cards?id=${encodeURIComponent(`l2:${IND}`)}`)).status, 200);
});

test("the other founder's answer stays hidden until you swipe the card", async () => {
  await s.rohan.swipe(SUB, "no", "Rohan's private reason");
  const before = await s.asha.get(`/nodes/${encodeURIComponent(SUB)}`);
  assert.equal(before.body.theirs, null);
  assert.ok(!JSON.stringify(before.body).includes("private reason"));
  await s.asha.swipe(SUB, "yes");
  assert.equal((await s.asha.get(`/nodes/${encodeURIComponent(SUB)}`)).body.theirs.note, "Rohan's private reason");
});

test("swiping again without a note keeps the note; null clears it", async () => {
  const note = async () => (await s.rohan.get(`/nodes/${encodeURIComponent(SUB)}`)).body.mine.note;
  await s.rohan.swipe(SUB, "yes");
  assert.equal(await note(), "Rohan's private reason");
  await s.rohan.swipe(SUB, "yes", null);
  assert.equal(await note(), null);
  await s.rohan.swipe(SUB, "yes", LONG_NOTE);
});

test("deck generation: finish the deck, press the button, the harness writes the cards", async () => {
  await finishDeck(s.asha, `l2:${IND}`, [CUST]);
  await finishDeck(s.rohan, `l2:${IND}`, [CUST]);
  const g = await s.asha.post(`/industries/${encodeURIComponent(IND)}/generate`);
  assert.equal(g.status, 200, JSON.stringify(g.body));
  assert.equal((await s.rohan.post(`/industries/${encodeURIComponent(IND)}/generate`)).status, 409, "one job at a time");
  const [job] = (await s.harness.post("/harness/jobs/claim", { max: 1 })).body;
  assert.equal(job.pairs.length, 1);
  const done = await s.harness.post(`/harness/jobs/${job.id}/complete`, { model: "test", output: { paths: [{ subsector_id: SUB, customer_type: "b2b-smb", cards: [card("Sellers cannot prove what was in the parcel"), card("Shops cannot afford a night guard")] }] } });
  assert.equal(done.body.inserted, 2, JSON.stringify(done.body));
});

test("ideas need your own yes, then go through analysis and blind scoring", async () => {
  const cards = (await s.asha.get(`/deck-cards?id=${encodeURIComponent(L3)}`)).body.cards;
  cardId = cards[0].id;
  assert.equal((await s.asha.post("/ideas", { node_id: cardId, title: "Too early", body: "x" })).status, 409);
  await s.asha.swipe(cardId, "yes");
  await s.rohan.swipe(cardId, "yes", LONG_NOTE);
  ideaId = (await s.asha.post("/ideas", { node_id: cardId, title: "Packing-video proof", body: "Film each parcel." })).body.id;
  assert.equal((await s.asha.post(`/ideas/${ideaId}/analyse`)).body.status, "queued");
  assert.equal((await s.harness.post("/harness/ideas/claim")).body[0].id, ideaId);
  assert.equal((await s.harness.post(`/harness/ideas/${ideaId}/report`, report())).body.version, 1);
  assert.equal((await s.harness.post(`/harness/ideas/${ideaId}/report`, report())).status, 409, "a duplicate report is refused");
  await s.rohan.put(`/ideas/${ideaId}/score`, { discretionary: 4, excitement: 5, comment: null });
  assert.equal((await s.asha.get(`/ideas/${ideaId}`)).body.scores.length, 0, "Rohan's score is hidden until Asha scores");
  assert.equal((await s.asha.put(`/ideas/${ideaId}/score`, { discretionary: 5, excitement: 5, comment: null })).body.scores.length, 2);
  assert.equal((await s.asha.get("/shortlist")).body.length, 1);
});

test("a seeded idea shows by name on the Harness page", async () => {
  await s.asha.post("/seeds", { title: "Split the dinner bill", text: "A bot in the group chat that splits the dinner bill." });
  const jobs = (await s.asha.get("/health")).body.jobs;
  assert.ok(jobs.some((j: any) => j.kind === "seed_card" && j.payload.title === "Split the dinner bill"));
});

test("the app can be installed on a phone: every icon it names exists, on the path that skips login", async () => {
  const html = await (await fetch(s.url)).text();
  const links = [...html.matchAll(/<link rel="(manifest|apple-touch-icon)" href="([^"]+)"/g)].map((m) => m[2]!);
  assert.equal(links.length, 2);
  const manifest: any = await (await fetch(new URL(links.find((l) => l.endsWith(".json"))!, s.url))).json();
  assert.deepEqual([manifest.start_url, manifest.scope, manifest.display], ["/", "/", "standalone"]);
  const icons = [links.find((l) => l.endsWith(".png"))!, ...manifest.icons.map((i: any) => i.src)];
  for (const path of [...links, ...icons]) assert.ok(path.startsWith("/share/"), path);
  for (const path of icons) {
    const png = Buffer.from(await (await fetch(new URL(path, s.url))).arrayBuffer());
    assert.equal(png.subarray(1, 4).toString(), "PNG", `${path} is not an image`);
    const size = manifest.icons.find((i: any) => i.src === path)?.sizes ?? "180x180";
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, size, path);
  }
});

test("every page loads without errors and fits the screen, on a phone and a laptop", { timeout: 120_000 }, async () => {
  const pages = ["/", "/swipe/l1", `/swipe/${encodeURIComponent(L3)}`, "/matches", "/opportunities", "/activity", "/help", "/ideas", `/ideas/${ideaId}`, "/shortlist", "/profile", "/health"];
  const browser = await openBrowser();
  try {
    await Promise.all([[390, 844], [1280, 800]].map(async ([width, height]) => {
      const page = await browser.newPage({ viewport: { width, height } });
      const problems: string[] = [];
      page.on("pageerror", (e) => problems.push(e.message));
      page.on("response", (r) => { if (r.url().startsWith(s.url) && r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
      for (const path of pages) {
        await page.goto(s.url + path);
        await page.locator("h1").first().waitFor();
        await page.waitForLoadState("networkidle");
        const cut = await page.evaluate(() => {
          const right = document.documentElement.clientWidth;
          const wide = [...document.querySelectorAll("main .surface *, main header *")].filter((e) => {
            const surface = e.closest(".surface");
            const limit = surface ? surface.getBoundingClientRect().right : right;
            return (e as HTMLElement).offsetParent !== null && !e.closest(".truncate, [class*=overflow-]") && e.getBoundingClientRect().right > limit + 1;
          });
          return wide.slice(0, 3).map((e) => `${e.tagName} "${(e.textContent ?? "").slice(0, 40)}"`);
        });
        assert.deepEqual(cut, [], `${path} at ${width}px: content runs past its box`);
        if (path === "/opportunities" && width === 390) {
          const w = await page.locator("header p").first().evaluate((e) => e.getBoundingClientRect().width);
          assert.ok(w > 300, `the intro text is squeezed to ${w}px`);
        }
        if (path === "/health") assert.ok(await page.getByText("Seeded idea · Split the dinner bill").isVisible());
      }
      assert.deepEqual(problems, []);
      await page.close();
    }));
  } finally { await browser.close(); }
});
