// Captures the two screens of the style sample, one photograph for each frame of film while something moves:
//   live  the Ideas page with the idea open, unscrolled; the page scrolls down to the Discover station; the station
//         runs its research step, each new turn of the transcript streaming in at the foot of the transcript while
//         findings and sources arrive; the page scrolls back up to where it began
//   arch  the Design page of the console's sample system: scrolled down to the architecture map, an entity opened
//         to its design and scrolled to its lifecycle, then a workflow opened to its steps
//   node website/demo/modernize-console/v2/sample/capture.mjs [--only=live,arch]
// The console is recorded in a 1920x1080 window, the film's own size, at twice the pixels, so a whole console screen
// is one film frame and stays sharp when the camera goes into a part of it. Boxes and pointer positions are in that
// window's px. The console must be served at http://localhost:3011 from the capture worktree.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const DIR = dirname(fileURLToPath(import.meta.url));
const OUT = join(DIR, "capture"), IMG = join(OUT, "img");
mkdirSync(IMG, { recursive: true });
const HOST = "http://localhost:3011", IDEA = "001-loan-applications";
const VW = 1920, VH = 1080;
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
const want = (n) => !ONLY || ONLY.includes(n);
const STATES = existsSync(join(OUT, "states.json")) ? JSON.parse(readFileSync(join(OUT, "states.json"), "utf8")) : {};
const save = () => writeFileSync(join(OUT, "states.json"), JSON.stringify(STATES, null, 1));
const stage = (...args) => execFileSync("node", [join(DIR, "..", "fixture", "build.mjs"), ...args], { stdio: "ignore" });
// A scroll eases in and out, so nothing on screen starts or stops abruptly.
const ease = (u) => u * u * (3 - 2 * u);
// Film px a frame that a scroll averages: 300 px a second for a page, half that inside a panel.
const PAGE_PACE = 10, PANEL_PACE = 5;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2, colorScheme: "dark", reducedMotion: "no-preference" });
// The CLI's companion accepts the console only from port 3000; a request from this port is relayed without its origin.
await ctx.route("http://127.0.0.1:9889/**", async (route) => {
  const headers = { ...route.request().headers() }; delete headers.origin; delete headers.referer;
  try { const res = await route.fetch({ headers }); await route.fulfill({ response: res, headers: { ...res.headers(), "access-control-allow-origin": "*" } }); } catch { await route.abort(); }
});
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
page.setDefaultTimeout(6000);
page.setDefaultNavigationTimeout(240000);

async function settle(quiet = 500) {
  await page.waitForFunction(() => !document.querySelector('[data-testid$="-loading"], .animate-pulse, [aria-busy="true"]'), null, { timeout: 15000 }).catch(() => {});
  let last = "", same = 0;
  for (let i = 0; i < 80 && same * 100 < quiet; i++) {
    const now = await page.evaluate(() => document.body.innerText.length + ":" + document.querySelectorAll("*").length);
    same = now === last ? same + 1 : 0; last = now;
    await page.waitForTimeout(100);
  }
}
// Marks the scrolling ancestor of a part under `key`, and returns where it is scrolled to and how much further it
// must scroll for the part's top to sit `top` px down the screen.
const scroller = (loc, top, key) => loc.first().evaluate((el, [top, key]) => {
  let p = el.parentElement;
  while (p && !(p.scrollHeight > p.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(p).overflowY))) p = p.parentElement;
  p = p ?? document.scrollingElement;
  p.setAttribute("data-film-scroller", key);
  return { from: p.scrollTop, dy: Math.min(el.getBoundingClientRect().top - top, p.scrollHeight - p.clientHeight - p.scrollTop) };
}, [top, key]);
const scrollTo = (key, y) => page.evaluate(([key, y]) => { document.querySelector(`[data-film-scroller="${key}"]`).scrollTop = y; }, [key, y]);
const box = async (loc) => { if (!(await loc.count())) return null; const b = await loc.first().boundingBox(); return b && { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
const center = async (loc) => { const b = await loc.first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };

// The frames of one recording. shoot() runs a step, photographs the screen and measures any boxes the step names.
function recording(name) {
  rmSync(join(IMG, name), { recursive: true, force: true });
  mkdirSync(join(IMG, name), { recursive: true });
  const seq = [], boxes = {};
  return {
    async shoot(step) {
      let at = null;
      try { at = await step.act?.(); } catch (e) { console.error(`  ${name}: step ${step.mark ?? seq.length} failed: ${String(e).slice(0, 140)}`); }
      if (step.quiet !== undefined) await settle(step.quiet); else await page.waitForTimeout(step.wait ?? 30);
      const file = `${name}/${String(seq.length).padStart(3, "0")}.jpg`;
      await page.screenshot({ path: join(IMG, file), type: "jpeg", quality: 88 });
      seq.push({ img: file, cursor: at?.cursor ?? null, click: !!at?.click, mark: step.mark ?? null, ...(step.soft ? { soft: true } : {}) });
      for (const [k, fn] of Object.entries(step.boxes ?? {})) { boxes[k] = await box(fn()).catch(() => null); if (!boxes[k]) console.error(`  missing: ${k}`); }
    },
    async hold(n, mark) { for (let i = 0; i < n; i++) await this.shoot({ mark: i === 0 ? mark : undefined }); },
    // An eased scroll of `dy` px from `from`, a frame for each `pace` px, the last frame carrying `mark`.
    async scroll(key, from, dy, pace, mark, boxes) {
      const n = Math.max(12, Math.round(Math.abs(dy) / pace));
      for (let i = 0; i < n; i++) await this.shoot({ mark: i === n - 1 ? mark : undefined, boxes: i === n - 1 ? boxes : undefined, act: () => scrollTo(key, from + dy * ease((i + 1) / n)) });
    },
    done() {
      STATES[name] = { seq, h: VH, boxes };
      console.log(`${name}: ${seq.length} frames; marks ${seq.map((f, i) => (f.mark ? `${f.mark}=${i}` : "")).filter(Boolean).join(" ")}`);
      save();
    },
  };
}

/* ---------- live: the Discover station through its research step ---------- */
if (want("live")) {
  const TURNS = 14, SUB = 42;
  const rec = recording("live");
  // The console is given the station's record as it stands after `k` more turns, and the page is read again.
  const load = async (k) => {
    stage("--stage=live", `--step=${k}`, `--of=${TURNS + 2}`, "--span0=0.1", "--span1=0.47", "--turnsPer=1");
    await page.waitForTimeout(1500);
    // A running station polls, so the network never goes quiet: wait for the idea itself instead.
    if (k === 0) await page.goto(`${HOST}/ideas?open=${IDEA}&station=discover&demo=on`, { waitUntil: "domcontentloaded" }); else await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByTestId("expanded-idea").waitFor({ timeout: 60000 });
    await settle(500);
    // The reader stays open across a reload, and its button closes it again: press it only while the reader is shut.
    const station = page.getByTestId("discover-station");
    await station.waitFor({ timeout: 4000 }).catch(() => {});
    if (!(await station.count())) await page.getByRole("button", { name: /^Read the / }).first().click().catch(() => {});
    await station.waitFor({ timeout: 20000 }).catch(() => console.error("  no discover station"));
    await settle(700);
    await page.mouse.move(VW - 1, VH - 1);
  };
  // The newest turn of the transcript at step i of n: -1 puts it away with the transcript at its foot, as the
  // screen stood before the turn; then the turn comes in. A line of tool use opens out and fades in; a passage of
  // the assistant's own words is written out a few characters a frame. The transcript follows its own foot.
  const stream = (i, n) => page.evaluate(([i, n]) => {
    const turns = [...document.querySelectorAll("[data-turn]")], el = turns[turns.length - 1];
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

  await load(0);
  await rec.hold(2, "first");
  const down = await scroller(page.getByTestId("station-panel"), 64, "page");
  await rec.scroll("page", down.from, down.dy, PAGE_PACE, "down");
  for (let k = 1; k <= TURNS; k++) {
    await load(k);
    await scroller(page.getByTestId("station-panel"), 64, "page");
    await scrollTo("page", down.from + down.dy);
    await stream(-1, SUB);
    await page.waitForTimeout(150);
    // The station's figures and findings change with the new record; that first frame is marked to dissolve in.
    for (let i = 0; i < SUB; i++) await rec.shoot({ soft: i === 0, mark: i === 0 ? `turn${k}` : undefined, act: () => stream(i, SUB) });
  }
  await rec.hold(2, "ran");
  await rec.scroll("page", down.from + down.dy, -down.dy, PAGE_PACE, "up");
  await rec.hold(2, "last");
  rec.done();
}

/* ---------- arch: the architecture map, an entity's design and lifecycle, and a workflow's steps ---------- */
if (want("arch")) {
  stage("--stage=before");
  await page.waitForTimeout(2500);
  await page.goto(`${HOST}/design?demo=on`, { waitUntil: "domcontentloaded" });
  await page.getByTestId("anchor-architecture").waitFor({ timeout: 60000 });
  await settle(1200);
  await page.mouse.move(VW - 1, VH - 1);
  const map = page.getByTestId("architecture-map"), inMap = (n) => map.getByText(n, { exact: true }).first();
  const entity = inMap("LoanApplicationEntity"), workflow = inMap("UnderwritingWorkflow");
  const tray = page.getByTestId("tray-body"), section = (title) => tray.locator(".an").getByText(title, { exact: true }).first().locator("xpath=..");
  const aim = (loc, mark, boxes) => ({ mark, wait: 120, boxes, act: async () => { const c = await center(loc); await page.mouse.move(c[0], c[1]); return { cursor: c }; } });
  const open = (loc, mark, boxes) => ({ mark, quiet: 900, boxes, act: async () => { const c = await center(loc); await loc.click(); return { cursor: c, click: true }; } });
  const rec = recording("arch");
  await rec.hold(2, "top");
  const down = await scroller(page.getByTestId("anchor-architecture"), 84, "page");
  await rec.scroll("page", down.from, down.dy, PAGE_PACE, "scrolled");
  await rec.hold(2);
  await rec.shoot(aim(entity, "aim", { map: () => map }));
  await rec.shoot(open(entity, "entity", { tray: () => tray, callers: () => tray.locator(".an > *").first() }));
  // The tray scrolls down to the entity's lifecycle, with the whole screen in place.
  await rec.hold(1, "tray0");
  const inTray = await scroller(section(/^lifecycle$/i), 150, "tray");
  await rec.scroll("tray", inTray.from, inTray.dy, PANEL_PACE, "lifecycle", { lifecycle: () => section(/^lifecycle$/i) });
  await rec.hold(2);
  await rec.shoot({ mark: "closed", quiet: 500, act: async () => { await page.keyboard.press("Escape"); await page.mouse.move(VW - 1, VH - 1); return null; } });
  await rec.shoot(aim(workflow, "aim2"));
  await rec.shoot(open(workflow, "workflow", { steps: () => section(/^steps$/i) }));
  await rec.hold(2);
  rec.done();
}

await browser.close();
if (errors.length) console.error("page errors:", [...new Set(errors)].slice(0, 5));
