// Records the console screens of phase 1, part 3: the Programs list, Consumer lending AI's home, and the five steps of
// the Hiring and HR AI setup. Each recording is its photographs (img/<name>) and states/<name>.json, which holds the
// marks that start each movement and the boxes the film's spotlight lights, in film px.
//   node website/demo/verify-film/walkthrough/capture/scenes.mjs [--only=programs,lending,...]
import { open, close, finish, recording, want, boxOf } from "./lib.mjs";

const K = 1920 / 1024;
// A box from window-px rects measured in the page.
const film = (r) => r && { x: Math.round(r.x * K), y: Math.round(r.y * K), w: Math.round(r.w * K), h: Math.round(r.h * K) };
// The leaf element whose own text is `text`, and the nearest ancestor of it drawn as a panel (a background or a border).
const IN_PAGE = `
  window.__leaf = (text, n = 0) => [...document.querySelectorAll('main *')].filter((e) => [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim() === text))[n] ?? null;
  window.__panel = (el) => { for (let p = el; p && p.tagName !== 'MAIN'; p = p.parentElement) { const s = getComputedStyle(p);
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(s.borderTopWidth) > 0) return p; } return el; };
  window.__rect = (...els) => { const rs = els.filter(Boolean).map((e) => e.getBoundingClientRect());
    const x0 = Math.min(...rs.map((r) => r.left)), y0 = Math.min(...rs.map((r) => r.top)), x1 = Math.max(...rs.map((r) => r.right)), y1 = Math.max(...rs.map((r) => r.bottom));
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
  window.__around = (a, b) => { for (let p = a; p && p.tagName !== 'MAIN'; p = p.parentElement) if (p.contains(b) && getComputedStyle(p).backgroundColor !== 'rgba(0, 0, 0, 0)') return p; return null; };`;
const measure = async (page, fn, arg) => { await page.evaluate(IN_PAGE); return film(await page.evaluate(fn, arg)); };
const pad = (b, p) => b && { x: b.x - p, y: b.y - p, w: b.w + 2 * p, h: b.h + 2 * p };

/* 3.1 to 3.3, and 3.14: the Programs list. */
if (want("programs")) {
  const page = await open("/programs");
  const rec = recording(page, "programs");
  await rec.frame();
  // A column runs from its heading to the foot of the list, and from its heading's left edge to the next heading's.
  for (const [key, head, next] of [["colProgram", "Program", "State"], ["colOwner", "Owner", "Systems"], ["colSystems", "Systems", "Since"]]) {
    await rec.box(key, await measure(page, ([head, next]) => {
      const heads = [...document.querySelectorAll('[data-testid="grid-heading-label"]')];
      const a = heads.find((h) => h.textContent.trim() === head).getBoundingClientRect(), b = heads.find((h) => h.textContent.trim() === next).getBoundingClientRect();
      const rows = [...document.querySelectorAll('[data-testid="program-row"]')].map((r) => r.getBoundingClientRect());
      return { x: a.left - 10, y: a.top - 8, w: b.left - a.left - 4, h: Math.max(...rows.map((r) => r.bottom)) - a.top + 12 };
    }, [head, next]));
  }
  const listBox = await boxOf(page.getByTestId("grid-panel"));
  for (const [key, name] of [["rowHiring", "Hiring and HR AI"], ["rowLending", "Consumer lending AI"], ["rowInternal", "Internal assistants"], ["rowWorkplace", "Workplace technology"]]) {
    const r = await boxOf(page.getByTestId("program-row").filter({ hasText: name }));
    await rec.box(key, r && { x: listBox.x + 6, y: r.y - 2, w: listBox.w - 12, h: r.h + 4 });
  }
  await rec.box("list", pad(listBox, 4));
  rec.done();
  await close(page);
}

/* 3.4 and 3.5: Consumer lending AI's home. */
if (want("lending")) {
  const page = await open("/programs/consumer-lending-ai");
  const rec = recording(page, "lending");
  await rec.frame();
  const fact = (label) => page.getByTestId("fact").filter({ has: page.getByTestId("fact-label").filter({ hasText: new RegExp(`^${label}$`) }) });
  for (const [key, label] of [["owner", "Owner"], ["compliance", "Head of compliance"], ["offered", "Offered in"], ["sectors", "Sectors"], ["corporate", "Corporate set"]]) await rec.box(key, pad(await boxOf(fact(label).locator("dt, dd")), 6));
  await rec.box("facts", pad(await boxOf(page.getByTestId("facts").first()), 6));
  rec.done();
  await close(page);
}

/* 3.6 and 3.7: step 1. */
if (want("step1")) {
  const page = await open("/programs/hiring-and-hr-ai/setup/scope");
  const rec = recording(page, "step1");
  await rec.frame();
  await rec.box("namePurpose", pad(await measure(page, () => __rect(__leaf("Name"), document.querySelector("main textarea"), document.querySelector("main input"))), 10));
  rec.done();
  await close(page);
}

/* 3.8: step 2, then its note. */
if (want("step2")) {
  const page = await open("/programs/hiring-and-hr-ai/setup/members");
  // The help's note on third-party agents is left out of the film, which shows them joining programs.
  await page.evaluate(() => [...document.querySelectorAll("main p")].find((p) => p.textContent.includes("Third-party agents join programs"))?.remove());
  const rec = recording(page, "step2");
  await rec.frame();
  await rec.box("inProgram", pad(await measure(page, () => __rect(__leaf("Systems in this program"), document.querySelector('main [data-testid="grid-panel"]'))), 8));
  rec.mark("note");
  await rec.scrollTo(page.getByText("Akka systems on this machine", { exact: true }), 96);
  await rec.box("note", pad(await measure(page, () => __rect(__leaf("A system belongs to exactly one program.").parentElement)), 4));
  rec.done();
  await close(page);
}

/* 3.9 and 3.10: step 3, its three groups brought whole onto the screen, then lit in turn. */
if (want("step3")) {
  const page = await open("/programs/hiring-and-hr-ai/setup/context");
  const rec = recording(page, "step3");
  await rec.frame();
  rec.mark("groups");
  await rec.scrollTo(page.getByText("Regulatory context", { exact: true }), 70);
  const group = (q, next) => page.evaluate(([q, next]) => { const a = __leaf(q), b = __leaf(next);
    const items = [...document.querySelectorAll('main button, main [role="checkbox"], main label')].filter((e) => { const r = e.getBoundingClientRect(); return r.top > a.getBoundingClientRect().bottom - 2 && r.bottom < b.getBoundingClientRect().top + 2; });
    return __rect(a, ...items); }, [q, next]).then(film);
  await page.evaluate(IN_PAGE);
  await rec.box("offered", pad(await group("Where are these systems offered, deployed, or where do they affect people?", "Which sectors do they operate in?"), 8));
  await rec.box("sectors", pad(await group("Which sectors do they operate in?", "What role does your organization play?"), 8));
  await rec.box("role", pad(await group("What role does your organization play?", "Signer rules"), 8));
  await rec.box("regulatory", pad(await group("Where are these systems offered, deployed, or where do they affect people?", "Signer rules"), 8));
  rec.done();
  await close(page);
}

/* 3.11: step 4, the program owner, then the head of compliance. */
if (want("step4")) {
  const page = await open("/programs/hiring-and-hr-ai/setup/roles");
  const rec = recording(page, "step4");
  await rec.frame();
  await rec.box("owner", pad(await measure(page, () => __rect(__panel(__leaf("Program owner")))), 4));
  rec.mark("compliance");
  await rec.scrollTo(page.getByText("Who holds each role?", { exact: true }), -150);
  await rec.box("compliance", pad(await measure(page, () => { const i = [...document.querySelectorAll("main input")].find((e) => e.value === "Head of compliance"); return __rect(__panel(i.parentElement.parentElement)); }), 4));
  rec.done();
  await close(page);
}

/* 3.12: the signer rules, set on the same page as the regulatory context. */
if (want("signers")) {
  const page = await open("/programs/hiring-and-hr-ai/setup/context");
  await page.evaluate(IN_PAGE);
  await page.evaluate(() => { const h = __leaf("Signer rules"); let p = h.parentElement; while (p && !(p.scrollHeight > p.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(p).overflowY))) p = p.parentElement;
    p.scrollTop += h.getBoundingClientRect().top - 70; });
  await page.waitForTimeout(600);
  const rec = recording(page, "signers");
  await rec.frame();
  await rec.box("table", pad(await measure(page, () => __rect(__leaf("Signer rules"), __around(__leaf("Lock point"), __leaf("Retirement")))), 8));
  await rec.box("rule", pad(await measure(page, () => { const head = __leaf("Signer rule"); const cells = [...document.querySelectorAll("main *")].filter((e) => [...e.childNodes].some((c) => c.nodeType === 3 && /never the author/.test(c.textContent)));
    return __rect(head, ...cells); }), 8));
  rec.done();
  await close(page);
}

/* 3.13: step 5, the review; then, by a dissolve, the lock that activates the program. */
if (want("step5")) {
  const page = await open("/programs/hiring-and-hr-ai/setup/review");
  let rec = recording(page, "step5");
  await rec.frame();
  await rec.box("program", pad(await boxOf(page.getByTestId("facts").first()), 6));
  rec.done();
  await page.evaluate(IN_PAGE);
  await page.evaluate(() => { const h = __leaf("Lock"); let p = h.parentElement; while (p && !(p.scrollHeight > p.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(p).overflowY))) p = p.parentElement;
    p.scrollTop += h.getBoundingClientRect().top - 150; });
  await page.waitForTimeout(600);
  rec = recording(page, "lock");
  await rec.frame();
  await rec.box("lock", pad(await measure(page, () => { const h = __leaf("Lock"), b = [...document.querySelectorAll("main button")].find((e) => e.textContent.trim() === "Lock program setup v1");
    return __rect(h, __around(__leaf("Signs"), b)); }), 8));
  rec.done();
  await close(page);
}
await finish();
