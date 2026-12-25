// Scenes 30 to 47: Tasks, Implement, Review and the return to Plan, the stations that run again, Conform, Ship,
// and the close.
//   node website/demo/modernize-console/v3/capture/e-build.mjs [--only=tasks,implement,review,plan2,design2,again,conform,ship,shipped]
import { open, close, finish, recording, want, settle, stage, ideaPath, HOST, W, H } from "./lib.mjs";

// The page read again after the console is given a later record.
async function reread(p, ...args) {
  stage(...args);
  await p.waitForTimeout(1500);
  await p.reload({ waitUntil: "domcontentloaded" });
  await p.getByTestId("expanded-idea").waitFor({ timeout: 60000 });
  await settle(p, 800);
  await p.mouse.move(W - 1, H - 1);
}
// Another station or visit of the idea, with the console given the record that goes with it.
async function go(p, path, ...args) {
  stage(...args);
  await p.waitForTimeout(1500);
  await p.goto(`${HOST}${path}&demo=on`, { waitUntil: "domcontentloaded" });
  await p.getByTestId("expanded-idea").waitFor({ timeout: 60000 });
  await settle(p, 800);
  await p.mouse.move(W - 1, H - 1);
}
// A station seen running from `visit`: its transcript streams a turn at a time.
async function running(rec, p, visit, turns, extra = () => []) {
  for (let k = 2; k <= turns; k++) {
    await reread(p, `run:${visit}:${k}`, ...extra(k));
    await rec.turn(38, { soft: true, mark: k === 2 ? "turns" : undefined });
  }
}
const readButton = (p) => p.getByRole("button", { name: /^Read the / }).first();
const tab = (p, name) => p.getByTestId("station-rail").getByText(name, { exact: true }).first();

/* 30. Tasks runs, and its task list is read. */
if (want("tasks")) {
  const p = await open(ideaPath("tasks"), "run:5:1");
  const rec = recording(p, "tasks");
  await rec.frame();
  await running(rec, p, 5, 5);
  await reread(p, "run:6:1");
  rec.mark("done");
  await rec.frame({ soft: true });
  await rec.point(readButton(p), { mark: "toRead", frames: 28 });
  await rec.click(readButton(p), { quiet: 1000, after: 6 });
  await rec.park();
  await rec.box("count", p.getByText(/62 tasks in 10 phases/).first());
  rec.done();
  await close(p);
}

/* 32 and 33. Implement runs: the count of tasks done rises and the transcript streams; then the finished run. */
if (want("implement")) {
  const p = await open(ideaPath("implement"), "run:6:1", "--done=0");
  const rec = recording(p, "implement");
  await rec.frame();
  await running(rec, p, 6, 9, (k) => [`--done=${Math.round((62 * (k - 1)) / 9)}`]);
  await reread(p, "run:7:1");
  rec.mark("done");
  await rec.frame({ soft: true });
  rec.done();
  await close(p);
}

/* 34 to 36. Review runs and writes its finding; the idea is sent back to Plan. */
if (want("review")) {
  const p = await open(ideaPath("review"), "run:7:1");
  const rec = recording(p, "review");
  await rec.frame();
  // The run reads the specification, the plan and the consumer, says what it is doing, then writes its finding.
  for (let k = 2; k <= 5; k++) { await reread(p, `run:7:${k}`); await rec.turn(30, { soft: true, mark: k === 2 ? "turns" : undefined }); }
  await reread(p, "run:7:6");
  await rec.turn(130, { soft: true, mark: "finding" });
  await reread(p, "run:8:1");
  rec.mark("back");
  await rec.frame({ soft: true });
  await rec.point(tab(p, "Plan"), { mark: "toPlan", frames: 34 });
  for (let i = 0; i < 3; i++) await rec.frame();
  rec.done();
  await close(p);
}

/* 37. Plan, second visit: the changed decision is written. */
if (want("plan2")) {
  const p = await open(ideaPath("plan"), "run:8:1");
  const rec = recording(p, "plan2");
  await rec.frame();
  for (let k = 2; k <= 3; k++) { await reread(p, `run:8:${k}`); await rec.turn(30, { soft: true, mark: k === 2 ? "turns" : undefined }); }
  await reread(p, "run:8:4");
  await rec.turn(110, { soft: true, mark: "decision" });
  await reread(p, "run:9:1");
  rec.mark("done");
  await rec.frame({ soft: true });
  rec.done();
  await close(p);
}

/* 38. The Design page with the new component, and what calls it. */
if (want("design2")) {
  const p = await open("/design", "run:9:1");
  await p.getByTestId("architecture-map").waitFor({ timeout: 60000 });
  await settle(p, 1000);
  const rec = recording(p, "design2");
  const map = p.getByTestId("architecture-map"), node = map.getByText("ClientOpenLoansEntity", { exact: true }).first();
  await rec.frame();
  await rec.scrollTo(p.getByTestId("anchor-architecture"), 110, { mark: "toMap", outer: true });
  await rec.box("map", map);
  await rec.box("node", node);
  await rec.point(node, { mark: "aim", frames: 30 });
  await rec.click(node, { mark: "open", quiet: 1000, after: 8 });
  await rec.park();
  await rec.box("tray", p.getByTestId("tray-body").locator(".an").first());
  rec.mark("closed");
  await p.keyboard.press("Escape");
  await settle(p, 500);
  for (let i = 0; i < 4; i++) await rec.frame();
  rec.done();
  await close(p);
}

/* 39. Only the stations after the change run again: Tasks, Implement, and a Review that passes. */
if (want("again")) {
  const p = await open(ideaPath("tasks"), "run:9:1");
  const rec = recording(p, "again");
  await rec.frame();
  await go(p, ideaPath("implement"), "run:10:1", "--done=58");
  rec.mark("implement");
  await rec.frame({ soft: true });
  await go(p, ideaPath("review"), "run:12:1");
  rec.mark("review");
  await rec.frame({ soft: true });
  rec.done();
  await close(p);
}

/* 40 to 42. Conform runs; its first verdict has four failures, its second has none, and the owner signs. */
if (want("conform")) {
  const p = await open(ideaPath("conform"), "run:12:1");
  const rec = recording(p, "conform");
  await rec.frame();
  await running(rec, p, 12, 5);
  await go(p, ideaPath("conform", "&visit=1"), "run:13:1");
  rec.mark("first");
  await rec.frame({ soft: true });
  await go(p, ideaPath("conform"), "conform");
  rec.mark("second");
  await rec.frame({ soft: true });
  const sign = p.getByRole("button", { name: /^Sign off/ }).first();
  if (await sign.count()) { await rec.box("sign", sign.locator("xpath=ancestor::*[self::section or self::div][3]")); await rec.point(sign, { mark: "toSign", frames: 30 }); for (let i = 0; i < 3; i++) await rec.frame(); await rec.park(); }
  else console.error("  conform: no sign-off button");
  await go(p, ideaPath("conform"), "run:14:1");
  rec.mark("ready");
  await rec.frame({ soft: true });
  rec.done();
  await close(p);
}

/* 43. Ship runs on the Deploy to Akka lane; then the lane's steps are done. */
if (want("ship")) {
  const p = await open(ideaPath("ship"), "run:14:1");
  const rec = recording(p, "ship");
  await rec.frame();
  await reread(p, "run:14:2");
  await rec.turn(60, { soft: true, mark: "turns" });
  await go(p, ideaPath("ship"), "shipped");
  rec.mark("shipped");
  await rec.frame({ soft: true });
  rec.done();
  await close(p);
}

/* 46 and 47. The idea, shipped; and a follow-up idea on the system that now exists. */
if (want("shipped")) {
  const p = await open(ideaPath("ship"), "shipped");
  const rec = recording(p, "shipped");
  await rec.frame();
  const btn = p.getByRole("button", { name: /Start a follow-up/ }).first(), words = p.locator("[role=dialog] textarea").first();
  await rec.point(btn, { mark: "toFollow", frames: 34 });
  await rec.click(btn, { quiet: 700, after: 8 });
  await rec.park();
  await rec.type(words, "Tell the applicant in writing which lending rule a refused application did not meet.", { per: 1, mark: "type" });
  for (let i = 0; i < 3; i++) await rec.frame();
  rec.done();
  await close(p);
}

await finish();
