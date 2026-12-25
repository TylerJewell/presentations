// One recording for each console scene of ../narration.json, named for the scene.
//   node website/demo/modernize-console/v5/capture/scenes.mjs [--only=6,7]
import { open, go, reread, close, finish, recording, want, settle, stage, ideaPath, PANEL_PACE, W, H } from "./lib.mjs";

const failed = [];
async function scene(id, body) {
  if (!want(id)) return;
  try { await body(); } catch (e) { failed.push(id); console.error(`!! scene ${id}: ${String(e).split("\n")[0].slice(0, 200)}`); }
}
const text = (p, t) => p.locator("main").getByText(t, { exact: true }).first();
const button = (p, name) => p.getByRole("button", { name, exact: true }).first();
const station = (p) => p.getByTestId("station-panel");
const readButton = (p) => p.getByRole("button", { name: /^Read the / }).first();
// The station's own heading, scrolled near the top: the station's body is then what the screen shows.
const TOP = 70;
const toStation = (rec, p) => rec.scrollTo(station(p), TOP);
const jump = (p, loc, top = TOP) => loc.first().evaluate((el, top) => {
  let s = el.parentElement;
  while (s && !(s.scrollHeight > s.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(s).overflowY))) s = s.parentElement;
  (s ?? document.scrollingElement).scrollTop += el.getBoundingClientRect().top - top;
}, top);
async function reader(p) { const b = readButton(p); if (await b.count()) { await b.click(); await settle(p, 1000); } }
/** A station seen running: its transcript streams a turn at a time. */
async function turns(rec, p, visit, from, to, extra = () => [], n = 34) {
  for (let k = from; k <= to; k++) { await reread(p, `run:${visit}:${k}`, ...extra(k)); await rec.turn(n); }
}
async function design(p, group, section) {
  await p.getByText(group, { exact: true }).first().click();
  await settle(p, 500);
  await p.getByText(section, { exact: true }).first().click();
  await settle(p, 1500);
  await p.mouse.move(W - 1, H - 1);
}

/* ---- 6 to 9: the owner starts the idea ---- */
if (["6", "7", "8", "8a", "8b", "9"].some(want)) {
  const p = await open("/ideas", "started");
  const d = p.locator("[role=dialog]").first();
  const next = async () => { await p.getByTestId("start-idea-next").click(); await settle(p, 500); await p.mouse.move(W - 1, H - 1); };
  const ph = (t) => d.getByPlaceholder(t).first();
  const add = () => d.getByRole("button", { name: "Add", exact: true }).first();
  const kind = (n) => d.getByRole("button", { name: n, exact: true }).first();
  const WORDS = "Analyze our existing loan application system, and help me design and build its replacement on Akka.";
  const inDialog = async (r) => r.zoom(d);
  let rec = recording(p, "6");
  await rec.still(2);
  await rec.point(p.getByTestId("start-with-an-idea").first(), { frames: 30 });
  await p.getByTestId("start-with-an-idea").first().click();
  await settle(p, 600);
  await next();
  await rec.park();
  await rec.still(1, { soft: true });
  await rec.type(p.getByTestId("start-idea-words"), WORDS, { per: 1 });
  rec.hold(2);
  await inDialog(rec);
  rec.done();
  await next(); await next();

  rec = recording(p, "7");
  await rec.still(1.5);
  await p.getByRole("button", { name: "File", exact: true }).first().click().catch(() => {});
  await settle(p, 300);
  const file = d.locator("input[type=file]").first();
  if (await file.count()) { await file.setInputFiles({ name: "lending-policy-v7.md", mimeType: "text/markdown", buffer: Buffer.from("# Lending policy, version 7\n") }); await settle(p, 500); }
  await rec.still(1.5, { soft: true });
  for (const [k, name, field, value] of [["Codebase", "Apache Fineract source", "Path to the folder", "legacy/fineract"], ["Link", "Running test copy", "Address", "https://fineract-test.northmere.example/api/v1"], ["Database", "Core banking database, read only", "Environment variable", "FINERACT_DB_URL"]]) {
    await rec.press(kind(k), { quiet: 250, frames: 18 });
    await rec.type(ph("Name"), name, { per: 3 });
    await rec.type(ph(field), value, { per: 3 });
    await rec.press(add(), { quiet: 350, hold: 0.6, frames: 14 });
  }
  rec.hold(2);
  await inDialog(rec);
  rec.done();

  rec = recording(p, "8");
  await rec.still(0.5);
  await rec.type(ph("Name or role"), "Head of credit approvals", { per: 2 });
  await rec.type(ph("What they know"), "How approvers decide an application today", { per: 2 });
  await rec.press(d.getByRole("button", { name: "Add", exact: true }).last(), { quiet: 350, hold: 2, frames: 14 });
  await inDialog(rec);
  rec.done();
  await next();

  rec = recording(p, "8a");
  await rec.still(1.5, { soft: true });
  await rec.press(p.getByTestId("start-idea-screens-has"), { quiet: 800, hold: 4 });
  await inDialog(rec);
  rec.done();
  await next();

  rec = recording(p, "8b");
  await rec.still(1.5, { soft: true });
  await rec.press(p.getByTestId("start-idea-track-replace"), { quiet: 1200, hold: 2 });
  rec.hold(3);
  await inDialog(rec);
  rec.done();
  await next();

  rec = recording(p, "9");
  await rec.still(1.5, { soft: true });
  await rec.press(p.getByTestId("start-idea-project-new"), { quiet: 300 });
  await rec.type(d.getByTestId("start-idea-name").or(ph("Project name")), "Loan Applications", { per: 2 });
  await rec.press(p.getByTestId("start-idea-lane-akka"), { quiet: 300, hold: 1.5 });
  await rec.point(p.getByTestId("start-idea-limit"));
  await rec.type(p.getByTestId("start-idea-limit"), "$200", { per: 1 });
  await rec.point(p.getByTestId("start-idea-run-limit"));
  await rec.type(p.getByTestId("start-idea-run-limit").locator("xpath=self::input | .//input"), "2h", { per: 1 });
  await rec.point(p.getByTestId("start-idea-decisions-person"));
  rec.hold(1.5);
  await rec.press(p.getByTestId("start-idea-advance-step"), { quiet: 300, hold: 1 });
  await rec.point(p.getByTestId("start-idea-submit"), { frames: 30 });
  rec.hold(1.5);
  await inDialog(rec);
  rec.done();
  await close(p);
}

/* ---- 10 to 17: Discover ---- */
const live = (k, of, a, b) => ["live", `--step=${k}`, `--of=${of}`, `--span0=${a}`, `--span1=${b}`, "--turnsPer=1", "--mocks=waiting"];
const disc = (screen) => ideaPath("discover", `&discover=${screen}`);

await scene("10", async () => {
  const p = await open(ideaPath("discover"), ...live(0, 1, 0.1, 0.1));
  const rec = recording(p, "10");
  await rec.still(4);
  await toStation(rec, p);
  await reader(p);
  await rec.still(3, { soft: true });
  rec.done();
  await close(p);
});

await scene("11", async () => {
  const p = await open(disc("findings"), ...live(0, 9, 0.1, 0.44));
  await jump(p, station(p));
  const rec = recording(p, "11");
  await rec.still(1);
  for (let k = 1; k <= 8; k++) { await reread(p, ...live(k, 9, 0.1, 0.44)); await jump(p, station(p)); await rec.turn(40); }
  rec.hold(1.5);
  rec.done();
  await close(p);
});

await scene("11a", async () => {
  const p = await open("/design", "run:1:3", "--probes=waiting");
  await design(p, "How it is checked", "Probes");
  const rec = recording(p, "11a");
  await rec.still(4);
  await rec.scrollTo(text(p, "Behaviour"), 107);
  rec.hold(3);
  await rec.zoom(text(p, "database-query").locator("xpath=ancestor::table[1]"));
  rec.done();
  await close(p);
});

await scene("11b", async () => {
  const p = await open("/design", "run:1:3", "--probes=waiting");
  await design(p, "How it is checked", "Probes");
  await jump(p, text(p, "Behaviour"), 200);
  const rec = recording(p, "11b");
  await rec.still(1);
  await rec.press(text(p, "test-applications"), { quiet: 900, hold: 0.5 });
  await rec.park();
  await rec.scrollTo(text(p, "What it does"), 160);
  rec.hold(3);
  await rec.press(button(p, "Approve what it does"), { quiet: 1200, hold: 1.5 });
  await rec.press(button(p, "Test"), { quiet: 1200, hold: 0.5 });
  await rec.type(p.locator("main input[type=text]:visible, main input:not([type]):visible").first(), "https://fineract-test.northmere.example", { per: 3 });
  await rec.press(p.locator("main input[type=checkbox]:visible").first(), { quiet: 300 });
  await rec.press(button(p, "Declare it a copy and test"), { quiet: 2500 });
  await rec.park();
  // Demo mode answers every test with the sample system's findings; these are the loan system's.
  await p.evaluate(() => {
    const swap = [["12 decline records carry no reason code", "2 Small Business Loans above 100,000 were accepted"], ["3 underwriters decided more than 200 applications each", "a Personal Loan term of 60 months was accepted"], ["underwriters", "terms"]];
    const walk = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) for (const [a, b] of swap) if (walk.currentNode.nodeValue.includes(a)) walk.currentNode.nodeValue = walk.currentNode.nodeValue.replace(a, b);
  });
  await rec.still(3);
  rec.done();
  await close(p);
});

await scene("12", async () => {
  const p = await open(disc("findings"), ...live(0, 7, 0.56, 0.8), "--probes=approved");
  await jump(p, station(p));
  const rec = recording(p, "12");
  await rec.still(1);
  for (let k = 1; k <= 6; k++) { await reread(p, ...live(k, 7, 0.56, 0.8), "--probes=approved"); await jump(p, station(p)); await rec.turn(40); }
  rec.hold(2);
  rec.done();
  await close(p);
});

// A finished step of Discover's findings, opened by its tile.
const tile = (p, t) => p.getByTestId("discover-station").locator("button, [role=tab], a").filter({ has: p.getByText(t, { exact: true }) }).first();
async function findings(name, body) {
  const p = await open(disc("findings"), ...live(0, 1, 0.86, 0.86), "--probes=approved");
  await jump(p, station(p));
  const rec = recording(p, name);
  await rec.still(1.5);
  await body(p, rec);
  rec.done();
  await close(p);
}
await scene("13", () => findings("13", async (p, rec) => {
  await rec.press(tile(p, "System"), { quiet: 900 });
  await rec.park();
  const row = p.getByTestId("system-findings").getByText("F-LOAN-37", { exact: true }).first();
  await rec.scrollTo(row, 277, { pace: PANEL_PACE });
  rec.hold(2);
  await rec.zoom(row.locator("xpath=ancestor::tr[1]"));
}));
await scene("14", () => findings("14", async (p, rec) => {
  await rec.press(tile(p, "Concepts"), { quiet: 900, hold: 3 });
  await rec.point(tile(p, "Landscape"), { frames: 30 });
  rec.hold(1.5);
  await rec.point(tile(p, "Market scan"));
  rec.hold(2);
}));

await scene("14a", async () => {
  const p = await open(disc("experience"), ...live(0, 1, 0.86, 0.86), "--settled=no");
  await jump(p, p.getByTestId("discover-screen").or(station(p)), 80);
  const rec = recording(p, "14a");
  await rec.still(5);
  await rec.press(button(p, "Use the recommendation"), { quiet: 1200, hold: 2 });
  await rec.park();
  await rec.scrollTo(p.getByText("What the standard asks of this idea").first(), 107);
  rec.hold(3);
  rec.done();
  await close(p);
});

const openFirst = (p) => p.locator("main").getByText("Open", { exact: true }).first();
await scene("15a", async () => {
  const p = await open(disc("mocks"), ...live(0, 1, 0.9, 0.9), "--mocks=waiting", "--settled=yes");
  await jump(p, p.getByTestId("discover-screen").or(station(p)), 80);
  const rec = recording(p, "15a");
  await rec.still(5);
  await rec.press(openFirst(p), { quiet: 900 });
  await rec.park();
  await rec.scrollTo(button(p, "Send it back"), 405);
  await rec.press(button(p, "Send it back"), { quiet: 500 });
  const field = p.locator("main textarea:visible").first();
  await rec.scrollTo(field, 341);
  await rec.type(field, "Show which lending rule the application did not meet, and its limit.", { per: 2 });
  await rec.press(p.locator("main button:visible").filter({ hasText: /^Send/ }).last(), { quiet: 1500, hold: 2.5 });
  await rec.park();
  rec.done();
  await close(p);
});
await scene("15b", async () => {
  const p = await open(disc("mocks"), ...live(0, 1, 0.9, 0.9), "--mocks=again", "--settled=yes");
  await jump(p, p.getByTestId("discover-screen").or(station(p)), 80);
  const rec = recording(p, "15b");
  await rec.still(3);
  for (let i = 0; i < 2; i++) {
    const card = p.locator("main").getByText("Open", { exact: true }).nth(i);
    if (!(await card.count())) break;
    await rec.press(card, { quiet: 900 });
    await rec.park();
    // The second version outlines what it changed; choosing a change scrolls the mock to it.
    const marks = p.getByTestId("mock-marks");
    if (await marks.count()) {
      await rec.scrollTo(marks, 260);
      rec.hold(2);
      await rec.press(marks.getByRole("button").first(), { quiet: 1200, hold: 2.5 });
      await rec.park();
    }
    const accept = button(p, "Accept this mock");
    await rec.scrollTo(accept, 405);
    rec.hold(1);
    await rec.press(accept, { quiet: 1500, hold: 1 });
    await rec.park();
    const shut = p.locator("main").getByText("Close", { exact: true }).first();
    if (await shut.count()) { await shut.click(); await settle(p, 600); }
  }
  await rec.scrollTo(p.getByText("Screens in this idea").first(), 130);
  rec.hold(2);
  rec.done();
  await close(p);
});

await scene("16", async () => {
  const at = (k) => [...live(k, 8, 0.88, 1), "--settled=yes", "--mocks=accepted"];
  const p = await open(disc("understanding"), ...at(0));
  await jump(p, station(p));
  const rec = recording(p, "16");
  await rec.still(1);
  for (let k = 1; k <= 8; k++) { await reread(p, ...at(k)); await jump(p, station(p)); await rec.turn(30); }
  const limit = p.getByTestId("discover-station").getByText("U-LOAN-4", { exact: true }).first();
  await rec.scrollTo(limit, 224, { pace: PANEL_PACE });
  rec.hold(2);
  rec.done();
  await close(p);
});

await scene("17", async () => {
  const p = await open(ideaPath("discover"), "run:2:1");
  const rec = recording(p, "17");
  await rec.still(5);
  await toStation(rec, p);
  rec.hold(3);
  rec.done();
  await close(p);
});

/* ---- 18 to 21: Specify and Clarify ---- */
const tab = (p, name) => p.getByTestId("station-rail").getByText(name, { exact: true }).first();
await scene("18", async () => {
  const p = await open(ideaPath("specify"), "run:2:1");
  const rec = recording(p, "18");
  await rec.still(2);
  await turns(rec, p, 2, 2, 7);
  rec.hold(2);
  rec.done();
  await close(p);
});
const readSpec = async (p) => { await reader(p); await settle(p, 800); };
await scene("19", async () => {
  const p = await open(ideaPath("specify", "&specify=specification"), "specify");
  await jump(p, station(p));
  const rec = recording(p, "19");
  await rec.still(1);
  const req = p.getByText("FR-010", { exact: true }).first();
  await rec.scrollTo(req, 224);
  await rec.press(req, { quiet: 900 });
  await rec.park();
  rec.hold(2);
  await rec.zoom(req.locator("xpath=ancestor::tr[1]/following-sibling::tr[1]"));
  rec.done();
  await close(p);
});
await scene("19a", async () => {
  const p = await open(ideaPath("specify", "&specify=specification"), "specify");
  const xr = p.getByText("XR-001", { exact: true }).first();
  const rec = recording(p, "19a");
  if (!(await xr.count())) failed.push("19a (no experience requirements on the screen)");
  else await jump(p, xr, 300);
  await rec.still(6);
  rec.done();
  await close(p);
});
await scene("20", async () => {
  const p = await open(ideaPath("specify"), "specify");
  await jump(p, station(p));
  const rec = recording(p, "20");
  await rec.still(1.5);
  const approve = button(p, "Approve");
  await rec.scrollTo(approve, 267);
  rec.hold(1.5);
  await rec.press(approve, { quiet: 1200, hold: 2 });
  rec.done();
  await close(p);
});
await scene("21", async () => {
  const p = await open(ideaPath("clarify"), "clarify");
  await jump(p, station(p));
  const rec = recording(p, "21");
  await rec.still(4);
  const yes = p.getByRole("button", { name: /Approve the recommendation/ }).first();
  await rec.press(yes, { quiet: 1200, hold: 2 });
  await rec.park();
  await reread(p, "run:4:1");
  await rec.still(3, { soft: true });
  rec.done();
  await close(p);
});

/* ---- 23 to 29: Plan and the Design page ---- */
await scene("23", async () => {
  const p = await open("/design", "run:5:1", "--design=first");
  const table = p.getByTestId("anchor-components");
  await table.waitFor({ timeout: 60000 });
  await jump(p, table, 150);
  const rec = recording(p, "23");
  await rec.still(4);
  await rec.zoom(table.getByText("LoanApplicationEntity", { exact: true }).first().locator("xpath=ancestor::*[self::tr or @role='row'][1]"));
  rec.done();
  await close(p);
});
const row = (p, n) => p.getByTestId("anchor-components").getByText(n, { exact: true }).first().locator("xpath=ancestor::*[self::tr or @role='row'][1]");
await scene("24", async () => {
  const p = await open("/design", "run:5:1", "--design=first");
  await p.getByTestId("anchor-components").waitFor({ timeout: 60000 });
  await jump(p, p.getByTestId("anchor-components"), 150);
  const rec = recording(p, "24");
  await rec.still(3);
  await rec.zoom(row(p, "EligibilityCheckConsumer"));
  rec.done();
  await close(p);
});
const inMap = (p, n) => p.getByTestId("architecture-map").getByText(n, { exact: true }).first();
async function mapScene(id, stageArgs, body) {
  const p = await open("/design", ...stageArgs);
  await p.getByTestId("architecture-map").waitFor({ timeout: 60000 });
  await settle(p, 800);
  await jump(p, p.getByTestId("anchor-architecture"), 110);
  const rec = recording(p, id);
  await body(p, rec);
  rec.done();
  await close(p);
}
await scene("25", () => mapScene("25", ["run:5:1", "--design=first"], async (p, rec) => {
  await rec.still(5);
  await rec.zoom(p.getByTestId("architecture-map"));
}));
const section = (p, title) => p.getByTestId("tray-body").locator(".an").getByText(title, { exact: true }).first().locator("xpath=..");
await scene("26", () => mapScene("26", ["run:5:1", "--design=first"], async (p, rec) => {
  await rec.still(1.5);
  await rec.press(inMap(p, "LoanApplicationEntity"), { quiet: 1000, hold: 4 });
  await rec.park();
  await rec.scrollTo(section(p, /^lifecycle$/i), 107, { pace: PANEL_PACE });
  rec.hold(3);
  await rec.zoom(section(p, /^lifecycle$/i));
}));
await scene("27", () => mapScene("27", ["run:5:1", "--design=first"], async (p, rec) => {
  await rec.still(1);
  await rec.press(inMap(p, "LoanHandoverWorkflow"), { quiet: 1000, hold: 2 });
  await rec.park();
  await rec.zoom(section(p, /^steps$/i));
}));
await scene("48", async () => {
  const p = await open("/design", "run:5:1", "--design=first");
  await design(p, "What people see", "Experience");
  const rec = recording(p, "48");
  await rec.still(4);
  await rec.scrollTo(p.getByText("Brand", { exact: true }).last(), 107);
  rec.hold(4);
  rec.done();
  await close(p);
});
/* 28a, 28b and 28c: the plan's review gates, each with who approves it. */
async function gatesScene(id, ids, first) {
  const p = await open(ideaPath("implement"), "run:6:1", "--plan=ready", "--gates=planned");
  const list = p.getByTestId("review-gates");
  if (!(await list.count())) failed.push(`${id} (no review gates on the screen)`);
  // A later scene opens with its first gate near the top, so every gate it points at is on the screen.
  if (!first) await jump(p, list.locator(`[data-gate="${ids[0]}"]`), ids.length > 1 ? 60 : 160);
  else await jump(p, station(p));
  const rec = recording(p, id);
  await rec.still(first ? 2 : 1.5);
  if (first) { await rec.scrollTo(list, 70); rec.hold(1); }
  for (const g of ids) {
    await rec.point(list.locator(`[data-gate="${g}"]`).first(), { frames: 22 });
    rec.hold(ids.length > 1 ? 1.4 : 3);
  }
  await rec.park();
  rec.hold(1);
  rec.done();
  await close(p);
}
await scene("28a", () => gatesScene("28a", ["G-1"], true));
await scene("28b", () => gatesScene("28b", ["G-2", "G-3", "G-4", "G-5"], false));
await scene("28c", () => gatesScene("28c", ["G-6"], false));
await scene("29", async () => {
  const p = await open(ideaPath("plan"), "run:5:1");
  const rec = recording(p, "29");
  await rec.still(4);
  await toStation(rec, p);
  rec.hold(3);
  rec.done();
  await close(p);
});

/* ---- 30 to 33: Tasks and Implement ---- */
await scene("30", async () => {
  const p = await open(ideaPath("tasks"), "run:5:1");
  const rec = recording(p, "30");
  await rec.still(1);
  await turns(rec, p, 5, 2, 5);
  await reread(p, "run:6:1");
  await rec.still(1.5, { soft: true });
  await jump(p, station(p));
  await rec.still(1, { soft: true });
  await rec.press(readButton(p), { quiet: 1200 });
  await rec.park();
  rec.hold(3);
  rec.done();
  await close(p);
});
await scene("31", async () => {
  const p = await open(ideaPath("tasks", "&band=open"), "run:6:1", "--plan=ready");
  const band = p.getByTestId("plan-band");
  await band.waitFor({ timeout: 20000 });
  await jump(p, band, 90);
  const rec = recording(p, "31");
  await rec.still(7);
  rec.done();
  await close(p);
});
const ran = (done, plan = "run") => [`--done=${done}`, `--plan=${plan}`];
await scene("32", async () => {
  const p = await open(ideaPath("implement"), "run:6:1", ...ran(2));
  await jump(p, station(p));
  const rec = recording(p, "32");
  await rec.still(2);
  for (let k = 2; k <= 7; k++) { await reread(p, `run:6:${k}`, ...ran(2 + (k - 1) * 4)); await jump(p, station(p)); await rec.turn(36); }
  rec.hold(1);
  rec.done();
  await close(p);
});
await scene("32a", async () => {
  const p = await open(ideaPath("implement", "&band=open"), "run:6:4", ...ran(23));
  const band = p.getByTestId("plan-band");
  await band.waitFor({ timeout: 20000 });
  await jump(p, band, 90);
  const rec = recording(p, "32a");
  await rec.still(3);
  await rec.press(p.getByTestId("agent-box-2"), { quiet: 900, hold: 3 });
  await rec.press(p.getByTestId("agent-follow"), { quiet: 1200, hold: 3 });
  await rec.park();
  rec.done();
  await close(p);
});
await scene("32b", async () => {
  const p = await open(ideaPath("implement"), "run:6:5", ...ran(23, "ask"));
  await jump(p, station(p));
  const rec = recording(p, "32b");
  await rec.still(7);
  await rec.press(p.getByRole("button", { name: /Approve the recommendation/ }).first(), { quiet: 1500, hold: 3 });
  await rec.park();
  rec.done();
  await close(p);
});
await scene("32c", async () => {
  const p = await open(ideaPath("implement"), "run:6:5", ...ran(54), "--gates=held", "--gatewait=yes");
  await jump(p, station(p));
  const rec = recording(p, "32c");
  await rec.still(4);
  const approve = button(p, "Approve");
  await rec.scrollTo(approve, 277);
  await rec.press(approve, { quiet: 900, hold: 1 });
  await rec.press(p.getByRole("button", { name: "Approve G-2", exact: true }).first(), { quiet: 1500, hold: 3 });
  await rec.park();
  rec.done();
  await close(p);
});
await scene("33", async () => {
  const p = await open(ideaPath("implement"), "run:7:1", "--plan=done", "--gates=approved");
  await jump(p, station(p));
  const rec = recording(p, "33");
  await rec.still(2);
  await rec.scrollTo(p.getByText(/^AI work/).first(), 107);
  rec.hold(4);
  rec.done();
  await close(p);
});

/* ---- 34 to 39: Review sends the idea back ---- */
await scene("34", async () => {
  const p = await open(ideaPath("review"), "run:7:1");
  const rec = recording(p, "34");
  await rec.still(1.5);
  for (let k = 2; k <= 5; k++) { await reread(p, `run:7:${k}`); await rec.turn(30); }
  rec.hold(1.5);
  rec.done();
  await close(p);
});
await scene("35", async () => {
  const p = await open(ideaPath("review"), "run:7:5");
  await jump(p, station(p));
  const rec = recording(p, "35");
  await rec.still(0.5);
  await reread(p, "run:7:6");
  await jump(p, station(p));
  await rec.turn(120);
  rec.hold(2);
  rec.done();
  await close(p);
});
await scene("36", async () => {
  const p = await open(ideaPath("review"), "run:7:6");
  const rec = recording(p, "36");
  await rec.still(1);
  await rec.press(p.getByTestId("idea-menu"), { quiet: 600, hold: 1 });
  await rec.press(p.getByTestId("idea-menu-send-back"), { quiet: 900, hold: 1 });
  const d = p.locator("[role=dialog]").first();
  const to = d.locator("select").first();
  await rec.point(to);
  await to.selectOption({ label: "Plan" });
  await settle(p, 400);
  await rec.still(1);
  const why = d.locator("textarea").first();
  await rec.type(why, "Every eligibility check waits on core banking. Keep each client's open loans in an entity and read it in the check.", { per: 3 });
  const submit = d.getByRole("button", { name: /^Send back/ }).last();
  await rec.point(submit);
  rec.hold(1.5);
  await rec.park();
  await reread(p, "run:8:1");
  await rec.still(3, { soft: true });
  rec.done();
  await close(p);
});
await scene("37", async () => {
  const p = await open(ideaPath("plan"), "run:8:1");
  await jump(p, station(p));
  const rec = recording(p, "37");
  await rec.still(1);
  for (let k = 2; k <= 3; k++) { await reread(p, `run:8:${k}`); await jump(p, station(p)); await rec.turn(30); }
  await reread(p, "run:8:4");
  await jump(p, station(p));
  await rec.turn(100);
  rec.hold(2);
  rec.done();
  await close(p);
});
await scene("38", () => mapScene("38", ["run:9:1"], async (p, rec) => {
  await rec.still(2);
  await rec.press(inMap(p, "ClientOpenLoansEntity"), { quiet: 1000, hold: 4 });
  await rec.park();
}));
await scene("39", async () => {
  const p = await open(ideaPath("tasks"), "run:9:1");
  const rec = recording(p, "39");
  await rec.still(3);
  await go(p, ideaPath("implement"), "run:10:1", "--done=58", "--plan=run");
  await rec.still(3, { soft: true });
  await go(p, ideaPath("review"), "run:12:1");
  await rec.still(3, { soft: true });
  rec.done();
  await close(p);
});

/* ---- 39a to 42: the new exit condition, and Conform ---- */
await scene("39a", async () => {
  const p = await open("/design", "run:12:1");
  await design(p, "How it is checked", "Exit conditions");
  const rec = recording(p, "39a");
  await rec.still(1.5);
  await rec.press(button(p, "Add a condition"), { quiet: 800 });
  const sentence = p.locator("main textarea:visible").first();
  await sentence.click();
  await rec.type(sentence, "A Small Business Loan above 100,000 is never eligible.", { per: 2 });
  await rec.press(p.locator("main").getByText("A test", { exact: true }).first(), { quiet: 400 });
  await rec.type(p.locator("main input[type=text]:visible, main input:not([type]):visible").first(), "EligibilityRulesTest", { per: 1 });
  await rec.press(button(p, "Add the condition"), { quiet: 1500, hold: 2 });
  await rec.park();
  rec.done();
  // The same page goes on to approve and test the condition it added.
  const next = recording(p, "39b");
  const added = p.getByText("A Small Business Loan above 100,000 is never eligible.", { exact: true }).first();
  await next.scrollTo(added, 277);
  await next.press(added, { quiet: 900 });
  const approve = p.locator("main button:visible").filter({ hasText: /^Approve/ }).first();
  await next.park();
  await next.scrollTo(approve, 405);
  next.hold(1.5);
  await next.press(approve, { quiet: 1500, hold: 1 });
  await next.press(button(p, "Test"), { quiet: 2500, hold: 3 });
  await next.park();
  next.done();
  await close(p);
});
await scene("40", async () => {
  const p = await open(ideaPath("conform"), "run:12:1");
  const rec = recording(p, "40");
  await rec.still(2);
  await turns(rec, p, 12, 2, 5);
  rec.hold(2);
  rec.done();
  await close(p);
});
await scene("41", async () => {
  const p = await open(ideaPath("conform", "&visit=1"), "run:13:1");
  await jump(p, station(p));
  const rec = recording(p, "41");
  await rec.still(4);
  await go(p, ideaPath("conform"), "conform");
  await jump(p, station(p));
  await rec.still(4, { soft: true });
  rec.done();
  await close(p);
});
await scene("41a", async () => {
  const p = await open(ideaPath("conform", "&conform=experience"), "shipped");
  await jump(p, station(p));
  const rules = p.getByText("Screens checked", { exact: true }).first();
  const rec = recording(p, "41a");
  await rec.still(1.5);
  await rec.scrollTo(rules, 140);
  await settle(p, 1500);
  await rec.still(6, { soft: true });
  rec.done();
  await close(p);
});
/* R1 to R4: each release review's gate at Conform opens to the conditions it is judged on and their results. */
const gateCard = (p, g) => p.locator(`[data-wait="conform:gate:${g}"]`).first();
// Conform lists its waits, the review gates among them, on its Sign-offs screen.
async function toGate(p, g) {
  const tab = p.getByTestId("station-screen-signoffs");
  if (await tab.count()) { await tab.first().click(); await settle(p, 800); }
  await jump(p, gateCard(p, g), 90);
}
async function reviewScene(id, g) {
  const p = await open(ideaPath("conform"), "conform", "--reviews=0");
  await toGate(p, g);
  const rec = recording(p, id);
  await rec.still(1.5);
  await rec.press(gateCard(p, g).getByTestId("gate-open-file"), { quiet: 1500, hold: 1.5 });
  await rec.park();
  const tray = p.getByTestId("tray-body");
  await rec.scrollTo(tray.getByText("Conditions", { exact: true }).first(), 90, { pace: PANEL_PACE });
  rec.hold(4);
  await rec.scrollTo(tray.getByText("What the review reads", { exact: true }).first(), 220, { pace: PANEL_PACE });
  rec.hold(2.5);
  rec.done();
  await close(p);
}
await scene("R1", () => reviewScene("R1", "G-2"));
await scene("R2", () => reviewScene("R2", "G-3"));
await scene("R3", () => reviewScene("R3", "G-4"));
await scene("R4", () => reviewScene("R4", "G-5"));
/* R5: the System book for audit, with applicant data withheld. */
await scene("R5", async () => {
  const p = await open("/design", "conform", "--reviews=0");
  await p.getByTestId("anchor-overview").waitFor({ timeout: 60000 });
  await settle(p, 1200);
  const rec = recording(p, "R5");
  await rec.still(1);
  await rec.press(button(p, "Share"), { quiet: 1500, hold: 1 });
  await rec.press(p.getByText("For audit", { exact: true }).first(), { quiet: 1500, hold: 1.5 });
  await rec.press(button(p, "Download book"), { quiet: 1200, hold: 1.5 });
  await rec.park();
  const withheld = p.getByText("Applicant data", { exact: true }).first();
  await rec.scrollTo(withheld, 260, { pace: PANEL_PACE });
  rec.hold(1);
  const toggle = withheld.locator("xpath=ancestor::*[.//*[@role='switch' or @type='checkbox']][1]").locator("[role=switch], input[type=checkbox]").first();
  if (await toggle.count()) await rec.press(toggle, { quiet: 600, hold: 3 });
  else console.error("  R5: no switch for applicant data");
  await rec.park();
  rec.done();
  await close(p);
});
/* 42: the four reviewers approve their gates in turn, and the verdict reads Ready to ship. */
await scene("42", async () => {
  const p = await open(ideaPath("conform"), "conform", "--reviews=0");
  await toGate(p, "G-2");
  const rec = recording(p, "42");
  await rec.still(2);
  for (let k = 1; k <= 4; k++) {
    await reread(p, "conform", `--reviews=${k}`);
    await toGate(p, "G-2");
    await rec.still(1.6, { soft: true });
  }
  await rec.scrollTo(station(p), 70);
  rec.hold(3);
  rec.done();
  await close(p);
});
/* M1: operations reads the cutover plan and approves it. */
await scene("M1", async () => {
  const p = await open(ideaPath("conform"), "conform", "--reviews=4");
  await toGate(p, "G-6");
  const rec = recording(p, "M1");
  await rec.still(1.5);
  await rec.press(gateCard(p, "G-6").getByTestId("gate-open-file"), { quiet: 1500, hold: 5 });
  await rec.park();
  await rec.scrollTo(p.getByTestId("tray-body").getByText("3. Switch", { exact: true }).first(), 200, { pace: PANEL_PACE });
  rec.hold(2.5);
  await p.keyboard.press("Escape");
  await settle(p, 600);
  await reread(p, "conform", "--reviews=4", "--cutover=yes");
  await toGate(p, "G-6");
  await rec.still(3, { soft: true });
  rec.done();
  await close(p);
});

/* ---- 43 to 47: Ship and the close ---- */
await scene("43", async () => {
  const p = await open(ideaPath("ship"), "run:14:1");
  const rec = recording(p, "43");
  await rec.still(3);
  await reread(p, "run:14:2");
  await rec.turn(60);
  rec.hold(3);
  rec.done();
  await close(p);
});
await scene("45s", async () => {
  const p = await open(ideaPath("ship"), "shipped");
  await jump(p, station(p));
  const rec = recording(p, "45s");
  await rec.still(5);
  rec.done();
  await close(p);
});
await scene("49a", async () => {
  const p = await open("/design", "shipped");
  await design(p, "What people see", "Screens");
  await settle(p, 2500);
  const rec = recording(p, "49a");
  await rec.still(7);
  rec.done();
  await close(p);
});
await scene("46", async () => {
  const p = await open(ideaPath("ship"), "shipped");
  const rec = recording(p, "46");
  await rec.still(7);
  rec.done();
  await close(p);
});
await scene("47", async () => {
  const p = await open(ideaPath("ship"), "shipped");
  const rec = recording(p, "47");
  await rec.still(1);
  await rec.press(p.getByRole("button", { name: /Start a follow-up/ }).first(), { quiet: 900, hold: 1 });
  const words = p.locator("[role=dialog] textarea").first();
  if (!(await words.count()) && (await p.getByTestId("start-idea-next").count())) { await p.getByTestId("start-idea-next").click(); await settle(p, 600); await rec.still(0.5, { soft: true }); }
  await rec.type(words, "Tell the applicant in writing which lending rule a refused application did not meet.", { per: 2 });
  rec.hold(2);
  rec.done();
  await close(p);
});

await finish();
if (failed.length) console.error("scenes with problems:", failed.join(", "));
