/* COLOR BOOK verification - headless Chrome, real assertions, real screenshots.
   Usage: node tests/verify.mjs [--headful]
   Playwright is loaded from the npx cache on this machine; override with SWATCH_PLAYWRIGHT. */
import path from "node:path";
import fs from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { startServer } from "./serve.mjs";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const SHOTS = path.join(ROOT, "screenshots");
const PW = process.env.SWATCH_PLAYWRIGHT || path.join(process.env.LOCALAPPDATA, "npm-cache", "_npx", "0b9ff77863cb6e9f", "node_modules", "playwright");

const EXPECTED_GROUPS = [
  ["Reds", 12], ["Oranges", 27], ["Yellows", 12], ["Greens", 21], ["Cyans", 15],
  ["Blues", 23], ["Purples", 15], ["Pinks", 7], ["Neutrals", 16],
];

let passes = 0, failures = 0;
const pageErrors = [], consoleErrors = [];

function check(label, ok, detail) {
  if (ok) { passes++; console.log(`PASS  ${label}`); }
  else { failures++; console.log(`FAIL  ${label}${detail ? " - " + detail : ""}`); }
}

async function main() {
  let chromium;
  try { ({ chromium } = require(PW)); }
  catch (e) { console.error("Could not load Playwright from " + PW); process.exit(2); }

  fs.mkdirSync(SHOTS, { recursive: true });
  const { server, url } = await startServer(0);
  const browser = await chromium.launch({ channel: "chrome", headless: !process.argv.includes("--headful") });

  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => pageErrors.push(String((e && e.message) || e)));
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

  await page.goto(url + "/index.html", { waitUntil: "load" });
  await page.waitForTimeout(300);

  /* structure */
  const rows = page.locator(".row");
  check("148 colour rows", (await rows.count()) === 148, String(await rows.count()));
  check("148 colour swatches", (await page.locator(".row").count()) === 148);
  check("9 colour groups", (await page.locator("section.group").count()) === 9,
    String(await page.locator("section.group").count()));
  check("no table markup", (await page.locator("table, tr, td, th").count()) === 0);
  check("no sticky labels bar", (await page.locator(".labels").count()) === 0);
  check("one script tag", (await page.locator("script").count()) === 1);
  check("page title names Color Book", (await page.title()).includes("Color Book"), await page.title());

  /* groups and their counts */
  const labels = await page.locator(".group-head h2").allInnerTexts();
  check("groups are in hue order", labels.join(", ") === EXPECTED_GROUPS.map((g) => g[0]).join(", "),
    labels.join(", "));

  for (let i = 0; i < EXPECTED_GROUPS.length; i++) {
    const [label, want] = EXPECTED_GROUPS[i];
    const got = Number(await page.locator(".group-head .group-count").nth(i).innerText());
    const inSection = await page.locator("section.group").nth(i).locator(".row").count();
    check(`${label}: count label ${want} and ${want} rows`, got === want && inSection === want,
      `label ${got}, rows ${inSection}`);
  }

  const total = await page.locator(".group-head .group-count").allInnerTexts();
  check("group counts add up to 148",
    total.reduce((sum, n) => sum + Number(n), 0) === 148, total.join(" + "));

  /* a known row */
  const firstRow = page.locator("section.group").first().locator(".row").first();
  check("first group starts with a red", (await page.locator("section.group").first().getAttribute("id")) === "red");
  check("a row shows three codes", (await firstRow.locator(".code").count()) === 3);
  check("every row shows three codes", (await page.locator(".row").evaluateAll(
    (rows) => rows.every((r) => r.querySelectorAll(".code").length === 3))));

  const rowFor = (name) => page.locator(".name", { hasText: new RegExp("^" + name + "$", "i") }).locator("..");
  const hexOf = async (name) => rowFor(name).locator(".code").first().innerText();
  check("aliceblue hex is #f0f8ff", (await hexOf("aliceblue")).trim() === "#f0f8ff", await hexOf("aliceblue"));
  const rgbOf = await rowFor("aliceblue").locator(".code").nth(1).innerText();
  const hslOf = await rowFor("aliceblue").locator(".code").nth(2).innerText();
  check("aliceblue rgb is rgb(240, 248, 255)", rgbOf.trim() === "rgb(240, 248, 255)", rgbOf);
  check("aliceblue hsl is hsl(208, 100%, 97%)", hslOf.trim() === "hsl(208, 100%, 97%)", hslOf);
  check("neutrals contain black and white",
    (await page.locator("section#neutral .name", { hasText: /^black$/ }).count()) === 1 &&
    (await page.locator("section#neutral .name", { hasText: /^white$/ }).count()) === 1);

  /* no filter box any more */
  check("no filter input on the page", (await page.locator("input").count()) === 0);

  /* copy */
  await firstRow.locator(".code").nth(0).click();
  await page.waitForTimeout(250);
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  check("clicking HEX copies it", /^#[0-9a-f]{6}$/.test(clip), clip);
  check("clicked code flashes .copied", (await page.locator(".row .code.copied").count()) >= 1);
  check("toast announces the copy", (await page.locator("#toast").innerText()).includes("copied"),
    await page.locator("#toast").innerText());

  await rowFor("aliceblue").locator(".code").nth(1).click();
  await page.waitForTimeout(250);
  const clip2 = await page.evaluate(() => navigator.clipboard.readText());
  check("clicking RGB copies the rgb() form", /^rgb\(\d+, \d+, \d+\)$/.test(clip2), clip2);

  await page.screenshot({ path: path.join(SHOTS, "desktop.png") });
  await page.screenshot({ path: path.join(SHOTS, "full.png"), fullPage: true });

  /* phone */
  const narrow = await ctx.newPage();
  await narrow.setViewportSize({ width: 390, height: 844 });
  await narrow.goto(url + "/index.html", { waitUntil: "load" });
  await narrow.waitForTimeout(200);
  const overflow = await narrow.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check("no horizontal overflow at 390 px", overflow <= 0, String(overflow));
  await narrow.screenshot({ path: path.join(SHOTS, "mobile.png") });

  check("no uncaught page errors", pageErrors.length === 0, pageErrors.join(" | "));
  check("no console errors", consoleErrors.length === 0, consoleErrors.join(" | "));

  await browser.close();
  server.close();

  console.log(`\nSUMMARY: ${passes} passed, ${failures} failed`);
  console.log("Screenshots: " + SHOTS);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((e) => { console.error(e); process.exit(2); });

