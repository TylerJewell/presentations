// Records the Divide step (scenes 11 to 18): Cost › Overview, Costs divided four ways, the tokens, the comparison
// with the week before, the price catalog, and the row the film follows. Every page here is a page of tables, so
// each is opened in the smaller window (TABLES) and its text is larger in the film. The cells a sentence speaks of
// are measured one by one, because the film lifts them out of the table and enlarges them side by side (a lens).
//   node website/demo/optimize-film/walkthrough/capture/b-divide.mjs [--only=overview,costs,prices,row]
import { open, close, finish, recording, settle, want, away, around, cells, rowOf, HOST, TABLES } from "./lib.mjs";

// How far down the film's screen the Costs table's heading sits when the chart and the whole table are both in view.
const FIT = 580;
const heading = (page) => page.getByText(/^Cost by /).first();
/** The Costs table, which follows its heading. */
const table = (page) => heading(page).locator("xpath=following::table[1]");

const row = rowOf;

/** Costs at another address, with the chart and the table in view, photographed once so that it dissolves in. */
const turn = async (rec, page, path, mark, top = FIT) => {
  await page.goto(`${HOST}${path}`, { waitUntil: "domcontentloaded" });
  await settle(page, 700);
  await rec.restore(heading(page), top, { outer: true });
  await away(page);
  rec.mark(mark);
  await rec.frame({ soft: true });
};

if (want("overview")) {
  const page = await open("/cost/overview", "before", TABLES);
  const rec = recording(page, "overview");
  await rec.frame();
  const spent = await around(page, page.getByText("Cost to date", { exact: true }), 200, 120), projected = await around(page, page.getByText("Projected cost at period end", { exact: true }), 200, 120);
  rec.setBox("spent", spent);
  rec.setBox("projected", projected);
  const over = await rec.box("over", row(page.getByText("projected to run out").first()));
  // The two cards and the words of the row under them: what scenes 11 and 12 speak of, and all the camera keeps.
  rec.setBox("money", { x: spent.x, y: spent.y, w: 1010, h: over.y + over.h - spent.y });
  // Scene 13: the pointer goes to the question that opens Costs.
  const question = page.getByText("Where did the money go?");
  await rec.box("questions", question.locator("xpath=ancestor::section[1]"));
  await rec.point(question, { mark: "ask" });
  rec.done();
  await close(page);
}

if (want("costs")) {
  const page = await open("/cost/spend?by=useCase", "before", TABLES);
  const rec = recording(page, "costs");
  await rec.frame();
  // The page opens whole, then moves down until the chart and the table under it are both in view.
  await rec.scrollTo(heading(page), FIT, { mark: "fit", outer: true });
  await turn(rec, page, "/cost/spend?by=model", "model");
  await cells(rec, page, "large", row(table(page).getByText("frontier-large").first()), ["Model", "Cost", "Share of total"]);
  await turn(rec, page, "/cost/spend?by=useCase", "usecase");
  await turn(rec, page, "/cost/spend?by=tag:team", "team");
  // An agent's name takes two lines in the chart, so the chart and the table do not fit together: the table alone.
  await turn(rec, page, "/cost/spend?by=agent", "agent", 130);
  await cells(rec, page, "total", row(table(page).getByText("Total", { exact: true }).first()), ["Agent", "Cost", "Requests"]);
  // Scene 14 closes on the largest use case, so the use cases are on screen again when it is named.
  await turn(rec, page, "/cost/spend?by=useCase", "usecase2");
  await cells(rec, page, "largest", row(table(page).getByText("applicant-question").first()), ["Use case", "Cost", "Share of total"]);
  // Scene 15: the five classes of token, and the share of each prompt read from the provider's cache.
  await turn(rec, page, "/cost/spend?by=useCase&measures=input,cacheRead,cacheWrite,output,reasoning,cacheReadShare&chart=cacheReadShare", "tokens");
  await cells(rec, page, "tokens", row(table(page).getByText("applicant-question").first()),
    ["Use case", "Input tokens", "Cache-read tokens", "Cache-write tokens", "Output tokens", "Reasoning tokens", "Cache-read share"]);
  // The comparison's chart has a legend above it, so the table's heading sits that much lower.
  await turn(rec, page, "/cost/spend?by=useCase&compare=prior", "compare", FIT + 42);
  // Scene 16: the change in cost, split into its causes, is below the comparison.
  const bridge = page.getByText("Change in cost", { exact: true });
  await rec.scrollTo(bridge, 400, { mark: "bridge", outer: true });
  const section = await rec.box("bridge", bridge.locator("xpath=ancestor::section[1]"));
  const volume = await around(page, page.getByText("Volume", { exact: true }).first(), 400), tokens = await around(page, page.getByText("Token intensity", { exact: true }).first(), 400);
  rec.setBox("causes", { x: volume.x, y: volume.y, w: volume.w, h: tokens.y + tokens.h - volume.y });
  // The causes are listed in the left half of their section, and the camera keeps that half.
  rec.setBox("list", { x: volume.x - 30, y: section.y, w: volume.w + 60, h: section.h });
  rec.done();
  await close(page);
}

if (want("prices")) {
  const page = await open("/cost/prices", "before", TABLES);
  const rec = recording(page, "prices");
  await rec.frame();
  const rates = page.getByText("Prices per million tokens").first();
  await rec.scrollTo(rates, 150, { mark: "down", outer: true, pace: 16 });
  await rec.box("rates", rates.locator("xpath=following::table[1]"));
  rec.done();
  await close(page);
}

if (want("row")) {
  const page = await open("/cost/spend?by=useCase", "before", TABLES);
  const rec = recording(page, "row");
  await rec.restore(heading(page), FIT, { outer: true });
  await rec.frame();
  await cells(rec, page, "applicant", row(table(page).getByText("applicant-question").first()), ["Use case", "Requests", "Cost per request"]);
  rec.done();
  await close(page);
}
await finish();
