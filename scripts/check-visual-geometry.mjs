/**
 * Phase 13A layout geometry checks against an isolated preview.
 * Usage: PHASE13_BASE=http://127.0.0.1:3143 node scripts/check-visual-geometry.mjs
 */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const pkg = require("playwright-core");
const { chromium } = pkg;
const base = process.env.PHASE13_BASE || "http://127.0.0.1:3143";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const failures = [];

await page.goto(`${base}/australian-visas-official-sources`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForSelector("h1");
const visas = await page.evaluate(() => {
  const grid = document.querySelector(".content-page--aus-visas-hub .content-page__grid");
  const media = document.querySelector(".content-page--aus-visas-hub .content-hero__media");
  const img = media?.querySelector("img");
  const aside = document.querySelector(".content-page--aus-visas-hub aside.content-page__aside");
  const main = document.querySelector(".content-page--aus-visas-hub .content-page__main");
  return {
    cols: grid ? getComputedStyle(grid).gridTemplateColumns : null,
    before: media ? getComputedStyle(media, "::before").content : null,
    filter: img ? getComputedStyle(img).filter : null,
    asideTop: aside ? aside.getBoundingClientRect().top + window.scrollY : null,
    mainBottom: main ? main.getBoundingClientRect().bottom + window.scrollY : null,
    overflowX: document.documentElement.scrollWidth - window.innerWidth,
  };
});
if (!visas.cols || visas.cols.trim().split(/\s+/).length !== 1) failures.push(`visas grid not single column: ${visas.cols}`);
if (visas.before && visas.before !== "none") failures.push(`visas hero ::before still active: ${visas.before}`);
if (visas.filter && visas.filter !== "none") failures.push(`visas img filter: ${visas.filter}`);
if (visas.asideTop != null && visas.mainBottom != null && visas.asideTop < visas.mainBottom - 2) failures.push("aside still beside main");
if (visas.overflowX > 0) failures.push(`visas overflowX ${visas.overflowX}`);

await page.goto(`${base}/information-finder`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForSelector("h1");
const assessment = await page.evaluate(() => {
  const grids = [...document.querySelectorAll("div")].filter((d) => String(d.className).includes("grid") && /STEP 1/i.test(d.textContent || "") && d.children.length >= 4);
  const g = grids[0];
  return { cols: g ? getComputedStyle(g).gridTemplateColumns : null, children: g ? g.children.length : 0 };
});
const colCount = assessment.cols ? assessment.cols.trim().split(/\s+/).length : 0;
if (colCount !== 2) failures.push(`assessment steps expected 2 cols, got ${colCount}: ${assessment.cols}`);

await page.goto(`${base}/about`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForSelector("h1");
const about = await page.evaluate(() => {
  const heading = [...document.querySelectorAll("h2")].map((h) => h.textContent.trim()).find((t) => /team|faces/i.test(t));
  const imgs = [...document.querySelectorAll("img")].filter((i) => /hero-brisbane-river-cbd-hd/.test(i.getAttribute("src") || "") && i.closest("[class*='team'], [class*='magnetic']"));
  return { heading, teamHeroImgs: imgs.length };
});
if (!about.heading || /human faces/i.test(about.heading)) failures.push(`about heading still faces-style: ${about.heading}`);
if (about.teamHeroImgs > 0) failures.push(`about still uses repeated hero photos in team cards: ${about.teamHeroImgs}`);

await browser.close();
if (failures.length) {
  console.error("GEOMETRY FAIL\n" + failures.join("\n"));
  process.exit(1);
}
console.log("GEOMETRY PASS", { visas, assessment, about });
