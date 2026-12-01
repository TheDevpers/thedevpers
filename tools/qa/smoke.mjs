import { createRequire } from "node:module";
// createRequire so a globally installed Playwright (NODE_PATH) also works.
const { chromium } = createRequire(import.meta.url)("playwright");
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.QA_URL || "http://localhost:4173/";
const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), "screenshots");
const PAGES = ["Services", "Portfolio", "Process", "Packages", "Tech Stack", "Contact"];
fs.mkdirSync(OUT, { recursive: true });

let failed = false;
const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE_URL);
  await page.waitForTimeout(6000); // intro
  await page.screenshot({ path: path.join(OUT, `${w}-home.png`) });
  for (const name of PAGES) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.click('button[aria-label="Open menu"]');
    await page.waitForTimeout(700);
    await page.locator(`[role=dialog] [aria-label="${name}"]`).first().click();
    await page.waitForTimeout(2600);
    await page.screenshot({ path: path.join(OUT, `${w}-${name.replace(" ", "")}.png`) });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (overflow) { failed = true; console.error(`✗ ${w}px ${name}: horizontal overflow`); }
  }
  if (errors.length) { failed = true; console.error(`✗ ${w}px errors:`, errors); }
  else console.log(`✓ ${w}px: all pages load without errors`);
  await page.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
