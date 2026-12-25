// Records the Find step (scenes 24 to 27): Cost › Savings. What could be saved, the avoidable cost by kind, the
// opportunities, and the proposed change.
//   node website/demo/optimize-film/walkthrough/capture/d-find.mjs
import { open, close, finish, recording, want, around, cells, rowOf, union, TABLES } from "./lib.mjs";

if (want("savings")) {
  const page = await open("/cost/savings", "before", TABLES);
  const rec = recording(page, "savings");
  await rec.frame();
  const card = (label) => around(page, page.getByText(label, { exact: true }).first(), 200, 120);
  const could = await card("Potential savings"), flying = await card("In flight"), realized = await card("Realized savings");
  rec.setBox("could", could);
  rec.setBox("flying", flying);
  rec.setBox("realized", realized);
  rec.setBox("three", union(could, realized));

  // Scene 25: the avoidable cost, a line for each kind.
  const kinds = page.getByText("Avoidable cost by kind").first(), table = (heading) => heading.locator("xpath=following::table[1]");
  await rec.scrollTo(kinds, 150, { mark: "kinds", outer: true });
  for (const [key, words] of [["uncached", "Prompts sent without the cache"], ["repeats", "Duplicate requests"], ["failed", "Failed or discarded attempts"]])
    await cells(rec, page, key, rowOf(table(kinds).getByText(words).first()), ["Kind", "Current period"]);

  // Scenes 26 and 27: the opportunities, and under them the proposed change. The heading of the proposed change sits
  // low, so that the section after it, which speaks of the registry's models and not of this system, is out of frame.
  const proposed = page.getByText("Proposed", { exact: true }).first();
  await rec.scrollTo(proposed, 780, { mark: "opps", outer: true });
  await cells(rec, page, "cache", rowOf(table(page.getByText("Opportunities", { exact: true }).first()).getByText("stable prompt prefix").first()),
    ["Opportunity", "Potential saving per day", "Quality risk"]);
  await cells(rec, page, "swap", rowOf(table(proposed).getByText("frontier-mini").first()), ["Change", "Potential saving per day when proposed", "Quality"]);
  rec.done();
  await close(page);
}
await finish();
