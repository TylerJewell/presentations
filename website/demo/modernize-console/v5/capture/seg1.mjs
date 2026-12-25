// The console scenes of the film's first segment: the rebuilt system on its Design page (D1 to D16, 26 and 27).
//   node website/demo/modernize-console/v5/capture/seg1.mjs [--only=D1,D2]
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { open, close, finish, recording, want, settle, ideaPath, PANEL_PACE } from "./lib.mjs";

const DIR = dirname(fileURLToPath(import.meta.url));
const failed = [];
async function scene(id, body) {
  if (!want(id)) return;
  try { await body(); } catch (e) { failed.push(id); console.error(`!! scene ${id}: ${String(e).split("\n")[0].slice(0, 200)}`); }
}
const anchor = (p, a) => p.getByTestId(`anchor-${a}`);
// A section's heading sits just under the index strip that sticks to the top of the page.
const UNDER = 150;
async function design() {
  const p = await open("/design", "shipped");
  await p.getByTestId("anchor-overview").waitFor({ timeout: 60000 });
  await settle(p, 1200);
  return p;
}
/** The page placed at a section without a recording, so a scene opens on it. */
const at = (p, a) => anchor(p, a).first().evaluate((el, top) => {
  let s = el.parentElement;
  while (s && !(s.scrollHeight > s.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(s).overflowY))) s = s.parentElement;
  (s ?? document.scrollingElement).scrollTop += el.getBoundingClientRect().top - top;
}, UNDER).then(() => settle(p, 800));
/** A scene that opens on one section of the Design page and scrolls, at reading pace, to the next ones. */
async function sections(id, first, then, { hold = 3, zoom = null } = {}) {
  const p = await design();
  if (first) await at(p, first);
  await p.mouse.move(1919, 1079);
  const rec = recording(p, id);
  await rec.still(hold);
  for (const [a, h] of then) { await rec.scrollTo(typeof a === "function" ? a(p) : anchor(p, a), UNDER); rec.hold(h); }
  if (zoom) await rec.zoom(typeof zoom === "function" ? zoom(p) : zoom);
  rec.done();
  await close(p);
}

/* D1: the Design page, whole, and its five groups. */
await scene("D1", async () => {
  const p = await design();
  const rec = recording(p, "D1");
  await rec.still(3);
  for (const g of ["The system", "What people see", "How it is built", "How it is checked", "How it changed"]) {
    await rec.point(p.getByText(g, { exact: true }).first(), { frames: 20 });
    rec.hold(0.9);
  }
  await rec.park();
  await rec.still(1);
  rec.done();
  await close(p);
});
/* D2: the overview, then the Story. */
await scene("D2", () => sections("D2", null, [["story", 5]], { hold: 3 }));
/* D3: the vocabulary. */
await scene("D3", () => sections("D3", "story", [["vocabulary", 5]], { hold: 0.5 }));
/* D4: the accepted screens. */
await scene("D4", () => sections("D4", "vocabulary", [["screens", 1.5], [(p) => p.getByText(/^Loan officer/).first(), 4]], { hold: 0.5 }));
/* D5: the architecture map. */
await scene("D5", () => sections("D5", "screens", [["architecture", 6]], { hold: 0.5 }));

/* 26 and 27: a component opened from the map. */
const inMap = (p, n) => p.getByTestId("architecture-map").getByText(n, { exact: true }).first();
const part = (p, title) => p.getByTestId("tray-body").locator(".an").getByText(title, { exact: true }).first().locator("xpath=..");
async function mapScene(id, body) {
  const p = await design();
  await at(p, "architecture");
  await p.mouse.move(1919, 1079);
  const rec = recording(p, id);
  await body(p, rec);
  rec.done();
  await close(p);
}
await scene("26", () => mapScene("26", async (p, rec) => {
  await rec.still(1.5);
  await rec.press(inMap(p, "LoanApplicationEntity"), { quiet: 1000, hold: 4 });
  await rec.park();
  await rec.scrollTo(part(p, /^lifecycle$/i), 200, { pace: PANEL_PACE });
  rec.hold(3);
}));
await scene("27", () => mapScene("27", async (p, rec) => {
  await rec.still(1);
  await rec.press(inMap(p, "LoanHandoverWorkflow"), { quiet: 1000, hold: 2 });
  await rec.park();
  rec.hold(1);
}));

/* D8 to D13: the API, how the system is checked, and how it changed. */
await scene("D8", () => sections("D8", "components", [["api", 5]], { hold: 0.5 }));
await scene("D9", () => sections("D9", "tests", [["exit-conditions", 5]], { hold: 1.5 }));
await scene("D10", () => sections("D10", "exit-conditions", [["probes", 6]], { hold: 0.5 }));
await scene("D11", () => sections("D11", "probes", [["history-timeline", 5]], { hold: 0.5 }));
await scene("D12", () => sections("D12", "history-timeline", [["history-tokens", 5]], { hold: 0.5 }));
await scene("D13", () => sections("D13", "history-tokens", [["history-components", 2.5], ["history-releases", 2.5], ["history-changelog", 2.5]], { hold: 0.5 }));

/* D14 and D15: the System book, its reader paths, and its download. */
await scene("D14", async () => {
  const p = await design();
  const rec = recording(p, "D14");
  await rec.still(1);
  await rec.press(p.getByRole("button", { name: "Share", exact: true }).first(), { quiet: 1500, hold: 3 });
  for (const path of ["For leadership", "For audit", "For the team"]) {
    await rec.point(p.getByText(path, { exact: true }).first(), { frames: 22 });
    rec.hold(1.2);
  }
  await rec.press(p.getByText("For audit", { exact: true }).first(), { quiet: 1500, hold: 3 });
  await rec.park();
  rec.done();
  await close(p);
});
await scene("D15", async () => {
  const p = await design();
  await p.getByRole("button", { name: "Share", exact: true }).first().click();
  await settle(p, 1500);
  await p.mouse.move(1919, 1079);
  const rec = recording(p, "D15");
  await rec.still(1);
  await rec.press(p.getByRole("button", { name: "Download book", exact: true }).first(), { quiet: 1200, hold: 2.5 });
  await rec.park();
  await rec.scrollTo(p.getByText("Withholds", { exact: true }).first(), 420, { pace: PANEL_PACE });
  rec.hold(3);
  // The second Download book is the tray's own; the first, in the book's band, opened the tray.
  const [download] = await Promise.all([p.waitForEvent("download", { timeout: 30000 }), rec.press(p.getByRole("button", { name: "Download book", exact: true }).nth(1), { quiet: 800 })]);
  const file = join(DIR, "book.html");
  await download.saveAs(file);
  // The file opens in a browser of its own, as a reader would open it.
  await p.goto(`file:///${file.replace(/\\/g, "/")}`, { waitUntil: "load" });
  await p.waitForTimeout(1500);
  await rec.still(3);
  await rec.scrollTo(p.getByText("Architecture", { exact: true }).last(), 200);
  rec.hold(2);
  rec.done();
  await close(p);
});

/* D16: the idea that built the system, and how its work unfolded: its dates, then its nine stations. */
await scene("D16", async () => {
  const p = await open(ideaPath("ship"), "shipped");
  await settle(p, 1500);
  const rec = recording(p, "D16");
  await rec.still(3);
  await rec.point(p.getByText("Idea to live", { exact: true }).first(), { frames: 24 });
  rec.hold(2.5);
  await rec.park();
  await rec.scrollTo(p.getByText("Station 9 of 9", { exact: false }).first(), 120);
  rec.hold(1);
  for (const s of ["Discover", "Plan", "Review", "Ship"]) {
    await rec.point(p.getByRole("tab", { name: new RegExp(`^${s}`) }).first().or(p.getByText(s, { exact: true }).last()), { frames: 22 });
    rec.hold(0.8);
  }
  await rec.park();
  rec.hold(1.5);
  rec.done();
  await close(p);
});

await finish();
writeFileSync(join(DIR, "seg1-failed.json"), JSON.stringify(failed));
if (failed.length) console.error("scenes with problems:", failed.join(", "));
