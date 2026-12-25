// Captures the console in demo mode for the film: one image for each screen the film shows, and the frames of each
// interaction (the system menu and the create dialog, typing the idea, opening it, Replay) as they happen in the
// browser. Every image is a real screen, 1920x1080 at device scale 2, scrolled to the part the scene is about.
//   node website/demo/modernize-console/capture/capture.mjs [--only=menu,start]
// The console must be served at http://localhost:3011 from the capture worktree (kalix-console, tyler/replay-idea with
// tyler/system-menu-layout merged). The script rebuilds the film's fixture (../fixture/build.mjs) at the stage each
// screen belongs to. Writes capture/img/<state>.jpg, capture/img/<sequence>/<n>.jpg and capture/states.json: each
// state's image and the boxes of the parts the film points at, in screen px.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");

const DIR = dirname(fileURLToPath(import.meta.url));
const IMG = join(DIR, "img");
mkdirSync(IMG, { recursive: true });
const HOST = "http://localhost:3011";
const IDEA = "001-loan-applications";
const FIXTURES = "C:/Users/tyler/kc-film-capture/apps/local-console/src/core/demo/fixtures";
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
const STATES = existsSync(join(DIR, "states.json")) ? JSON.parse(readFileSync(join(DIR, "states.json"), "utf8")) : {};
const W = 1920, H = 1080;
const WORDS = "Analyze our existing loan application system and help me design and implement a duplicate system on Akka. Its source code is in legacy/fineract. A test copy runs at http://127.0.0.1:8081/fineract-provider/api/v1. A read-only copy of its database is at FINERACT_DB_URL. Our lending policy is in materials/lending-policy.md.";

const browser = await chromium.launch();
const errors = [];
let staged = null;
async function stage(name) {
  if (staged === name) return;
  execFileSync("node", [join(DIR, "..", "fixture", "build.mjs"), `--stage=${name}`], { stdio: "ignore" });
  staged = name;
  await new Promise((r) => setTimeout(r, 2500));
}

async function open(path, stageName = "full") {
  await stage(stageName);
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, colorScheme: "dark", reducedMotion: "no-preference" });
  // The CLI's companion accepts the console only from port 3000; a request from this port is relayed without its origin.
  await ctx.route("http://127.0.0.1:9889/**", async (route) => {
    const headers = { ...route.request().headers() }; delete headers.origin; delete headers.referer;
    try { const res = await route.fetch({ headers }); await route.fulfill({ response: res, headers: { ...res.headers(), "access-control-allow-origin": "*" } }); } catch { await route.abort(); }
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.setDefaultTimeout(5000);
  page.setDefaultNavigationTimeout(60000);
  await page.goto(`${HOST}${path}${path.includes("?") ? "&" : "?"}demo=on`, { waitUntil: "networkidle" });
  await settle(page, 700, true);
  return page;
}

// Waits until nothing is loading and the page has stopped changing for `quiet` ms.
async function settle(page, quiet = 600, park = false) {
  await page.waitForFunction(() => !document.querySelector('[data-testid$="-loading"], .animate-pulse, [aria-busy="true"]'), null, { timeout: 15000 }).catch(() => {});
  let last = "", same = 0;
  for (let i = 0; i < 80 && same * 100 < quiet; i++) {
    const now = await page.evaluate(() => document.body.innerText.length + ":" + document.querySelectorAll("*").length + ":" + (document.querySelector('[data-testid="page-layout"]')?.getBoundingClientRect().top ?? 0));
    same = now === last ? same + 1 : 0; last = now;
    await page.waitForTimeout(100);
  }
  if (park) await page.mouse.move(W - 1, 1);
}

// Scrolls the part's nearest scrolling ancestor so the part's top sits `top` px down the screen.
async function bring(page, loc, top = 90) {
  await loc.first().evaluate((el, top) => {
    let p = el.parentElement;
    while (p && !(p.scrollHeight > p.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(p).overflowY))) p = p.parentElement;
    (p ?? document.scrollingElement).scrollTop += el.getBoundingClientRect().top - top;
  }, top);
  await settle(page, 500, true);
}

const r = (b) => b && { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width ?? b.w), h: Math.round(b.height ?? b.h) };
const union = (bs) => { bs = bs.filter(Boolean); if (!bs.length) return null;
  const x = Math.min(...bs.map((b) => b.x)), y = Math.min(...bs.map((b) => b.y));
  return { x, y, w: Math.max(...bs.map((b) => b.x + b.w)) - x, h: Math.max(...bs.map((b) => b.y + b.h)) - y }; };
const boxOf = async (loc) => ((await loc.count()) ? r(await loc.first().boundingBox()) : null);
async function boxes(page, spec) {
  const out = {};
  for (const [name, fn] of Object.entries(spec)) {
    let v = null;
    try { v = await fn(page); if (v && typeof v.count === "function") v = await boxOf(v); } catch { v = null; }
    out[name] = v ?? null;
    if (out[name] === null) console.error(`  missing: ${name}`);
  }
  return out;
}
const save = () => writeFileSync(join(DIR, "states.json"), JSON.stringify(STATES, null, 1));

async function still(page, name, spec = {}) {
  const file = `${name}.jpg`;
  await page.screenshot({ path: join(IMG, file), type: "jpeg", quality: 92 });
  STATES[name] = { img: file, h: H, boxes: await boxes(page, spec) };
  console.log(`${name}: ${Object.keys(STATES[name].boxes).length} boxes`);
  save();
}

// A recorded interaction: each step acts on the page, waits for it to settle and takes a frame. The pointer's position
// at each frame is kept, so the film draws the pointer where the real one was. A step may record boxes as they are then.
async function sequence(page, name, steps, spec = {}) {
  mkdirSync(join(IMG, name), { recursive: true });
  const frames = [], grabbed = {};
  for (const step of steps) {
    const at = await step.act(page);
    if (step.wait) await page.waitForTimeout(step.wait); else await settle(page, step.quiet ?? 250);
    const file = `${name}/${String(frames.length).padStart(3, "0")}.jpg`;
    await page.screenshot({ path: join(IMG, file), type: "jpeg", quality: 90 });
    frames.push({ img: file, cursor: at?.cursor ?? null, click: !!at?.click, mark: step.mark ?? null });
    if (step.grab) Object.assign(grabbed, await boxes(page, step.grab));
  }
  STATES[name] = { seq: frames, h: H, boxes: { ...grabbed, ...(await boxes(page, spec)) } };
  console.log(`${name}: ${frames.length} frames; marks ${frames.map((f, i) => (f.mark ? `${f.mark}=${i}` : "")).filter(Boolean).join(" ")}`);
  save();
}

const want = (n) => !ONLY || ONLY.includes(n);
const tid = (id) => (p) => p.getByTestId(id);
const center = async (loc) => { const b = await loc.first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
const hover = (locFn, mark) => ({ act: async (p) => ({ cursor: await center(locFn(p)) }), wait: 60, mark });
const click = (locFn, mark, quiet = 400) => ({ act: async (p) => { const l = locFn(p); const c = await center(l); await l.first().click(); return { cursor: c, click: true }; }, quiet, mark });
const typing = (locFn, text, per, mark) => { const steps = [];
  for (let k = per; k < text.length + per; k += per) { const part = text.slice(0, Math.min(k, text.length));
    steps.push({ act: async (p) => { await locFn(p).fill(part); return { cursor: null }; }, wait: 60, mark: k >= text.length ? mark : null }); }
  return steps; };
const hold = (n, wait = 60) => Array.from({ length: n }, () => ({ act: async () => ({ cursor: null }), wait }));
// The rows of a table that carry a text, as boxes.
const rowWith = (scope, text) => (p) => scope(p).locator("tr").filter({ hasText: text }).first();
const allBoxes = async (loc) => { const n = await loc.count(); const bs = []; for (let i = 0; i < n; i++) bs.push(r(await loc.nth(i).boundingBox())); return bs; };

/* ---------- scene 1: the System menu and Create a system, before Loan Applications exists ---------- */
if (want("menu")) {
  const p = await open("/ideas", "before");
  const menuBtn = tid("system-menu"), create = tid("system-create"), name = tid("create-system-name"), parent = tid("create-system-parent");
  await sequence(p, "menu", [
    hover(menuBtn, "rest"),
    { ...click(menuBtn, "open"), grab: { menu: tid("system-menu-dialog"), systems: tid("system-list"), createBtn: tid("system-create") } },
    hover(create, "aim"),
    click(create, "dialog", 500),
    click(name, "toName", 150),
    ...typing(name, "Loan Applications", 2, "named"),
    click(parent, "toFolder", 150),
    ...typing(parent, "/Users/demo/projects", 4, "folder"),
    ...hold(2),
  ], {
    dialog: tid("create-system-dialog"),
    name: tid("create-system-name"),
    nameRow: async (pg) => union([await boxOf(pg.getByText("Name", { exact: true })), await boxOf(pg.getByTestId("create-system-name"))]),
    agentRow: async (pg) => union([await boxOf(pg.getByText("Coding assistant", { exact: true })), await boxOf(pg.getByTestId("create-system-agent")), await boxOf(pg.getByText("Writes the commands", { exact: false }))]),
    picker: tid("top-bar-system"),
  });
  await p.context().close();
}

/* ---------- scene 2: Start with an idea, on the new system with no ideas yet ---------- */
if (want("start")) {
  const p = await open("/ideas", "started");
  const startBtn = tid("start-with-an-idea"), words = tid("start-idea-words"), lane = tid("start-idea-lane-internal"), limit = tid("start-idea-limit");
  await sequence(p, "start", [
    hover(startBtn, "rest"),
    click(startBtn, "open"),
    // The box is dragged taller by its resize handle, so the whole idea stays in view as it is typed.
    { act: async (pg) => { await words(pg).evaluate((el) => { el.style.height = "172px"; }); return { cursor: null }; }, quiet: 300 },
    ...typing(words, WORDS, 6, "typed"),
    hover(lane, "toLane"),
    click(lane, "lane", 300),
    click(limit, "toLimit", 150),
    ...["$", "$1", "$15", "$150"].map((part) => ({ act: async (pg) => { await limit(pg).fill(part); return { cursor: await center(limit(pg)) }; }, wait: 80, mark: part === "$150" ? "limit" : null })),
    ...hold(2),
  ], {
    dialog: (pg) => pg.getByRole("dialog"),
    words: tid("start-idea-words"),
    lane: tid("start-idea-lane"),
    limit: tid("start-idea-limit"),
    laneLimit: async (pg) => union([await boxOf(pg.getByTestId("start-idea-lane")), await boxOf(pg.getByTestId("start-idea-limit"))]),
    kind: async (pg) => { const u = union([await boxOf(pg.getByText("Extends this system", { exact: true })), await boxOf(pg.getByText("A new Akka project", { exact: true }))]); return u && { x: u.x - 34, y: u.y - 12, w: u.w + 60, h: u.h + 24 }; },
    picker: tid("top-bar-system"),
  });
  await p.context().close();
}

/* ---------- the idea, with its record ---------- */
const I = `open=${IDEA}`;
const STATION_NAMES = ["discover", "specify", "clarify", "plan", "tasks", "implement", "review", "conform", "ship"];
const WS = {
  title: (p) => p.getByTestId("expanded-idea").locator("h2").first(),
  cost: tid("idea-cost"),
  timeline: tid("timeline"),
  plot: tid("timeline-plot"),
  highlight: tid("timeline-highlight"),
  rail: tid("station-rail"),
  stations: async (p) => Promise.all(STATION_NAMES.map((s) => boxOf(p.getByTestId(`station-${s}`)))),
  stationRow: async (p) => union(await Promise.all(STATION_NAMES.map((s) => boxOf(p.getByTestId(`station-${s}`))))),
  panel: tid("station-panel"),
};

if (want("list")) { const p = await open("/ideas"); await still(p, "list", {
  row: tid("idea-row"), rail: (pg) => pg.getByTestId("station-bar").first(), title: (pg) => pg.getByTestId("idea-row").getByText("Loan applications", { exact: true }).first(),
  picker: tid("top-bar-system") }); await p.context().close(); }

// The row opening into the idea's workspace, then the Discover station chosen.
if (want("opening")) {
  const p = await open("/ideas");
  const title = (pg) => pg.getByTestId("idea-row").getByText("Loan applications", { exact: true });
  const discover = tid("station-discover");
  await sequence(p, "opening", [
    hover(title, "rest"),
    { act: async (pg) => { const c = await center(title(pg)); await title(pg).first().click(); return { cursor: c, click: true }; }, wait: 40, mark: "pressed" },
    ...hold(14, 45),
    { act: async () => ({ cursor: null }), quiet: 600, mark: "opened" },
    hover(discover, "aim"),
    click(discover, "discover", 600),
  ], WS);
  await p.context().close();
}

const sysFacet = tid("idea-facet-system");
if (want("system")) {
  const p = await open(`/ideas?${I}&station=discover&read=true`);
  await bring(p, sysFacet(p), 76);
  const label = (t) => async (pg) => { const f = await boxOf(sysFacet(pg)), l = await boxOf(sysFacet(pg).getByText(t, { exact: true })); return l && { x: f.x + 12, y: l.y - 6, w: f.w - 24, h: l.h + 12 }; };
  const inv = tid("system-inventory");
  await still(p, "system", {
    facet: sysFacet, source: label("Source"), running: label("Running instance"), level: label("Study level"),
    studied: async (pg) => { const f = await boxOf(sysFacet(pg)), a = await boxOf(sysFacet(pg).getByText("Source", { exact: true })), b = await boxOf(pg.getByTestId("system-inventory")); return { x: f.x + 8, y: a.y - 10, w: f.w - 16, h: b.y - a.y - 6 }; },
    inventory: inv,
    routes: rowWith(inv, "HTTP or gRPC operations"), tables: rowWith(inv, "Tables or stores"), deps: rowWith(inv, "External dependencies"),
  });
  await p.context().close();
}

if (want("probes")) {
  const p = await open(`/ideas?${I}&station=discover&read=true`);
  await p.getByTestId("methods-toggle").click(); await settle(p);
  const sec = tid("ideation-probes");
  await bring(p, sec(p), 62);
  const probe = (n) => (pg) => sec(pg).locator("tr").filter({ has: pg.getByText(n, { exact: true }) }).first();
  await still(p, "probes", {
    section: sec, surface: probe("surface"), schema: probe("schema"), ordering: probe("ordering"), sequence: probe("sequence"),
    levels: async (pg) => union([await boxOf(sec(pg).getByRole("button", { name: "Read", exact: true })), await boxOf(sec(pg).getByRole("button", { name: "Diff", exact: true })), await boxOf(sec(pg).getByText("Every level", { exact: true }))]),
    groups: async (pg) => allBoxes(sec(pg).locator("h3")),
    rows: async (pg) => allBoxes(sec(pg).locator("tbody tr")),
  });
  await p.context().close();
}

if (want("behaviour")) {
  const p = await open(`/ideas?${I}&station=discover&read=true`);
  const sec = tid("system-findings");
  await bring(p, sec(p), 70);
  await still(p, "behaviour", { section: sec, tested: async (pg) => allBoxes(sec(pg).locator("tr").filter({ hasText: "test-applications" })), rows: async (pg) => allBoxes(sec(pg).locator("tbody tr")) });
  await p.context().close();
}

if (want("findings")) {
  const p = await open(`/ideas?${I}&station=discover&read=true`);
  const sec = tid("idea-facet-findings");
  await bring(p, sec(p), 70);
  await still(p, "findings", { facet: sec, heading: (pg) => sec(pg).locator("h2").first(), rows: async (pg) => allBoxes(sec(pg).locator("tbody tr")) });
  await p.context().close();
}

if (want("decisions")) {
  const p = await open(`/ideas?${I}&station=discover&read=true`);
  const sec = tid("idea-facet-decisions");
  await bring(p, sec(p), 330);
  await still(p, "decisions", { facet: sec, rows: async (pg) => allBoxes(sec(pg).locator("tbody tr")), d1: (pg) => sec(pg).locator("tbody tr").first() });
  await p.context().close();
}

// The specification read in place, then requirement FR-010 opened: it cites the policy section and decision D-1.
if (want("spec")) {
  const p = await open(`/ideas?${I}&station=specify&read=true`);
  const req = tid("spec-requirements"), row = (pg) => req(pg).locator("tr").filter({ hasText: "FR-010" }).first();
  await bring(p, p.getByRole("heading", { name: "User stories" }), 84);
  await sequence(p, "specReq", [
    { act: async () => ({ cursor: null }), wait: 60, mark: "rest", grab: { stories: tid("spec-stories"), requirements: req, row } },
    hover(row, "aim"),
    click(row, "open", 500),
    ...hold(2),
  ], { text: (pg) => pg.getByText(/^FR-010: A Small Business Loan amount MUST/).first(), row });
  await p.context().close();
}

// The Plan station's decisions, the Tasks station's task list, and Implement's progress, each read in place.
const wide = async (pg, loc) => { const b = await boxOf(loc), p = await boxOf(pg.getByTestId("station-panel")); return b && p && { x: p.x + 8, y: b.y - 6, w: p.w - 16, h: b.h + 12 }; };
if (want("plan")) {
  const p = await open(`/ideas?${I}&station=plan&read=true`);
  await bring(p, p.getByText("Decided", { exact: true }), 96);
  const row = (t) => (pg) => pg.getByText(t, { exact: false }).first().locator("xpath=..");
  await still(p, "plan", {
    heading: (pg) => pg.getByText("Decided", { exact: true }).first(),
    entity: async (pg) => wide(pg, row("An application is stored as an Event Sourced Entity")(pg)),
    consumer: async (pg) => wide(pg, row("The eligibility check runs in a Consumer")(pg)),
    pilot: async (pg) => wide(pg, row("One branch pilots the service for two weeks")(pg)),
    first: async (pg) => wide(pg, row("Small Business Loan largest amount")(pg)),
    last: async (pg) => wide(pg, row("The screens sign staff in")(pg)),
  });
  // The same list further down, with the owner's pilot decision in the middle of the screen.
  await bring(p, row("One branch pilots the service for two weeks")(p), 430);
  await still(p, "plan2", { pilot: async (pg) => wide(pg, row("One branch pilots the service for two weeks")(pg)),
    workflow: async (pg) => wide(pg, row("When the core banking system is out of reach the hand-over pauses")(pg)) });
  await p.context().close();
}
if (want("tasks")) {
  const p = await open(`/ideas?${I}&station=tasks&read=true`);
  await bring(p, p.getByText("tasks.md", { exact: true }), 96);
  const line = (t) => async (pg) => wide(pg, pg.getByText(t, { exact: false }).first());
  await still(p, "tasks", {
    count: (pg) => pg.getByText(/62 tasks in 10 phases/).first(),
    setup: line("Setup"), connection: line("Core banking connection"), record: line("The application record"), us1: line("US1 A loan officer"), us2: line("US2 A loan officer"), polish: line("Polish"),
    task: line("T004"), model: (pg) => pg.getByText(/Opus/).nth(2), after: (pg) => pg.getByText("After US1", { exact: true }).first(),
  });
  await p.context().close();
}
if (want("progress")) {
  const p = await open(`/ideas?${I}&station=implement&read=true`);
  await bring(p, p.getByText("of 62 done", { exact: false }), 150);
  await still(p, "progress", {
    done: async (pg) => { const a = await boxOf(pg.getByText("of 62 done", { exact: false })), b = await boxOf(pg.getByRole("button", { name: /Read the task list/ })); const u = union([a, b]); return u && { x: u.x - 60, y: u.y - 14, w: u.w + 80, h: u.h + 44 }; },
    phases: async (pg) => { const a = await boxOf(pg.getByText("Setup", { exact: true })), b = await boxOf(pg.getByText(/Polish/).first()), pn = await boxOf(pg.getByTestId("station-panel")); return a && b && { x: pn.x + 8, y: a.y - 8, w: pn.w - 16, h: b.y + b.h - a.y + 16 }; },
  });
  await p.context().close();
}

const record = JSON.parse(readFileSync(join(FIXTURES, "companion-film-loan-applications-ideas.json"), "utf8")).answers.find((a) => a.path.endsWith("/record"))?.body;
const runOf = (command) => record?.cards.flatMap((c) => c.receipt.runs).find((x) => x.command === command)?.id;

if (want("implement")) {
  const p = await open(`/ideas?${I}&station=implement&run=${runOf("/akka:implement")}`);
  await still(p, "implementTop", { ...WS, implement: tid("station-implement") });
  await bring(p, tid("record-runs")(p), 150);
  await still(p, "implement", {
    runs: tid("record-runs"), run: (pg) => pg.getByTestId("record-run").first(), runList: async (pg) => allBoxes(pg.getByTestId("record-run")),
    transcript: tid("transcript-panel"),
  });
  await p.context().close();
}

if (want("conform")) {
  for (const visit of [1, 2]) {
    const p = await open(`/ideas?${I}&station=conform&visit=${visit}`);
    if (visit === 1) await still(p, "conformTop", { ...WS, conform: tid("station-conform") });
    const exit = tid("exit-summary");
    if (await exit(p).count()) await bring(p, exit(p), 200); else console.error("  no exit-summary on visit " + visit);
    await still(p, `conform${visit}`, { exit, counts: (pg) => pg.getByTestId("exit-summary").locator(".ix-card").first(), panel: tid("station-panel") });
    await p.context().close();
  }
}

// Replay: from the first station to the last, one section at a time.
if (want("replay")) {
  const p = await open(`/activity/replay/idea/loan-applications/${IDEA}`);
  const next = tid("replay-next-section"), prev = tid("replay-previous-section");
  for (let i = 0; i < 12; i++) { await prev(p).click().catch(() => {}); await p.waitForTimeout(80); }
  await settle(p, 400, true);
  const steps = [hover(next, "rest")];
  for (let i = 0; i < 9; i++) steps.push(click(next, `s${i + 1}`, 350));
  steps.push(...hold(2));
  await sequence(p, "replay", steps, { lanes: tid("replay-lanes"), scrubber: tid("replay-scrubber"), track: tid("replay-track"), view: tid("idea-view"), header: tid("replay-header"),
    laneList: async (pg) => allBoxes(pg.getByTestId("replay-lane")) });
  await p.context().close();
}

if (want("ideamenu")) {
  const p = await open(`/ideas?${I}&station=ship`);
  const btn = tid("idea-menu");
  const item = (t) => (pg) => pg.getByRole("menuitem", { name: t }).first();
  await sequence(p, "ideamenu", [hover(btn, "rest"), click(btn, "open", 400), ...hold(2)], {
    menu: (pg) => pg.getByRole("menu").first(), pause: item(/Pause/), split: item(/Split/), limit: item(/spending limit/), exportRecord: item(/Export record/), title: WS.title,
  });
  await p.context().close();
}

/* ---------- the plan band, on the demo's larger modernization idea ---------- */
// Loan Applications was built by one lead and two helpers, and its run kept no time or cost for each task, so the
// plan band's task map is shown on the console's own demo idea that has both: 277 tasks and twelve agents at work.
if (want("band")) {
  const p = await open("/ideas?open=011-loan-servicing-migration&band=open", "before");
  await bring(p, tid("plan-band")(p), 62);
  const phase = (n) => tid(`phase-P${n}`);
  await still(p, "band", {
    band: tid("plan-band"), line: tid("plan-line"), running: tid("plan-running"), wait: tid("plan-wait"), projection: tid("plan-projection"),
    agents: tid("agent-row"), key: tid("plan-key"), map: tid("plan-map"),
    agentBoxes: async (pg) => allBoxes(pg.locator('[data-testid^="agent-box-"]')),
    p7: phase(7), p8: phase(8), p9: phase(9),
    active: async (pg) => union([await boxOf(phase(7)(pg)), await boxOf(phase(9)(pg))]),
    decision: async (pg) => { const u = union([await boxOf(pg.getByText("Which notice does a borrower receive", { exact: false })), await boxOf(pg.getByRole("button", { name: /Show in the transcript/ }))]); return u && { x: u.x - 70, y: u.y - 50, w: u.w + 190, h: u.h + 80 }; },
    title: (pg) => pg.getByTestId("expanded-idea").locator("h2").first(),
  });
  await p.context().close();
}

/* ---------- the Design page ---------- */
const anchor = (s) => tid(`anchor-${s}`);
if (want("design")) {
  const p = await open("/design");
  await still(p, "design", { overview: anchor("overview"), lead: tid("overview-lead"), grid: tid("overview-grid"), index: tid("section-index"), cards: tid("page-cards"), title: tid("page-title") });
  await bring(p, anchor("story")(p), 70);
  const cards = (pg) => anchor("story")(pg).locator("button, a").filter({ has: pg.locator("svg, img, canvas, iframe") });
  await still(p, "story", { story: anchor("story"), cards: async (pg) => allBoxes(cards(pg)), index: tid("section-index") });
  await bring(p, anchor("architecture")(p), 240);
  const names = ["ApprovalQueueEndpoint", "HandoverEndpoint", "LoanApplicationEndpoint", "LoanHandoverWorkflow", "LoanApplicationEntity", "ClientOpenLoansEntity", "LoanApplicationsView", "EligibilityCheckConsumer", "LoanHandoverConsumer"];
  await still(p, "architecture", { section: anchor("architecture"), ...Object.fromEntries(names.map((n) => [n, (pg) => anchor("architecture")(pg).getByText(n, { exact: true }).first()])) });
  await bring(p, anchor("diagrams")(p), 110);
  await still(p, "diagrams", { diagrams: anchor("diagrams"), components: anchor("components"),
    submission: (pg) => anchor("diagrams")(pg).getByText("A submission and its eligibility", { exact: false }).first(),
    workflow: (pg) => anchor("components")(pg).locator("tr").filter({ hasText: "LoanHandoverWorkflow" }).first(),
    rows: async (pg) => allBoxes(anchor("components")(pg).locator("tbody tr")) });
  await p.context().close();
}

// The exit conditions the Akka runtime guarantees, on the Design page.
if (want("runtime")) {
  const p = await open("/design");
  const sec = anchor("exit-conditions");
  await bring(p, sec(p), 90);
  await sec(p).getByText(/Guaranteed by the runtime/).first().click(); await settle(p, 600, true);
  await bring(p, sec(p), 90);
  await still(p, "runtime", { section: sec, rows: async (pg) => allBoxes(sec(pg).locator("tbody tr")), chip: (pg) => sec(pg).getByText(/Guaranteed by the runtime/).first() });
  await p.context().close();
}

// A new idea started on the system that now exists: it extends this system.
if (want("extend")) {
  const p = await open("/ideas");
  const startBtn = tid("start-with-an-idea"), words = tid("start-idea-words");
  const NEXT = "Tell the applicant in writing which lending rule a refused application did not meet.";
  await sequence(p, "extend", [
    hover(startBtn, "rest"),
    click(startBtn, "open"),
    ...typing(words, NEXT, 4, "typed"),
    ...hold(2),
  ], {
    dialog: (pg) => pg.getByRole("dialog"), words,
    kind: async (pg) => { const d = pg.getByRole("dialog"), u = union([await boxOf(d.getByText("Extends this system", { exact: true })), await boxOf(d.getByText("A new Akka project", { exact: true }))]); return u && { x: u.x - 34, y: u.y - 12, w: u.w + 60, h: u.h + 24 }; },
    row: tid("idea-row"),
  });
  await p.context().close();
}

// A Story picture and a diagram opened in the tray, a component opened, and Present over the whole window.
if (want("opened")) {
  let p = await open("/design");
  await bring(p, anchor("story")(p), 70);
  await anchor("story")(p).getByText("Loan application", { exact: true }).first().click(); await settle(p, 800, true);
  await still(p, "storyOpen", { tray: (pg) => pg.locator('[data-testid*="tray"]').first() });
  await p.context().close();
  p = await open("/design");
  await bring(p, anchor("diagrams")(p), 110);
  await anchor("diagrams")(p).getByText("A submission and its eligibility", { exact: false }).first().click(); await settle(p, 800, true);
  await still(p, "diagramOpen", { tray: (pg) => pg.locator('[data-testid*="tray"]').first() });
  await p.context().close();
  p = await open("/design");
  await bring(p, anchor("components")(p), 110);
  await anchor("components")(p).getByText("LoanHandoverWorkflow", { exact: true }).first().click(); await settle(p, 800, true);
  await still(p, "componentOpen", { tray: (pg) => pg.locator('[data-testid*="tray"]').first(), row: (pg) => anchor("components")(pg).locator("tr").filter({ hasText: "LoanHandoverWorkflow" }).first() });
  await p.context().close();
  p = await open("/design");
  await p.getByTestId("design-present").click(); await settle(p, 1000, true);
  await still(p, "present", {});
  await p.context().close();
}

save();
await browser.close();
if (errors.length) console.error("page errors:\n" + [...new Set(errors)].join("\n"));
