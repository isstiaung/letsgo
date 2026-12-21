/** Working ahead of the other founder: solo ideas, the Quick 15 round and the weekly reminder. */
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { openBrowser, openDeck, report, startServer, type Server } from "./server";

let s: Server;
let cards: { id: string; label: string }[] = [];
let ideaId = "";
const TITLE = "Asha's secret plan";
const QUICK = `/deck-cards?id=${encodeURIComponent("l3:quick")}`;
before(async () => {
  s = await startServer();
  cards = await openDeck(s, Array.from({ length: 20 }, (_, i) => `Shops cannot solve problem ${i + 1}`));
}, { timeout: 180_000 });
after(async () => { await s?.stop(); });

test("Quick 15 starts with cards the other founder has answered, whatever they said", async () => {
  assert.equal(cards.length, 20);
  await s.rohan.swipe(cards[18].id, "no");
  await s.rohan.swipe(cards[19].id, "yes");
  const q = (await s.asha.get(QUICK)).body;
  assert.equal(q.cards.length, 15);
  assert.deepEqual(q.cards.slice(0, 2).map((c: any) => c.id), [cards[18].id, cards[19].id]);
  assert.ok(!/theirs|standing|direction/.test(JSON.stringify(q)), "nothing about the other founder's answers");
});

test("one founder can write and analyse an idea alone, and nothing gives it away", async () => {
  await s.asha.swipe(cards[0].id, "yes");
  await s.asha.swipe(cards[1].id, "no");
  assert.equal((await s.asha.post("/ideas", { node_id: cards[1].id, title: "On a no", body: "x" })).status, 409);
  const made = await s.asha.post("/ideas", { node_id: cards[0].id, title: TITLE, body: "Build it." });
  assert.equal(made.body.standing, "waiting", JSON.stringify(made.body));
  ideaId = made.body.id;
  await s.asha.post(`/ideas/${ideaId}/analyse`);
  assert.equal((await s.harness.post("/harness/ideas/claim")).body[0].id, ideaId);
  await s.harness.post(`/harness/ideas/${ideaId}/report`, report());
  await s.asha.put(`/ideas/${ideaId}/score`, { discretionary: 5, excitement: 5 });
  for (const p of ["/ideas", "/shortlist", "/notifications", "/health", "/opportunities", "/matches", `/nodes/${encodeURIComponent(cards[0].id)}`]) {
    assert.ok(!JSON.stringify((await s.rohan.get(p)).body).includes(TITLE), `${p} names the idea`);
  }
  const seen = (await s.rohan.get("/opportunities")).body.industries.flatMap((i: any) => i.paths).flatMap((p: any) => p.cards).find((c: any) => c.id === cards[0].id);
  assert.deepEqual([seen.idea_count, seen.theirs, seen.standing], [0, null, null]);
  for (const r of [await s.rohan.get(`/ideas/${ideaId}`), await s.rohan.post(`/ideas/${ideaId}/analyse`), await s.rohan.put(`/ideas/${ideaId}/score`, { discretionary: 1, excitement: 1 })]) assert.equal(r.status, 404);
});

test("the other founder is told how many ideas are waiting, not where", async () => {
  assert.deepEqual((await s.rohan.get("/waiting-ideas")).body, { count: 1 });
  assert.deepEqual((await s.asha.get("/waiting-ideas")).body, { count: 0 }, "not your own ideas");
  const browser = await openBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, extraHTTPHeaders: { "x-dev-user": "rohan@example.com" } });
    await page.goto(s.url);
    await page.getByText("1 idea is waiting on cards you haven't answered.").waitFor();
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/hint.png` });
    await page.getByText("1 idea is waiting").click();
    await page.getByText("0 of 15").waitFor();
  } finally { await browser.close(); }
});

test("another founder's report never quotes an idea its author can't see", async () => {
  await s.rohan.swipe(cards[2].id, "yes");
  const own = (await s.rohan.post("/ideas", { node_id: cards[2].id, title: "Rohan's idea", body: "Build that." })).body.id;
  await s.rohan.post(`/ideas/${own}/analyse`);
  const [bundle] = (await s.harness.post("/harness/ideas/claim")).body;
  assert.equal(bundle.id, own);
  assert.ok(!JSON.stringify(bundle).includes(TITLE));
});

test("answering the card reveals the idea, once", async () => {
  await s.rohan.swipe(cards[0].id, "yes");
  assert.equal((await s.rohan.get("/waiting-ideas")).body.count, 0);
  assert.equal((await s.rohan.get(`/ideas/${ideaId}`)).body.standing, "match");
  await s.rohan.del(`/swipes/${encodeURIComponent(cards[0].id)}`);
  await s.rohan.swipe(cards[0].id, "no");
  const told = (await s.rohan.get("/notifications")).body.items.filter((n: any) => n.kind === "idea_new" && n.link === `/ideas/${ideaId}`);
  assert.equal(told.length, 1);
  assert.equal((await s.asha.get(`/ideas/${ideaId}`)).body.standing, "declined", "the idea and its report stay readable");
  const again = await s.asha.post("/ideas", { node_id: cards[0].id, title: "More", body: "x" });
  assert.equal(again.status, 409);
  assert.match(again.body.error, /Rohan said no/);
});

test("the weekly reminder goes out on Monday, once, only to listed founders", async () => {
  const sent = async () => (await s.rohan.get("/notifications")).body.items.filter((n: any) => n.kind === "nudge").length;
  await s.cron("2027-01-03T05:00:00Z");
  assert.equal(await sent(), 0, "not on a Sunday");
  await s.cron("2027-01-04T05:00:00Z");
  await s.cron("2027-01-04T05:15:00Z");
  assert.equal(await sent(), 1, s.log().slice(-1500));
  await s.cron("2027-01-11T05:00:00Z");
  assert.equal(await sent(), 2, "again the next week");
  assert.equal((await s.asha.get("/notifications")).body.items.filter((n: any) => n.kind === "nudge").length, 0);
});

test("a Quick 15 round in the browser is 15 cards, then ends", { timeout: 60_000 }, async () => {
  const browser = await openBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${s.url}/?level=3`);
    await page.getByText("Quick 15", { exact: true }).click();
    await page.getByText("0 of 15").waitFor();
    for (let i = 1; i <= 15; i++) {
      await page.keyboard.press("ArrowLeft");
      if (i < 15) await page.getByText(`${i} of 15`, { exact: true }).waitFor();
    }
    await page.getByText("Round finished").waitFor();
    await page.getByText("3 opportunity cards left for another day.").waitFor();
    if (process.env.SHOTS) {
      await page.screenshot({ path: `${process.env.SHOTS}/round.png` });
      for (const [name, path] of [["swipe", "/?level=3"], ["idea", `/ideas/${ideaId}`], ["opps", "/opportunities"]]) { await page.goto(s.url + path); await page.waitForLoadState("networkidle"); await page.screenshot({ path: `${process.env.SHOTS}/${name}.png` }); }
    }
  } finally { await browser.close(); }
});
