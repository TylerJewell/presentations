// Captures the Ideas page in demo mode for the film: one image for each state the film shows, and the frames of each
// interaction (typing the idea, opening it, the drag along the timeline, the sign-off) as they happen in the browser.
//   node website/demo/ideas-film/capture/capture.mjs [--only=list,drag]
// The console must be served at http://localhost:3000 (kalix-console, branch tyler/ideas-record). Images are taken at
// device scale 2, so the film can zoom to twice the size and stay sharp. The workspace states use a viewport 2200 px
// tall, so the page lays out with nothing scrolled inside it and every state shares one set of page coordinates; the
// film's camera does the scrolling. Writes capture/img/<state>.jpg, capture/img/<sequence>/<n>.jpg and
// capture/states.json: each state's image, its height, and the boxes of the parts the film points at, in page px.
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");

const DIR = dirname(fileURLToPath(import.meta.url));
const IMG = join(DIR, "img");
mkdirSync(IMG, { recursive: true });
const BASE = "http://localhost:3000/ideas?demo=on";
const IDEA = "002-notices-contests-notifications";
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
const STATES = existsSync(join(DIR, "states.json")) ? JSON.parse(readFileSync(join(DIR, "states.json"), "utf8")) : {};
const SHORT = 1080, TALL = 2200;

const browser = await chromium.launch();
const errors = [];

async function open(query, height) {
  const ctx = await browser.newContext({ viewport: { width: 1920, height }, deviceScaleFactor: 2, colorScheme: "dark", reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  page.setDefaultTimeout(4000);
  page.setDefaultNavigationTimeout(30000);
  await page.goto(`${BASE}${query ? "&" + query : ""}`, { waitUntil: "networkidle" });
  await settle(page, 600, true);
  return page;
}

// Waits until nothing is loading and the page has stopped changing for 0.6 s.
async function settle(page, quiet = 600, park = false) {
  await page.waitForFunction(() => !document.querySelector('[data-testid$="-loading"], .animate-pulse, [aria-busy="true"]'), null, { timeout: 15000 }).catch(() => {});
  let last = "", same = 0;
  for (let i = 0; i < 60 && same * 100 < quiet; i++) {
    const now = await page.evaluate(() => document.body.innerText.length + ":" + document.querySelectorAll("*").length);
    same = now === last ? same + 1 : 0; last = now;
    await page.waitForTimeout(100);
  }
  // A parked pointer keeps hover states out of a still; never during a drag, where it would move the drag.
  if (park) await page.mouse.move(1919, 1);
}

const union = (bs) => { bs = bs.filter(Boolean); if (!bs.length) return null;
  const x = Math.min(...bs.map((b) => b.x)), y = Math.min(...bs.map((b) => b.y));
  return { x, y, w: Math.max(...bs.map((b) => b.x + b.w)) - x, h: Math.max(...bs.map((b) => b.y + b.h)) - y }; };
const r = (b) => b && { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width ?? b.w), h: Math.round(b.height ?? b.h) };

// A part of the page, by locator, as a box in page px. A missing part is reported, never guessed.
async function box(page, name, loc) {
  const n = await loc.count();
  if (!n) { console.error(`  missing: ${name}`); return null; }
  return r(await loc.first().boundingBox());
}
async function boxes(page, spec) {
  const out = {};
  for (const [name, fn] of Object.entries(spec)) {
    const v = await fn(page);
    if (v && typeof v.count === "function") out[name] = await box(page, name, v);
    else if (Array.isArray(v)) out[name] = v;
    else out[name] = v ?? null;
    if (out[name] === null) console.error(`  missing: ${name}`);
  }
  return out;
}

async function still(page, name, height, spec = {}) {
  const file = `${name}.jpg`;
  await page.screenshot({ path: join(IMG, file), type: "jpeg", quality: 92 });
  STATES[name] = { img: file, h: height, boxes: await boxes(page, spec) };
  console.log(`${name}: ${Object.keys(STATES[name].boxes).length} boxes`);
  save();
}

// A recorded interaction: each step acts on the page, waits for it to settle and takes a frame. The cursor position of
// each frame is kept, so the film can draw the pointer where the real one was.
async function sequence(page, name, height, steps, spec = {}) {
  mkdirSync(join(IMG, name), { recursive: true });
  const frames = [];
  for (const step of steps) {
    const at = await step.act(page);
    if (step.wait) await page.waitForTimeout(step.wait); else await settle(page, step.quiet ?? 250);
    const file = `${name}/${String(frames.length).padStart(3, "0")}.jpg`;
    await page.screenshot({ path: join(IMG, file), type: "jpeg", quality: 90 });
    frames.push({ img: file, cursor: at?.cursor ?? null, click: !!at?.click, mark: step.mark ?? null });
  }
  STATES[name] = { seq: frames, h: height, boxes: await boxes(page, spec) };
  console.log(`${name}: ${frames.length} frames`);
  save();
}

const save = () => writeFileSync(join(DIR, "states.json"), JSON.stringify(STATES, null, 1));
const want = (n) => !ONLY || ONLY.includes(n);
const tid = (id) => (p) => p.getByTestId(id);
const text = (t, exact = true) => (p) => p.getByText(t, { exact });
const center = async (loc) => { const b = await loc.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };

/* ---------- the list ---------- */
const LIST = {
  needs: async (p) => { const all = p.getByTestId("idea-row").filter({ hasText: "Needs you" }); const n = await all.count();
    const bs = []; for (let i = 0; i < n; i++) bs.push(r(await all.nth(i).getByText("Needs you", { exact: true }).boundingBox())); return bs; },
  needsAll: async (p) => { const all = p.getByTestId("idea-row").filter({ hasText: "Needs you" }); const n = await all.count();
    const bs = []; for (let i = 0; i < n; i++) bs.push(r(await all.nth(i).getByText("Needs you", { exact: true }).boundingBox())); return union(bs); },
  rows: async (p) => { const all = p.getByTestId("idea-row"); const n = await all.count(); const bs = []; for (let i = 0; i < n; i++) bs.push(r(await all.nth(i).boundingBox())); return union(bs); },
  row1: (p) => p.getByTestId("idea-row").first(),
  rail1: (p) => p.getByTestId("station-bar").first(),
  rails: async (p) => { const all = p.getByTestId("station-bar"); const n = await all.count(); const bs = []; for (let i = 0; i < n; i++) bs.push(r(await all.nth(i).boundingBox())); return union(bs); },
  start: (p) => p.getByRole("button", { name: "Start with an idea" }),
  title: (p) => p.getByRole("heading", { name: /Ideas/ }).first(),
};
if (want("list")) { const p = await open("", SHORT); await still(p, "list", SHORT, LIST); await p.context().close(); }

/* ---------- Start with an idea: typed in the dialog ---------- */
if (want("start")) {
  const p = await open("", SHORT);
  const WORDS = "Tell a declined applicant why, and let them contest the decision.";
  const startBtn = p.getByRole("button", { name: "Start with an idea" });
  const steps = [
    { act: async () => ({ cursor: await center(startBtn) }), wait: 50, mark: "list" },
    { act: async () => { const c = await center(startBtn); await startBtn.click(); return { cursor: c, click: true }; }, quiet: 400, mark: "open" },
  ];
  for (let k = 3; k <= WORDS.length + 2; k += 3) {
    const part = WORDS.slice(0, Math.min(k, WORDS.length));
    steps.push({ act: async (pg) => { await pg.getByTestId("start-idea-words").fill(part); return { cursor: null }; }, wait: 60, mark: k >= WORDS.length ? "typed" : null });
  }
  steps.push({ act: async (pg) => { const l = pg.getByTestId("start-idea-lane-internal"); return { cursor: await center(l) }; }, wait: 50, mark: "to-lane" });
  steps.push({ act: async (pg) => { const l = pg.getByTestId("start-idea-lane-internal"); const c = await center(l); await l.click(); return { cursor: c, click: true }; }, quiet: 300, mark: "lane" });
  steps.push({ act: async (pg) => { const l = pg.getByTestId("start-idea-limit"); const c = await center(l); await l.click(); return { cursor: c, click: true }; }, wait: 120, mark: "to-limit" });
  for (const part of ["$", "$4", "$40", "$400"])
    steps.push({ act: async (pg) => { const l = pg.getByTestId("start-idea-limit"); await l.fill(part); return { cursor: await center(l) }; }, wait: 80, mark: part === "$400" ? "limit" : null });
  await sequence(p, "start", SHORT, steps, {
    dialog: (pg) => pg.getByRole("dialog"),
    words: tid("start-idea-words"),
    lane: tid("start-idea-lane"),
    limit: tid("start-idea-limit"),
    laneLimit: async (pg) => union([r(await pg.getByTestId("start-idea-lane").boundingBox()), r(await pg.getByTestId("start-idea-limit").boundingBox())]),
  });
  await p.context().close();
}

/* ---------- the workspace ---------- */
const STATION_NAMES = ["Discover", "Specify", "Clarify", "Plan", "Tasks", "Implement", "Review", "Conform", "Ship"];
const WS = {
  header: (p) => p.getByTestId("expanded-idea").locator("h2, h3").first(),
  workspace: tid("expanded-idea"),
  facts: async (p) => union([r(await p.getByTestId("expanded-idea").getByText("Lane", { exact: true }).first().boundingBox()), r(await p.getByTestId("idea-cost").boundingBox()),
    r(await p.getByText("After each station", { exact: true }).boundingBox()), r(await p.getByRole("radiogroup").filter({ hasText: "Step" }).first().boundingBox().catch(() => null))]),
  cost: tid("idea-cost"),
  advance: async (p) => { const label = r(await p.getByText("After each station", { exact: true }).boundingBox());
    const btn = r(await p.getByText("Continue", { exact: true }).first().boundingBox()); return union([label, btn]); },
  timeline: tid("timeline"),
  plot: tid("timeline-plot"),
  highlight: tid("timeline-highlight"),
  tlHeading: tid("timeline-heading"),
  rail: tid("station-rail"),
  // Each station card: the smallest element around the station name that is card-sized.
  stations: (p) => p.evaluate((names) => names.map((n) => {
    const labels = [...document.querySelectorAll('[data-testid="station-rail"] *')].filter((e) => e.childElementCount === 0 && e.textContent.trim() === n);
    for (const l of labels) { let e = l; while (e && e.parentElement) { const r = e.getBoundingClientRect(); if (r.width > 140 && r.width < 220 && r.height > 90) return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; e = e.parentElement; } }
    return null; }), STATION_NAMES),
  panel: tid("station-panel"),
  produced: tid("produced"),
  facts2: tid("station-facts"),
  transcript: (p) => p.getByRole("heading", { name: "Transcript" }).locator("xpath=ancestor::section[1]"),
};
const ws = (extra) => ({ ...WS, ...extra });
const q = (s) => `open=${IDEA}${s ? "&" + s : ""}`;

if (want("ws")) { const p = await open(q(""), TALL); await still(p, "ws", TALL, ws({
  needsYou: (pg) => pg.getByTestId("station-waits").locator("section.ix-sec").first(),
  signoffs: async (pg) => { const all = pg.getByTestId("station-wait"); const bs = []; for (let i = 0; i < 2; i++) bs.push(r(await all.nth(i).boundingBox())); return union(bs); },
  signoff1: (pg) => pg.locator('[data-wait="conform:signoff:LOAN-NOTICE-REASONS-GROUNDED"]'),
  signoff2: (pg) => pg.locator('[data-wait="conform:signoff:LOAN-CONTEST-INDEPENDENT-REVIEWER"]'),
  exit: tid("exit-summary"),
  exitCounts: (pg) => pg.getByTestId("exit-summary").locator(".ix-card").first(),
})); await p.context().close(); }

// The list opening into the notices idea's workspace, as the card grows in place.
if (want("opening")) {
  const p = await open("", TALL);
  const row = p.getByTestId("idea-row").first();
  const steps = [{ act: async () => ({ cursor: await center(row.getByText("Adverse-action notices", { exact: false }).first()) }), wait: 50 },
    { act: async () => { const c = await center(row.getByText("Adverse-action notices", { exact: false }).first()); await row.getByText("Adverse-action notices", { exact: false }).first().click(); return { cursor: c, click: true }; }, wait: 40 }];
  for (let i = 0; i < 16; i++) steps.push({ act: async () => ({ cursor: null }), wait: 45 });
  steps.push({ act: async () => ({ cursor: null }), quiet: 500 });
  await sequence(p, "opening", TALL, steps, {});
  await p.context().close();
}

// The joint-applications idea at Specify: its specification read in place, then Approve pressed on its approval card.
if (want("approve")) {
  const p = await open("open=006-joint-applications&station=specify&read=true", TALL);
  const btn = p.locator('[data-wait="specify:approval:spec.md"] [data-testid="answer-approve"]');
  const steps = [{ act: async () => ({ cursor: null }), wait: 60, mark: "before" },
    { act: async () => ({ cursor: await center(btn) }), wait: 60, mark: "aim" },
    { act: async () => { const c = await center(btn); await btn.click(); return { cursor: c, click: true }; }, wait: 60, mark: "pressed" }];
  for (let i = 0; i < 8; i++) steps.push({ act: async () => ({ cursor: null }), wait: 70 });
  steps.push({ act: async () => ({ cursor: null }), wait: 6500, mark: "held" });
  const before = { approval: await box(p, "approval", p.locator('[data-wait="specify:approval:spec.md"]')),
    requirements: await box(p, "requirements", p.getByTestId("spec-requirements")),
    stories: await box(p, "stories", p.getByTestId("spec-stories")),
    summary: await box(p, "summary", p.getByTestId("spec-summary")),
    title: await box(p, "title", p.getByTestId("expanded-idea").getByText("Joint applications with a co-applicant", { exact: true })) };
  await sequence(p, "approve", TALL, steps, ws({
    approved: (pg) => pg.getByTestId("record-event").filter({ hasText: /Approved/ }).first(),
  }));
  Object.assign(STATES.approve.boxes, before); save();
  await p.context().close();
}

// The broker idea at Clarify: three open questions; the third answered as a binding decision.
if (want("decide")) {
  const p = await open("open=005-broker-applications&station=clarify", TALL);
  const card = p.locator('[data-wait="clarify:question:Q-3"]');
  const before = { questions: await (async () => { const all = p.getByTestId("station-wait"); const bs = []; for (let i = 0; i < 3; i++) bs.push(r(await all.nth(i).boundingBox())); return union(bs); })(),
    q3: await box(p, "q3", card), title: await box(p, "title", p.getByTestId("expanded-idea").getByText("Brokers submit applications for their customers", { exact: true })) };
  const decide = card.getByTestId("answer-decision");
  const typeInto = (tid, words) => words.split(" ").map((_, k, all) => ({ act: async (pg) => { await card.getByTestId(tid).fill(all.slice(0, k + 1).join(" ")); return { cursor: null }; }, wait: 40 }));
  const steps = [{ act: async () => ({ cursor: null }), wait: 60, mark: "before" },
    { act: async () => ({ cursor: await center(decide) }), wait: 60, mark: "aim" },
    { act: async () => { const c = await center(decide); await decide.click(); return { cursor: c, click: true }; }, quiet: 300, mark: "form" },
    ...typeInto("answer-text", "Yes, as a figure the underwriter sees."),
    ...typeInto("answer-owner", "pm@example.com"),
    { act: async () => ({ cursor: await center(card.getByTestId("answer-confirm")) }), wait: 60, mark: "aimConfirm" },
    { act: async () => { const b = card.getByTestId("answer-confirm"); const c = await center(b); await b.click(); return { cursor: c, click: true }; }, wait: 60, mark: "pressed" }];
  for (let i = 0; i < 8; i++) steps.push({ act: async () => ({ cursor: null }), wait: 70 });
  steps.push({ act: async () => ({ cursor: null }), wait: 6500, mark: "held" });
  await sequence(p, "decide", TALL, steps, ws({
    decided: (pg) => pg.getByTestId("record-event").filter({ hasText: /Q-3/ }).first(),
    remaining: async (pg) => { const all = pg.getByTestId("station-wait"); const n = await all.count(); const bs = []; for (let i = 0; i < n; i++) bs.push(r(await all.nth(i).boundingBox())); return union(bs); },
  }));
  Object.assign(STATES.decide.boxes, before); save();
  await p.context().close();
}

if (want("impl2")) { const p = await open(q("station=implement&visit=2"), TALL); await still(p, "impl2", TALL, ws({
  tasks: (pg) => pg.getByText("of 134 done").locator("xpath=ancestor::*[contains(@class,'ix-card') or self::section][1]").first(),
  run: (pg) => pg.getByTestId("record-run").first(),
  runs: async (pg) => { const all = pg.getByTestId("record-run"); const n = await all.count(); const bs = []; for (let i = 0; i < n; i++) bs.push(r(await all.nth(i).boundingBox())); return union(bs); },
})); await p.context().close(); }

// The transcript of Implement, visit 2: the converge run that met the failing test. The pane opens a failing tool
// call by itself.
if (want("transcript")) {
  const p = await open(q("station=implement&visit=2&run=r-20261105-0900-43c1"), TALL);
  await still(p, "transcript", TALL, ws({
    failTurn: (pg) => pg.getByText("1 failure", { exact: true }).first().locator("xpath=ancestor::*[contains(@class,'rounded')][1]"),
    failCmd: (pg) => pg.getByText("1 failure", { exact: true }).first(),
    failText: (pg) => pg.getByText("NoticeDeadlinesTest.fridayEveningContest", { exact: false }).first(),
    fixText: (pg) => pg.getByText("A contest filed on Friday at 18:00", { exact: false }).first(),
    passed: (pg) => pg.getByText("passed", { exact: true }).first(),
    runHead: tid("transcript-run"),
  }));
  await p.context().close();
}

// The drag along the timeline: from Conform, the latest visit, back to the first visit of Plan.
if (want("drag")) {
  const p = await open(q(""), TALL);
  const plot = await p.getByTestId("timeline-plot").boundingBox();
  const y = plot.y + plot.height * 0.55, n = 12;
  const xOf = (k) => plot.x + ((k + 0.5) / n) * plot.width;
  const steps = [{ act: async (pg) => { await pg.mouse.move(xOf(11), y); return { cursor: [xOf(11), y] }; }, wait: 60, mark: "rest" },
    { act: async (pg) => { await pg.mouse.down(); return { cursor: [xOf(11), y], click: true }; }, quiet: 200, mark: "down" }];
  const STEP = 16;
  for (let x = xOf(11) - STEP; x >= xOf(3); x -= STEP) steps.push({ act: async (pg) => { await pg.mouse.move(x, y); return { cursor: [x, y] }; }, quiet: 150 });
  steps.push({ act: async (pg) => { await pg.mouse.move(xOf(3), y); await pg.mouse.up(); return { cursor: [xOf(3), y] }; }, quiet: 500, mark: "plan1" });
  await sequence(p, "drag", TALL, steps, ws({
    back: async () => r({ x: xOf(6) - plot.width / n / 2, y: plot.y, w: (plot.width / n) * 2, h: plot.height }),
    plan1Body: tid("station-panel"),
  }));
  STATES.drag.xOf = Array.from({ length: n }, (_, k) => Math.round(xOf(k)));
  await p.context().close();
}

if (want("plan1")) { const p = await open(q("station=plan&visit=1"), TALL); await still(p, "plan1", TALL, ws({
  events: async (pg) => { const all = pg.getByTestId("record-event"); const n = await all.count(); const bs = []; for (let i = 0; i < n; i++) bs.push(r(await all.nth(i).boundingBox())); return union(bs); },
  sentBack: (pg) => pg.getByTestId("record-event").filter({ hasText: /[Ss]ent back|Superseded/ }).first(),
})); await p.context().close(); }

if (want("impl1")) { const p = await open(q("station=implement&visit=1"), TALL); await still(p, "impl1", TALL, ws({
  chips: async (pg) => union([r(await pg.getByTestId("timeline-heading").boundingBox()), r(await pg.getByTestId("timeline").getByText("Superseded").first().boundingBox())]),
  failedRun: (pg) => pg.getByTestId("record-run").filter({ hasText: "Failed" }).first(),
  runs: async (pg) => { const all = pg.getByTestId("record-run"); const n = await all.count(); const bs = []; for (let i = 0; i < n; i++) bs.push(r(await all.nth(i).boundingBox())); return union(bs); },
  superseded: tid("visit-superseded"),
  failedPoint: async (pg) => { const b = await pg.locator('[data-point="failed"]').first().boundingBox(); return r(b); },
})); await p.context().close(); }

// The sign-off: the first condition is signed off, its card leaves and the Undo notice shows.
if (want("signoff")) {
  const p = await open(q(""), TALL);
  const btn = p.locator('[data-wait="conform:signoff:LOAN-NOTICE-REASONS-GROUNDED"] [data-testid="answer-signoff"]');
  const steps = [{ act: async () => ({ cursor: await center(btn) }), wait: 60, mark: "before" },
    { act: async () => { const c = await center(btn); await btn.click(); return { cursor: c, click: true }; }, wait: 60, mark: "pressed" }];
  for (let i = 0; i < 8; i++) steps.push({ act: async () => ({ cursor: null }), wait: 70 });
  steps.push({ act: async () => ({ cursor: null }), wait: 6500, mark: "held" });
  await sequence(p, "signoff", TALL, steps, ws({
    signoff2: (pg) => pg.locator('[data-wait="conform:signoff:LOAN-CONTEST-INDEPENDENT-REVIEWER"]'),
    signedEvent: (pg) => pg.getByTestId("record-event").filter({ hasText: /[Ss]igned off/ }).first(),
  }));
  // The list afterwards, in the same session (the demo keeps its writes until a reload): the idea is closed in place.
  await p.setViewportSize({ width: 1920, height: SHORT });
  await p.getByTestId("idea-close").click(); await settle(p);
  await still(p, "listAfter", SHORT, LIST);
  await p.context().close();
}

if (want("ship")) { const p = await open(q("station=ship"), TALL); await still(p, "ship", TALL, ws({
  lane: async (pg) => { const all = pg.getByTestId("lane-step"); const n = await all.count(); const bs = []; for (let i = 0; i < n; i++) bs.push(r(await all.nth(i).boundingBox())); return union(bs); },
  handed: (pg) => pg.getByTestId("lane-step").last(),
})); await p.context().close(); }

if (want("shipped")) {
  const p = await open("view=shipped&open=001-loan-intake-underwriting&station=ship", TALL);
  await still(p, "shipped", TALL, ({ timeline: tid("timeline"), rail: tid("station-rail"), panel: tid("station-panel"), lane: async (pg) => union(await Promise.all((await pg.getByTestId("lane-step").all()).map(async (l) => r(await l.boundingBox())))),
    chips: async (pg) => union([r(await pg.getByText("Read-only", { exact: true }).first().boundingBox()), r(await pg.getByTestId("expanded-idea").getByText("Shipped", { exact: true }).first().boundingBox())]),
    followUp: (pg) => pg.getByRole("button", { name: /Start a follow-up/ }),
    title: (pg) => pg.getByTestId("expanded-idea").getByText("Loan application intake", { exact: false }).first(),
  }));
  await p.context().close();
}

writeFileSync(join(DIR, "states.json"), JSON.stringify(STATES, null, 1));
await browser.close();
if (errors.length) console.error("page errors:\n" + [...new Set(errors)].join("\n"));
