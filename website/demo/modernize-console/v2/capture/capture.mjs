// Captures the console in demo mode for the ten-minute film: one image for each screen the film shows, and the
// frames of each interaction as they happen in the browser. Every image is a real screen, 1920x1080 at device
// scale 2, scrolled to the part the scene is about.
//   node website/demo/modernize-console/v2/capture/capture.mjs [--only=start,disc]
// The console must be served at http://localhost:3011 from the capture worktree (kalix-console, branch
// film/modernize-v2-capture). The script rebuilds the film's fixture (../fixture/build.mjs) at the stage each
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
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
const STATES = existsSync(join(DIR, "states.json")) ? JSON.parse(readFileSync(join(DIR, "states.json"), "utf8")) : {};
const W = 1920, H = 1080;
const WORDS = "Analyze our existing loan application system, and help me design and build its replacement on Akka.";

const browser = await chromium.launch();
const errors = [];
let staged = null;
async function stage(name) {
  if (staged === name) return;
  execFileSync("node", [join(DIR, "..", "fixture", "build.mjs"), `--stage=${name}`], { stdio: "ignore" });
  staged = name;
  await new Promise((r) => setTimeout(r, 2500));
}

async function open(path, stageName = "shipped") {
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
  page.setDefaultNavigationTimeout(180000);
  await page.goto(`${HOST}${path}${path.includes("?") ? "&" : "?"}demo=on`, { waitUntil: "networkidle" });
  await settle(page, 700, true);
  return page;
}
const idea = (station, more = "") => `/ideas?open=${IDEA}&station=${station}${more}`;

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
    let at = null;
    try { at = await step.act(page); } catch (e) { console.error(`  ${name}: step ${step.mark ?? frames.length} failed: ${String(e).slice(0, 140)}`); }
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

// Opens the station's reader: the button that reads "Read the discovery", "Read the specification" and so on.
async function reader(page) {
  await settle(page, 600);
  await page.getByRole("button", { name: /^Read the / }).first().click().catch(() => console.error("  no reader button"));
  await settle(page, 900, true);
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
const fill = (locFn, text, mark) => ({ act: async (p) => { const l = locFn(p); const c = await center(l); await l.first().fill(text); return { cursor: c }; }, quiet: 200, mark });
const hold = (n, wait = 60) => Array.from({ length: n }, () => ({ act: async () => ({ cursor: null }), wait }));
// The band between two things on the page: from the top of the first to the top of the second, as wide as `like`.
const band = (from, to, like) => async (p) => { const a = await boxOf(from(p)), b = to ? await boxOf(to(p)) : null, w = await boxOf(like(p)); return a && w ? { x: w.x, y: a.y - 6, w: w.w, h: (b ? b.y : a.y + a.h + 6) - a.y } : null; };

/* ---------- scene 3: the new system and its empty Ideas page ---------- */
if (want("home")) {
  const p = await open("/ideas", "started");
  await still(p, "home", { picker: tid("top-bar-system"), start: tid("start-with-an-idea") });
  await p.context().close();
}

/* ---------- scenes 4 to 8: Start with an idea: the words, the materials, the people, discovery, lane and limit ---------- */
if (want("start")) {
  const p = await open("/ideas", "started");
  const d = (pg) => pg.locator("[role=dialog]");
  const startBtn = (pg) => pg.getByTestId("start-with-an-idea").first(), words = tid("start-idea-words");
  const fold = (name) => (pg) => d(pg).getByRole("button", { name, exact: false }).first();
  const kind = (name) => (pg) => d(pg).getByRole("button", { name, exact: true }).first();
  const ph = (text) => (pg) => d(pg).getByPlaceholder(text).first();
  const add = (n) => (pg) => d(pg).getByRole("button", { name: "Add", exact: true }).nth(n);
  const material = (k, name, field, value, mark) => [click(kind(k), null, 250), fill(ph("Name"), name), fill(ph(field), value), click(add(0), mark, 350)];
  await sequence(p, "start", [
    hover(startBtn, "rest"),
    click(startBtn, "open"),
    ...typing(words, WORDS, 5, "typed"),
    click(fold("Materials"), "materials", 350),
    { act: async (pg) => { await pg.getByTestId("start-idea-file").setInputFiles({ name: "lending-policy-v7.md", mimeType: "text/markdown", buffer: Buffer.from("# Lending policy, version 7\n") }); return { cursor: await center(d(pg).getByRole("button", { name: "Browse" })) }; }, quiet: 500, mark: "file" },
    ...material("Codebase", "Apache Fineract source", "Path to the folder", "legacy/fineract", "codebase"),
    ...material("Link", "Running test copy", "Address", "https://fineract-test.bank.example/api/v1", "link"),
    ...material("Database", "Core banking database, read only", "Environment variable", "FINERACT_DB_URL", "database"),
    click(fold("People who know"), "people", 350),
    fill(ph("Name or role"), "Head of credit approvals"),
    fill(ph("What they know"), "How approvers decide an application today"),
    { ...click((pg) => d(pg).getByRole("button", { name: "Add", exact: true }).last(), "person", 350) },
    click(fold("Discovery"), "discovery", 350),
    click((pg) => d(pg).getByText("Replacing an existing system").first(), "track", 450),
    ...hold(2),
    click(tid("start-idea-project-new"), null, 300),
    fill(ph("Project name"), "Loan Applications", "project"),
    hover(tid("start-idea-lane-akka"), "lane"),
    fill(tid("start-idea-limit"), "$200", "limit"),
    hover(tid("start-idea-advance-step"), "step"),
    hover(tid("start-idea-submit"), "aim"),
    ...hold(2),
  ], {
    dialog: d,
    words,
    materials: band(fold("Materials"), fold("People who know"), words),
    people: band(fold("People who know"), fold("Discovery"), words),
    discovery: async (pg) => { const a = await boxOf(fold("Discovery")(pg)), w = await boxOf(words(pg)), dl = await boxOf(d(pg)); return a && w && dl ? { x: w.x, y: a.y - 6, w: w.w, h: dl.y + dl.h - 70 - a.y } : null; },
    probes: async (pg) => union(await Promise.all(["Inventory", "Routes", "Dependencies", "Tests", "Reachability", "Schema", "Timing"].map((t) => boxOf(d(pg).getByText(t, { exact: true }))))),
    side: async (pg) => union([await boxOf(pg.getByTestId("start-idea-project-extends")), await boxOf(pg.getByTestId("start-idea-advance-continue"))]),
    project: async (pg) => union([await boxOf(pg.getByTestId("start-idea-project-extends")), await boxOf(pg.getByTestId("start-idea-project-new"))]),
    lane: async (pg) => union([await boxOf(pg.getByTestId("start-idea-lane-akka")), await boxOf(pg.getByTestId("start-idea-lane-internal"))]),
    limit: tid("start-idea-limit"),
    advance: async (pg) => union([await boxOf(pg.getByTestId("start-idea-advance-step")), await boxOf(pg.getByTestId("start-idea-advance-continue"))]),
    submit: tid("start-idea-submit"),
  });
  await p.context().close();
}

/* ---------- scene 9: the idea in motion, at Discover ---------- */
if (want("inmotion")) {
  const p = await open("/ideas", "discover");
  await still(p, "inmotion", { row: (pg) => pg.getByTestId("idea-row").first() });
  await p.context().close();
}

/* ---------- scenes 10 to 22: the Discover station and each of its steps ---------- */
const DISC = {
  disc: { step: null },
  discInputs: { step: "Inputs", rows: { policy: "Lending policy version 7", source: "Apache Fineract source code", copy: "Running test copy of Fineract" } },
  discResearch: { step: "Research", rows: { first: "F-LOAN-1", second: "F-LOAN-2" } },
  discSystem: { step: "System" },
  discConcepts: { step: "Concepts", rows: { first: "F-LOAN-75", second: "F-LOAN-76" } },
  discLandscape: { step: "Landscape" },
  discScan: { step: "Market scan" },
  discMocks: { step: "Mocks", rows: { officer: "M-LOAN-1", approver: "M-LOAN-2" } },
  discConfirm: { step: "Confirm", rows: { limit: "U-LOAN-4", term: "U-LOAN-5", amended: "U-LOAN-16" } },
};
for (const [name, s] of Object.entries(DISC)) {
  if (!want(name)) continue;
  const p = await open(idea("discover"), "shipped");
  const station = (pg) => pg.getByTestId("discover-station");
  await reader(p);
  // A step's tile is the smallest clickable thing that carries its name and its count.
  const tile = (text) => (pg) => station(pg).locator("button, [role=tab], a").filter({ has: pg.getByText(text, { exact: true }) }).first();
  if (s.step) { await tile(s.step)(p).click().catch((e) => console.error(`  ${name}: no tile ${s.step}`)); await settle(p, 900); }
  await bring(p, name === "disc" ? station(p) : tile("Inputs")(p), name === "disc" ? 250 : 120);
  const spec = {
    station, needs: tid("discover-needs"),
    steps: async (pg) => union(await Promise.all(["Inputs", "Research", "Landscape", "Market scan", "Concepts", "System", "Mocks", "Confirm"].map((t) => boxOf(tile(t)(pg))))),
    tabs: tid("station-rail"),
  };
  for (const t of ["Inputs", "Research", "Landscape", "Market scan", "Concepts", "System", "Mocks", "Confirm"]) spec["tile" + t.replace(/\s/g, "")] = tile(t);
  if (s.step) spec.pane = async (pg) => { const a = await boxOf(tile("Confirm")(pg)), st = await boxOf(station(pg)); return a && st ? { x: st.x, y: a.y + a.h + 8, w: st.w, h: Math.min(H - 20, st.y + st.h) - (a.y + a.h + 8) } : null; };
  for (const [k, text] of Object.entries(s.rows ?? {})) spec[k] = async (pg) => { const cell = station(pg).getByText(text, { exact: true }).first(); const row = cell.locator("xpath=ancestor::tr[1]"); return boxOf((await row.count()) ? row : cell.locator("xpath=ancestor::*[self::li or self::div][2]")); };
  await still(p, name, spec);
  await p.context().close();
}

/* ---------- scenes 23 to 58: each later station, visit by visit, with its reader open ---------- */
// name: [fixture stage, station, visit (0 for the latest), open the reader]
const STATION = {
  specNeeds: ["specify", "specify", 0, false], specRead: ["shipped", "specify", 0, true],
  clarifyNeeds: ["clarify", "clarify", 0, false], clarifyDone: ["shipped", "clarify", 0, true],
  plan1: ["shipped", "plan", 1, true], tasks1: ["shipped", "tasks", 1, true], implement1: ["shipped", "implement", 1, false],
  review1: ["shipped", "review", 1, false], plan2: ["shipped", "plan", 2, true], tasks2: ["shipped", "tasks", 2, false],
  implement2: ["shipped", "implement", 2, false], review2: ["shipped", "review", 2, false],
  conformSign: ["conform", "conform", 0, true], conform1: ["shipped", "conform", 1, true], conform2: ["shipped", "conform", 2, true],
  ship: ["shipped", "ship", 0, false],
};
for (const [name, [stageName, station, visit, read]] of Object.entries(STATION)) {
  if (!want(name)) continue;
  const p = await open(idea(station, visit ? `&visit=${visit}` : ""), stageName);
  if (read) await reader(p); else await settle(p, 900, true);
  await still(p, name, {
    idea: tid("expanded-idea"), tabs: tid("station-rail"), panel: tid("station-panel"), transcript: tid("transcript-panel"),
    needs: (pg) => pg.getByText("Needs you", { exact: true }).first().locator("xpath=ancestor::*[self::section or self::div][2]"),
    sentBack: tid("sent-back"), runs: tid("record-runs"), run: (pg) => pg.getByTestId("record-run").first(), lane: (pg) => pg.getByTestId("lane-step").first().locator("xpath=.."),
    conform: tid("conform-reader"), rail: tid("conform-rail"), timeline: (pg) => pg.locator('[data-testid="expanded-idea"] svg').first(),
  });
  await p.context().close();
}

/* ---------- scenes 35 and 36: the plan band, every task a box and the agents at work ---------- */
if (want("band")) {
  const p = await open(idea("tasks", "&visit=1&band=open"), "shipped");
  await bring(p, tid("plan-band")(p), 62).catch(() => console.error("  no plan band"));
  await still(p, "band", { band: tid("plan-band"), agents: tid("agent-row"), key: tid("plan-key"), map: tid("plan-map"), running: tid("plan-running") });
  await p.context().close();
}

/* ---------- scene 24: a requirement opened to what it rests on ---------- */
if (want("specReq")) {
  const p = await open(idea("specify"), "shipped");
  await reader(p);
  const req = p.getByText("FR-010", { exact: true }).first();
  await bring(p, req, 320).catch(() => console.error("  no FR-010"));
  await req.click().catch(() => {});
  await settle(p, 800, true);
  await still(p, "specReq", { req: (pg) => pg.getByText("FR-010", { exact: true }).first().locator("xpath=ancestor::*[self::tr or self::li or self::div][1]"), inspector: (pg) => pg.locator('[data-testid*="inspector"], [role="complementary"]').last() });
  await p.context().close();
}

/* ---------- scene 31: a component opened from the Design page ---------- */
if (want("component")) {
  const p = await open("/design", "shipped");
  await bring(p, p.getByTestId("anchor-components"), 110);
  const row = p.getByTestId("anchor-components").getByText("LoanApplicationEntity", { exact: true }).first();
  await row.click().catch(() => console.error("  no component row"));
  await settle(p, 900, true);
  await still(p, "component", { section: tid("anchor-components"), tray: (pg) => pg.locator('[role="dialog"], [data-testid*="tray"], [data-testid*="inspector"]').last() });
  await p.context().close();
}

/* ---------- scene 58: a follow-up idea on the system that now exists ---------- */
if (want("followup")) {
  const p = await open(idea("ship"), "shipped");
  const btn = (pg) => pg.getByRole("button", { name: /Start a follow-up/ }).first(), words = (pg) => pg.locator("[role=dialog] textarea").first();
  await sequence(p, "followup", [
    hover(btn, "rest"),
    click(btn, "open", 600),
    ...typing(words, "Tell the applicant in writing which lending rule a refused application did not meet.", 4, "typed"),
    ...hold(2),
  ], { dialog: (pg) => pg.locator("[role=dialog]"), words, header: (pg) => pg.getByTestId("expanded-idea").locator("h2").first() });
  await p.context().close();
}

/* ---------- the Design page of the built system, section by section ---------- */
if (want("design")) {
  const p = await open("/design", "shipped");
  await still(p, "design", {});
  const anchors = await p.evaluate(() => [...document.querySelectorAll('[data-testid^="anchor-"]')].map((e) => e.getAttribute("data-testid")));
  console.log("  design sections:", anchors.join(" "));
  for (const a of anchors) {
    await bring(p, p.getByTestId(a), 110);
    await still(p, "design_" + a.replace("anchor-", ""), { section: tid(a) });
  }
  await p.context().close();
}

await browser.close();
if (errors.length) console.error("page errors:", [...new Set(errors)].slice(0, 6));
