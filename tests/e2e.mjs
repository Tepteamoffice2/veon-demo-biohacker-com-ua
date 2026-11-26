// Key homepage scenarios (ux/demo-home.md С1–С4) in a real browser, 320–1440 px.
// Usage: node tests/e2e.mjs [url]   (default http://localhost:4321/). Playwright comes from the studio tools (veon_pw.mjs).
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const studio = process.env.VEON_WEB_STUDIO || path.join(os.homedir(), "Desktop", "VEON WEB-STUDIO");
const { loadPlaywright, launchBrowser } = await import(pathToFileURL(path.join(studio, "quality/scripts/veon_pw.mjs")).href);
const url = process.argv[2] || "http://localhost:4321/";
const { chromium } = loadPlaywright();
const browser = await launchBrowser(chromium);
const fails = [];
const ok = (cond, msg) => { console.log(`${cond ? "PASS" : "FAIL"}  ${msg}`); if (!cond) fails.push(msg); };

for (const w of [320, 375, 390, 768, 1024, 1440]) {
  const page = await browser.newPage({ viewport: { width: w, height: w < 768 ? 844 : 900 } });
  await page.goto(url, { waitUntil: "networkidle" });
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  ok(sw <= w, `${w}px: no horizontal scroll (scrollWidth ${sw})`);
  // key elements fully inside the screen
  const spill = await page.evaluate((vw) => [...document.querySelectorAll(".site-header a, .site-header button, .hero .btn, .hero h1")]
    .filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect()).filter((r) => r.right > vw + 1 || r.left < -1).length, w);
  ok(spill === 0, `${w}px: header and hero controls inside the screen`);
  // fold: H1, Telegram button and goal tabs visible without scrolling
  const fold = await page.evaluate(() => {
    const vh = innerHeight, vis = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.top >= 0 && r.bottom <= vh; };
    return vis(".hero__title") && vis(".hero__actions .btn") && vis('[role="tab"][aria-selected="true"]');
  });
  ok(fold, `${w}px: H1, manager button and goal tabs on the first screen`);
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
ok((await page.locator("h1").count()) === 1, "one H1");
ok(await page.locator('script[type="application/ld+json"]').count() === 1, "JSON-LD present");
// С1: choose a goal, products change
await page.click("#tab-son-i-spokii");
ok(await page.isVisible("#goal-son-i-spokii") && !(await page.isVisible("#goal-enerhiia")), "С1: tab «Сон і спокій» shows its panel");
await page.focus("#tab-son-i-spokii");
await page.keyboard.press("ArrowLeft");
ok(await page.getAttribute("#tab-vidnovlennia", "aria-selected") === "true", "С1: arrow keys move between goals");
// С1: order sheet
await page.locator("#goal-vidnovlennia [data-order]").first().click();
ok(await page.isVisible("[data-sheet]"), "С1: «Замовити» opens the order sheet");
const tg = await page.locator('[data-sheet] a[href^="https://t.me/"]').count();
ok(tg === 1, "С1: sheet offers Telegram");
await page.keyboard.press("Escape");
ok(!(await page.isVisible("[data-sheet]")), "С1: Esc closes the sheet");
// С2: anchors and FutureLink
for (const id of ["pidbir", "tovary", "stany", "baza", "aktsii", "brendy", "haidy", "zamovlennia", "kontakty"]) ok(await page.locator(`#${id}`).count() === 1, `section #${id}`);
const bad = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")).filter((h) => { if (!h || h === "#") return true; try { return /(^|\.)biohacker\.com\.ua$/.test(new URL(h, location.href).hostname); } catch { return false; } }));
ok(bad.length === 0, `no links to the client's current site or empty links (${bad.join(", ")})`);
await page.locator("#baza .future-link").first().click({ force: true });
ok(await page.locator("#baza .future-link.is-noted").count() === 1, "С2: FutureLink shows «Розділ у розробці»");
// С3: terms accordion
await page.click('#zamovlennia summary:has-text("Оплата")');
ok(await page.locator("#zamovlennia details[open]").count() === 1, "С3: accordion keeps one section open");
// С4: header tone turns to night over the night blocks
await page.evaluate(() => document.getElementById("haidy").scrollIntoView());
await page.waitForTimeout(400);
ok(await page.getAttribute(".site-header", "data-tone") === "night", "header switches to night");
// mobile: bottom bar after the first screen, menu popover
const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
await m.goto(url, { waitUntil: "networkidle" });
ok(!(await m.locator("[data-bottom-bar].is-shown").count()), "390: bottom bar hidden on the first screen");
await m.evaluate(() => window.scrollTo(0, 1600));
await m.waitForTimeout(400);
ok(await m.locator("[data-bottom-bar].is-shown").count() === 1, "390: bottom bar after the first screen");
await m.evaluate(() => window.scrollTo(0, 0));
await m.click(".site-header__burger");
ok(await m.isVisible("#menu"), "390: burger opens the menu");
await m.click('#menu a[href="#kontakty"]');
await m.waitForTimeout(600);
ok(!(await m.isVisible("#menu")), "390: menu closes after choosing a section");
// reduced motion: content in place
const r = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await r.goto(url, { waitUntil: "networkidle" });
await r.evaluate(() => document.getElementById("brendy").scrollIntoView());
const scaleT = await r.evaluate(() => getComputedStyle(document.querySelector(".bar__fill")).transform);
ok(scaleT !== "none" && !/matrix\(0,/.test(scaleT), "reduced motion: brand bars at full length");

await browser.close();
console.log(fails.length ? `\nE2E: ${fails.length} FAIL` : "\nE2E: PASS");
process.exit(fails.length ? 1 : 0);
