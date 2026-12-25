// The style sample's three recordings, from the console's demo mode and its sample system:
//   probes      Design > Probes; a probe the project proposes opens, and a person approves it
//   mocks       an idea's Mocks screen; one proposed screen is sent back with a comment
//   condition   Design > Exit conditions; a condition checked by a test is added
//   node website/demo/modernize-console/v4/sample/capture/capture.mjs [--only=probes,mocks,condition]
import { open, close, finish, recording, settle, want } from "./lib.mjs";

const hold = async (rec, n, mark) => { rec.mark(mark); for (let i = 0; i < n; i++) await rec.frame(); };
const button = (page, name) => page.getByRole("button", { name, exact: true }).first();
const labels = async (page, what) => console.log(what, [...new Set((await page.locator("main button:visible").allInnerTexts()).map((t) => t.trim()).filter(Boolean))].join(" / "));

async function section(group, name) {
  const page = await open("/design");
  await page.getByText(group, { exact: true }).first().click();
  await settle(page, 600);
  await page.getByText(name, { exact: true }).first().click();
  await settle(page, 2500);
  await page.mouse.move(1919, 1079);
  return page;
}

if (want("probes")) {
  const page = await section("How it is checked", "Probes");
  const rec = recording(page, "probes");
  await hold(rec, 2, "whole");
  const row = page.getByText("test-applications", { exact: true }).first();
  await rec.point(row, { mark: "aim" });
  await rec.click(row, { mark: "open" });
  const approve = button(page, "Approve what it does");
  await rec.park();
  await rec.scrollTo(page.getByText("What it does", { exact: true }).first(), 330, { mark: "scroll" });
  await hold(rec, 2, "read");
  await rec.point(approve, { mark: "aim2" });
  await rec.click(approve, { mark: "approve", quiet: 1200 });
  await labels(page, "probes after approve:");
  await hold(rec, 2, "approved");
  const test = button(page, "Test");
  await rec.point(test, { mark: "aim3" });
  await rec.click(test, { mark: "test", quiet: 2000 });
  const address = page.locator("main input[type=text]:visible, main input:not([type]):visible").first();
  await rec.type(address, "http://localhost:8443", { mark: "address" });
  const box = page.locator("main input[type=checkbox]:visible").first();
  await rec.point(box, { mark: "aim4" });
  await rec.click(box, { mark: "ticked" });
  const declare = button(page, "Declare it a copy and test");
  await rec.point(declare, { mark: "aim5" });
  await rec.click(declare, { mark: "declared", quiet: 2500 });
  await rec.park();
  await hold(rec, 2, "tested");
  rec.done();
  await close(page);
}

if (want("mocks")) {
  const page = await open("/ideas?open=explain-a-decision-in-a-conversation&station=discover&discover=mocks");
  await settle(page, 2500);
  const rec = recording(page, "mocks");
  await hold(rec, 2, "whole");
  await rec.scrollTo(page.getByText("Screens in this idea", { exact: true }).first(), 120, { mark: "scroll" });
  await hold(rec, 2, "screens");
  const openButton = page.locator("main").getByText("Open", { exact: true }).first();
  await rec.point(openButton, { mark: "aim" });
  await rec.click(openButton, { mark: "open" });
  const back = button(page, "Send it back");
  await rec.park();
  await rec.scrollTo(back, 760, { mark: "scroll2" });
  await rec.point(back, { mark: "aim2" });
  await rec.click(back, { mark: "back" });
  const field = page.locator("main textarea:visible").first();
  await rec.scrollTo(field, 640, { mark: "scroll3" });
  await rec.type(field, "Show the notice's reason beside each answer, so the applicant can compare them.", { mark: "type" });
  await labels(page, "mocks after send back:");
  const send = page.locator("main button:visible").filter({ hasText: /^Send/ }).last();
  await rec.point(send, { mark: "aim3" });
  await rec.click(send, { mark: "sent", quiet: 1500 });
  await hold(rec, 2, "after");
  rec.done();
  await close(page);
}

if (want("condition")) {
  const page = await section("How it is checked", "Exit conditions");
  const rec = recording(page, "condition");
  await hold(rec, 2, "whole");
  const add = button(page, "Add a condition");
  await rec.point(add, { mark: "aim" });
  await rec.click(add, { mark: "form" });
  const sentence = page.locator("main textarea:visible").first();
  await sentence.click();
  await rec.type(sentence, "A small business loan above 100,000 is never eligible.", { mark: "type" });
  const test = page.locator("main").getByText("A test", { exact: true }).first();
  await rec.point(test, { mark: "aim2" });
  await rec.click(test, { mark: "test" });
  const name = page.locator("main input[type=text]:visible, main input:not([type]):visible").first();
  await rec.type(name, "EligibilityRuleTest", { mark: "name" });
  const submit = button(page, "Add the condition");
  await rec.point(submit, { mark: "aim3" });
  await rec.click(submit, { mark: "added", quiet: 1500 });
  await labels(page, "condition after add:");
  await rec.park();
  await rec.scrollTo(page.getByText("A small business loan above 100,000 is never eligible.").first(), 520, { mark: "scroll" });
  await hold(rec, 2, "row");
  const row = page.getByText("A small business loan above 100,000 is never eligible.").first();
  await rec.point(row, { mark: "aim4" });
  await rec.click(row, { mark: "opened" });
  const approve = page.locator("main button:visible").filter({ hasText: /^Approve/ }).first();
  await rec.park();
  await rec.scrollTo(approve, 760, { mark: "scroll2" });
  await rec.point(approve, { mark: "aim5" });
  await rec.click(approve, { mark: "approved", quiet: 1500 });
  await labels(page, "condition after approve:");
  await hold(rec, 2, "done");
  const run = button(page, "Test");
  await rec.point(run, { mark: "aim6" });
  await rec.click(run, { mark: "ran", quiet: 2500 });
  await rec.park();
  await hold(rec, 2, "tested");
  rec.done();
  await close(page);
}

await finish();
