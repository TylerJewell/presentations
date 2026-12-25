// Scenes 10 to 17: the Discover station. It is seen running three times (Research, System, Confirm), with the
// transcript streaming and the station's figures arriving, and its finished steps are opened between them.
//   node website/demo/modernize-console/v3/capture/b-discover.mjs [--only=disc,system,conflict,concepts,mocks,confirm]
import { open, close, finish, recording, want, settle, reader, stage, ideaPath, W, H, PANEL_PACE } from "./lib.mjs";

const TOP = 64; // where the station's heading sits once the page has scrolled down to it
const panel = (p) => p.getByTestId("station-panel"), station = (p) => p.getByTestId("discover-station");
// The page as it stands part of the way through a run of Discover, between two fractions of the station's time.
const liveArgs = (k, of, a, b) => ["live", `--step=${k}`, `--of=${of}`, `--span0=${a}`, `--span1=${b}`, "--turnsPer=1"];
async function reread(p, args, down) {
  stage(...args);
  await p.waitForTimeout(1500);
  await p.reload({ waitUntil: "domcontentloaded" });
  await p.getByTestId("expanded-idea").waitFor({ timeout: 60000 });
  await reader(p, "discover-station");
  await station(p).waitFor({ timeout: 20000 }).catch(() => console.error("  no discover station"));
  if (down) await panel(p).evaluate((el, top) => { let s = el.parentElement; while (s && !(s.scrollHeight > s.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(s).overflowY))) s = s.parentElement; s.scrollTop += el.getBoundingClientRect().top - top; }, TOP);
  await p.mouse.move(W - 1, H - 1);
}
// A run of Discover seen from the station: each new record brings one more turn of the transcript, which streams in.
async function run(name, a, b, turns, { whole = false, sub = 40, after } = {}) {
  const p = await open(ideaPath("discover"), ...liveArgs(0, turns + 1, a, b));
  await reader(p, "discover-station");
  const rec = recording(p, name);
  if (whole) {
    await rec.frame();
    await rec.scrollTo(panel(p), TOP, { mark: "down" });
  } else {
    await reread(p, liveArgs(0, turns + 1, a, b), true);
    await rec.frame();
  }
  for (let k = 1; k <= turns; k++) {
    await reread(p, liveArgs(k, turns + 1, a, b), true);
    await rec.turn(sub, { soft: true, mark: `turn${k}` });
  }
  await rec.box("station", station(p));
  if (after) await after(p, rec);
  rec.done();
  await close(p);
}

/* 10 and 11. The idea, whole; then down to the station, where Research is running. */
if (want("disc")) await run("disc", 0.1, 0.44, 10, { whole: true });

/* 12. The System step, running: the probes, and what they find. */
if (want("system")) await run("system", 0.56, 0.8, 7);

/* 16. Confirm, running: the understanding arrives a statement at a time, and the one on the loan limit is settled. */
if (want("confirm")) await run("confirm", 0.88, 1, 7, { after: async (p, rec) => {
  const limit = station(p).getByText("U-LOAN-4", { exact: true }).first();
  if (await limit.count()) {
    await rec.scrollTo(limit, 420, { mark: "limit", pace: PANEL_PACE });
    await rec.box("limit", limit.locator("xpath=ancestor::*[self::tr or self::li or self::div][2]"));
  } else console.error("  confirm: no U-LOAN-4");
} });

// A finished step of the station, opened by its tile while discovery is still running: every step but Confirm is
// done. The page first scrolls down from the station's heading to the row of step tiles.
const tile = (p, text) => station(p).locator("button, [role=tab], a").filter({ has: p.getByText(text, { exact: true }) }).first();
async function finished(name, body) {
  const p = await open(ideaPath("discover"), ...liveArgs(0, 1, 0.86, 0.86));
  await reader(p, "discover-station");
  await panel(p).evaluate((el, top) => { let s = el.parentElement; while (s && !(s.scrollHeight > s.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(s).overflowY))) s = s.parentElement; s.scrollTop += el.getBoundingClientRect().top - top; }, TOP);
  await settle(p, 400);
  const rec = recording(p, name);
  await rec.frame();
  await rec.scrollTo(tile(p, "Inputs"), 150, { mark: "toTiles" });
  await body(p, rec);
  rec.done();
  await close(p);
}

/* 13. The finding where the system and the written policy disagree. */
if (want("conflict")) await finished("conflict", async (p, rec) => {
  await rec.point(tile(p, "System"), { mark: "toSystem" });
  await rec.click(tile(p, "System"), { quiet: 900 });
  await rec.park();
  await rec.box("inventory", p.getByTestId("system-inventory"));
  const findings = p.getByTestId("system-findings");
  await rec.scrollTo(findings, 150, { mark: "toFindings" });
  const row = findings.getByText("F-LOAN-37", { exact: true }).first();
  await rec.scrollTo(row, 520, { mark: "toRow", pace: PANEL_PACE });
  await rec.box("row", row.locator("xpath=ancestor::tr[1]"));
});

/* 14. Concepts, and the two steps that were skipped. */
if (want("concepts")) await finished("concepts", async (p, rec) => {
  await rec.point(tile(p, "Concepts"), { mark: "toConcepts" });
  await rec.click(tile(p, "Concepts"), { quiet: 900 });
  await rec.box("pane", p.getByTestId("topic-findings"));
  await rec.point(tile(p, "Landscape"), { mark: "toSkipped", frames: 30 });
  await rec.box("skipped", tile(p, "Landscape"));
  await rec.box("skipped2", tile(p, "Market scan"));
  await rec.point(tile(p, "Market scan"), { frames: 24 });
});

/* 15. Mocks, and the wish list of sources discovery still wants. */
if (want("mocks")) await finished("mocks", async (p, rec) => {
  await rec.point(tile(p, "Mocks"), { mark: "toMocks" });
  await rec.click(tile(p, "Mocks"), { quiet: 900 });
  await rec.park();
  await rec.box("mocks", p.getByTestId("topic-mocks"));
  await rec.scrollTo(p.getByTestId("discover-needs"), 240, { mark: "toNeeds" });
  await rec.box("needs", p.getByTestId("discover-needs"));
});

await finish();
