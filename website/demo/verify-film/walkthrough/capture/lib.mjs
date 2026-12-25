// What every recording of the console is made with, as in the modernize v5 film (modernize-console/v5/capture/lib.mjs):
// a 1024x576 window, so the console's text is nearly twice the size it has in a 1920x1080 window, photographed at
// 3840x2160, so the film shows each photograph at exactly half its pixels; one photograph for each frame of film while
// something moves, and a mark naming the photograph that starts a movement. `hold` says how long a screen is read, and
// `box` records a part of the screen, in film px, for the film's spotlight.
// The console must be served at http://localhost:3011 in its demo mode, which serves Verify from in-browser data.
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const DIR = dirname(fileURLToPath(import.meta.url));
const IMG = join(DIR, "img"), STATES = join(DIR, "states");
mkdirSync(IMG, { recursive: true });
mkdirSync(STATES, { recursive: true });
export const HOST = "http://localhost:3011", W = 1024, H = 576;
// Film px per window px. Boxes are kept in film px (1920x1080).
const K = 1920 / W;
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
export const want = (n) => !ONLY || ONLY.includes(n);
const ease = (u) => u * u * (3 - 2 * u);
// Window px a frame that a scroll averages: 300 film px a second.
export const PAGE_PACE = 10 / K;

let browser = null;
export const errors = [];
const now = () => JSON.parse(readFileSync(join(DIR, "now.json"), "utf8")).now;

/** A page of the console at `path`, its clock held at `at` (ms since 1970; now.json's moment when not given). */
export async function open(path, at = now()) {
  browser ??= await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 3840 / W, colorScheme: "dark", reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
  page.setDefaultTimeout(9000);
  page.setDefaultNavigationTimeout(240000);
  await page.clock.setFixedTime(at);
  await page.goto(`${HOST}${path}${path.includes("?") ? "&" : "?"}demo=on`, { waitUntil: "domcontentloaded" });
  await page.locator("main").first().waitFor({ timeout: 90000 }).catch(() => {});
  await settle(page, 1500);
  await page.mouse.move(W - 1, H - 1);
  return page;
}
export async function close(page) { await page.context().close(); }
export async function finish() { await browser?.close(); if (errors.length) console.error("page errors:", [...new Set(errors)].slice(0, 6)); }

const BUSY = '[data-testid$="-loading"], .animate-pulse, [aria-busy="true"]';
/** Waits until nothing is loading and the page has stopped changing for `quiet` ms. */
export async function settle(page, quiet = 500) {
  await page.waitForFunction((busy) => !document.querySelector(busy), BUSY, { timeout: 20000 }).catch(() => console.error("  still loading"));
  let last = "", same = 0;
  for (let i = 0; i < 80 && same * 100 < quiet; i++) {
    const t = await page.evaluate(() => document.body.innerText.length + ":" + document.querySelectorAll("*").length);
    same = t === last ? same + 1 : 0; last = t;
    await page.waitForTimeout(100);
  }
}
/** Takes any fade or slide still running to its end, so no photograph holds a row half drawn. */
async function drawn(page) {
  await page.evaluate(async () => {
    for (const a of document.getAnimations()) if (a.effect?.getComputedTiming().iterations !== Infinity) a.finish();
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
}
const toFilm = (b) => ({ x: Math.round(b.x * K), y: Math.round(b.y * K), w: Math.round(b.width * K), h: Math.round(b.height * K) });
/** The box that holds every element `loc` matches, in film px. */
export async function boxOf(loc) {
  const n = await loc.count();
  if (!n) return null;
  const bs = [];
  for (let i = 0; i < n; i++) { const b = await loc.nth(i).boundingBox(); if (b) bs.push(b); }
  if (!bs.length) return null;
  const x0 = Math.min(...bs.map((b) => b.x)), y0 = Math.min(...bs.map((b) => b.y));
  const x1 = Math.max(...bs.map((b) => b.x + b.width)), y1 = Math.max(...bs.map((b) => b.y + b.height));
  return toFilm({ x: x0, y: y0, width: x1 - x0, height: y1 - y0 });
}

/** A recording of `page` under `name`. */
export function recording(page, name) {
  rmSync(join(IMG, name), { recursive: true, force: true });
  mkdirSync(join(IMG, name), { recursive: true });
  const seq = [], boxes = {};
  let nextMark = "first";
  const rec = {
    mark(m) { nextMark = m; },
    /** One photograph of the screen as it stands. */
    async frame({ wait = 30 } = {}) {
      if (wait) await page.waitForTimeout(wait);
      await drawn(page);
      const file = `${name}/${String(seq.length).padStart(4, "0")}.jpg`;
      await page.screenshot({ path: join(IMG, file), type: "jpeg", quality: 92 });
      seq.push({ img: file, ...(nextMark ? { mark: nextMark } : {}) });
      nextMark = null;
    },
    /** Records a part of the screen as it stands now: a locator (every match together) or a box in film px. */
    async box(key, target, pad = null) {
      const b = !target ? null : target.x !== undefined ? target : await boxOf(target);
      if (!b) { console.error(`  ${name}: no box for ${key}`); return; }
      boxes[key] = pad ? { x: b.x - pad, y: b.y - pad, w: b.w + 2 * pad, h: b.h + 2 * pad } : b;
    },
    /** Scrolls the part's own scrolling ancestor, eased, until the part's top is `top` window px down the screen. */
    async scrollTo(loc, top, { pace = PAGE_PACE } = {}) {
      if (!(await loc.count())) { console.error(`  ${name}: nothing to scroll to`); return; }
      const { from, dy } = await loc.first().evaluate((el, top) => {
        const scrolls = (q) => q.scrollHeight > q.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(q).overflowY);
        let p = el.parentElement;
        while (p && !scrolls(p)) p = p.parentElement;
        p = p ?? document.scrollingElement;
        p.setAttribute("data-film-scroll", "1");
        const want = el.getBoundingClientRect().top - top;
        return { from: p.scrollTop, dy: Math.max(-p.scrollTop, Math.min(want, p.scrollHeight - p.clientHeight - p.scrollTop)) };
      }, top);
      if (Math.abs(dy) < 4) return;
      const n = Math.max(14, Math.round(Math.abs(dy) / pace));
      for (let i = 0; i < n; i++) {
        await page.evaluate((y) => { document.querySelector("[data-film-scroll]").scrollTop = y; }, from + dy * ease((i + 1) / n));
        await rec.frame({ wait: 10 });
      }
      await page.evaluate(() => document.querySelector("[data-film-scroll]")?.removeAttribute("data-film-scroll"));
      await settle(page, 400);
      await rec.frame();
    },
    done() {
      writeFileSync(join(STATES, `${name}.json`), JSON.stringify({ seq, boxes }, null, 1));
      console.log(`${name}: ${seq.length} frames; boxes ${Object.keys(boxes).join(" ")}`);
    },
  };
  return rec;
}

/** A page of the console with `system` made the active system through the top bar's System menu. The demo data's
    store lives in the page, so the page is then moved between screens with `go`, never reloaded. */
export async function openAs(system, at) {
  const page = await open("/programs", at);
  await page.getByText("Loan Applications", { exact: true }).first().click();
  await page.waitForTimeout(600);
  await page.getByTestId(`system-option-${system}`).click();
  await page.waitForTimeout(1500);
  await page.keyboard.press("Escape");
  return page;
}
/** Moves `page` to `path` inside the console, as a link does, and waits until `expect` shows and the page is still. */
export async function go(page, path, expect) {
  // The console keeps a page's scroll across a move, so every scrolled part goes back to its top.
  const top = () => page.evaluate(() => document.querySelectorAll("*").forEach((e) => { if (e.scrollTop) e.scrollTop = 0; }));
  await top();
  await page.evaluate((u) => { history.pushState({}, "", u); dispatchEvent(new PopStateEvent("popstate")); }, path);
  if (expect) await page.getByText(expect, { exact: true }).first().waitFor({ timeout: 30000 }).catch(() => console.error(`  ${path}: no "${expect}"`));
  await settle(page, 1200);
  await top();
  await settle(page, 300);
  await page.evaluate(() => document.activeElement?.blur());
  await page.mouse.move(W - 1, H - 1);
}
