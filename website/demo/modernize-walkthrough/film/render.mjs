// Renders the walkthrough film, film/modernize-walkthrough.mp4 with its SRT, from storyboard.md's narration.
// Every screen is a stage: the content in a frame on the left (the real project in the console the companion on 9889
// serves, or a file the factory wrote), the commands panel docked on the right with each command the rebuild ran and
// one summary line from its transcript, the narration as a caption in a band below the content, and the rail of the
// factory's steps along the foot. The narration is paced at 2.5 words a second; there is no voice yet.
//   node demo/modernize-walkthrough/film/render.mjs              records every shot and assembles the film
//   node demo/modernize-walkthrough/film/render.mjs --only=2,3.1 records the shots of scenes starting 2 or 3.1
//   node demo/modernize-walkthrough/film/render.mjs --assemble   assembles the film from the recorded segments
// The companion's active system must be the walkthrough project (id "project") while console shots record.
import { createRequire } from "node:module";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFile, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { OVERLAY } from "../../lib/stage.mjs";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");

const DIR = "C:/Users/tyler/competition/website/demo/modernize-walkthrough";
const FILM = join(DIR, "film");
const BUILD = join(FILM, "build");
const PROJECT = join(DIR, "project");
const TOPIC = join(PROJECT, "discovery/loan-applications");
const CONSOLE = "http://127.0.0.1:9889";
// The film's own pages and the project's files are served under the console's origin, so the stage can frame them.
const PAGES = `${CONSOLE}/__film/`;
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7);
const ASSEMBLE = process.argv.includes("--assemble");
// --voiced times each line to its cut voice clip (film/assemble.mjs) and writes modernize-walkthrough-voiced.mp4.
const VOICED = process.argv.includes("--voiced");
const W = 1600, H = 900, FPS = 30;
const PANEL_W = 333, RAIL_H = 30, BAND_H = 132;
const WPS = 2.5;
const CLIPS = VOICED ? JSON.parse(readFileSync(join(FILM, "sentences", "clips.json"), "utf8")) : null;
const PACE = JSON.parse(readFileSync(join(FILM, "pacing.config.json"), "utf8"));
// Captioned only: 2.5 words a second, a 1.0 s pause between lines and a 1.4 s tail. Voiced: each line is its cut clip,
// starting 0.35 s into its scene, with the pause and tail of a dense film.
const [LEAD, GAP, TAIL] = VOICED ? [PACE.lead, PACE.pause, PACE.tail] : [0.6, 1.0, 1.4];
const NAME = VOICED ? "modernize-walkthrough-voiced" : "modernize-walkthrough";
const ff = (args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
for (const d of [BUILD, join(BUILD, "pages"), join(BUILD, "segments")]) mkdirSync(d, { recursive: true });

// ---------------------------------------------------------------- narration, from storyboard.md, one line a sentence
const md = readFileSync(join(DIR, "storyboard.md"), "utf8").replace(/\r/g, "");
const body = md.slice(md.indexOf("## Scenes"), md.indexOf("## Decided"));
const SCENES = [];
let chapter = "";
for (const block of body.split(/\n(?=### |\*\*\d+\.\d+ )/)) {
  const ch = /^### (.+)/.exec(block); if (ch) chapter = ch[1].trim();
  const sc = /^\*\*(\d+\.\d+) /.exec(block); if (!sc) continue;
  const n = /\*\*Narration:\*\* "([\s\S]*?)"\n/.exec(block + "\n");
  if (!n) throw new Error(`scene ${sc[1]} has no narration`);
  SCENES.push({ id: sc[1], chapter, lines: n[1].replace(/\s+/g, " ").trim().split(/(?<=[.?!]"?)\s+(?=[A-Z"])/) });
}
// One clip a sentence for the voice (demo/sample/tts.mjs --dir=film/sentences), ids scene.sentence.
mkdirSync(join(FILM, "sentences"), { recursive: true });
writeFileSync(join(FILM, "sentences", "narration.json"),
  JSON.stringify(Object.fromEntries(SCENES.flatMap((s) => s.lines.map((t, i) => [`${s.id}.${i + 1}`, t]))), null, 2));
const LINES = [];
let clock = 0;
for (const s of SCENES) {
  clock += LEAD;
  s.lines.forEach((text, i) => {
    const id = `${s.id}.${i + 1}`;
    if (VOICED && !CLIPS[id]) throw new Error(`no voice clip for ${id}; run film/assemble.mjs`);
    const dur = VOICED ? CLIPS[id].seconds : text.split(/\s+/).length / WPS;
    LINES.push({ id: `${s.id}.${i + 1}`, scene: s.id, chapter: s.chapter, text, start: clock, end: clock + dur });
    clock += dur + (i < s.lines.length - 1 ? GAP : TAIL);
  });
  s.end = clock;
}
const line = (id) => { const l = LINES.find((x) => x.id === id); if (!l) throw new Error(`no line ${id}`); return l; };
const L = (id, dt = 0) => ({ line: id, dt });
const timeOf = (b) => line(b.line).start + b.dt;

// ---------------------------------------------------------------- the commands panel
// Each command as its session was started (capture/runs/<step>/first-message.txt), with summary lines drawn from that
// session's transcript and the owner's answers the narration mentions. Times are tied to the narration.
const COMMANDS = [
  { command: "/akka:setup", input: "Set up this folder as a new Akka project called loan-applications.", start: L("0.3.2", 0.3),
    results: [{ at: L("0.3.3", 1.5), text: "Scaffolded loan-applications, port 9180" }] },
  { command: "/akka:discover", input: "I want a new loan application service that takes the same applications…", start: L("1.1.2", 0.3),
    owner: [{ at: L("1.2.4", 0.5), text: "it stays with the officer." }], results: [{ at: L("1.2.4", 4.0), text: "Topic LOAN, 7 materials, 28 findings" }] },
  { command: "/akka:discover", input: "loan-applications system. Our test environment is reached at http://127.0.0.1:8081/…", start: L("1.5.1", 0.3),
    results: [{ at: L("1.8.4", 0.5), text: "Settled: 95 of 97 findings confirmed" }] },
  { command: "/akka:specify", input: "Write the specification for the loan-applications topic we just settled.", start: L("3.1.1", 0.5),
    owner: [{ at: L("3.1.4", 1.0), text: "hand over automatically." }], results: [{ at: L("3.1.5", 0.5), text: "4 stories, 35 requirements" }] },
  { command: "/akka:clarify", input: "", start: L("3.3.1", 0.3), results: [{ at: L("3.3.5", 0.5), text: "5 answers, 2 requirements added" }] },
  { command: "/akka:plan", input: "", start: L("4.1.1", 0.5),
    owner: [{ at: L("4.1.4", 2.5), text: "pilot in one branch, two weeks." }], results: [{ at: L("4.1.4", 5.0), text: "8 phases, 19 decisions made" }] },
  { command: "/akka:tasks", input: "", start: L("4.2.1", 0.3), results: [{ at: L("4.2.1", 4.5), text: "62 tasks in 7 groups" }] },
  { command: "/akka:implement", input: "Build the first release in this order: setup, the foundations, user story 1…", start: L("5.1.1", 0.5),
    results: [{ at: L("5.1.3", 2.0), text: "143 unit, 40 integration tests" }] },
  { command: "/akka:implement", input: "Run the live tests. Engineering has given this session the service's login…", start: L("5.3.1", 0.3),
    results: [{ at: L("5.3.2", 0.5), text: "Live tests 6 of 6; merged to main" }] },
  { command: "/akka:build", input: "Run the new loan application service locally on this machine…", start: L("5.4.1", 0.3),
    results: [{ at: L("5.4.1", 3.5), text: "Running locally with 9 routes" }] },
  { command: "/akka:inspect", input: "The new service is running on port 9180. Submit the same loan applications…", start: L("6.1.2", 0.3),
    owner: [{ at: L("6.2.3", 0.5), text: "five are our written policy." }], results: [{ at: L("6.1.3", 0.5), text: "17 of 23 agree; 6 differ, explained" }] },
  { command: "/akka:docs", input: "", start: L("7.1.2", 0.3), results: [{ at: L("7.1.4", 0.5), text: "Docs current; Story parity corrected" }] },
  { command: "/akka:conform", input: "", start: L("7.2.1", 0.3),
    results: [{ at: L("7.2.2", 0.5), text: "Not ready: 4 failing", fail: true }, { at: L("7.2.5", 0.5), text: "28 of 31 pass, 3 open, 0 failing" }] },
  { command: "/akka:ship", input: "release", start: L("7.4.1", 0.3), results: [{ at: L("7.4.2", 0.5), text: "29 of 31 pass; release recorded" }] },
];
const PANEL_EVENTS = COMMANDS.flatMap((c) => [c.start, ...(c.owner ?? []).map((o) => o.at), ...c.results.map((r) => r.at)].map(timeOf));
const EPS = 1e-6;
// The panel at an instant of the film: the commands started so far, newest last, each running or with its latest result.
// An owner's answer shows on the two newest commands, so all fourteen fit without scrolling.
const panelAt = (t) => {
  const started = COMMANDS.filter((c) => timeOf(c.start) <= t + EPS);
  return started.map((c, i) => {
    const result = c.results.filter((r) => timeOf(r.at) <= t + EPS).at(-1);
    return { command: c.command, input: c.input, running: !result, summary: result?.text ?? "", fail: !!result?.fail,
      owner: i >= started.length - 2 ? (c.owner ?? []).filter((o) => timeOf(o.at) <= t + EPS).map((o) => o.text) : [] };
  });
};

// ---------------------------------------------------------------- pages: cards, the table, the factory, files, results
const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">`;
const BASE_CSS = `html,body{margin:0;height:100%;background:#000;color:#F1F1F1;font-family:"Instrument Sans",system-ui,sans-serif;overflow:hidden}
#root{position:fixed;inset:0;overflow:hidden}
.grid{position:absolute;inset:0;background-image:radial-gradient(rgba(255,206,74,.16) 1.2px,transparent 1.4px);background-size:40px 40px}
.mark{position:absolute;right:48px;top:36px;font-weight:700;font-size:22px;letter-spacing:.22em}
.k{font-size:17px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#FFCE4A}
code,.mono{font-family:"IBM Plex Mono",ui-monospace,monospace}`;
const STEPS = ["Discover", "Decide", "Specify", "Plan", "Build", "Test", "Release", "Run"];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const page = (name, bodyHtml, css = "") => {
  writeFileSync(join(BUILD, "pages", `${name}.html`),
    `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${FONTS}<style>${BASE_CSS}${css}</style></head><body>${bodyHtml}</body></html>`);
  return `${PAGES}${name}.html`;
};
const projectFile = (path) => `${PAGES}project/${path}`;

const card = (name, kicker, title) => page(name, `<div id="root"><div class="grid"></div>
  <div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 100px 40px">
  <div class="k">${kicker}</div><h1 style="font-size:64px;line-height:1.08;font-weight:700;letter-spacing:-.02em;margin:22px 0 0;max-width:1080px">${title}</h1></div>
  </div><div class="mark">AKKA</div>`);

const ROWS = [
  ["The idea", "A new loan application service that checks every application against our lending rules the moment it is submitted, and names the rule it did not meet.", "owner/idea.md"],
  ["What you know", "Loan officers enter applications for existing clients, approvers in the credit team approve or reject each one, and each loan product has its own limits.", "owner/what-i-know.md"],
  ["Access to watch it", "The Apache Fineract source code, a running copy in the test environment with sample clients, and a read-only copy of its database.", "legacy/fineract, the test copy, FINERACT_DB_URL"],
];
const tablePage = page("starts-with", `<div id="root"><div class="grid"></div>
  <div style="position:absolute;left:150px;right:150px;top:70px"><div class="k">What the person starts with</div>
  <h1 style="font-size:52px;font-weight:700;letter-spacing:-.02em;margin:18px 0 34px">Three things, and nothing else.</h1>
  ${ROWS.map(([a, b, c], i) => `<div class="row" id="row${i}"><div class="lab">${a}</div><div><div class="ex">${b}</div><div class="src mono">${c}</div></div></div>`).join("")}
  </div></div><div class="mark">AKKA</div>`,
  `.row{display:grid;grid-template-columns:280px 1fr;gap:32px;padding:24px 30px;margin-bottom:16px;border:1px solid rgba(255,255,255,.12);border-radius:14px;
   background:#0b0b0b;transition:opacity .6s,border-color .6s,box-shadow .6s}.lab{font-size:30px;font-weight:700;letter-spacing:-.01em}
   .ex{font-size:25px;line-height:1.4;color:#d9d9d9}.src{font-size:16px;color:#8a8a8a;margin-top:10px}
   .dim .row{opacity:.32}.row.lit{opacity:1;border-color:rgba(255,206,74,.6);box-shadow:0 0 40px rgba(255,206,74,.12)}`);

const factoryPage = page("factory", `<div id="root"><div class="grid"></div>
  <div style="position:absolute;left:90px;right:90px;top:120px"><div class="k">The factory's steps</div>
  <h1 style="font-size:52px;font-weight:700;letter-spacing:-.02em;margin:18px 0 0">Every change moves through eight steps.</h1></div>
  <div id="steps">${STEPS.map((s, i) => `<div class="st" id="st${i}"><i></i><b>${s}</b></div>`).join("")}</div></div>`,
  `#steps{position:absolute;left:70px;right:70px;top:400px;display:flex;justify-content:space-between}
   #steps:before{content:"";position:absolute;left:50px;right:50px;top:13px;border-top:2px dashed rgba(255,255,255,.18)}
   .st{position:relative;display:flex;flex-direction:column;align-items:center;gap:20px;width:110px}
   .st i{width:26px;height:26px;border-radius:50%;background:#000;border:2px solid #444;transition:all .6s}
   .st b{font-size:24px;font-weight:600;color:#6a6a6a;transition:color .6s}
   .st.on i{background:#FFCE4A;border-color:#FFCE4A;box-shadow:0 0 26px rgba(255,206,74,.7)}.st.on b{color:#fff}`);

// A minimal Markdown renderer for the factory's files: headings, lists, tables, fenced blocks, paragraphs and inline
// code and emphasis.
function markdown(src) {
  const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const out = []; let list = false; let table = null; let n = 0; let fence = null;
  const flush = () => { if (list) { out.push("</ul>"); list = false; } if (table) { out.push(`<table>${table.join("")}</table>`); table = null; } };
  for (const raw of src.replace(/\r/g, "").split("\n")) {
    const l = raw.trimEnd();
    if (/^```/.test(l)) { if (fence) { out.push(`<pre>${fence.join("\n")}</pre>`); fence = null; } else { flush(); fence = []; } continue; }
    if (fence) { fence.push(esc(l)); continue; }
    if (/^<!--|^-->/.test(l)) continue;
    const h = /^(#{1,3}) (.*)$/.exec(l);
    if (h) { flush(); out.push(`<h${h[1].length} id="h${n++}">${inline(h[2])}</h${h[1].length}>`); continue; }
    if (/^\|/.test(l)) {
      if (list) { out.push("</ul>"); list = false; }
      if (/^\|[-\s|:]+\|$/.test(l)) continue;
      const cells = l.slice(1, -1).split("|").map((c) => inline(c.trim()));
      table ??= []; table.push(`<tr>${cells.map((c) => (table.length ? `<td>${c}</td>` : `<th>${c}</th>`)).join("")}</tr>`); continue;
    }
    if (/^- /.test(l)) { if (table) flush(); if (!list) { out.push("<ul>"); list = true; } out.push(`<li>${inline(l.slice(2))}</li>`); continue; }
    if (!l.trim()) { flush(); continue; }
    flush(); out.push(`<p>${inline(l)}</p>`);
  }
  flush();
  return out.join("\n");
}
const FRAME_CSS = `#root{overflow:auto;background:#050505}#root::-webkit-scrollbar{display:none}
   #doc{margin:20px 22px 600px;background:#0d0d0f;border:1px solid rgba(255,255,255,.1);border-radius:14px}
   .fh{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:14px 26px;border-bottom:1px solid rgba(255,255,255,.1);font-size:15px;color:#9a9a9a}
   .fh .mono{color:#e8e8e8}.wb code{color:#FFCE4A}
   article{padding:8px 34px 36px;font-size:18px;line-height:1.55;color:#d6d6d6}
   h1{font-size:30px;color:#fff;letter-spacing:-.01em;margin:22px 0 8px}h2{font-size:24px;color:#fff;margin:30px 0 10px}h3{font-size:20px;color:#fff;margin:22px 0 8px}
   pre{font:14px/1.5 "IBM Plex Mono",monospace;color:#c9d1d9;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:12px 16px;margin:10px 0}
   code{font-size:.88em;color:#c9d1d9;background:rgba(255,255,255,.06);padding:1px 5px;border-radius:4px}
   ul{padding-left:22px;margin:8px 0}li{margin:7px 0}p{margin:8px 0}
   table{border-collapse:collapse;width:100%;font-size:16px;margin:10px 0}th,td{border-bottom:1px solid rgba(255,255,255,.1);padding:8px 10px;text-align:left;vertical-align:top}
   th{color:#9a9a9a;font-weight:600}`;
const filePage = (name, path, writtenBy) => page(name, `<div id="root"><div id="doc">
  <div class="fh"><span class="mono">${esc(path)}</span><span class="wb">Written by <code>${esc(writtenBy)}</code></span></div>
  <article>${markdown(readFileSync(join(PROJECT, path), "utf8"))}</article></div></div>`, FRAME_CSS);

// The comparison results file, one row a case: what each system answered and whether they agree.
const RESULTS = JSON.parse(readFileSync(join(PROJECT, "target/inspect/results.json"), "utf8")).map((c, i) => {
  const ok = (n) => n >= 200 && n < 300;
  const neu = c.new.status === "ELIGIBLE" ? "Eligible" : c.new.status ? `Not eligible: ${c.new.rulesNotMet.map((r) => r.rule).join(", ")}` : "Refused: unknown client";
  const old = ok(c.old.http) ? `Accepted, loan ${c.old.loanId}` : `Refused: ${(c.old.errors ?? [""])[0].replace(/^(validation\.msg\.loan\.|error\.msg\.)/, "")}`;
  const agree = (c.new.status === "ELIGIBLE") === ok(c.old.http);
  return { i, name: c.name, neu, old, agree, ext: c.old.externalId };
});
const resultsPage = page("results", `<div id="root"><div id="doc">
  <div class="fh"><span class="mono">target/inspect/results.json</span><span class="wb">Written by <code>/akka:inspect</code></span></div>
  <article><h2>The same applications, sent to both systems</h2>
  <p>${RESULTS.filter((r) => r.agree).length} of ${RESULTS.length} agree; ${RESULTS.filter((r) => !r.agree).length} differ.</p>
  <table id="res"><tr><th>Case</th><th>The rebuild</th><th>Today's system (Fineract)</th><th>Answers</th><th>Test application</th></tr>
  ${RESULTS.map((r) => `<tr id="c${r.i}" class="${r.agree ? "agree" : "differ"}"><td>${esc(r.name)}</td><td>${esc(r.neu)}</td><td>${esc(r.old)}</td>
    <td class="v">${r.agree ? "Agree" : "Differ"}</td><td class="mono x">${esc(r.ext)}</td></tr>`).join("")}</table></article></div></div>`,
  FRAME_CSS + `#res{font-size:15px}#res td{padding:6px 10px}.v{font-weight:600}.agree .v{color:#72D35B}.differ .v{color:#FF5400}.x{font-size:12px;color:#8a8a8a}`);

// The stage: the content in a frame, the commands panel docked on the right like the console's inspector tray, the
// caption in a band below the content, and the rail of the factory's steps along the foot.
const STAGE = page("stage", `<div id="cw"><iframe id="content" name="content"></iframe></div>
  <aside id="panel"><div class="ph">Akka Specify commands</div><div class="ps">Run in your IDE or agent harness</div><div id="cmds"></div></aside>
  <div id="rail">${STEPS.map((s) => `<span data-step="${s}"><i></i>${s}</span>`).join("")}</div>
  <script>
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const q = new URLSearchParams(location.search);
  const rail = q.get("rail"), wide = +q.get("wide") || 0;
  document.body.classList.toggle("railed", !!rail);
  document.body.classList.toggle("nopanel", q.get("panel") === "0");
  document.querySelectorAll("#rail span").forEach((s) => s.classList.toggle("on", s.dataset.step === rail));
  // A wide page lays out at a larger width and is scaled to fit, for tables that need the room.
  if (wide) {
    const cw = document.getElementById("cw"), f = document.getElementById("content");
    const k = cw.clientWidth / wide;
    Object.assign(f.style, { width: wide + "px", height: cw.clientHeight / k + "px", transform: "scale(" + k + ")", transformOrigin: "0 0" });
  }
  window.__panel = {
    render(list) {
      const box = document.getElementById("cmds");
      const shown = box.children.length;
      box.innerHTML = list.map((c, i) => \`<div class="cmd\${i === list.length - 1 ? " newest" : ""}\${i >= shown ? " new" : ""}">
        <div class="cl"><span class="cn">\${esc(c.command)}</span> <span class="ci">\${esc(c.input)}</span></div>
        \${c.owner.map((o) => \`<div class="ow">Owner: \${esc(o)}</div>\`).join("")}
        <div class="st">\${c.running ? '<span class="run"><i></i><i></i><i></i></span><span class="rt">Running</span>'
          : \`<span class="\${c.fail ? "no" : "ok"}">\${c.fail ? "✕" : "✓"}</span><span class="sm">\${esc(c.summary)}</span>\`}</div></div>\`).join("");
    },
  };
  </script>`,
  `#cw{position:fixed;left:0;top:0;right:${PANEL_W}px;bottom:${BAND_H}px;overflow:hidden;background:#000}
   body.railed #cw{bottom:${BAND_H + RAIL_H}px}body.nopanel #cw{right:0}body.nopanel #panel{display:none}
   #content{width:100%;height:100%;border:0;background:#000;display:block}
   #panel{position:fixed;right:0;top:0;bottom:0;width:${PANEL_W}px;box-sizing:border-box;background:#0a0a0b;border-left:1px solid rgba(255,255,255,.12);padding:16px 14px}
   body.railed #panel{bottom:${RAIL_H}px}
   .ph{font-size:15px;font-weight:600;color:#f4f3ef}.ps{font-size:12px;color:#8b8b8b;margin-top:3px}
   #cmds{margin-top:12px;display:flex;flex-direction:column;gap:5px}
   .cmd{border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:6px 9px;background:#101012;opacity:.55;transition:opacity .5s,border-color .5s,background .5s}
   .cmd.newest{opacity:1;border-color:rgba(255,206,74,.45);background:#141416}
   .cmd.new{animation:in .5s ease both}@keyframes in{from{opacity:0;transform:translateY(8px)}}
   .cl,.st,.ow{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3}
   .cl{font:500 12px "IBM Plex Mono",monospace;color:#9a9a9a}.cn{color:#FFCE4A}
   .ow{font-size:12px;color:#bdbdbd;margin:3px 0 0 12px}
   .st{margin-top:3px;font-size:12.5px;display:flex;align-items:center;gap:7px}
   .ok{color:#72D35B;font-weight:700}.no{color:#FF5400;font-weight:700}.sm{color:#dcdcdc;overflow:hidden;text-overflow:ellipsis}.rt{color:#00DBDD;font-weight:600}
   .run{display:inline-flex;gap:3px}.run i{width:5px;height:5px;border-radius:50%;background:#00DBDD;animation:pulse 1.2s infinite ease-in-out}
   .run i:nth-child(2){animation-delay:.2s}.run i:nth-child(3){animation-delay:.4s}@keyframes pulse{0%,80%,100%{opacity:.2}40%{opacity:1}}
   #rail{position:fixed;left:0;right:0;bottom:0;height:${RAIL_H}px;display:none;align-items:center;justify-content:center;gap:34px;background:#000;
     border-top:1px solid rgba(255,255,255,.08);font:600 12px "Instrument Sans",system-ui;letter-spacing:.14em;text-transform:uppercase;color:#5d5d5d}
   body.railed #rail{display:flex}#rail span{display:flex;align-items:center;gap:8px}#rail i{width:6px;height:6px;border-radius:50%;background:#3a3a3a}
   #rail .on{color:#f4f3ef}#rail .on i{background:#FFCE4A;box-shadow:0 0 8px #FFCE4A}
   #demo-cap{left:16px!important;right:${PANEL_W + 16}px!important;bottom:10px!important;max-width:none!important;padding:12px 20px 14px!important;
     box-sizing:border-box;min-height:${BAND_H - 20}px;box-shadow:none!important;border-radius:10px!important}
   body.railed #demo-cap{bottom:${RAIL_H + 10}px!important}body.nopanel #demo-cap{right:16px!important}
   #demo-cap .tx{font-size:23px!important;line-height:1.36!important}`);

// ---------------------------------------------------------------- the browser-side helpers: zoom
// Zoom transforms the content's #root; the caption, the spotlight's dimming of the panel and the panel itself stay put.
const HELPERS = () => {
  window.__film = {
    zoom(el, max = 1.6, fit = true) {
      const root = document.getElementById("root");
      if (!el || !root) return;
      // The transform in effect at this instant, so a zoom that starts while another is still moving lands right.
      const t = getComputedStyle(root).transform;
      const m = new DOMMatrix(t === "none" ? undefined : t);
      const r = el.getBoundingClientRect();
      const x = (r.left - m.e) / m.a, y = (r.top - m.f) / m.a, w = r.width / m.a, h = r.height / m.a;
      const s = Math.max(1, fit ? Math.min(max, (innerWidth - 80) / w, (innerHeight - 80) / h) : max);
      let tx = innerWidth / 2 - s * (x + w / 2), ty = innerHeight / 2 - s * (y + h / 2);
      tx = Math.min(0, Math.max(innerWidth - s * innerWidth, tx));
      ty = Math.min(0, Math.max(innerHeight - s * innerHeight, ty));
      root.style.transformOrigin = "0 0";
      root.style.transition = "transform 1.6s cubic-bezier(.4,0,.2,1)";
      root.style.transform = `translate(${tx}px,${ty}px) scale(${s})`;
    },
    unzoom() { const root = document.getElementById("root"); if (root) root.style.transform = "translate(0px,0px) scale(1)"; },
  };
  // The film shows no cursor.
  const hide = () => { const s = document.createElement("style"); s.textContent = "#demo-cursor{display:none!important}"; document.head.appendChild(s); };
  if (document.head) hide(); else document.addEventListener("DOMContentLoaded", hide);
};

// ---------------------------------------------------------------- the console: the real project
// The Discover and Decide scenes show the project as it stood during discovery: its topic listed as an idea and no spec
// yet; the rebuild has since moved on, so the topic is settled and cited by a spec. One decision's status reads "open,"
// (plan.md writes "open, deferred ..."), which the console's schema refuses. The film shows the console in Production
// for R&D mode, which shows what a shipped interface leaves out (the probe catalogue) with its reason.
let discovering = false;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".svg": "image/svg+xml" };
async function route(ctx) {
  await ctx.route(CONSOLE + "/**", async (r) => {
    const u = new URL(r.request().url());
    if (u.pathname.startsWith("/__film/")) {
      const rest = decodeURIComponent(u.pathname.slice("/__film/".length));
      const f = rest.startsWith("project/") ? join(PROJECT, rest.slice("project/".length)) : join(BUILD, "pages", rest);
      if (!existsSync(f)) return r.fulfill({ status: 404, body: "" });
      return r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    }
    if (!u.pathname.startsWith("/api/")) return r.continue();
    const res = await r.fetch().catch(() => null);
    if (!res) return r.abort().catch(() => {});
    if (!(res.headers()["content-type"] || "").includes("json")) return r.fulfill({ response: res });
    let t = (await res.text()).replace(/"status":"open,"/g, '"status":"open"');
    if (u.pathname.endsWith("/companion/mode")) { const j = JSON.parse(t); j.mode = "production-rd"; t = JSON.stringify(j); }
    if (discovering && /\/specify\/project\/specs$/.test(u.pathname)) t = JSON.stringify({ specs: [] });
    if (discovering && /\/discovery\/topics$/.test(u.pathname)) { const j = JSON.parse(t); j.topics.forEach((x) => (x.status = "active")); t = JSON.stringify(j); }
    return r.fulfill({ response: res, body: t });
  });
}

// ---------------------------------------------------------------- the shots
let p, cf;
const sleep = (ms) => p.waitForTimeout(ms);
const warn = (e) => console.warn("evaluate:", String(e.message).split("\n")[0]);
const ev = (fn, arg) => cf.evaluate(fn, arg).catch(warn);
const top = (fn, arg) => p.evaluate(fn, arg).catch(warn);
const zoom = async (loc, max, fit = true) => { if (!(await loc.count())) return console.warn("no element to zoom:", String(loc)); await loc.first().evaluate((el, [m, f]) => window.__film.zoom(el, m, f), [max, fit]); };
const unzoom = () => ev(() => window.__film.unzoom());
const spot = async (loc, pad = 6) => { if (!(await loc.count())) return console.warn("no element to spot:", String(loc)); await loc.first().evaluate((el, d) => window.__demo.spot(el, d), pad); };
const unspot = () => ev(() => window.__demo.unspot());
const reveal = async (loc, block = "center") => { if (await loc.count()) await loc.first().evaluate((el, b) => el.scrollIntoView({ block: b, behavior: "smooth" }), block); };
const topOf = (loc) => reveal(loc, "start");
const tid = (id) => cf.locator(`[data-testid='${id}']`);
const main = () => cf.locator("main");
const rowWith = (testid, text) => tid(testid).filter({ hasText: text });
// A row whose cell reads exactly `id`, so FR-008 is told apart from a row that mentions it.
const rowId = (testid, id) => tid(testid).filter({ has: cf.getByText(id, { exact: true }) }).first();
const rowNamed = (name) => main().locator("tr, [role='row']").filter({ has: cf.getByText(name, { exact: true }) }).first();
const colHead = (name) => main().locator("th, [role='columnheader']").filter({ hasText: new RegExp(`^${name}$`) }).first();
const hd = (text) => cf.locator("article :is(h1,h2,h3)").filter({ hasText: text });
const trWith = (text) => cf.locator("article tr").filter({ hasText: text });
const settled = () => cf.waitForFunction(() => !document.querySelector("main [class*='animate-pulse']"), null, { timeout: 30000 }).catch(() => console.warn("still loading"));
const lightSteps = (ids) => ev((ids) => ids.forEach((i) => document.getElementById(`st${i}`).classList.add("on")), ids);
const topH = async (text) => { await hd(text).first().evaluate((el) => el.scrollIntoView({ block: "start", behavior: "smooth" })).catch(() => console.warn("no heading", text)); await sleep(900); };
const scrollBy = (dy) => ev((dy) => (document.getElementById("root") ?? document.scrollingElement).scrollBy({ top: dy, behavior: "smooth" }), dy);
const rowsOn = (ids) => ev((ids) => { document.querySelectorAll("#res tr").forEach((r) => (r.style.opacity = ids.length ? ".35" : "")); ids.forEach((i) => (document.getElementById(`c${i}`).style.opacity = "1")); }, ids);

const RAIL = { Discover: "Discover", Decide: "Decide", Specify: "Specify", Plan: "Plan", Build: "Build", Test: "Test", Release: "Release", "Run beside the original": "Run" };
/** The stage with `src` in its content frame; console pages wait for `ready`. */
async function stage(src, { scene, ready, discover = false, wide = 0, panel = true } = {}) {
  discovering = discover;
  const rail = RAIL[SCENES.find((s) => s.id === scene)?.chapter];
  const q = new URLSearchParams({ ...(rail ? { rail } : {}), ...(wide ? { wide } : {}), ...(panel ? {} : { panel: 0 }) });
  await p.goto(`${STAGE}?${q}`);
  await p.waitForFunction(() => window.__panel);
  await p.evaluate((u) => { document.getElementById("content").src = u; }, src);
  await sleep(300);
  cf = p.frame({ name: "content" });
  await cf.waitForLoadState("load");
  if (ready) { await cf.waitForSelector(ready, { timeout: 60000 }); await settled(); }
  await sleep(1500);
}
const CHANGE = `${CONSOLE}/changes?change=001-loan-applications`;
const idea = (scene, wide = 0) => stage(`${CONSOLE}/changes?change=loan-applications`, { scene, wide, ready: "[data-testid='topic-understanding']", discover: true });
const ideation = async (scene, wide) => { await idea(scene, wide); await cf.locator("[data-testid='ideation-row']").click({ force: true }); await sleep(5000); await settled(); };
const change = (scene, tab = "", ready = "[data-testid='change-tabs']", wide = 0) => stage(`${CHANGE}${tab}`, { scene, wide, ready });
const exitPanel = async (scene) => { await change(scene); await tid("exit-toggle").first().click({ force: true }); await sleep(2500); };
const design = (scene) => stage(`${CONSOLE}/design`, { scene, ready: "[data-testid='anchor-overview']" });
const chapterCard = (scene, kicker, title) => stage(card(`card-${scene}`, kicker, title), { scene });

// Each shot: its lines, how it opens, and what happens at each line (seconds after the line starts).
const SHOTS = [
  { lines: ["0.1.1", "0.1.2", "0.1.3"], open: () => stage(card("title", "A walkthrough", "Modernizing an existing system with Akka Specify."), { scene: "0.1", panel: false }), beats: [] },
  { lines: ["0.2.1", "0.2.2", "0.2.3", "0.2.4"], open: () => stage(tablePage, { scene: "0.2", panel: false }),
    beats: [[L("0.2.2"), () => ev(() => { document.getElementById("root").classList.add("dim"); document.getElementById("row0").classList.add("lit"); })],
      [L("0.2.3"), () => ev(() => { document.getElementById("row0").classList.remove("lit"); document.getElementById("row1").classList.add("lit"); })],
      [L("0.2.4"), () => ev(() => { document.getElementById("row1").classList.remove("lit"); document.getElementById("row2").classList.add("lit"); })]] },
  { lines: ["0.3.1", "0.3.2", "0.3.3", "0.3.4", "0.3.5"], open: () => stage(`${CONSOLE}/now`, { scene: "0.3", ready: "[data-testid='page-title']" }),
    beats: [[L("0.3.2", 2.0), () => zoom(tid("top-bar-system"), 1.6, false)], [L("0.3.2", 3.8), () => spot(tid("top-bar-system"), 6)],
      [L("0.3.4"), async () => { await unspot(); await unzoom(); }], [L("0.3.5", 0.5), () => spot(tid("page-body"), 4)]] },
  { lines: ["0.4.1", "0.4.2", "0.4.3", "0.4.4", "0.4.5"], open: () => stage(factoryPage, { scene: "0.4" }),
    beats: [[L("0.4.2"), () => lightSteps([0])], [L("0.4.3"), () => lightSteps([1])], [L("0.4.4"), () => lightSteps([2])],
      [L("0.4.4", 2.6), () => lightSteps([3])], [L("0.4.5"), () => lightSteps([4])], [L("0.4.5", 1.2), () => lightSteps([5])],
      [L("0.4.5", 3.0), () => lightSteps([6])], [L("0.4.5", 4.8), () => lightSteps([7])]] },

  { lines: ["1.1.1"], open: () => chapterCard("1.1", "Discover", "Find out what the existing system does."), beats: [] },
  { lines: ["1.1.2", "1.1.3", "1.1.4", "1.1.5"], open: () => idea("1.1"),
    beats: [[L("1.1.2", 1.0), () => spot(tid("change-row"), 4)], [L("1.1.5"), async () => { await unspot(); await zoom(tid("timeline"), 1.5); }],
      [L("1.1.5", 1.8), () => spot(tid("timeline"), 8)]] },
  { lines: ["1.2.1", "1.2.2", "1.2.3", "1.2.4"], open: () => stage(filePage("research", "discovery/loan-applications/research.md", "/akka:discover loan-applications research"), { scene: "1.2" }),
    beats: [[L("1.2.1", 0.4), () => topH("Users and Needs")], [L("1.2.1", 1.4), () => zoom(hd("Users and Needs"), 1.4)],
      [L("1.2.1", 4.5), async () => { await unzoom(); await topH("Outcomes and Measures"); }], [L("1.2.1", 5.8), () => zoom(hd("Outcomes and Measures"), 1.4)],
      [L("1.2.2"), async () => { await unzoom(); await topH("Constraints and Regulation"); }], [L("1.2.2", 1.3), () => zoom(hd("Constraints and Regulation"), 1.4)],
      [L("1.2.3"), async () => { await unzoom(); await topH("Unknowns"); }], [L("1.2.3", 1.3), () => zoom(hd("Unknowns"), 1.4)]] },
  { lines: ["1.3.1"], open: () => ideation("1.3"),
    beats: [[L("1.3.1", 0.2), () => zoom(rowNamed("Landscape"), 1.5)], [L("1.3.1", 2.0), () => spot(rowNamed("Landscape"), 4)]] },
  { lines: ["1.3.2", "1.3.3", "1.3.4", "1.3.5", "1.3.6"], open: () => stage(filePage("concepts", "discovery/loan-applications/concepts.md", "/akka:discover loan-applications concepts"), { scene: "1.3" }),
    beats: [[L("1.3.2", 0.3), () => zoom(hd("Glossary"), 1.4)],
      [L("1.3.3"), async () => { await unzoom(); await topH("Concepts (required)"); }], [L("1.3.3", 1.2), () => zoom(hd("C-LOAN-1"), 1.5)],
      [L("1.3.4"), async () => { await unzoom(); await topH("Glossary"); }], [L("1.3.4", 1.2), () => zoom(trWith("validation, screening"), 1.4)],
      [L("1.3.5"), async () => { await unzoom(); await topH("C-LOAN-4"); }], [L("1.3.5", 1.2), () => zoom(hd("C-LOAN-4"), 1.4)]] },
  { lines: ["1.4.1", "1.4.2", "1.4.3", "1.4.4", "1.4.5", "1.4.6"],
    open: async () => { await ideation("1.4", 1900); await topOf(main().getByText("Probes", { exact: true })); await sleep(1500); },
    beats: [[L("1.4.1", 0.3), () => zoom(main().locator("table").filter({ hasText: "surface" }), 1.6)],
      [L("1.4.2", 0.5), () => spot(rowNamed("surface"), 3)], [L("1.4.2", 4.0), () => spot(rowNamed("schema"), 3)],
      [L("1.4.2", 6.0), async () => { await unspot(); await zoom(main().locator("table").filter({ hasText: "distribution" }), 1.6); }],
      [L("1.4.2", 7.8), () => spot(rowNamed("distribution"), 3)],
      [L("1.4.3"), async () => { await unspot(); await zoom(main().locator("table").filter({ hasText: "surface" }), 1.6); }],
      [L("1.4.4"), () => spot(colHead("Read"), 6)], [L("1.4.5"), () => spot(colHead("Run"), 6)], [L("1.4.6"), () => spot(colHead("Diff"), 6)]] },
  { lines: ["1.5.1", "1.5.2", "1.5.3", "1.5.4", "1.5.5"], open: async () => { await idea("1.5", 1600); await topOf(tid("idea-facet-system")); await sleep(1500); },
    beats: [[L("1.5.1", 0.3), () => zoom(tid("system-studied"), 1.5)], [L("1.5.1", 2.0), () => spot(tid("system-studied"), 4)],
      [L("1.5.2"), async () => { await unspot(); await unzoom(); await topOf(tid("system-findings")); }],
      [L("1.5.2", 1.4), () => zoom(tid("system-finding-rung").first(), 1.35, false)], [L("1.5.2", 3.2), () => spot(tid("system-finding-rung").first(), 6)],
      [L("1.5.3"), async () => { await unspot(); await unzoom(); }], [L("1.5.3", 1.8), () => zoom(rowWith("grid-row", "F-LOAN-33"), 1.4)],
      [L("1.5.3", 3.6), () => spot(rowWith("grid-row", "F-LOAN-33"), 3)],
      [L("1.5.5"), async () => { await unspot(); await unzoom(); await topOf(tid("system-probes")); }], [L("1.5.5", 1.6), () => spot(rowNamed("traffic"), 3)]] },
  { lines: ["1.6.1", "1.6.2", "1.6.3"], open: async () => { await idea("1.6", 1600); await topOf(tid("idea-facet-system")); await sleep(1500); },
    beats: [[L("1.6.1", 0.2), () => zoom(tid("system-inventory"), 1.4)], [L("1.6.1", 2.4), () => spot(rowWith("grid-row", "Routes"), 3)],
      [L("1.6.1", 4.6), () => spot(rowWith("grid-row", "Tables"), 3)], [L("1.6.1", 6.6), () => spot(rowWith("grid-row", "Jobs"), 3)],
      [L("1.6.1", 8.6), () => spot(rowWith("grid-row", "External dependencies"), 3)],
      [L("1.6.2"), async () => { await unspot(); await unzoom(); await topOf(tid("idea-facet-findings")); }], [L("1.6.2", 1.8), () => spot(tid("topic-findings"), 4)],
      [L("1.6.3"), () => unspot()]] },
  { lines: ["1.7.1", "1.7.2", "1.7.3", "1.7.4"], open: () => idea("1.7"),
    beats: [[L("1.7.1", 0.3), () => spot(tid("topic-understanding"), 4)],
      [L("1.7.2"), async () => { await unspot(); await reveal(rowWith("understanding-row", "U-LOAN-16")); }],
      [L("1.7.2", 1.2), () => zoom(rowWith("understanding-row", "U-LOAN-16"), 1.4)], [L("1.7.2", 3.0), () => spot(rowWith("understanding-row", "U-LOAN-16"), 3)],
      [L("1.7.3"), async () => { await unspot(); await reveal(rowWith("understanding-row", "U-LOAN-14")); }],
      [L("1.7.3", 1.2), () => zoom(rowWith("understanding-row", "U-LOAN-14"), 1.4)], [L("1.7.3", 3.0), () => spot(rowWith("understanding-row", "U-LOAN-14"), 3)],
      [L("1.7.4"), async () => { await unspot(); await unzoom(); await topOf(tid("idea-facet-understanding")); }],
      [L("1.7.4", 2.8), () => spot(tid("understanding-filter-needs-you"), 6)]] },
  { lines: ["1.8.1", "1.8.2"], open: () => stage(projectFile("discovery/loan-applications/mocks/loan-officer-answer.html"), { scene: "1.8" }), beats: [] },
  { lines: ["1.8.3", "1.8.4"], open: () => stage(filePage("mocks", "discovery/loan-applications/mocks/index.md", "/akka:discover loan-applications mock"), { scene: "1.8" }),
    beats: [[L("1.8.3", 0.2), () => topH("Review History")], [L("1.8.3", 1.2), () => zoom(hd("Review History"), 1.3)]] },

  { lines: ["2.1.1"], open: () => chapterCard("2.1", "Decide", "Where the sources disagree, the owner decides."), beats: [] },
  { lines: ["2.1.2", "2.1.3", "2.1.4", "2.1.5", "2.1.6", "2.1.7"], open: async () => { await idea("2.1"); await topOf(tid("idea-facet-decisions")); await sleep(1500); },
    beats: [[L("2.1.2", 0.3), () => zoom(rowId("decision-row", "D-1"), 1.4)], [L("2.1.2", 2.0), () => spot(rowId("decision-row", "D-1"), 3)],
      [L("2.1.4"), () => spot(rowId("decision-row", "D-2"), 3)], [L("2.1.5"), () => spot(rowId("decision-row", "D-3"), 3)],
      [L("2.1.6"), async () => { await unspot(); await unzoom(); }], [L("2.1.6", 1.8), () => spot(tid("topic-decisions"), 4)], [L("2.1.7"), () => unspot()]] },
  { lines: ["2.2.1", "2.2.2", "2.2.3", "2.2.4", "2.2.5"], open: async () => { await idea("2.2"); await topOf(tid("idea-facet-decisions")); await sleep(1500); },
    beats: [[L("2.2.2"), () => zoom(rowId("decision-row", "D-3"), 1.4)], [L("2.2.2", 1.8), () => spot(rowId("decision-row", "D-3"), 3)],
      [L("2.2.3"), async () => { await unspot(); await reveal(rowId("decision-row", "D-7")); }], [L("2.2.3", 1.2), () => zoom(rowId("decision-row", "D-7"), 1.4)],
      [L("2.2.3", 3.0), () => spot(rowId("decision-row", "D-7"), 3)], [L("2.2.4"), async () => { await unspot(); await unzoom(); }]] },

  { lines: ["3.1.1"], open: () => chapterCard("3.1", "Specify", "State what the rebuild must do."), beats: [] },
  { lines: ["3.1.2", "3.1.3", "3.1.4", "3.1.5"], open: async () => { await change("3.1", "&tab=spec", "[data-testid='spec-stories']"); await topOf(tid("spec-stories")); await sleep(1500); },
    beats: [[L("3.1.2", 0.3), () => zoom(tid("spec-stories"), 1.4)], [L("3.1.2", 2.0), () => spot(tid("spec-stories"), 4)],
      [L("3.1.3"), async () => { await unspot(); await unzoom(); await reveal(rowId("grid-row", "FR-008")); }],
      [L("3.1.3", 1.4), () => zoom(rowId("grid-row", "FR-008"), 1.4)], [L("3.1.3", 3.2), () => spot(rowId("grid-row", "FR-008"), 3)],
      [L("3.1.5"), async () => { await unspot(); await unzoom(); await topOf(tid("spec-criteria")); }], [L("3.1.5", 1.6), () => spot(tid("spec-criteria"), 4)]] },
  { lines: ["3.2.1", "3.2.2"], open: () => stage(projectFile("discovery/loan-applications/mocks/loan-officer-answer.html"), { scene: "3.2" }), beats: [] },
  { lines: ["3.2.3"], open: async () => { await change("3.2", "&tab=spec", "[data-testid='spec-requirements']"); await reveal(rowId("grid-row", "FR-003")); await sleep(1500); },
    beats: [[L("3.2.3", 0.2), () => zoom(rowId("grid-row", "FR-003"), 1.4)], [L("3.2.3", 1.9), () => spot(rowId("grid-row", "FR-003"), 3)]] },
  { lines: ["3.3.1", "3.3.2", "3.3.3", "3.3.4", "3.3.5", "3.3.6"], open: async () => { await change("3.3", "&tab=spec", "[data-testid='spec-requirements']"); await reveal(rowId("grid-row", "FR-007")); await sleep(1500); },
    beats: [[L("3.3.2", 0.5), () => spot(rowId("grid-row", "FR-007"), 3)],
      [L("3.3.5"), async () => { await unspot(); await reveal(rowId("grid-row", "FR-036")); }], [L("3.3.6"), () => zoom(rowId("grid-row", "FR-036"), 1.4)],
      [L("3.3.6", 1.8), () => spot(rowId("grid-row", "FR-036"), 3)], [L("3.3.6", 5.0), () => spot(rowId("grid-row", "FR-037"), 3)]] },
  { lines: ["3.4.1", "3.4.2", "3.4.3", "3.4.4", "3.4.5"], open: () => exitPanel("3.4"),
    beats: [[L("3.4.2", 0.5), () => spot(rowWith("grid-row", "FUNC-TESTS-PASS").or(main().locator("tr").filter({ hasText: "FUNC-TESTS-PASS" })), 3)],
      [L("3.4.3"), () => spot(colHead("How it is checked"), 6)],
      [L("3.4.4"), async () => { await unspot(); await topOf(main().getByText("Before review", { exact: true })); }]] },

  { lines: ["4.1.1"], open: () => chapterCard("4.1", "Plan", "Choose how to build it on Akka."), beats: [] },
  { lines: ["4.1.2", "4.1.3", "4.1.4"], open: () => stage(filePage("plan-arch", "specs/001-loan-applications/plan.md", "/akka:plan"), { scene: "4.1" }),
    beats: [[L("4.1.2", 0.2), () => topH("Component Architecture")], [L("4.1.2", 1.2), () => zoom(hd("Component Architecture"), 1.2)],
      [L("4.1.4"), async () => { await unzoom(); await reveal(trWith("D-14")); }], [L("4.1.4", 1.4), () => zoom(trWith("D-14"), 1.4)]] },
  { lines: ["4.2.1", "4.2.2"], open: async () => { await change("4.2"); await tid("expand-all").first().click({ force: true }); await sleep(2500); await topOf(tid("change-tabs")); await sleep(1200); },
    beats: [[L("4.2.1", 0.5), () => spot(tid("phases"), 4)], [L("4.2.2"), async () => { await unspot(); await zoom(tid("task-row").first(), 1.5, false); }],
      [L("4.2.2", 1.8), () => spot(tid("qualifier-chip").first(), 6)]] },
  { lines: ["4.2.3"], open: () => stage(filePage("models", ".akka/models.md", "/akka:plan"), { scene: "4.2" }),
    beats: [[L("4.2.3", 0.2), () => topH("Purposes")], [L("4.2.3", 1.2), () => zoom(cf.locator("article table").first(), 1.3)]] },
  { lines: ["4.2.4"], open: async () => { await change("4.2", "&view=schedule", "[data-testid='schedule-board']"); await topOf(tid("change-tabs")); await sleep(1200); },
    beats: [[L("4.2.4", 0.3), () => spot(tid("schedule-board"), 4)]] },
  { lines: ["4.3.1", "4.3.2", "4.3.3", "4.3.4"], open: async () => { await stage(filePage("plan-decisions", "specs/001-loan-applications/plan.md", "/akka:plan"), { scene: "4.3" }); await topH("Decisions Log"); },
    beats: [[L("4.3.1", 0.5), () => reveal(trWith("D-12"))], [L("4.3.2"), () => zoom(trWith("D-12"), 1.4)],
      [L("4.3.3"), async () => { await unzoom(); await reveal(trWith("D-13")); }], [L("4.3.3", 1.4), () => zoom(trWith("D-13"), 1.4)],
      [L("4.3.4"), async () => { await unzoom(); }]] },

  { lines: ["5.1.1"], open: () => chapterCard("5.1", "Build", "Build the first release."), beats: [] },
  { lines: ["5.1.2", "5.1.3", "5.1.4", "5.1.5"], open: async () => { await change("5.1"); await tid("expand-all").first().click({ force: true }); await sleep(2500); await topOf(tid("change-tabs")); await sleep(1200); },
    beats: [[L("5.1.2", 0.5), () => spot(tid("phases"), 4)], [L("5.1.3"), async () => { await unspot(); await topOf(tid("change-cards")); }],
      [L("5.1.3", 1.4), () => spot(tid("card-tasks"), 6)], [L("5.1.4"), async () => { await unspot(); await topOf(tid("change-tabs")); }],
      [L("5.1.4", 1.4), () => zoom(tid("task-row").first(), 1.5, false)], [L("5.1.5"), async () => { await unzoom(); }]] },
  { lines: ["5.2.1", "5.2.2"], open: async () => { await change("5.2"); await topOf(tid("change-cards")); await sleep(1000); },
    beats: [[L("5.2.1", 0.3), () => zoom(tid("change-cards"), 1.4)], [L("5.2.1", 2.0), () => spot(tid("card-tasks"), 6)],
      [L("5.2.1", 4.0), () => spot(tid("card-traced"), 6)], [L("5.2.1", 6.0), () => spot(tid("card-exit"), 6)], [L("5.2.2"), () => spot(tid("card-traced"), 6)]] },
  { lines: ["5.3.1", "5.3.2", "5.3.3", "5.3.4"], open: async () => { await design("5.3"); await topOf(tid("design-tests").or(tid("anchor-tests"))); await sleep(1500); },
    beats: [[L("5.3.2", 0.3), () => spot(tid("page-cards"), 4)], [L("5.3.4"), () => unspot()]] },
  { lines: ["5.4.1", "5.4.2", "5.4.3"], open: async () => { await design("5.4"); await topOf(tid("design-diagrams")); await sleep(1500); },
    beats: [[L("5.4.3", 0.3), () => spot(tid("diagram-gallery"), 4)]] },
  { lines: ["5.5.1", "5.5.2"], open: async () => { await design("5.5"); await topOf(tid("design-vocabulary").or(tid("anchor-vocabulary"))); await sleep(1500); },
    beats: [[L("5.5.1", 0.5), () => zoom(main().getByText("Loan application", { exact: true }).last(), 1.4)]] },
  { lines: ["5.6.1", "5.6.2", "5.6.3"], open: async () => { await design("5.6"); await topOf(tid("design-diagrams")); await sleep(1500); },
    beats: [[L("5.6.1", 0.3), () => zoom(tid("diagram-tile").filter({ has: cf.getByText("States of a hand-over", { exact: true }) }), 1.6)], [L("5.6.1", 2.0), () => spot(tid("diagram-tile").filter({ has: cf.getByText("States of a hand-over", { exact: true }) }), 4)]] },

  { lines: ["6.1.1"], open: () => chapterCard("6.1", "Test", "Hold the rebuild to the original."), beats: [] },
  { lines: ["6.1.2", "6.1.3", "6.1.4", "6.1.5"], open: () => stage(resultsPage, { scene: "6.1" }),
    beats: [[L("6.1.3"), () => rowsOn(RESULTS.filter((r) => r.agree).map((r) => r.i))], [L("6.1.4"), () => rowsOn(RESULTS.filter((r) => !r.agree).map((r) => r.i))],
      [L("6.1.5"), () => rowsOn([0, 1])], [L("6.1.5", 1.0), () => zoom(cf.locator("#c0"), 1.4)]] },
  { lines: ["6.2.1", "6.2.2", "6.2.3"], open: () => stage(resultsPage, { scene: "6.2" }),
    beats: [[L("6.2.1", 0.3), () => rowsOn(RESULTS.filter((r) => !r.agree).slice(0, 5).map((r) => r.i))],
      [L("6.2.2"), () => rowsOn(RESULTS.filter((r) => !r.agree).slice(5).map((r) => r.i))],
      [L("6.2.2", 0.3), () => reveal(cf.locator(`#c${RESULTS.filter((r) => !r.agree).at(-1).i}`))],
      [L("6.2.2", 1.4), () => zoom(cf.locator(`#c${RESULTS.filter((r) => !r.agree).at(-1).i}`), 1.4)], [L("6.2.3"), async () => { await unzoom(); await rowsOn(RESULTS.filter((r) => !r.agree).map((r) => r.i)); }]] },
  { lines: ["6.3.1", "6.3.2", "6.3.3"], open: () => stage(resultsPage, { scene: "6.3" }),
    beats: [[L("6.3.3"), () => zoom(cf.locator("#c8"), 1.3)], [L("6.3.3", 1.8), () => spot(cf.locator("#res td.x").first(), 4)]] },

  { lines: ["7.1.1"], open: () => chapterCard("7.1", "Release", "Check the definition of done, then release."), beats: [] },
  { lines: ["7.1.2", "7.1.3", "7.1.4"], open: () => stage(projectFile("docs/story/index.html"), { scene: "7.1" }),
    beats: [[L("7.1.3", 1.0), () => ev(() => window.scrollBy({ top: 700, behavior: "smooth" }))], [L("7.1.4"), () => ev(() => window.scrollBy({ top: 900, behavior: "smooth" }))]] },
  { lines: ["7.2.1", "7.2.2", "7.2.3", "7.2.4", "7.2.5"], open: () => exitPanel("7.2"),
    beats: [[L("7.2.2", 0.5), () => spot(main().locator("tr").filter({ hasText: "PROJ-ADR-RECORDED" }).or(rowWith("grid-row", "PROJ-ADR-RECORDED")), 3)],
      [L("7.2.5"), async () => { await unspot(); await topOf(colHead("State")); }], [L("7.2.5", 1.4), () => spot(colHead("State"), 6)]] },
  { lines: ["7.3.1", "7.3.2", "7.3.3"], open: () => stage(filePage("adr-0001", "docs/adr/0001-written-lending-policy-governs.md", "/akka:conform"), { scene: "7.3" }),
    beats: [[L("7.3.2", 0.3), () => zoom(cf.locator("article h1").first(), 1.3)], [L("7.3.2", 3.5), async () => { await unzoom(); await scrollBy(500); }]] },
  { lines: ["7.4.1", "7.4.2", "7.4.3"], open: async () => { await exitPanel("7.4"); await topOf(main().getByText("Before review", { exact: true })); await sleep(1500); },
    beats: [[L("7.4.2", 0.5), () => spot(main().locator("tr").filter({ hasText: "SEC-AUTHZ-ENFORCED" }).or(rowWith("grid-row", "SEC-AUTHZ-ENFORCED")), 3)],
      [L("7.4.2", 4.0), () => spot(main().locator("tr").filter({ hasText: "DATA-ENTITY-INVARIANTS" }).or(rowWith("grid-row", "DATA-ENTITY-INVARIANTS")), 3)], [L("7.4.3"), () => unspot()]] },
  { lines: ["7.4.4"], open: () => change("7.4"),
    beats: [[L("7.4.4", 0.2), () => zoom(tid("timeline"), 1.4)], [L("7.4.4", 2.0), () => spot(tid("timeline"), 6)]] },

  { lines: ["8.1.1"], open: () => chapterCard("8.1", "Run beside the original", "The rebuild runs beside Fineract."), beats: [] },
  { lines: ["8.1.2", "8.1.3", "8.1.4"], open: async () => { await design("8.1"); await topOf(tid("design-story")); await sleep(1500); },
    beats: [[L("8.1.2", 0.3), () => spot(tid("story-gallery"), 4)], [L("8.1.4"), () => unspot()]] },
  { lines: ["8.2.1", "8.2.2", "8.2.3"], open: async () => { await change("8.2"); await tid("expand-all").first().click({ force: true }); await sleep(2500); await topOf(tid("task-mark-done")); await sleep(1500); },
    beats: [[L("8.2.1", 0.5), () => spot(tid("task-row").filter({ has: tid("task-mark-done") }).first(), 3)], [L("8.2.2"), async () => { await unspot(); await topOf(tid("change-detail")); }],
      [L("8.2.2", 1.4), () => spot(tid("change-row"), 4)]] },

  { lines: ["9.1.1", "9.1.2", "9.1.3"], open: () => stage(card("close", "Akka Specify", "From one paragraph to a rebuild beside the original."), { scene: "9.1" }), beats: [] },
];

// Shot windows: a shot starts half way through the pause before its first line, or at its scene's start, and ends
// half way through the pause after its last line, or at its scene's end.
const sceneStart = (id) => { const i = SCENES.findIndex((s) => s.id === id); return i ? SCENES[i - 1].end : 0; };
const covered = new Set(SHOTS.flatMap((s) => s.lines));
const uncovered = LINES.filter((l) => !covered.has(l.id)).map((l) => l.id);
if (uncovered.length) throw new Error(`lines without a shot: ${uncovered.join(", ")}`);
for (const s of SHOTS) {
  const first = line(s.lines[0]), last = line(s.lines.at(-1));
  s.scene = first.scene;
  const prev = LINES[LINES.indexOf(first) - 1], next = LINES[LINES.indexOf(last) + 1];
  s.from = prev?.scene === s.scene ? (prev.end + first.start) / 2 : sceneStart(s.scene);
  s.to = next?.scene === s.scene ? (last.end + next.start) / 2 : SCENES.find((x) => x.id === s.scene).end;
}
const SEGS = join(BUILD, VOICED ? "segments-voiced" : "segments");
mkdirSync(SEGS, { recursive: true });
const segOf = (k) => join(SEGS, `${String(k).padStart(3, "0")}-${SHOTS[k].scene}.mp4`);

// ---------------------------------------------------------------- recording
const failures = [];
if (!ASSEMBLE) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, colorScheme: "dark", deviceScaleFactor: 1.2 });
  await ctx.addInitScript(OVERLAY);
  await ctx.addInitScript(HELPERS);
  await route(ctx);
  p = await ctx.newPage();
  const frames = [];
  const FRAMES = join(BUILD, "frames");
  rmSync(FRAMES, { recursive: true, force: true }); mkdirSync(FRAMES, { recursive: true });
  const cdp = await ctx.newCDPSession(p);
  cdp.on("Page.screencastFrame", (f) => {
    const file = join(FRAMES, `${String(frames.length).padStart(6, "0")}.jpg`);
    frames.push({ file, t: f.metadata.timestamp * 1000 });
    writeFile(file, Buffer.from(f.data, "base64"), () => {});
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });

  for (const [k, s] of SHOTS.entries()) {
    if (ONLY && !ONLY.split(",").some((o) => s.scene === o || s.scene.startsWith(o + "."))) continue;
    try {
      await s.open();
      await top((list) => window.__panel.render(list), panelAt(s.from));
      await top(() => { window.__demo.install(); window.__demo.fade(true); window.__demo.hideCaption(); });
      await sleep(400);
      const t0 = Date.now();
      const dur = (s.to - s.from) * 1000;
      const at = (sec) => t0 + (sec - s.from) * 1000;
      await top(() => window.__demo.fade(false));
      const events = [
        ...s.lines.map((id) => ({ t: at(line(id).start), run: () => top(([a, b]) => window.__demo.caption(a, b), [line(id).chapter, line(id).text]) })),
        ...s.beats.map(([b, run]) => ({ t: at(timeOf(b)), run })),
        ...PANEL_EVENTS.filter((e) => e > s.from && e < s.to).map((e) => ({ t: at(e), run: () => top((list) => window.__panel.render(list), panelAt(e)) })),
      ].sort((a, b) => a.t - b.t);
      for (const e of events) {
        await sleep(Math.max(0, e.t - Date.now()));
        try { await e.run(); } catch (err) { failures.push(`${s.scene}: ${String(err.message).split("\n")[0]}`); }
      }
      await sleep(Math.max(0, t0 + dur - 380 - Date.now()));
      await top(() => { window.__demo.hideCaption(); window.__demo.fade(true); });
      await sleep(Math.max(0, t0 + dur + 60 - Date.now()));
      await unspot();
      // Each shot is encoded from its frames as soon as it is recorded.
      const a = t0, b = t0 + dur;
      let i = frames.findLastIndex((f) => f.t <= a); if (i < 0) i = 0;
      const list = ["ffconcat version 1.0"];
      for (let j = i; j < frames.length && frames[j].t < b; j++) {
        const from = Math.max(frames[j].t, a), to = Math.min(frames[j + 1]?.t ?? b, b);
        if (to > from) list.push(`file '${frames[j].file.replace(/\\/g, "/")}'`, `duration ${((to - from) / 1000).toFixed(4)}`);
      }
      list.push(list.at(-2));
      await sleep(300);
      const lf = join(SEGS, "shot.ffconcat");
      writeFileSync(lf, list.join("\n"));
      ff(["-f", "concat", "-safe", "0", "-i", lf, "-vf", `fps=${FPS},scale=1920:1080:flags=lanczos,format=yuv420p`,
        "-t", (dur / 1000).toFixed(3), "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-tune", "film", segOf(k)]);
      console.log(`shot ${k} (${s.scene}) ${(dur / 1000).toFixed(1)} s`);
    } catch (err) {
      failures.push(`${s.scene}: ${String(err.message).split("\n")[0]}`);
      console.warn("shot failed:", s.scene, String(err.message).split("\n")[0]);
    }
  }
  await ctx.close(); await browser.close();
  rmSync(FRAMES, { recursive: true, force: true });
}

// ---------------------------------------------------------------- assembly
const missing = SHOTS.map((_, k) => segOf(k)).filter((f) => !existsSync(f));
if (missing.length) console.log("segments not yet recorded:", missing.length);
else {
  const all = join(SEGS, "all.ffconcat");
  writeFileSync(all, ["ffconcat version 1.0", ...SHOTS.map((_, k) => `file '${segOf(k).replace(/\\/g, "/")}'`)].join("\n"));
  const picture = VOICED ? join(BUILD, "voiced-picture.mp4") : join(FILM, `${NAME}.mp4`);
  ff(["-f", "concat", "-safe", "0", "-i", all, "-c", "copy", "-movflags", "+faststart", picture]);
  if (VOICED) {
    // Each clip at its line's start, mixed with no bed, then one fixed gain to -16.5 LUFS measured on the mix, with a
    // peak limiter 2.3 dB under full scale so the true peak stays under -1.8 dBTP.
    const voice = join(BUILD, "voice.wav");
    const delays = LINES.map((l, i) => `[${i}:a]adelay=${Math.round(l.start * 1000)}:all=1[a${i}]`).join(";");
    ff([...LINES.flatMap((l) => ["-i", CLIPS[l.id].file]), "-filter_complex",
      `${delays};${LINES.map((_, i) => `[a${i}]`).join("")}amix=inputs=${LINES.length}:normalize=0:dropout_transition=0,apad[v]`,
      "-map", "[v]", "-t", clock.toFixed(3), "-ar", "48000", "-c:a", "pcm_s24le", voice]);
    const probe = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", voice, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).stderr;
    const measured = +/I:\s+(-?[\d.]+) LUFS/.exec(probe.slice(probe.lastIndexOf("Integrated loudness")))[1];
    // The limited stereo AAC measures about 1 LU under the mono mix, so the gain aims 1 LU higher to land near -16.5.
    const gain = (-15.5 - measured).toFixed(2);
    console.log(`voice ${measured} LUFS, gain ${gain} dB`);
    ff(["-i", picture, "-i", voice, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
      "-af", `volume=${gain}dB,alimiter=limit=0.767:level=false:attack=5:release=50,aresample=48000`,
      "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-shortest", "-movflags", "+faststart", join(FILM, `${NAME}.mp4`)]);
  }
  const stamp = (t) => { const ms = Math.round(t * 1000); const z = (n, w = 2) => String(n).padStart(w, "0");
    return `${z(Math.floor(ms / 3600000))}:${z(Math.floor(ms / 60000) % 60)}:${z(Math.floor(ms / 1000) % 60)},${z(ms % 1000, 3)}`; };
  writeFileSync(join(FILM, `${NAME}.srt`), LINES.map((l, i) => `${i + 1}\n${stamp(l.start)} --> ${stamp(l.end)}\n${l.text}\n`).join("\n"));
  const chapters = [...new Set(SCENES.map((s) => s.chapter))].map((c) => { const ss = SCENES.filter((s) => s.chapter === c); return `${c}: ${(ss.at(-1).end - sceneStart(ss[0].id)).toFixed(0)} s`; });
  console.log(`film: ${clock.toFixed(1)} s, ${SCENES.length} scenes, ${LINES.length} lines, ${SHOTS.length} shots\n${chapters.join("\n")}`);
}
if (failures.length) console.log("\nfailed steps:\n" + failures.join("\n"));
