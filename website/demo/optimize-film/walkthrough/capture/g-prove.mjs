// Records the Prove step (scenes 42 to 45), five days after the rule was promoted: the ledger, the cause of the
// week's change in cost, the agent's evaluations, each model's latency, and the month's projection.
//   node website/demo/optimize-film/walkthrough/capture/g-prove.mjs [--only=ledger,mix,each,passes,sooner,plan]
import { open, close, finish, recording, want, around, cells, rowOf, union, TABLES } from "./lib.mjs";

const NOW = "2026-12-03T19:00:20Z", AFTER = ["after", { ...TABLES, now: NOW }];
const heading = (page) => page.getByText(/^Cost by /).first();

// Scene 42: the ledger. What the change was estimated to save a day, and what it realized.
if (want("ledger")) {
  const page = await open("/cost/savings", ...AFTER);
  const rec = recording(page, "ledger");
  await rec.frame();
  const ledger = page.getByText("Ledger", { exact: true }).first();
  // The ledger is far down the page, so the page moves to it at three times the usual pace.
  await rec.scrollTo(ledger, 150, { mark: "entries", outer: true, pace: 30 });
  await cells(rec, page, "saved", rowOf(ledger.locator("xpath=following::table[1]").getByText("frontier-mini").first()),
    ["Change", "Live since", "Potential saving per day", "Realized per day", "Status"]);
  rec.done();
  await close(page);
}

// Scene 43: on Costs, the week against the week before has one cause.
if (want("mix")) {
  const page = await open("/cost/spend?by=useCase&compare=prior", ...AFTER);
  const rec = recording(page, "mix");
  await rec.restore(heading(page), 622, { outer: true });
  await rec.frame();
  const bridge = page.getByText("Change in cost", { exact: true });
  await rec.scrollTo(bridge, 400, { mark: "bridge", outer: true });
  const section = await rec.box("bridge", bridge.locator("xpath=ancestor::section[1]"));
  const mix = await around(page, page.getByText("Model mix", { exact: true }).first(), 400);
  rec.setBox("cause", mix);
  rec.setBox("list", { x: mix.x - 30, y: section.y, w: mix.w + 60, h: section.h });
  rec.done();
  await close(page);
}

// Scene 43: what an applicant question costs now.
if (want("each")) {
  const page = await open("/cost/spend?by=useCase", ...AFTER);
  const rec = recording(page, "each");
  await rec.restore(heading(page), 580, { outer: true });
  await rec.frame();
  await cells(rec, page, "now", rowOf(heading(page).locator("xpath=following::table[1]").getByText("applicant-question").first()), ["Use case", "Requests", "Cost per request"]);
  rec.done();
  await close(page);
}

// Scene 44: the agent's evaluations. The table sets an agent's name beside its kind only in the wide window.
if (want("passes")) {
  const page = await open("/activity/agents", "after", { now: NOW });
  const rec = recording(page, "passes");
  await rec.frame();
  await rec.scrollTo(page.getByText("Download CSV").first(), 150, { mark: "table", outer: true });
  await cells(rec, page, "support", rowOf(page.locator("table").last().getByText("applicant-support").first()), ["Agent", "Models", "Evaluations"]);
  rec.done();
  await close(page);
}

// Scene 44: the gateway's live picture, with each model's latency at the 95th percentile.
if (want("sooner")) {
  const page = await open("/inference/gateway", "after", { now: NOW });
  const rec = recording(page, "sooner");
  await rec.restore(page.getByText("Live traffic", { exact: true }).first(), 150);
  // The picture is drawn, not laid out, so the models' column is given by where the picture puts it.
  rec.setBox("models", { x: 1490, y: 420, w: 330, h: 380 });
  await rec.watch(9, { mark: "first" });
  rec.done();
  await close(page);
}

// Scene 45: the month's projection, back within its budget.
if (want("plan")) {
  const page = await open("/cost/overview", ...AFTER);
  const rec = recording(page, "plan");
  await rec.frame();
  const spent = await around(page, page.getByText("Cost to date", { exact: true }), 200, 120), projected = await around(page, page.getByText("Projected cost at period end", { exact: true }), 200, 120);
  rec.setBox("projected", projected);
  rec.setBox("money", union(spent, projected));
  rec.done();
  await close(page);
}
await finish();
