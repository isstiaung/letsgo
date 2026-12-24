/** The link-preview image on the public share page: renders og.html to web/public/share/og.png. Run with `npm run shots:og`. */
import { fileURLToPath } from "node:url";
import { openBrowser } from "../test/server";

const browser = await openBrowser();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL("./og.html", import.meta.url).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: fileURLToPath(new URL("../web/public/share/og.png", import.meta.url)) });
await browser.close();
