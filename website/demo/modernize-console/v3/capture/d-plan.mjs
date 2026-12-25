// Scenes 23 to 29: Plan runs, and the Design page shows what it proposes: the components table, the architecture
// map, an entity's lifecycle, a workflow's steps, a consumer's handlers, and the exit conditions.
//   node website/demo/modernize-console/v3/capture/d-plan.mjs [--only=plan,design]
import { open, close, finish, recording, want, settle, stage, ideaPath, W, H } from "./lib.mjs";

async function reread(p, ...args) {
  stage(...args);
  await p.waitForTimeout(1500);
  await p.reload({ waitUntil: "domcontentloaded" });
  await p.getByTestId("expanded-idea").waitFor({ timeout: 60000 });
  await settle(p, 800);
  await p.mouse.move(W - 1, H - 1);
}

/* 23. The Plan station, running. */
if (want("plan")) {
  const p = await open(ideaPath("plan"), "run:4:1", "--design=first");
  const rec = recording(p, "plan");
  await rec.frame();
  for (let k = 2; k <= 7; k++) {
    await reread(p, `run:4:${k}`, "--design=first");
    await rec.turn(40, { soft: true, mark: k === 2 ? "turns" : undefined });
  }
  rec.done();
  await close(p);
}

/* 23 to 29. The Design page of the first plan. */
if (want("design")) {
  const p = await open("/design", "run:5:1", "--design=first");
  await p.getByTestId("architecture-map").waitFor({ timeout: 60000 });
  await settle(p, 1000);
  const rec = recording(p, "design");
  const map = p.getByTestId("architecture-map"), inMap = (n) => map.getByText(n, { exact: true }).first();
  const table = p.getByTestId("anchor-components"), row = (n) => table.getByText(n, { exact: true }).first().locator("xpath=ancestor::*[self::tr or @role='row'][1]");
  const tray = p.getByTestId("tray-body"), section = (title) => tray.locator(".an").getByText(title, { exact: true }).first().locator("xpath=..");
  const shut = async (mark) => { rec.mark(mark); await p.keyboard.press("Escape"); await rec.park(); await settle(p, 500); for (let i = 0; i < 4; i++) await rec.frame(); };
  await rec.frame();

  // The components the plan chose, each with its kind and what it is for.
  await rec.scrollTo(table, 150, { mark: "toComponents", outer: true });
  await rec.box("table", table);
  await rec.box("rowEntity", row("LoanApplicationEntity"));
  await rec.box("rowConsumer", row("EligibilityCheckConsumer"));

  // Back up to the architecture map.
  await rec.scrollTo(p.getByTestId("anchor-architecture"), 110, { mark: "toMap", outer: true });
  await rec.box("map", map);

  // The application entity: who calls it, its state, who reads its events, and its lifecycle.
  await rec.point(inMap("LoanApplicationEntity"), { mark: "aimEntity", frames: 30 });
  await rec.click(inMap("LoanApplicationEntity"), { mark: "entity", quiet: 1000, after: 8 });
  await rec.park();
  await rec.box("callers", tray.locator(".an > *").first());
  await rec.box("lifecycle", section(/^lifecycle$/i));
  await rec.box("commands", section(/^commands$/i));
  await shut("closed1");

  // The hand-over workflow: its steps in order, and the waits.
  await rec.point(inMap("LoanHandoverWorkflow"), { mark: "aimWorkflow", frames: 30 });
  await rec.click(inMap("LoanHandoverWorkflow"), { mark: "workflow", quiet: 1000, after: 8 });
  await rec.park();
  await rec.box("steps", section(/^steps$/i));
  await shut("closed2");

  // The eligibility consumer: its source, the events it handles and what it calls.
  await rec.point(inMap("EligibilityCheckConsumer"), { mark: "aimConsumer", frames: 30 });
  await rec.click(inMap("EligibilityCheckConsumer"), { mark: "consumer", quiet: 1000, after: 8 });
  await rec.park();
  await rec.box("flow", tray.locator(".an > *").first());
  await rec.box("handlers", section(/^handlers$/i));
  await shut("closed3");

  // The exit conditions, by stage.
  const exit = p.getByTestId("anchor-exit-conditions");
  await rec.scrollTo(exit, 110, { mark: "toExit", outer: true });
  await rec.box("exit", exit);
  rec.done();
  await close(p);
}

await finish();
