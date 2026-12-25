// What every recording of the console is made with: a 1024x576 window, so the console's text is nearly twice the size it
// has in a 1920x1080 window, photographed at 3840x2160, so the film shows each photograph at exactly half its pixels; one photograph for each frame of film while something moves, and a mark naming the photograph that starts a
// movement. `hold` says how long a screen is read, and `zoom` which part of the last screen the film goes into.
// The console must be served at http://localhost:3011 (../serve.sh), in its demo mode.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const DIR = dirname(fileURLToPath(import.meta.url));
// With --native, each photograph is taken at the size a station shot shows it, 1732x974, so the film places it
// pixel for pixel: the console's text is drawn by the browser at its final size and is never resampled. The part a
// scene goes into is photographed the same way, at the closer framing. These go to native/ and states-native/.
const NATIVE = process.argv.includes("--native");
const IMG = join(DIR, NATIVE ? "native" : "img"), STATES = join(DIR, NATIVE ? "states-native" : "states");
mkdirSync(IMG, { recursive: true });
mkdirSync(STATES, { recursive: true });
const FIXTURE = join(DIR, "..", "fixture", "build.mjs");
export const HOST = "http://localhost:3011", IDEA = "001-loan-applications", W = 1024, H = 576;
// Film px per window px. Pointers and the boxes the film goes into are kept in film px (1920x1080).
const K = 1920 / W;
// Device px per window px for a station shot's photograph: the screen is 1732 px wide on the film.
const SD = 1732 / W;
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
export const want = (n) => !ONLY || ONLY.includes(n);
const ease = (u) => u * u * (3 - 2 * u);
// Window px a frame that a scroll averages: 300 film px a second for a page, half that inside a panel.
export const PAGE_PACE = 10 / K, PANEL_PACE = 5 / K;

let browser = null;
export const errors = [];
export const ideaPath = (station, more = "") => `/ideas?open=${IDEA}&station=${station}${more}`;
/** Gives the console the idea's record at a stage of the film (see ../fixture/build.mjs). */
export function stage(...args) { execFileSync("node", [FIXTURE, ...args.map((a) => (a.startsWith("--") ? a : `--stage=${a}`))], { stdio: "ignore" }); }
const now = () => JSON.parse(readFileSync(join(DIR, "now.json"), "utf8")).now;

async function arrive(page, path) {
  await page.clock.setFixedTime(now());
  await page.goto(`${HOST}${path}${path.includes("?") ? "&" : "?"}demo=on`, { waitUntil: "domcontentloaded" });
  await page.locator("main, [data-testid='page-layout']").first().waitFor({ timeout: 90000 }).catch(() => {});
  await settle(page, 1200);
  await page.mouse.move(W - 1, H - 1);
}
/** A page of the console at `path`, with the fixture at the given stage. */
export async function open(path, ...stageArgs) {
  stage(...stageArgs);
  await new Promise((r) => setTimeout(r, 2500));
  browser ??= await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: NATIVE ? SD : 3840 / W, colorScheme: "dark", reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  // The mark that offers earlier turns of a long transcript turns like a loading one, so it is left undrawn.
  await ctx.addInitScript(() => addEventListener("DOMContentLoaded", () => { const s = document.createElement("style"); s.textContent = '[data-testid="transcript-older"]{visibility:hidden}'; document.head.append(s); }));
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
  page.setDefaultTimeout(9000);
  page.setDefaultNavigationTimeout(240000);
  await arrive(page, path);
  return page;
}
/** Another station, visit or page of the console, with the record that goes with it. */
export async function go(page, path, ...stageArgs) { stage(...stageArgs); await page.waitForTimeout(2000); await arrive(page, path); }
/** The page read again after the console is given a later record; the address keeps what is open. */
export async function reread(page, ...stageArgs) {
  stage(...stageArgs);
  await page.waitForTimeout(1500);
  await page.clock.setFixedTime(now());
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator("main").first().waitFor({ timeout: 60000 });
  await settle(page, 900);
  await page.mouse.move(W - 1, H - 1);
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
/** Brings the screen to its finished state before a photograph: a fade or slide still running is taken to its end,
    and every frame inside the page (a mock) has loaded, so no photograph holds a row half drawn. */
export async function drawn(page) {
  await page.waitForFunction(() => [...document.querySelectorAll("iframe")].every((f) => !f.contentDocument || f.contentDocument.readyState === "complete"), null, { timeout: 10000 }).catch(() => {});
  await page.evaluate(async () => {
    for (const a of document.getAnimations()) if (a.effect?.getComputedTiming().iterations !== Infinity) a.finish();
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
}
const boxOf = async (loc) => { if (!(await loc.count())) return null; const b = await loc.first().boundingBox(); return b && { x: Math.round(b.x * K), y: Math.round(b.y * K), w: Math.round(b.width * K), h: Math.round(b.height * K) }; };
const centre = async (loc) => { const b = await loc.first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };

/** A recording of `page` under `name`. */
export function recording(page, name) {
  rmSync(join(IMG, name), { recursive: true, force: true });
  mkdirSync(join(IMG, name), { recursive: true });
  const seq = [];
  let zoom = null, zoomAt = -1, nextMark = "first", pointer = null, scrollKeys = 0;
  const marks = new Set();
  const rec = {
    mark(m) { nextMark = m; },
    /** One photograph of the screen as it stands. */
    async frame({ soft = false, click = false, wait = 30 } = {}) {
      if (wait) await page.waitForTimeout(wait);
      await drawn(page);
      for (const m of await page.evaluate(() => {
        const found = [];
        for (const el of document.querySelectorAll('[data-testid="transcript-panel"], main')) {
          const t = el.innerText;
          for (const re of [/.{0,30}\*\*\w.{0,30}/g, /.{0,30}```.{0,30}/g, /^#{1,6} .{0,50}/gm, /.{0,30}`\w.{0,30}/g, /.{0,30}\|\s*-{3}.{0,20}/g, /.{0,30}NOT.?READY.{0,30}/g]) found.push(...(t.match(re) ?? []).slice(0, 3));
        }
        return found;
      })) if (marks.size < 8) marks.add(m);
      const file = `${name}/${String(seq.length).padStart(4, "0")}.${NATIVE ? "png" : "jpg"}`;
      await page.screenshot({ path: join(IMG, file), ...(NATIVE ? { type: "png" } : { type: "jpeg", quality: 92 }) });
      seq.push({ img: file, cursor: pointer && pointer.map((v) => v * K), click, ...(soft ? { soft: true } : {}), ...(nextMark ? { mark: nextMark } : {}) });
      nextMark = null;
    },
    /** The last screen photographed is read for `seconds`. */
    hold(seconds) { const f = seq.at(-1); f.hold = (f.hold ?? 0) + seconds; },
    /** Photographs the screen and holds it. */
    async still(seconds = 2, opts = {}) { await rec.frame(opts); rec.hold(seconds); },
    /** The part of the last screen the film goes into at the end of the scene: a box in film px, or a locator measured now. */
    async zoom(target) {
      zoom = target.x !== undefined ? target : await boxOf(target).catch(() => null);
      if (!zoom) { console.error(`  ${name}: nothing to go into`); return; }
      if (!NATIVE) return;
      // The framing film.js gives the part (its into()), photographed at the scale that framing shows it.
      const b = zoom, z = Math.min(1.8, 1920 / (b.w + 80), 1080 / (b.h + 80)), w = 1920 / z, h = 1080 / z;
      const cl = (x, a, c) => Math.min(c, Math.max(a, x));
      const x0 = cl(b.x + b.w / 2 - w / 2, 0, 1920 - w), y0 = cl(b.y + b.h / 2 - h / 2, 0, 1080 - h);
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: SD * z, mobile: false });
      await drawn(page);
      // Taken through the protocol: Playwright's own screenshot restores its device scale first.
      const { data } = await cdp.send("Page.captureScreenshot", { format: "png", clip: { x: x0 / K, y: y0 / K, width: w / K, height: h / K, scale: 1 } });
      writeFileSync(join(IMG, name, "zoom.png"), Buffer.from(data, "base64"));
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: SD, mobile: false });
      await cdp.detach();
      zoomAt = seq.length;
    },
    /** Scrolls the part's own scrolling ancestor, eased, until the part's top is `top` px down the screen. */
    async scrollTo(loc, top, { pace = PAGE_PACE } = {}) {
      if (!(await loc.count())) { console.error(`  ${name}: nothing to scroll to`); return; }
      const key = `s${scrollKeys++}`;
      const { from, dy } = await loc.first().evaluate((el, [top, key]) => {
        const scrolls = (q) => q.scrollHeight > q.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(q).overflowY);
        let p = el.parentElement;
        while (p && !scrolls(p)) p = p.parentElement;
        p = p ?? document.scrollingElement;
        p.setAttribute("data-film-" + key, "1");
        const want = el.getBoundingClientRect().top - top;
        return { from: p.scrollTop, dy: Math.max(-p.scrollTop, Math.min(want, p.scrollHeight - p.clientHeight - p.scrollTop)) };
      }, [top, key]);
      if (Math.abs(dy) < 4) return;
      const n = Math.max(14, Math.round(Math.abs(dy) / pace));
      for (let i = 0; i < n; i++) {
        await page.evaluate(([key, y]) => { document.querySelector(`[data-film-${key}]`).scrollTop = y; }, [key, from + dy * ease((i + 1) / n)]);
        await rec.frame({ wait: 10 });
      }
      await settle(page, 400);
      await rec.frame();
    },
    /** The pointer glides to the middle of a part, a photograph a frame. */
    async point(target, { frames = 22 } = {}) {
      if (!(await target.count())) { console.error(`  ${name}: nothing to point at`); return false; }
      const to = await centre(target);
      const from = pointer ?? [to[0] + 220 / K, to[1] + 160 / K];
      for (let i = 0; i < frames; i++) {
        const u = ease((i + 1) / frames);
        pointer = [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u];
        await page.mouse.move(pointer[0], pointer[1]);
        await rec.frame({ wait: 5 });
      }
      return true;
    },
    /** Points at `loc`, clicks it, and photographs the screen once it has settled. */
    async press(loc, { quiet = 600, hold = 0, frames = 22 } = {}) {
      if (!(await rec.point(loc, { frames }))) return;
      await loc.first().click();
      await rec.frame({ click: true, wait: 60 });
      await settle(page, quiet);
      for (let i = 0; i < 4; i++) await rec.frame({ wait: 40 });
      if (hold) rec.hold(hold);
    },
    async park() { pointer = null; await page.mouse.move(W - 1, H - 1); },
    /** Types text into a field, a few characters a frame. */
    async type(loc, text, { per = 2 } = {}) {
      if (!(await loc.count())) { console.error(`  ${name}: no field for ${text.slice(0, 30)}`); return; }
      for (let k = per; k < text.length + per; k += per) { await loc.first().fill(text.slice(0, Math.min(k, text.length))); await rec.frame({ wait: 5 }); }
    },
    /** The newest turn of the transcript comes in over `n` frames, and the transcript follows its own foot. */
    async turn(n = 36) {
      const step = (i) => page.evaluate(([i, n]) => {
        const turns = [...document.querySelectorAll("[data-turn]")], el = turns[turns.length - 1];
        if (!el) return;
        let s = el.parentElement;
        while (s && !/(auto|scroll)/.test(getComputedStyle(s).overflowY)) s = s.parentElement;
        const ease = (u) => u * u * (3 - 2 * u);
        if (!el.film) {
          const nodes = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          while (walk.nextNode()) nodes.push([walk.currentNode, walk.currentNode.nodeValue]);
          const chars = nodes.reduce((a, [, v]) => a + v.length, 0);
          el.film = { h: el.getBoundingClientRect().height, nodes, chars, written: chars > 220 && !el.querySelector("details") };
        }
        const f = el.film;
        if (i < 0) { el.style.display = "none"; if (s) s.scrollTop = s.scrollHeight; return; }
        el.style.display = "";
        if (f.written) {
          let left = Math.round(f.chars * Math.min(1, (i + 1) / (n - 8)));
          for (const [node, text] of f.nodes) { node.nodeValue = text.slice(0, left); left = Math.max(0, left - text.length); }
        } else {
          const g = ease(Math.min(1, (i + 1) / 12));
          Object.assign(el.style, g < 1 ? { overflow: "hidden", maxHeight: f.h * g + "px" } : { overflow: "", maxHeight: "" });
        }
        if (s) { const foot = s.scrollHeight - s.clientHeight; s.scrollTop = i >= n - 3 ? foot : s.scrollTop + (foot - s.scrollTop) * 0.3; }
      }, [i, n]);
      await step(-1);
      await page.waitForTimeout(100);
      for (let i = 0; i < n; i++) { await step(i); await rec.frame({ soft: i === 0, wait: 0 }); }
    },
    done() {
      if (NATIVE && zoom && zoomAt !== seq.length) console.error(`  ${name}: photographed after the part it goes into`);
      if (marks.size) console.log(`  ${name}: MARKS ${JSON.stringify([...marks])}`);
      writeFileSync(join(STATES, `${name}.json`), JSON.stringify({ seq, zoom }));
      console.log(`${name}: ${seq.length} frames, ${seq.reduce((n, f) => n + (f.hold ?? 0), 0)} s held${zoom ? ", goes into a part" : ""}`);
    },
  };
  return rec;
}
