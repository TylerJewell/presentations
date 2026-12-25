// Captures the short Ideas film's frames at 1920x1080 in demo mode, on the 120-visit idea. Each scene is either one
// still with its subject outlined and the rest dimmed, or a recorded interaction: a frame after each step, with the
// pointer drawn where the real one was. The framing never moves within a scene. The console is served by
// kalix-console tyler/ideas-record on :3002 (lib.mjs). Writes img/<scene>.png or img/<scene>/NNN.png and frames.json.
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { chromium, BASE, context } from "./lib.mjs";
const ID = "007-decision-reporting", SCROLL = 560;
const OUT = {};
rmSync("img", { recursive: true, force: true }); mkdirSync("img", { recursive: true });

const b = await chromium.launch();
async function open(q, scroll = 0) {
  const ctx = await context(b, { viewport: { width: 1920, height: 1080 }, colorScheme: "dark" });
  const p = await ctx.newPage();
  await p.goto(`${BASE}${q ? "&" + q : ""}`, { waitUntil: "networkidle" });
  await p.waitForTimeout(1500); await p.mouse.move(1919, 1);
  if (scroll) { await p.evaluate((y) => { document.querySelector("main").scrollTop = y; }, scroll); await p.waitForTimeout(400); }
  return p;
}
const rect = async (p, t) => { if (!t) return null; const v = await t(p); return typeof v.boundingBox === "function" ? await v.boundingBox() : v; };
async function spot(p, r) {
  await p.evaluate((r) => {
    document.getElementById("film-spot")?.remove(); if (!r) return;
    const top = Math.max(r.y, 56), bottom = Math.min(r.y + r.height, 1040); r = { x: r.x, y: top, width: r.width, height: bottom - top };
    const d = document.createElement("div"); d.id = "film-spot";
    Object.assign(d.style, { position: "fixed", left: r.x - 6 + "px", top: r.y - 6 + "px", width: r.width + 12 + "px", height: r.height + 12 + "px",
      border: "2px solid #FFCE4A", borderRadius: "10px", boxShadow: "0 0 0 9999px rgba(0,0,0,0.5)", pointerEvents: "none", zIndex: 99998 });
    document.body.appendChild(d);
  }, r);
}
async function pointer(p, at) {
  await p.evaluate((at) => {
    document.getElementById("film-pointer")?.remove(); if (!at) return;
    const d = document.createElement("div"); d.id = "film-pointer";
    d.innerHTML = '<svg width="26" height="34" viewBox="0 0 26 34"><path d="M2 2 L2 27 L8.5 21 L13 31.5 L17.5 29.5 L13 19.5 L22 19.5 Z" fill="#fff" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>';
    Object.assign(d.style, { position: "fixed", left: at[0] - 2 + "px", top: at[1] - 2 + "px", pointerEvents: "none", zIndex: 99999 });
    document.body.appendChild(d);
  }, at);
}
async function still(name, q, target, scroll = 0, before) {
  const p = await open(q, scroll); if (before) await before(p);
  await spot(p, await rect(p, target));
  await p.screenshot({ path: `img/${name}.png` }); OUT[name] = { still: `${name}.png` }; console.log(name);
  await p.context().close();
}
async function sequence(name, p, steps) {
  mkdirSync(`img/${name}`, { recursive: true }); const frames = [];
  for (const s of steps) {
    const at = await s.act(p); await p.waitForTimeout(s.wait ?? 120);
    await pointer(p, at ?? null); await spot(p, s.spot ? await rect(p, s.spot) : null);
    const f = `${name}/${String(frames.length).padStart(3, "0")}.png`;
    await p.screenshot({ path: `img/${f}` }); frames.push({ img: f, mark: s.mark ?? null });
    await pointer(p, null); await spot(p, null);
  }
  OUT[name] = { seq: frames }; console.log(name, frames.length);
}
const center = async (loc) => { const r = await loc.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
const row = (p) => p.getByTestId("idea-row").filter({ hasText: "Regulatory reporting" }).first();
const transcript = (p) => p.getByRole("heading", { name: "Transcript" }).locator("xpath=ancestor::section[1]").first();

// 1. The list, the idea's row.
await still("1", "", row);

// 2. Start with an idea: the words typed, the lane and the limit chosen.
{
  const p = await open("");
  const start = p.getByRole("button", { name: "Start with an idea" });
  const WORDS = "Let applicants upload their documents from a phone.";
  const steps = [{ act: async () => await center(start), mark: "aim" },
    { act: async () => { const c = await center(start); await start.click(); return c; }, wait: 500, mark: "open" }];
  const words = WORDS.split(" ");
  words.forEach((_, k) => steps.push({ act: async (pg) => { await pg.getByTestId("start-idea-words").fill(words.slice(0, k + 1).join(" ")); return null; }, wait: 60, mark: k === words.length - 1 ? "typed" : null }));
  steps.push({ act: async (pg) => await center(pg.getByTestId("start-idea-lane-internal")), mark: "toLane" });
  steps.push({ act: async (pg) => { const l = pg.getByTestId("start-idea-lane-internal"); const c = await center(l); await l.click(); return c; }, wait: 300, mark: "lane" });
  steps.push({ act: async (pg) => { const l = pg.getByTestId("start-idea-limit"); const c = await center(l); await l.click(); return c; }, mark: "toLimit" });
  for (const v of ["$", "$1", "$15", "$150"]) steps.push({ act: async (pg) => { const l = pg.getByTestId("start-idea-limit"); await l.fill(v); return await center(l); }, wait: 80, mark: v === "$150" ? "limit" : null });
  await sequence("2", p, steps); await p.context().close();
}

// 3. The timeline of all 120 visits.
await still("3", `open=${ID}`, (p) => p.getByTestId("timeline").first());

// 4. Dragging back along the timeline, from the latest visit to visit 48: review sends the work back to Specify.
{
  const p = await open(`open=${ID}`, SCROLL);
  const plot = await p.getByTestId("timeline-plot").boundingBox();
  const y = plot.y + plot.height * 0.55, x0 = plot.x + plot.width * 0.995;
  const counter = async () => +(/(\d+) of 120/.exec(await p.getByTestId("timeline").innerText()) || [])[1];
  const steps = [{ act: async (pg) => { await pg.mouse.move(x0, y); return [x0, y]; }, mark: "rest" },
    { act: async (pg) => { await pg.mouse.down(); return [x0, y]; }, mark: "down" }];
  const xT = plot.x + plot.width * ((48 - 0.5) / 120);
  const N = 24; for (let k = 1; k <= N; k++) { const x = x0 + (xT - x0) * (k / N); steps.push({ act: async (pg) => { await pg.mouse.move(x, y); return [x, y]; }, wait: 150 }); }
  steps.push({ act: async (pg) => { await pg.mouse.up(); await pg.mouse.move(xT, y); return [xT, y]; }, wait: 600, mark: "landed" });
  steps.push({ act: async () => null, mark: "reason", spot: (pg) => pg.getByTestId("record-event").filter({ hasText: "Sent back" }).first() });
  await sequence("4", p, steps);
  console.log("landed on", await counter(), await p.getByTestId("timeline-heading").innerText());
  await p.context().close();
}

// 5. Implement's 84 visits.
await still("5", `open=${ID}&station=implement`, async () => ({ x: 1166, y: 748, width: 173, height: 122 }));

// 6. The transcript of the latest Implement run: the whole run, from the request to the failing test, the fix and the passing build.
await still("6", `open=${ID}&station=implement`, transcript, SCROLL + 400);

// 7. The cost against the limit, and the tokens.
await still("7", `open=${ID}`, (p) => p.getByTestId("idea-cost").first());

// 8. The workspace, nothing outlined.
await still("8", `open=${ID}`, null);

writeFileSync("frames.json", JSON.stringify(OUT, null, 1));
await b.close();
