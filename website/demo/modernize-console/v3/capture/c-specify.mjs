// Scenes 17 to 21: Discover hands on, Specify runs, a requirement is traced, the owner approves, and Clarify asks.
//   node website/demo/modernize-console/v3/capture/c-specify.mjs [--only=specify,spec,clarify]
import { open, close, finish, recording, want, settle, stage, ideaPath, W, H, PANEL_PACE } from "./lib.mjs";

// The page read again after the console is given a later record; the open station is kept by the address.
async function reread(p, ...args) {
  stage(...args);
  await p.waitForTimeout(1500);
  await p.reload({ waitUntil: "domcontentloaded" });
  await p.getByTestId("expanded-idea").waitFor({ timeout: 60000 });
  await settle(p, 800);
  await p.mouse.move(W - 1, H - 1);
}
const tab = (p, name) => p.getByTestId("station-rail").getByText(name, { exact: true }).first();

/* 17 and 18. Discover is done, with what it produced; the Specify station is opened, and it is running. */
if (want("specify")) {
  const p = await open(ideaPath("discover"), "run:2:1");
  const rec = recording(p, "specify");
  await rec.frame();
  await rec.box("produced", p.getByText("Produced", { exact: true }).first().locator("xpath=following-sibling::*[1]"));
  await rec.point(tab(p, "Specify"), { mark: "toSpecify", frames: 30 });
  await rec.click(tab(p, "Specify"), { quiet: 900, after: 6 });
  await rec.park();
  for (let k = 2; k <= 7; k++) {
    await reread(p, `run:2:${k}`);
    await rec.turn(40, { soft: true, mark: k === 2 ? "turns" : undefined });
  }
  rec.done();
  await close(p);
}

/* 19 and 20. The specification is read, one requirement is opened to what it rests on, and the owner approves. */
if (want("spec")) {
  const p = await open(ideaPath("specify"), "specify");
  const rec = recording(p, "spec");
  await rec.frame();
  const read = p.getByRole("button", { name: /^Read the / }).first();
  await rec.point(read, { mark: "toRead", frames: 28 });
  await rec.click(read, { quiet: 1000, after: 6 });
  await rec.park();
  const req = p.getByText("FR-010", { exact: true }).first();
  const down = await rec.scrollTo(req, 420, { mark: "toReq", outer: true });
  await rec.box("req", req.locator("xpath=ancestor::tr[1]"));
  await rec.point(req, { mark: "aimReq" });
  await rec.click(req, { quiet: 900, after: 6 });
  // The requirement opens in place, to the policy section and the decision it rests on.
  await rec.box("trace", req.locator("xpath=ancestor::tr[1]/following-sibling::tr[1]"));
  await rec.park();
  await rec.scrollBack(down, { mark: "back" });
  const approve = p.getByRole("button", { name: "Approve", exact: true }).first();
  await rec.point(approve, { mark: "toApprove", frames: 30 });
  for (let i = 0; i < 3; i++) await rec.frame();
  rec.done();
  await close(p);
}

/* 21. Clarify puts two questions to the owner; answered, they are recorded as decisions. */
if (want("clarify")) {
  const p = await open(ideaPath("clarify"), "clarify");
  const rec = recording(p, "clarify");
  await rec.frame();
  const answer = p.getByRole("button", { name: "Answer", exact: true }).first();
  await rec.box("questions", answer.locator("xpath=ancestor::*[self::section or self::div][3]"));
  await rec.point(answer, { mark: "toAnswer", frames: 30 });
  for (let i = 0; i < 3; i++) await rec.frame();
  await rec.park();
  await reread(p, "run:4:1");
  rec.mark("answered");
  await rec.frame({ soft: true });
  const read = p.getByRole("button", { name: /^Read the / }).first();
  await rec.point(read, { mark: "toDecided", frames: 28 });
  await rec.click(read, { quiet: 1000, after: 6 });
  await rec.park();
  await rec.box("decided", p.getByText("Decided", { exact: true }).first().locator("xpath=ancestor::*[self::section or self::div][2]"));
  rec.done();
  await close(p);
}

await finish();
