// Records scene 47, after the change: the opportunity still open on Savings, and Training, where a small model can
// be trained on the system's own recorded questions.
//   node website/demo/optimize-film/walkthrough/capture/h-next.mjs [--only=open,training]
import { open, close, finish, recording, want, cells, rowOf, TABLES } from "./lib.mjs";

const AFTER = ["after", { ...TABLES, now: "2026-12-03T19:00:20Z" }];

if (want("open")) {
  const page = await open("/cost/savings", ...AFTER);
  const rec = recording(page, "open");
  // The heading of the proposed changes sits low, so that the section after it is out of frame (see d-find.mjs).
  await rec.restore(page.getByText("Proposed", { exact: true }).first(), 780, { outer: true });
  await rec.frame();
  const list = page.getByText("Opportunities", { exact: true }).first().locator("xpath=following::table[1]");
  await cells(rec, page, "cache", rowOf(list.getByText("stable prompt prefix").first()), ["Opportunity", "Potential saving per day", "Quality risk"]);
  rec.done();
  await close(page);
}

if (want("training")) {
  const page = await open("/training/projects", ...AFTER);
  const rec = recording(page, "training");
  await rec.frame();
  rec.done();
  await close(page);
}
await finish();
