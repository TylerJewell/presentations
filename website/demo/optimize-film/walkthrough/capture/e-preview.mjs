// Records the Preview step (scenes 28 to 32): the use cases, the routing rulesets, and the preview of a draft rule.
//   node website/demo/optimize-film/walkthrough/capture/e-preview.mjs [--only=usecases,routing,draft]
import { open, close, finish, recording, want, around, cells, rowOf, union, TABLES } from "./lib.mjs";

// A card is found by words only it has, because its label is also the name of the page or of a tab.
const card = (page, words) => around(page, page.getByText(words, { exact: false }).first(), 200, 120);

// Scene 28: the use cases the gateway found, and the names the owner gave them.
if (want("usecases")) {
  const page = await open("/inference/use-cases", "before", TABLES);
  const rec = recording(page, "usecases");
  await rec.frame();
  rec.setBox("found", await card(page, "Manifest v"));
  rec.setBox("how", await card(page, "Cross-checked against"));
  const named = page.getByText("Registered use cases").first();
  await rec.scrollTo(named, 150, { mark: "named", outer: true });
  await rec.box("names", named.locator("xpath=following::table[1]"));
  rec.done();
  await close(page);
}

// Scene 29: the rulesets. One routes requests and six tag them.
if (want("routing")) {
  const page = await open("/inference/routing", "before", TABLES);
  const rec = recording(page, "routing");
  await rec.frame();
  const count = await card(page, "One routes requests"), list = page.locator("table").first();
  const line = (name) => rec.box(name, rowOf(list.getByText(name, { exact: true }).first()));
  const route = await line("routing"), tags = union(await line("team"), await line("use-case"));
  rec.setBox("count", count);
  rec.setBox("tags", tags);
  // The card and the list under it are in the left half of the page, and the camera keeps that half.
  rec.setBox("rules", union(count, route, tags));
  rec.done();
  await close(page);
}

// Scenes 30 to 32: a draft rule is written, previewed over the period, and priced.
if (want("draft")) {
  const DRAFT = JSON.stringify({ id: "applicant-questions-on-mini", priority: 90, match: { attribute: "header.x-optimize-app", equals: "applicant-support" }, outcome: { toDestination: "frontier-mini" } }, null, 2);
  const page = await open("/inference/routing", "before", TABLES);
  const rec = recording(page, "draft");
  await rec.frame();
  const start = page.getByText("Preview a draft rule").first();
  await rec.point(start, { mark: "aim" });
  await rec.click(start, { mark: "open", quiet: 900 });
  await rec.park();
  rec.setBox("intro", await around(page, page.getByText("Nothing is applied", { exact: false }).first()));
  await rec.type(page.locator("textarea").first(), DRAFT, { per: 3, mark: "write" });
  // Every recorded request of the period is read, so the counts on screen are the period's own.
  await page.getByText("Sample of requests, in percent").locator("xpath=following::input[1]").fill("100");
  rec.mark("all");
  await rec.frame();
  const run = page.locator('button:text-is("Preview")').first();
  await rec.point(run, { mark: "aim2" });
  await rec.click(run, { mark: "run", quiet: 1500 });
  await rec.park();
  await rec.scrollTo(page.getByText("Preview over the period").first(), 130, { mark: "result" });
  const figure = (label) => around(page, page.getByText(label, { exact: true }).first(), 0, 60);
  rec.setBox("counts", union(await figure("Requests read"), await figure("Unchanged")));
  await cells(rec, page, "move", rowOf(page.getByText("Rule applicant-questions-on-mini", { exact: false }).first()), ["From", "To", "Requests", "Cost", "Cost if routed by the draft"]);
  rec.done();
  await close(page);
}
await finish();
