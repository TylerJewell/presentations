// Records the Inspect step (scenes 19 to 23): the conversations behind the costliest row, one conversation, its
// trace, and the agents with the models they answer on.
//   node website/demo/optimize-film/walkthrough/capture/c-inspect.mjs [--only=behind,convs,conv,trace,agents]
import { open, close, finish, recording, want, around, cells, rowOf, union, TABLES } from "./lib.mjs";

const CONV = "support-A-1088-0b7e", TRACE = "8e2e8c3967e66f88abb3549633c61b1e";

// Scene 19: the row of Costs opens in place, on the use case's conversations.
if (want("behind")) {
  const page = await open("/cost/spend?by=useCase", "before", TABLES);
  const rec = recording(page, "behind");
  const heading = page.getByText(/^Cost by /).first(), opener = rowOf(heading.locator("xpath=following::table[1]").getByText("applicant-question").first()).locator("button").first();
  await rec.restore(heading, 580, { outer: true });
  await rec.frame();
  await rec.point(opener, { mark: "aim" });
  await rec.click(opener, { mark: "open", quiet: 900 });
  await rec.park();
  await rec.scrollTo(heading, 200, { mark: "list", outer: true });
  rec.done();
  await close(page);
}

// Scene 19: the same conversations on Activity, the costliest first, each with its turns, tokens, cost and outcome.
if (want("convs")) {
  const page = await open("/activity/conversations?agent=applicant-support&sort=cost", "before", TABLES);
  const rec = recording(page, "convs");
  await rec.frame();
  await rec.scrollTo(page.getByText("Download CSV").first(), 110, { mark: "table", outer: true });
  await cells(rec, page, "asked", rowOf(page.getByText(CONV).first()), ["Conversation", "Turns", "Tokens", "Cost", "Outcome"]);
  rec.done();
  await close(page);
}

// Scene 20: one conversation. The question, the model that answered it, and the evaluation of the answer.
if (want("conv")) {
  const page = await open(`/activity/conversations/${CONV}`, "before", TABLES);
  const rec = recording(page, "conv");
  await rec.frame();
  await rec.scrollTo(page.getByText("Transcript", { exact: true }).first(), 120, { mark: "turn", outer: true, pace: 16 });
  const grown = (b, by = 9) => ({ x: b.x - by, y: b.y - by, w: b.w + 2 * by, h: b.h + 2 * by });
  rec.setBox("question", grown(await around(page, page.getByText("Which documents do you still need for A-1088?").first())));
  rec.setBox("answered", grown(await around(page, page.getByText("11,188 tokens").last(), 250)));
  rec.setBox("judged", grown(await around(page, page.getByText("support-answer-judge").last(), 250)));
  rec.done();
  await close(page);
}

// Scene 21: the trace. Its steps, then what the model read and wrote.
if (want("trace")) {
  const page = await open(`/activity/traces/${TRACE}`, "before", TABLES);
  const rec = recording(page, "trace");
  await rec.frame();
  await rec.scrollTo(page.getByText("Waterfall", { exact: true }).first(), 130, { mark: "steps", outer: true });
  // Back at the head of the page, where the trace's own figures are.
  await rec.restore(page.getByText("Trace id", { exact: true }).first(), 1066 * page.film.scale / 2.012, { outer: true });
  rec.mark("card");
  await rec.frame({ soft: true });
  const line = (label) => around(page, page.getByText(label, { exact: true }).first(), 400);
  const caller = await line("Caller"), input = await line("Input tokens"), output = await line("Output tokens");
  // A line's label and its figure are in the left half of the card, and the camera keeps that half.
  const left = (b) => ({ ...b, w: 930 });
  rec.setBox("facts", left(union(caller, output)));
  rec.setBox("read", left(union(input, output)));
  rec.done();
  await close(page);
}

// Scene 22: the agents. The table sets an agent's name beside its kind only in the wide window.
if (want("agents")) {
  const page = await open("/activity/agents", "before");
  const rec = recording(page, "agents");
  await rec.frame();
  await rec.scrollTo(page.getByText("Download CSV").first(), 150, { mark: "table", outer: true });
  await cells(rec, page, "support", rowOf(page.locator("table").last().getByText("applicant-support").first()), ["Agent", "Models", "Calls", "Evaluations"]);
  rec.done();
  await close(page);
}
await finish();
