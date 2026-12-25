// Records the Try step (scenes 33 to 41): the experiment from its draft to its promotion, the second experiment the
// gateway rolled back, the routing lock, and the ruleset with the promoted rule. Each recording is set at its own
// moment of the film's calendar (../../capture/README.md).
//   node website/demo/optimize-film/walkthrough/capture/f-try.mjs [--only=tryDraft,tryFive,tryAdvance,trySecond,tryLock,tryOn,tryPromote,ruleset]
import { open, close, finish, recording, restage, settle, away, want, around, cells, rowOf, union, TABLES } from "./lib.mjs";

const PAGE = "/inference/experiments", FIRST = "applicant-questions-", SECOND = "eligibility-mini";
/** Opens an experiment from the rail, unless one is open already. */
const pick = async (page, name) => {
  if (!(await page.getByText("No experiment open").count())) return;
  await page.getByText(name, { exact: false }).first().click();
  await settle(page, 800);
  await away(page);
};
const at = (stageName, now) => open(PAGE, "before", `--try=${stageName}`, { ...TABLES, now });
const tile = (page, percent) => around(page, page.getByText(`${percent}%`, { exact: true }).first(), 150, 40);
const card = (page, label) => around(page, page.getByText(label, { exact: true }).first(), 200, 120);
const under = (page, heading) => page.getByText(heading, { exact: true }).first().locator("xpath=following::table[1]");

// Scene 33: the experiment is created from the command line, and appears in the rail as a draft.
if (want("tryDraft")) {
  const now = "2026-11-24T20:15:00Z", page = await at("none", now);
  const rec = recording(page, "tryDraft");
  await rec.frame();
  await restage(page, now, "before", "--try=draft");
  rec.mark("made");
  await rec.frame({ soft: true });
  const item = page.getByText(FIRST, { exact: false }).first();
  rec.setBox("new", await around(page, item, 200, 60));
  await rec.point(item, { mark: "aim" });
  await rec.click(item, { mark: "open", quiet: 900 });
  await rec.park();
  rec.setBox("steps", union(await tile(page, 5), await tile(page, 100)));
  rec.setBox("candidate", await card(page, "Candidate"));
  rec.done();
  await close(page);
}

// Scenes 34 and 35: at 5%. The reason recorded with the start, and the two limits.
if (want("tryFive")) {
  const page = await at("five", "2026-11-25T19:00:20Z");
  await pick(page, FIRST);
  const rec = recording(page, "tryFive");
  await rec.frame();
  rec.setBox("started", await tile(page, 5));
  await rec.scrollTo(page.getByText("History", { exact: true }).first(), 150, { mark: "why", outer: true });
  await cells(rec, page, "start", rowOf(under(page, "History").getByText("Started").first()), ["Change", "Share", "By", "Reason"]);
  await rec.scrollTo(page.getByText("Limits", { exact: true }).first(), 150, { mark: "limits", outer: true });
  await rec.box("limits", under(page, "Limits"));
  for (const [key, words] of [["cost", "Cost per thousand requests"], ["failed", "Failed share"]])
    await cells(rec, page, key, rowOf(under(page, "Limits").getByText(words).first()), ["Figure", "Limit", "Change", "Compared"]);
  rec.done();
  await close(page);
}

// Scene 36: a person approves each step. The owner advances to 25%.
if (want("tryAdvance")) {
  const page = await at("five", "2026-11-25T20:30:00Z");
  await pick(page, FIRST);
  const rec = recording(page, "tryAdvance");
  await rec.frame();
  await rec.point(page.getByText("Advance to 25%").first(), { mark: "aim" });
  await rec.park();
  await restage(page, "2026-11-26T19:00:20Z", "before", "--try=twentyfive");
  await pick(page, FIRST);
  rec.mark("advanced");
  await rec.frame({ soft: true });
  rec.setBox("now25", await tile(page, 25));
  rec.done();
  await close(page);
}

// Scene 37: the second experiment, rolled back by the gateway.
if (want("trySecond")) {
  const page = await at("twentyfive", "2026-11-26T19:00:20Z");
  await pick(page, SECOND);
  const rec = recording(page, "trySecond");
  await rec.frame();
  rec.setBox("second", await around(page, page.getByText(SECOND).first(), 200, 60));
  const baseline = page.getByText("Baseline", { exact: true }).first();
  await rec.scrollTo(page.getByText("History", { exact: true }).first(), 150, { mark: "back", outer: true });
  await cells(rec, page, "rolled", rowOf(under(page, "History").getByText("Rolled back").first()), ["Change", "By", "When", "Reason"]);
  await rec.scrollTo(baseline, 600, { mark: "returned", outer: true });
  rec.setBox("baseline", await card(page, "Baseline"));
  rec.done();
  await close(page);
}

// Scene 39: routing is locked from the command line, and the page states who locked it and why.
if (want("tryLock")) {
  const now = "2026-11-26T19:00:20Z", page = await at("twentyfive", now);
  const rec = recording(page, "tryLock");
  await rec.frame();
  await restage(page, now, "before", "--try=twentyfive", "--lock=on");
  rec.mark("locked");
  await rec.frame({ soft: true });
  rec.setBox("banner", await around(page, page.getByText("Routing is locked.").first(), 600));
  rec.done();
  await close(page);
}

// Scene 40: within its limits at 50%, and again at 100%.
if (want("tryOn")) {
  const page = await at("fifty", "2026-11-27T19:00:20Z");
  await pick(page, FIRST);
  const rec = recording(page, "tryOn");
  await rec.frame();
  await rec.box("limits", under(page, "Limits"));
  await restage(page, "2026-11-28T17:00:20Z", "before", "--try=hundred");
  await pick(page, FIRST);
  rec.mark("full");
  await rec.frame({ soft: true });
  rec.done();
  await close(page);
}

// Scene 41: the owner promotes it.
if (want("tryPromote")) {
  const page = await at("hundred", "2026-11-28T17:30:00Z");
  await pick(page, FIRST);
  const rec = recording(page, "tryPromote");
  await rec.frame();
  await rec.point(page.getByText("Promote", { exact: true }).first(), { mark: "aim" });
  await rec.park();
  await restage(page, "2026-11-28T18:00:20Z", "after");
  await pick(page, FIRST);
  rec.mark("promoted");
  await rec.frame({ soft: true });
  rec.done();
  await close(page);
}

// Scene 41: the experiment's rule is part of the routing ruleset, at a new revision.
if (want("ruleset")) {
  const page = await open("/inference/routing", "after", { ...TABLES, now: "2026-11-28T18:00:20Z" });
  const rec = recording(page, "ruleset");
  await rec.frame();
  const opener = rowOf(page.locator("table").first().getByText("routing", { exact: true }).first()).locator("button").first();
  await rec.point(opener, { mark: "aim" });
  await rec.click(opener, { mark: "open", quiet: 900 });
  await rec.park();
  const rule = page.getByText("applicant-questions-on-mini").first();
  await rec.scrollTo(rule, 620, { mark: "rules", outer: true });
  await cells(rec, page, "added", rowOf(rule), ["Rule", "Priority", "Outcome"]);
  rec.setBox("revision", await around(page, page.getByText("Revision", { exact: true }).last(), 400));
  rec.done();
  await close(page);
}
await finish();
