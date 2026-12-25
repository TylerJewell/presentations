// What every recording of the console is made with. The console is opened in a 1920x1080 window, the film's own
// size, at twice the pixels. A recording is a run of photographs: one is taken for each frame of film while
// something on the screen moves, and none while it holds, because the film holds the last photograph itself.
// A mark names the photograph that starts a segment; ../cues.json says when each segment plays.
// The console must be served at http://localhost:3011 from the capture worktree.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const DIR = dirname(fileURLToPath(import.meta.url));
const IMG = join(DIR, "img");
mkdirSync(IMG, { recursive: true });
export const HOST = "http://localhost:3011", IDEA = "001-loan-applications", W = 1920, H = 1080;
const FIXTURE = join(DIR, "..", "..", "v2", "fixture", "build.mjs");
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
export const want = (n) => !ONLY || ONLY.includes(n);
const statesFile = join(DIR, "states.json");
const save = (name, value) => { const all = existsSync(statesFile) ? JSON.parse(readFileSync(statesFile, "utf8")) : {}; all[name] = value; writeFileSync(statesFile, JSON.stringify(all, null, 1)); };
// A scroll or a pointer eases in and out, so nothing on screen starts or stops abruptly.
const ease = (u) => u * u * (3 - 2 * u);
// Film px a frame that a scroll averages: 300 px a second for a page, half that inside a panel.
export const PAGE_PACE = 10, PANEL_PACE = 5;

let browser = null;
export const errors = [];
/** Gives the console the idea's record at a stage of the film (see v2/fixture/build.mjs). */
export function stage(...args) { execFileSync("node", [FIXTURE, ...args.map((a) => (a.startsWith("--") ? a : `--stage=${a}`))], { stdio: "ignore" }); }
/** A page of the console at `path`, with the fixture at the given stage. */
export async function open(path, ...stageArgs) {
  stage(...stageArgs);
  await new Promise((r) => setTimeout(r, 2500));
  browser ??= await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, colorScheme: "dark", reducedMotion: "no-preference" });
  // The CLI's companion accepts the console only from port 3000; a request from this port is relayed without its origin.
  await ctx.route("http://127.0.0.1:9889/**", async (route) => {
    const headers = { ...route.request().headers() }; delete headers.origin; delete headers.referer;
    try { const res = await route.fetch({ headers }); await route.fulfill({ response: res, headers: { ...res.headers(), "access-control-allow-origin": "*" } }); } catch { await route.abort(); }
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
  page.setDefaultTimeout(6000);
  page.setDefaultNavigationTimeout(240000);
  await page.goto(`${HOST}${path}${path.includes("?") ? "&" : "?"}demo=on`, { waitUntil: "domcontentloaded" });
  await page.locator("main, [data-testid='page-layout']").first().waitFor({ timeout: 90000 }).catch(() => {});
  await settle(page, 900);
  await page.mouse.move(W - 1, H - 1);
  return page;
}
export const ideaPath = (station, more = "") => `/ideas?open=${IDEA}&station=${station}${more}`;
export async function close(page) { await page.context().close(); }
export async function finish() { await browser?.close(); if (errors.length) console.error("page errors:", [...new Set(errors)].slice(0, 6)); }

/** Waits until nothing is loading and the page has stopped changing for `quiet` ms. */
export async function settle(page, quiet = 500) {
  await page.waitForFunction(() => !document.querySelector('[data-testid$="-loading"], .animate-pulse, [aria-busy="true"]'), null, { timeout: 15000 }).catch(() => {});
  let last = "", same = 0;
  for (let i = 0; i < 80 && same * 100 < quiet; i++) {
    const now = await page.evaluate(() => document.body.innerText.length + ":" + document.querySelectorAll("*").length);
    same = now === last ? same + 1 : 0; last = now;
    await page.waitForTimeout(100);
  }
}
/** Opens the station's reader, unless it is already open: its button closes it again. */
export async function reader(page, testid) {
  await settle(page, 500);
  if (testid && (await page.getByTestId(testid).count())) return;
  await page.getByRole("button", { name: /^Read the / }).first().click().catch(() => console.error("  no reader button"));
  await settle(page, 900);
  await page.mouse.move(W - 1, H - 1);
}
const boxOf = async (loc) => { if (!(await loc.count())) return null; const b = await loc.first().boundingBox(); return b && { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
const centre = async (loc) => { const b = await loc.first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };

/** A recording of `page` under `name`. */
export function recording(page, name) {
  rmSync(join(IMG, name), { recursive: true, force: true });
  mkdirSync(join(IMG, name), { recursive: true });
  const seq = [], boxes = {};
  let nextMark = "first", pointer = null, scrollKeys = 0;
  const rec = {
    /** Names the next photograph, which starts a segment. */
    mark(m) { nextMark = m; },
    /** One photograph of the screen as it stands. */
    async frame({ soft = false, click = false, wait = 30 } = {}) {
      if (wait) await page.waitForTimeout(wait);
      const file = `${name}/${String(seq.length).padStart(4, "0")}.jpg`;
      await page.screenshot({ path: join(IMG, file), type: "jpeg", quality: 88 });
      seq.push({ img: file, cursor: pointer, click, mark: nextMark, ...(soft ? { soft: true } : {}) });
      nextMark = null;
    },
    /** Measures a part of the screen as it now stands, for a camera move or a spotlight. */
    async box(key, loc) { boxes[key] = await boxOf(loc).catch(() => null); if (!boxes[key]) console.error(`  ${name}: missing box ${key}`); return boxes[key]; },
    setBox(key, b) { boxes[key] = b; },
    /** Scrolls the part's own scrolling ancestor, eased, until the part's top is `top` px down the screen. Returns how to scroll back. */
    async scrollTo(loc, top, { pace = PAGE_PACE, mark, outer = false } = {}) {
      const key = `s${scrollKeys++}`;
      const { from, dy } = await loc.first().evaluate((el, [top, key, outer]) => {
        // The nearest scrolling ancestor; with `outer`, the page's own scroller, past any table that scrolls inside it.
        const scrolls = (q) => q.scrollHeight > q.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(q).overflowY);
        let p = null;
        for (let q = el.parentElement; q; q = q.parentElement) if (scrolls(q)) { p = q; if (!outer) break; }
        p = p ?? document.scrollingElement;
        p.setAttribute("data-film-" + key, "1");
        const want = el.getBoundingClientRect().top - top;
        return { from: p.scrollTop, dy: Math.max(-p.scrollTop, Math.min(want, p.scrollHeight - p.clientHeight - p.scrollTop)) };
      }, [top, key, outer]);
      await rec.scrollBy(key, from, dy, { pace, mark });
      return { key, from, dy };
    },
    async scrollBy(key, from, dy, { pace = PAGE_PACE, mark } = {}) {
      if (Math.abs(dy) < 4) return;
      if (mark) rec.mark(mark);
      const n = Math.max(14, Math.round(Math.abs(dy) / pace));
      for (let i = 0; i < n; i++) {
        await page.evaluate(([key, y]) => { document.querySelector(`[data-film-${key}]`).scrollTop = y; }, [key, from + dy * ease((i + 1) / n)]);
        await rec.frame();
      }
    },
    /** Puts a scroll back where it began. */
    async scrollBack(s, opts = {}) { if (s) await rec.scrollBy(s.key, s.from + s.dy, -s.dy, opts); },
    /** Sets a marked scroller's position at once, with no photographs: after the page is read again. */
    async restore(loc, top) {
      await loc.first().evaluate((el, top) => {
        let p = el.parentElement;
        while (p && !(p.scrollHeight > p.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(p).overflowY))) p = p.parentElement;
        (p ?? document.scrollingElement).scrollTop += el.getBoundingClientRect().top - top;
      }, top);
    },
    /** The pointer glides to the middle of a part (or to a point), a photograph a frame. */
    async point(target, { frames = 22, mark } = {}) {
      const to = Array.isArray(target) ? target : await centre(target);
      const from = pointer ?? [to[0] + 220, to[1] + 160];
      if (mark) rec.mark(mark);
      for (let i = 0; i < frames; i++) {
        const u = ease((i + 1) / frames);
        pointer = [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u];
        await page.mouse.move(pointer[0], pointer[1]);
        await rec.frame({ wait: 10 });
      }
    },
    /** Clicks where the pointer is aimed at `loc`, and photographs the screen once it has settled. */
    async click(loc, { quiet = 600, mark, after = 4 } = {}) {
      if (!pointer) await rec.point(loc);
      if (mark) rec.mark(mark);
      await loc.first().click();
      await rec.frame({ click: true, wait: 60 });
      await settle(page, quiet);
      for (let i = 0; i < after; i++) await rec.frame({ wait: 40 });
    },
    /** Puts the pointer away: later photographs carry none. */
    async park() { pointer = null; await page.mouse.move(W - 1, H - 1); },
    /** Types text into a field, a few characters a frame. */
    async type(loc, text, { per = 2, mark } = {}) {
      if (mark) rec.mark(mark);
      for (let k = per; k < text.length + per; k += per) { await loc.first().fill(text.slice(0, Math.min(k, text.length))); await rec.frame({ wait: 10 }); }
    },
    /** Rows arriving: every row is put away, then each comes in over `per` frames, one after another. */
    async reveal(rows, { per = 9, mark, max = 40 } = {}) {
      const n = Math.min(max, await rows.count());
      if (!n) { console.error(`  ${name}: nothing to reveal`); return; }
      const set = (k, u) => rows.nth(k).evaluate((el, u) => { el.style.opacity = String(u); el.style.transform = u < 1 ? `translateY(${(1 - u) * 6}px)` : ""; }, u);
      for (let k = 0; k < n; k++) await set(k, 0);
      // Rows past `max` come in with the last one.
      const rest = (u) => rows.evaluateAll((els, [n, u]) => els.slice(n).forEach((el) => { el.style.opacity = String(u); }), [n, u]);
      await rest(0);
      if (mark) rec.mark(mark);
      for (let k = 0; k < n; k++) for (let i = 0; i < per; i++) { await set(k, ease((i + 1) / per)); if (k === n - 1) await rest(ease((i + 1) / per)); await rec.frame({ wait: 5 }); }
    },
    /** Puts rows away before the first photograph, to be brought in later with reveal(). */
    async hide(rows) { await rows.evaluateAll((els) => els.forEach((el) => { el.style.opacity = "0"; })); },
    /** The newest turn of the transcript comes in over `n` frames: a line of tool use opens out and fades in, and a
        passage of the assistant's own words is written out. The transcript follows its own foot. `-1` puts it away. */
    async turn(n, { soft = false, mark } = {}) {
      const step = (i) => page.evaluate(([i, n]) => {
        const turns = [...document.querySelectorAll("[data-turn]")], el = turns[turns.length - 1];
        if (!el) return;
        // The transcript's own scrolling box, whether or not it has anything to scroll yet; never the page behind it.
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
        if (i < 0) { el.style.display = "none"; s.scrollTop = s.scrollHeight; return; }
        el.style.display = "";
        if (f.written) {
          let left = Math.round(f.chars * Math.min(1, (i + 1) / (n - 8)));
          for (const [node, text] of f.nodes) { node.nodeValue = text.slice(0, left); left = Math.max(0, left - text.length); }
        } else {
          const g = ease(Math.min(1, (i + 1) / 16));
          Object.assign(el.style, g < 1 ? { overflow: "hidden", maxHeight: f.h * g + "px", opacity: String(g) } : { overflow: "", maxHeight: "", opacity: "" });
        }
        const foot = s.scrollHeight - s.clientHeight;
        s.scrollTop = i >= n - 3 ? foot : s.scrollTop + (foot - s.scrollTop) * 0.3;
      }, [i, n]);
      await step(-1);
      await page.waitForTimeout(150);
      if (mark) rec.mark(mark);
      for (let i = 0; i < n; i++) { await step(i); await rec.frame({ soft: soft && i === 0, wait: 5 }); }
    },
    done() {
      save(name, { seq, h: H, boxes });
      console.log(`${name}: ${seq.length} frames (${(seq.length / 30).toFixed(1)} s moving); marks ${seq.map((f, i) => (f.mark ? `${f.mark}=${i}` : "")).filter(Boolean).join(" ")}`);
    },
  };
  return rec;
}
