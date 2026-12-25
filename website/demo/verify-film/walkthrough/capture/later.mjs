// Records the console screens of phases 2, 3 and 4, in one page with the Loan Origination Assistant as the active
// system: the demo data's store lives in the page, so every screen is reached as a link reaches it, never by a reload.
// Each recording is its photographs (img/<name>) and states/<name>.json, which holds the marks that start each
// movement and the boxes the film's spotlight lights, in film px.
//   MSYS_NO_PATHCONV=1 node website/demo/verify-film/walkthrough/capture/later.mjs [--only=members,gateway,...]
import { openAs, go, close, finish, recording, want, settle } from "./lib.mjs";

const K = 1920 / 1024;
const film = (r) => r && { x: Math.round(r.x * K), y: Math.round(r.y * K), w: Math.round(r.w * K), h: Math.round(r.h * K) };
// In the page: the leaf whose own text is `text` (or starts with it), the panel round an element, the box round
// several, the table row that holds an element, and the scrolling of a part to a height on the screen.
const IN_PAGE = `
  const own = (e) => [...e.childNodes].filter((c) => c.nodeType === 3).map((c) => c.textContent).join('').trim();
  window.__own = own;
  window.__leaf = (text, n = 0) => [...document.querySelectorAll('main *')].filter((e) => own(e) === text)[n] ?? null;
  window.__starts = (text, n = 0) => [...document.querySelectorAll('main *')].filter((e) => own(e).startsWith(text))[n] ?? null;
  window.__panel = (el) => { for (let p = el; p && p.tagName !== 'MAIN'; p = p.parentElement) { const s = getComputedStyle(p);
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(s.borderTopWidth) > 0) return p; } return el; };
  window.__rect = (...els) => { const rs = els.filter(Boolean).map((e) => (e.getBoundingClientRect ? e.getBoundingClientRect() : e));
    const x0 = Math.min(...rs.map((r) => r.left)), y0 = Math.min(...rs.map((r) => r.top)), x1 = Math.max(...rs.map((r) => r.right)), y1 = Math.max(...rs.map((r) => r.bottom));
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, left: x0, top: y0, right: x1, bottom: y1 }; };
  window.__row = (el) => { const main = document.querySelector('main').getBoundingClientRect();
    for (let p = el; p && p.tagName !== 'MAIN'; p = p.parentElement) { const r = p.getBoundingClientRect(); if (r.width > main.width * 0.45) return p; } return el; };
  // The row of a table or a list of facts that holds el, across the width of its panel.
  window.__line = (el) => { const main = document.querySelector('main').getBoundingClientRect();
    for (let p = el; p && p.tagName !== 'MAIN'; p = p.parentElement) { const r = p.getBoundingClientRect(); if (r.width > main.width * 0.45) { if (r.height < 70) return r; break; } }
    // A list of facts: the label and its value, across the width of the list that holds them.
    const v = el.nextElementSibling ?? el.parentElement.nextElementSibling, a = __rect(el, v);
    let l = el; while (l && l.tagName !== 'MAIN' && l.getBoundingClientRect().width < main.width * 0.45) l = l.parentElement;
    const w = l.getBoundingClientRect();
    return { left: w.left - 8, top: a.top - 5, right: w.right + 8, bottom: a.bottom + 5, width: w.width + 16, height: a.height + 10 }; };
  // The first leaf with this text that is on the screen.
  window.__vis = (text) => [...document.querySelectorAll('main *')].filter((e) => (own(e) === text || own(e).startsWith(text)) && e.getBoundingClientRect().top > 30 && e.getBoundingClientRect().bottom < 566)[0] ?? null;
  // The table whose heading row holds el: its first ancestor taller than a few rows.
  window.__table = (el) => { for (let p = el; p && p.tagName !== 'MAIN'; p = p.parentElement) if (p.getBoundingClientRect().height > 70) return p; return el; };
  // The page's own scrolling part round el: of the parts round it that scroll, the tallest.
  window.__scroller = (el) => { let best = null; for (let p = el.parentElement; p; p = p.parentElement)
    if (p.scrollHeight > p.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(p).overflowY) && (!best || p.clientHeight > best.clientHeight)) best = p;
    return best ?? document.scrollingElement; };
  window.__place = (el, top) => { const p = __scroller(el); p.scrollTop += el.getBoundingClientRect().top - top; };`;
const measure = async (page, fn, arg) => { await page.evaluate(IN_PAGE); return film(await page.evaluate(fn, arg)); };
const pad = (b, p) => b && { x: b.x - p, y: b.y - p, w: b.w + 2 * p, h: b.h + 2 * p };
/** Moves to `path` and, when `at` is given, scrolls the leaf `at` (or the nth leaf with that text, for [text, n]) to
    `top` window px down the screen at once. */
async function screen(page, path, expect, at, top = 60) {
  await go(page, path, expect);
  if (at) { await page.evaluate(IN_PAGE);
    const [t, n] = Array.isArray(at) ? at : [at, 0];
    if (!(await page.evaluate(([t, n, y]) => { const e = __leaf(t, n) ?? __starts(t, n); if (e) __place(e, y); return !!e; }, [t, n, top]))) console.error(`  ${path}: no "${t}" to scroll to`);
    await settle(page, 600); }
}
/** A recording of one screen as it stands, with its boxes: `boxes` maps a key to a function measured in the page. */
async function still(page, name, boxes, p = 6) {
  const rec = recording(page, name);
  await rec.frame();
  for (const [key, fn, arg] of boxes) await rec.box(key, pad(await measure(page, fn, arg), p));
  return rec;
}
const R = (key, t) => [key, (t) => __rect(__line(__leaf(t) ?? __starts(t))), t];
const T = (key, t) => [key, (t) => __rect(__table(__leaf(t) ?? __starts(t))), t];
const P = (key, t) => [key, (t) => __rect(__panel(__leaf(t) ?? __starts(t))), t];

// The console's clock is held at the morning of December 5, 2026, the day the demo data's production record runs to.
const page = await openAs("loan-origination", Date.UTC(2026, 11, 5, 10, 0));
const L = "/programs/consumer-lending-ai";

/* 4.1, 4.2, 10.1 and 10.2: the program's bundles and its upcoming triggers. */
if (want("members")) {
  await screen(page, L, "Consumer lending AI", "Bundles", 56);
  (await still(page, "members", [T("bundles", "Bundle"), ["triggers", () => { const b = __table(__leaf("Bundle")).getBoundingClientRect(), top = __leaf("Upcoming triggers").getBoundingClientRect().top, bot = __line(__leaf("Periodic review")).bottom;
      const h = __leaf("Upcoming triggers").getBoundingClientRect().left - 6; return { x: Math.min(h, b.left), y: top - 4, w: b.right - Math.min(h, b.left), h: bot - top + 8 }; }],
    ...[["rowLSA", "Loan Servicing Assistant"], ["rowLA", "Loan Applications"], ["rowLOA", "Loan Origination Assistant"],
    ["trCode", "Code changed in the Loan Origination Assistant"], ["trCorpus", "Corpus 2026-11"], ["trReview", "Periodic review"]].map(([k, t]) => [k, (t) => {
      // A row across the whole table: its own line is as wide as its name.
      const b = __table(__leaf("Bundle")).getBoundingClientRect(), r = __line(__leaf(t)); return { x: b.left + 6, y: r.top, w: b.width - 12, h: r.height }; }, t])], 4)).done();
}
/* 4.6: the gateway's coverage. */
if (want("gateway")) {
  await screen(page, "/inference/gateway", "Agents on the gateway");
  (await still(page, "gateway", [P("agents", "Agents on the gateway"), P("direct", "Direct model calls")], 0)).done();
}
/* 5.1, 5.2: cycle 1. */
if (want("cycle1")) {
  await screen(page, `${L}/cycles/1`, "Cycle 1");
  (await still(page, "cycle1", [["strip", () => __rect(__panel(__leaf("Assess")), __panel(__leaf("Sign and hand off")))],
    ["facts", () => __rect(__line(__leaf("Trigger")), __line(__leaf("Issues bundles for")))]])).done();
}
/* 5.3 to 5.9: the phases of cycle 1, and cycle 2's Author for the control Akka Specify wrote. */
if (want("assess")) { await screen(page, `${L}/cycles/1/assess`, "Review the answer sets"); (await still(page, "assess", [T("table", "Answer set")])).done(); }
if (want("find")) { await screen(page, `${L}/cycles/1/find`, "Review the candidate lists"); (await still(page, "find", [T("table", "System")])).done(); }
if (want("author")) {
  await screen(page, `${L}/cycles/2/author/custom-0a1b2c3d4e5f/specify`, "Declined applicants can contest the decision");
  const rec = await still(page, "author", [["risk", () => __rect(__line(__leaf("The risk")), __line(__leaf("Owner")))]], 6);
  rec.mark("form");
  await rec.scrollTo(page.getByText("The technical form, as Akka Specify wrote it", { exact: true }), 150);
  await rec.box("form", pad(await measure(page, () => __rect(__leaf("The technical form, as Akka Specify wrote it"), __panel(__starts("Akka Specify writes the technical form")))), 8));
  rec.done();
}
if (want("assemble")) { await screen(page, `${L}/cycles/1/assemble`, "Review the bundle drafts"); (await still(page, "assemble", [T("table", "System")])).done(); }
if (want("review")) {
  await screen(page, `${L}/cycles/1/review`, "Review the destinations");
  (await still(page, "review", [T("table", "System"), ["exc", () => __rect(__leaf("Exceptions"), __panel(__leaf("No exception is proposed in this cycle.")))]])).done();
}
if (want("sign")) { await screen(page, `${L}/cycles/1/sign`, "The bundle signature"); (await still(page, "sign", [T("table", "System")])).done(); }
/* 5.10: cycle 1's phases, each locked. */
if (want("phases")) {
  await screen(page, `${L}/cycles/1`, "Cycle 1", "Phases", 150);
  (await still(page, "phases", [T("table", "Phase"), ["locked", () => { const h = __leaf("Phases").getBoundingClientRect().bottom;
    return __rect(...[...document.querySelectorAll("main *")].filter((e) => e.textContent.trim() === "Locked" && e.children.length === 0 && e.getBoundingClientRect().top > h).map((e) => __panel(e))); }]])).done();
}
/* 5.11, 5.12 and 10.5: cycle 2. */
if (want("cycle2")) {
  await screen(page, `${L}/cycles/2`, "Cycle 2");
  (await still(page, "cycle2", [["strip", () => __rect(__panel(__leaf("Assess")), __panel(__leaf("Sign and hand off")))], R("trigger", "Trigger")])).done();
}
/* 6.8: the Controls board of bundle v9, and its Type column. */
if (want("controls")) {
  await screen(page, "/controls?stage=inforce", "Controls", "Compare", 48);
  (await still(page, "controls", [["count", () => __rect(__leaf("Bundle v9"), __panel(__leaf("All")))],
    ["type", () => { const t = __leaf("Type").getBoundingClientRect(), n = __leaf("Linked to").getBoundingClientRect();
      // The column runs to the foot of the screen, where the list goes on below it.
      return { x: t.left - 8, y: t.top - 4, w: n.left - t.left - 2, h: 562 - t.top }; }]], 2)).done();
}
/* 7.6, 7.7: the red-team campaigns. */
if (want("redteam")) {
  await screen(page, "/design?section=tests&tests=redteam", "Red teaming", ["Integration tests", 1], 130);
  (await still(page, "redteam", [["table", () => __rect(__line(__vis("Campaign")), __line(__vis("notice-writer-red-team")))],
    ["rt1", () => __rect(__line(__vis("redteam-protected")))], ["rt2", () => __rect(__line(__vis("notice-writer-red-team")))]], 4)).done();
}
/* 7.8, 7.9: the evaluation campaigns. */
if (want("evals")) {
  await screen(page, "/design?section=tests&tests=evaluations", "Evaluations", ["Integration tests", 1], 130);
  (await still(page, "evals", [["table", () => __rect(__line(__vis("Campaign")), __line(__vis("notice-writer-explanations")))], ["plain", () => __rect(__line(__vis("notice-writer-plain")))]], 4)).done();
}
/* 7.10, 7.11 and 8.3: Loan Applications' implementation of bundle 1. */
if (want("impl")) {
  await screen(page, `${L}/bundles/loan-applications/1/implementation`, "Pre-production evidence");
  (await still(page, "impl", [["evidence", () => { const r = __rect(__line(__leaf("Control")), __line(__leaf("Declined applicants can contest the decision"))), w = __panel(__leaf("PII redaction at the model boundary")).getBoundingClientRect();
      return { x: w.left, y: r.y, w: w.width, h: r.h }; }], ["none", () => __rect(__leaf("No evidence source"), __panel(__leaf("PII redaction at the model boundary")))],
    ["exc", () => __rect(__leaf("Exceptions at implementation"), __panel(__leaf("No exception is proposed at implementation.")))]])).done();
}
/* 8.7: recording an exception for a control with no evidence yet. */
if (want("exception")) {
  await screen(page, `${L}/bundles/loan-applications/1/implementation`, "Pre-production evidence");
  await page.evaluate(IN_PAGE);
  // The control's own "Record an exception": the one level with its name.
  await page.evaluate(() => { const y = (e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; }, c = y(__leaf("Declined applicants can contest the decision"));
    [...document.querySelectorAll("main button, main a")].filter((b) => b.textContent.trim() === "Record an exception").sort((p, q) => Math.abs(y(p) - c) - Math.abs(y(q) - c))[0].click(); });
  await page.getByText("Reason", { exact: true }).first().waitFor({ timeout: 20000 });
  await settle(page, 1200);
  await page.mouse.move(1023, 575);
  (await still(page, "exception", [["form", () => __rect(__leaf("Reason"), __panel(__leaf("Compensating control").nextElementSibling ?? __leaf("Compensating control")))],
    ["second", () => __rect(__panel(__leaf("A second person decides it.")))]])).done();
}
/* 8.1, 8.2: Loan Applications' bundle 1, signed and being implemented. */
if (want("bundleLA")) {
  await screen(page, `${L}/bundles/loan-applications/1`, "Bundle 1");
  (await still(page, "bundleLA", [["head", () => __rect(__leaf("Bundle 1"), __starts("Signed, being"))], R("bundleSig", "Bundle signature"), R("implSig", "Implementation signature"),
    ["sigs", () => __rect(__line(__leaf("Bundle signature")), __line(__leaf("Implementation signature")))]])).done();
}
/* 8.8: the Loan Origination Assistant's bundle 1, in force. */
if (want("bundleLOA")) {
  await screen(page, `${L}/bundles/loan-origination-assistant/1`, "Bundle 1");
  (await still(page, "bundleLOA", [["head", () => __rect(__leaf("Bundle 1"), __panel(__leaf("In force")))],
    ["sigs", () => __rect(__line(__leaf("Bundle signature")), __line(__leaf("Implementation signature")))]])).done();
}
/* 9.1, 9.2: every verdict, then the verdicts themselves; 9.3: one production guardrail verdict. */
if (want("verdicts")) {
  await screen(page, "/evidence/all", "Controls in bundle v9");
  (await still(page, "verdicts", [["summary", () => __rect(__panel(__leaf("Controls in bundle v9")), __panel(__leaf("Controls whose verdict changed")))]], 0)).done();
  // The verdicts themselves, framed by a dissolve: the first verdict's time brought near the top of the screen.
  await page.evaluate(IN_PAGE);
  await page.evaluate(() => { const e = [...document.querySelectorAll("main *")].find((e) => /^2026-1\d-\d\d \d\d:\d\d:\d\d$/.test(e.textContent.trim()) && e.children.length === 0); __place(e, 70); });
  await settle(page, 600);
  (await still(page, "verdictRows", [["rows", () => __rect(...[...document.querySelectorAll("main *")].filter((e) => /^2026-1\d-\d\d \d\d:\d\d:\d\d$/.test(e.textContent.trim()) && e.children.length === 0)
    .map((e) => __line(e)).filter((r) => r.top > 40 && r.bottom < 560))]], 4)).done();
}if (want("verdict")) {
  await go(page, "/evidence/all", "Controls in bundle v9");
  await page.evaluate(IN_PAGE);
  const href = await page.evaluate(() => { const r = __row(__starts("Enforce inference-boundary protections")); const a = r.querySelector('a[href*="/evidence/verdicts/"]');
    if (a) return a.getAttribute("href"); r.click(); return null; });
  let to = href;
  if (!to) { await page.waitForTimeout(800); to = await page.evaluate(() => [...document.querySelectorAll('main a[href*="/evidence/verdicts/"]')].map((a) => a.getAttribute("href"))
    .find((h, i, all) => __row(__starts("Enforce inference-boundary protections")).parentElement.contains(document.querySelector(`a[href="${h}"]`)))); }
  console.log(`  verdict: ${to}`);
  await screen(page, to, "Verdict");
  (await still(page, "verdict", [["name", () => __rect(__panel(__leaf("Outcome")).previousElementSibling ?? __leaf("Outcome"))], R("outcome", "Outcome"), R("env", "Environment"), R("reason", "Reason"),
    ["facts", () => __rect(__line(__leaf("Outcome")), __line(__leaf("Reason")))]])).done();
}
/* 9.4 to 9.6: Human. */
if (want("waiting")) {
  await screen(page, "/human/waiting", "Waiting");
  (await still(page, "waiting", [["tiles", () => __rect(__panel(__leaf("Answered this period")), __panel(__leaf("Halts in effect")), __panel(__starts("Median time to decide")))]], 0)).done();
}
if (want("event")) {
  await screen(page, "/human/events/he-20261117-a1063", "Why this was raised");
  (await still(page, "event", [["title", () => __rect(__starts("The eligibility assessor referred"), __starts("Decide referred application"))],
    ["due", () => __rect(__starts("1 d"), __starts("due Dec"))]])).done();
}
if (want("officers")) {
  await screen(page, "/human/officers", "What needs attention");
  (await still(page, "officers", [R("osei", "K. Osei is not qualified to decide")], 2)).done();
}
/* 9.7, 9.8: findings. */
if (want("findings")) {
  await screen(page, `/evidence/findings/consumer-lending-ai`, "Findings");
  (await still(page, "findings", [T("table", "Control")])).done();
}
if (want("finding")) {
  await screen(page, `/evidence/findings/consumer-lending-ai/fd-5a1e000000000001`, "Declined applicants can contest the decision");
  (await still(page, "finding", [R("what", "What happened"), R("source", "Source"), R("owner", "Owner"),
    ["close", () => __rect([...document.querySelectorAll("main button, main a")].find((b) => b.textContent.trim() === "Close"))]], 5)).done();
}
/* 10.3, 10.4: the trigger raised by the code change. */
if (want("trigger")) {
  await screen(page, `${L}/triggers/code-loan-origination-assistant-v10-3f9a1c2e`, "What changed");
  const rec = await still(page, "trigger", [["changed", () => __rect(__leaf("What changed"), __panel(__leaf("Commit")))]]);
  rec.mark("items");
  await rec.scrollTo(page.getByText("Items", { exact: true }).first(), 70);
  await rec.box("items", pad(await measure(page, () => __rect(__leaf("Items"), __table(__leaf("Item")))), 6));
  rec.done();
}
/* 11.1, 11.2: an AI trace of the Loan Origination Assistant, then its waterfall. */
if (want("trace")) {
  await screen(page, "/activity/traces/50e791e4188795006fc005896171a668", "Trace");
  const rec = await still(page, "trace", [P("facts", "Caller")], 4);
  rec.mark("waterfall");
  await rec.scrollTo(page.getByText("Waterfall", { exact: true }).first(), 60);
  // Each span of the waterfall: its name, the bar and the duration, on the one line.
  for (const [key, t] of [["request", "POST /applications/{applicationId}/assessment"], ["agent", "eligibility-assessor"], ["model", "frontier-large"],
    ["tool1", "eligibility-assessor getCreditReport"], ["tool2", "eligibility-assessor getVerifiedIncome"]])
    await rec.box(key, pad(await measure(page, (t) => __rect(__line(__vis(t))), t), 2));
  await rec.box("waterfall", pad(await measure(page, () => { const rows = [...document.querySelectorAll("main *")].filter((e) => ["eligibility-assessor", "frontier-large", "eligibility-assessor getCreditReport", "eligibility-assessor getVerifiedIncome"].includes(__own(e)) || __own(e).startsWith("POST /applications"))
    .filter((e) => { const r = e.getBoundingClientRect(); return r.top > 30 && r.bottom < 566; }).map((e) => __line(e)); return __rect(...rows); }), 6));
  rec.done();
}
/* 11.5: evidence by regulation. */
if (want("regulation")) {
  await screen(page, "/evidence/regulation?period=7d", "Controls in bundle v9", "Download CSV", 70);
  (await still(page, "regulation", [T("table", "Regulation")], 2)).done();
}
/* 11.6: making an evidence pack. */
if (want("pack")) {
  await screen(page, `${L}/packs/make`, "What is the pack for?");
  (await still(page, "pack", [["subject", () => __rect(__leaf("Subject"), __starts("A system: Loan Servicing"))], ["dates", () => __rect(__leaf("Dates"), __starts("An as-of date"))]], 8)).done();
}
/* 11.7: legal holds and retention. */
if (want("holds")) {
  await screen(page, "/evidence/holds/consumer-lending-ai", "Legal holds");
  (await still(page, "holds", [T("holds", "On the records of"), ["retention", () => __rect(__leaf("Retention"), __table(__leaf("Months")))]], 4)).done();
}
/* 12.1, 12.2: every program. */
if (want("programs4")) {
  await screen(page, "/programs", "Programs");
  (await still(page, "programs4", [["list", () => __rect(document.querySelector('main [data-testid="grid-panel"]'))],
    ...["Consumer lending AI", "Hiring and HR AI", "Internal assistants", "Workplace technology"].map((n, i) => [`row${i}`, (n) => __rect(document.querySelector('main [data-testid="grid-panel"]').querySelectorAll('[data-testid="program-row"]').length
      ? [...document.querySelectorAll('[data-testid="program-row"]')].find((r) => r.textContent.includes(n)) : __row(__leaf(n))), n])], 4)).done();
}
await close(page);
await finish();
