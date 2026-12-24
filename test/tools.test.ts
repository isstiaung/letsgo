/** Mind dump, more like this, taste, validation, face-off and refresh, through the real harness with a stand-in for Claude. */
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { openBrowser, openDeck, startServer, type Server } from "./server";

let s: Server;
let cards: { id: string; label: string }[] = [];
const ideas: string[] = [];
const SECRET = "my landlord Prakash runs six clinics";
const all = async (f: Server["asha"], paths: string[]) => (await Promise.all(paths.map(async (p) => JSON.stringify((await f.get(p)).body)))).join("\n");
const EVERYWHERE = ["/dumps", "/health", "/notifications", "/opportunities", "/matches", "/decks", "/ideas", "/seeds", "/taste"];
const idea = async (i = 0) => (await s.asha.get(`/ideas/${ideas[i]}`)).body;
before(async () => {
  s = await startServer();
  cards = await openDeck(s, ["Clinics cannot chase payments", "Shops cannot count stock", "Farms cannot book cold storage"]);
}, { timeout: 180_000 });
after(async () => { await s?.stop(); });

test("a mind dump becomes cards for both founders, and its text stays private", async () => {
  assert.equal((await s.asha.post("/dumps", { text: "short" })).status, 400);
  const { job_id } = (await s.asha.post("/dumps", { text: `Been thinking: ${SECRET} and nobody fills the cancelled slots.` })).body;
  const log = await s.runHarness();
  assert.match(log, /"tasks":\{"done":1,"failed":0\}/, log);
  assert.ok(!log.includes("Prakash"), "the harness log keeps the text out");
  const [d] = (await s.asha.get("/dumps")).body;
  assert.equal(d.status, "done");
  assert.equal(d.result.cards.length, 1);
  assert.equal(d.result.questions[0], "Which city?");
  const seen = await all(s.rohan, [...EVERYWHERE, "/deck-cards?id=l3:path:seeded", `/nodes/${encodeURIComponent(d.result.cards[0].node_id)}`]);
  assert.ok(seen.includes("Clinics cannot fill cancelled slots"));
  assert.ok(!/Prakash|coming back to clinics|Slot filler/.test(seen));
  assert.equal((await s.rohan.post("/dumps", { text: "Following up on someone else's dump.", parent_id: job_id })).status, 404);
  await s.asha.post("/dumps", { text: "Pune, and mostly dental clinics.", parent_id: job_id });
  await s.runHarness();
  assert.equal((await s.asha.get("/dumps")).body.find((x: any) => x.parent_id === job_id).result.summary, "A follow-up.");
});

test("more like this adds cards to the deck without saying who asked or why", async () => {
  const path = `/nodes/${encodeURIComponent(cards[0].id)}/more`;
  assert.equal((await s.asha.post(path)).status, 409, "needs a yes");
  await s.asha.swipe(cards[0].id, "super");
  assert.equal((await s.asha.post(path)).status, 200);
  assert.equal((await s.asha.post(path)).status, 409, "once at a time");
  await s.runHarness();
  const L3 = "l3:path:physical-security/ai-video-analytics-remote-guarding/b2b-smb";
  const deck = (await s.asha.get(`/deck-cards?id=${L3}`)).body;
  assert.equal(deck.total, 5);
  const fresh = deck.cards.at(-1);
  assert.ok(!JSON.stringify(fresh).includes(cards[0].label));
  assert.ok(!/more_like|More like|more like/.test(await all(s.rohan, EVERYWHERE)));
  // Rohan hasn't answered the source card, so the new cards (which resemble it) don't exist for him yet.
  assert.equal((await s.rohan.get(`/deck-cards?id=${L3}`)).body.total, 3);
  assert.ok(!(await all(s.rohan, [...EVERYWHERE, `/deck-cards?id=${L3}`, "/deck-cards?id=l3:quick"])).includes(fresh.label));
  const summary = (await s.rohan.get("/decks")).body.find((d: any) => d.id === L3);
  assert.deepEqual([summary.total, summary.theirs_done], [3, 1]);
  assert.equal((await s.rohan.get(`/nodes/${encodeURIComponent(fresh.id)}`)).status, 404);
  assert.equal((await s.rohan.swipe(fresh.id, "yes")).status, 403);
});

test("a taste summary is private until shared", async () => {
  await s.asha.swipe(cards[1].id, "no", "Hate stock-taking");
  await s.asha.post("/taste");
  await s.runHarness();
  const mine = (await s.asha.get("/taste")).body.mine;
  assert.match(mine.leans_towards[0], /no: Shops cannot count stock .*Hate stock-taking/);
  assert.ok(!/# Founder: Rohan/.test(mine.leans_towards[0]));
  assert.equal((await s.rohan.get("/taste")).body.theirs, null);
  assert.ok(!/taste summary|Hate stock/i.test(await all(s.rohan, EVERYWHERE)));
  await s.asha.put("/taste/share", { shared: true });
  assert.equal((await s.rohan.get("/taste")).body.theirs.headline, mine.headline);
  await s.asha.put("/taste/share", { shared: false });
  assert.equal((await s.rohan.get("/taste")).body.theirs, null);
});

test("a report's next steps become a checklist, and what you learn reaches the next report", async () => {
  for (const [i, c] of [cards[0], cards[0], cards[0]].entries()) {
    const id = (await s.asha.post("/ideas", { node_id: c.id, title: `Idea ${i + 1}`, body: "Build it." })).body.id;
    ideas.push(id);
    await s.asha.post(`/ideas/${id}/analyse`);
  }
  await s.runHarness();
  const [talk] = (await idea()).steps;
  assert.deepEqual([(await idea()).steps.length, talk.target, talk.count], [2, 5, 0]);
  const step = `/ideas/${ideas[0]}/steps/${talk.id}`;
  await s.asha.patch(step, { count: 2, learned: "Both lose a day a week to this" });
  assert.equal((await s.rohan.patch(step, { count: 5 })).status, 404, "Rohan hasn't answered the card");
  await s.asha.post(`/ideas/${ideas[0]}/analyse`, { focus: "Has anyone tried this in Indonesia?" });
  await s.runHarness();
  const v2 = await idea();
  assert.match(v2.reports[0].markdown, /look into\nHas anyone tried this in Indonesia\?/);
  assert.match(v2.reports[0].markdown, /\[2 of 5\] talk: .*\n +What they learned: Both lose a day/);
  assert.equal(v2.reports[0].changed, "A rival raised money.");
  assert.equal(v2.focus, null);
  assert.equal(v2.steps.length, 2, "the touched step is kept, the untouched one replaced, none repeated");
  assert.equal(v2.steps.find((x: any) => x.id === talk.id).count, 2);
});

test("only watched ideas refresh, once their report is a month old", async () => {
  await s.asha.put(`/ideas/${ideas[0]}/watch`, { watch: true });
  await s.cron(new Date(Date.now() + 20 * 86_400_000).toISOString());
  assert.equal((await idea()).status, "analysed");
  await s.cron(new Date(Date.now() + 31 * 86_400_000).toISOString());
  assert.deepEqual([(await idea(0)).status, (await idea(1)).status], ["queued", "analysed"]);
  await s.runHarness();
  assert.equal((await idea()).reports.length, 3);
});

test("face-off ranks ideas, blind to the other founder's picks until you've judged the pair", async () => {
  const [x, y, z] = ideas as [string, string, string];
  assert.equal((await s.rohan.get("/faceoff")).body.total, 0, "Rohan can't see these ideas yet");
  assert.equal((await s.rohan.get("/waiting-ideas")).body.count, 3);
  for (const c of (await s.rohan.get("/deck-cards?id=l3:quick")).body.cards.filter((c: any) => c.id !== cards[0].id && !c.meta.seeded).slice(1)) await s.rohan.swipe(c.id, "no");
  assert.equal((await s.rohan.get("/waiting-ideas")).body.count, 0, "too few cards left to hint without pointing at one");
  await s.rohan.swipe(cards[0].id, "yes");
  assert.equal((await s.rohan.get("/deck-cards?id=l3:path:physical-security/ai-video-analytics-remote-guarding/b2b-smb")).body.total, 5, "answering the source card releases the cards made from it");
  for (const [a, b] of [[x, y], [x, z]]) await s.rohan.post("/faceoff", { a, b, winner: b });
  let f = (await s.asha.get("/faceoff")).body;
  assert.deepEqual([f.total, f.done, f.agree, f.ranking.length], [3, 0, null, 0]);
  await s.asha.post("/faceoff", { a: y, b: x, winner: x });
  f = (await s.asha.get("/faceoff")).body;
  assert.deepEqual(f.agree, { same: 0, of: 1 }, "only the pair both judged");
  assert.equal((await s.asha.post("/faceoff", { a: x, b: "nope", winner: x })).status, 400);
  await s.asha.post("/faceoff", { a: x, b: z, winner: z });
  await s.asha.post("/faceoff", { a: y, b: z, winner: null });
  f = (await s.asha.get("/faceoff")).body;
  assert.equal(f.next, null);
  assert.equal(f.ranking[0].id, z);
  await s.asha.del(`/ideas/${z}`);
  assert.equal((await s.asha.get("/faceoff")).body.total, 1);
});

test("more like this on a card from a mind dump leaves no blank name on the new cards", { timeout: 60_000 }, async () => {
  const dumpCard = (await s.asha.get("/dumps")).body.find((d: any) => d.result?.cards?.length).result.cards[0].node_id;
  await s.asha.swipe(dumpCard, "yes");
  assert.equal((await s.asha.post(`/nodes/${encodeURIComponent(dumpCard)}/more`)).status, 200);
  await s.runHarness();
  const deck = (await s.asha.get("/deck-cards?id=l3:path:seeded")).body.cards;
  const cousin = deck.find((c: any) => c.meta.seeded && !c.meta.seeded_by);
  assert.ok(cousin, "the new card sits in the seeded deck without a name on it");
  const browser = await openBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${s.url}/swipe/${encodeURIComponent("l3:path:seeded")}`);
    await page.getByText("Mapped to").first().waitFor();
    assert.ok(!/Seeded by\s*\./.test(await page.locator("body").innerText()));
  } finally { await browser.close(); }
});

test("the new screens work on a phone and a laptop", { timeout: 60_000 }, async () => {
  await s.rohan.post("/faceoff", { a: ideas[0], b: ideas[1], winner: null });
  const browser = await openBrowser();
  try {
    await Promise.all([[390, 844], [1280, 800]].map(async ([width, height]) => {
      const page = await browser.newPage({ viewport: { width: width!, height: height! } });
      const problems: string[] = [];
      page.on("pageerror", (e) => problems.push(e.message));
      page.on("response", (r) => { if (r.url().startsWith(s.url) && r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
      const visit = async (name: string, path: string, expect: string) => {
        await page.goto(s.url + path);
        await page.getByText(expect).first().waitFor({ timeout: 8000 });
        await page.waitForLoadState("networkidle");
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        assert.ok(over <= 0, `${path} at ${width}px scrolls sideways by ${over}px`);
        if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}-${width}.png`, fullPage: true });
      };
      await visit("home", "/", "Something on your mind?");
      await visit("taste", "/taste", "You like dull problems");
      await visit("faceoff", "/faceoff", "Ranking so far");
      await visit("health", "/health", "Your mind dump");
      await visit("ideapage", `/ideas/${ideas[0]}`, "What we learned");
      await visit("dump", "/dump", "Clinics cannot fill cancelled slots");
      if (width === 390) {
        await page.getByLabel("Mind dump").fill("A half-written thought that must survive a reload");
        await page.reload();
        assert.match(await page.getByLabel("Mind dump").inputValue(), /survive a reload/);
        await page.getByRole("button", { name: /Follow-up|card/ }).nth(1).click().catch(() => {});
        await page.getByText("Your idea, written up").first().click();
        await page.getByRole("button", { name: "Say yes and save as a draft" }).first().click();
        await page.getByText("Saved. Open the draft").waitFor();
      }
      assert.deepEqual(problems, []);
    }));
  } finally { await browser.close(); }
});
