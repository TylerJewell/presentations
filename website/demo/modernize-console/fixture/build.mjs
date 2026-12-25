// Builds the demo fixture that gives the Loan Applications system an Ideas record, from the real factory run kept in
// ../../modernize-walkthrough/capture/runs: each command's times, models, tokens, cost and transcript, and the
// project's own commits. The console's demo mode reads every JSON file in its fixtures folder, and this file's name
// sorts first, so its answers win where another fixture answers the same read.
//   node website/demo/modernize-console/fixture/build.mjs [--stage=before|started|full] [--to=<fixtures folder>]
// Stages follow the film's story: "before" lists the systems without Loan Applications (scene 1), "started" makes it
// the active system with no ideas yet (scene 2), and "full" adds the idea with its record (every later scene).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
const WALK = join(DIR, "..", "..", "modernize-walkthrough");
const RUNS = join(WALK, "capture", "runs");
const PROJECT = join(WALK, "project");
const arg = (name, dflt) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? dflt;
const STAGE = arg("stage", "full");
const TO = arg("to", "C:/Users/tyler/kc-film-capture/apps/local-console/src/core/demo/fixtures");
const OUT = join(TO, "companion-film-loan-applications-ideas.json");

const SYSTEM = "loan-applications";
const IDEA = "001-loan-applications";
const BASE = `/specify/${SYSTEM}/ideas`;
const OWNER = { login: "Alex Morgan", source: "git" };
// The lane, the spending limit and the idea's words are the film owner's in scene 2; the real run predates the Ideas
// page. The words name the materials the real discovery was given: the source, the test copy, the database and the policy.
const LANE = "internal", LIMIT_USD = 150;
const WORDS = "Analyze our existing loan application system and help me design and implement a duplicate system on Akka. Its source code is in legacy/fineract. A test copy runs at http://127.0.0.1:8081/fineract-provider/api/v1. A read-only copy of its database is at FINERACT_DB_URL. Our lending policy is in materials/lending-policy.md.";

const fixture = (name) => JSON.parse(readFileSync(join(TO, name), "utf8")).answers;
const read = (answers, path) => answers.find((a) => a.path === path)?.body;
const answers = [];
const answer = (path, body) => answers.push({ method: "GET", api: "companion", path, status: 200, body });

const systems = read(fixture("companion-systems.json"), "/systems");
const projects = read(fixture("companion-projects.json"), "/projects");
if (STAGE === "before") {
  answer("/systems", systems.filter((s) => s.id !== SYSTEM));
  answer("/projects", projects.filter((p) => p.id !== SYSTEM));
} else {
  answer("/systems/active", { system: systems.find((s) => s.id === SYSTEM) });
}

const iso = (t) => new Date(t).toISOString().replace(/\.\d+Z$/, "Z");
const commits = execFileSync("git", ["-C", PROJECT, "log", "--reverse", "--format=%h %cI"], { encoding: "utf8" })
  .trim().split("\n").map((l) => ({ hash: l.slice(0, 7), at: Date.parse(l.slice(8)) }));
const commitAt = (t) => commits.filter((c) => c.at <= t).at(-1)?.hash ?? "";
const changed = (a, b) => (a && b && a !== b
  ? execFileSync("git", ["-C", PROJECT, "diff", "--name-only", a, b], { encoding: "utf8" }).trim().split("\n").filter(Boolean)
  : []);

const tidy = (s) => String(s ?? "").replaceAll(PROJECT, ".").replaceAll(PROJECT.replaceAll("\\", "/"), ".")
  .replace(/C:[\\/]+Users[\\/]+tyler[\\/]+[^\s"']*modernize-walkthrough[\\/]+/g, "").replace(/\r/g, "");
const textOf = (c) => (typeof c === "string" ? c : (c ?? []).map((x) => x.text ?? "").join("\n"));
const toolArg = (input) => tidy(input.file_path ?? input.command ?? input.pattern ?? input.path ?? input.description ?? JSON.stringify(input)).slice(0, 160);

// One recorded command, read from its stream: the turns a person reads and the usage of every model call.
function session(step) {
  const lines = readFileSync(join(RUNS, step, "stream.jsonl"), "utf8").split("\n");
  const first = readFileSync(join(RUNS, step, "first-message.txt"), "utf8").trim();
  const events = [], calls = new Map(), costs = [];
  let at = null, tools = 0;
  const pending = new Map();
  for (const line of lines) {
    let o; try { o = JSON.parse(line); } catch { continue; }
    if (o.timestamp) at = Date.parse(o.timestamp);
    if (o.type === "result") { costs.push({ at, cost: o.total_cost_usd, usage: o.modelUsage }); continue; }
    const top = !o.parent_tool_use_id;
    if (o.type === "assistant") {
      const m = o.message;
      if (m.usage && m.id) calls.set(m.id, { at, model: m.model, u: m.usage });
      for (const b of m.content ?? []) {
        if (b.type === "tool_use") { tools++; if (top) { const e = { at, kind: "tool", tool: { name: b.name.replace(/^mcp__(plugin_akka_)?akka__/, ""), arg: toolArg(b.input ?? {}), summary: "", result: "" } }; pending.set(b.id, e); events.push(e); } }
        else if (b.type === "text" && top && b.text.trim()) events.push({ at, kind: "model", model: m.model, text: tidy(b.text.trim()) });
      }
    } else if (o.type === "user" && top) {
      const c = o.message.content;
      if (typeof c === "string") { if (!c.startsWith("## User Input")) events.push({ at, kind: "person", text: tidy(c.trim()) }); continue; }
      for (const b of c) {
        if (b.type === "tool_result") { const e = pending.get(b.tool_use_id); if (e) { const r = tidy(textOf(b.content)).trim(); e.tool.result = r.slice(0, 1200); e.tool.summary = (r.split("\n").find((l) => l.trim()) ?? "done").trim().slice(0, 90); } }
        else if (b.type === "text" && b.text.trim() && !b.text.startsWith("## User Input") && !b.text.startsWith("<")) events.push({ at, kind: "person", text: tidy(b.text.trim()) });
      }
    }
  }
  const start = events[0]?.at ?? at;
  events.unshift({ at: start, kind: "person", text: first });
  return { step, first, events, calls: [...calls.values()], costs, tools, end: at };
}

// A run of the record: the part of a session between two instants, with the usage of the model calls made in it.
function run(s, { from = -Infinity, to = Infinity, costUsd, outputs = [], tasks = [] } = {}) {
  const events = s.events.filter((e) => e.at > from && e.at <= to);
  const calls = s.calls.filter((c) => c.at > from && c.at <= to);
  const startedAt = events[0].at, endedAt = Math.max(events.at(-1).at, calls.at(-1)?.at ?? 0);
  const id = `r-${iso(startedAt).slice(0, 16).replace(/[-:]/g, "").replace("T", "-")}-${createHash("sha1").update(s.step + from).digest("hex").slice(0, 4)}`;
  const byModel = new Map();
  for (const c of calls) {
    const m = byModel.get(c.model) ?? { model: c.model, requests: 0, inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0 };
    m.requests++; m.inputTokens += c.u.input_tokens ?? 0; m.outputTokens += c.u.output_tokens ?? 0;
    m.cacheReadTokens += c.u.cache_read_input_tokens ?? 0; m.cacheWriteTokens += c.u.cache_creation_input_tokens ?? 0;
    byModel.set(c.model, m);
  }
  const [command, ...rest] = s.first.split(/\s+/);
  const a = commitAt(startedAt), b = commitAt(endedAt + 90_000);
  const paths = changed(a, b);
  const person = events.filter((e) => e.kind === "person");
  const turns = events.map((e, n) => ({ n, kind: e.kind, at: iso(e.at), ...(e.kind === "person" ? { who: OWNER.login, text: e.text } : e.kind === "model" ? { model: e.model, text: e.text } : { tool: e.tool }) }));
  return {
    turns,
    run: {
      id, command, args: rest.join(" ").slice(0, 200), startedAt: iso(startedAt), endedAt: iso(endedAt), outcome: "ok", error: null,
      by: { ...OWNER, gatewayCaller: null }, where: "laptop", harness: "claude-code",
      commitStart: a, commitEnd: b || null, filesChanged: { count: paths.length, paths: paths.slice(0, 12) },
      outputs: outputs.map((path) => ({ path, commit: b })), tasks,
      usage: { models: [...byModel.values()], requests: calls.length, toolCalls: events.filter((e) => e.kind === "tool").length, costUsd: Math.round(costUsd * 100) / 100, source: "gateway-window" },
      exchanges: [], transcript: { path: `transcripts/${id}.jsonl`, kept: "full", until: null }
    },
    answersGiven: person.length - 1
  };
}

const S = Object.fromEntries(["setup", "discover", "discover-system", "specify", "clarify", "plan", "tasks", "implement", "implement-live", "build", "inspect", "docs", "conform", "ship"].map((k) => [k, session(k)]));
const total = (k) => S[k].costs.at(-1).cost;
const T = "discovery/loan-applications", SP = "specs/001-loan-applications";
// Conform ran its checks twice in one session: the first full verdict, then the fixes and the checks again.
const firstVerdict = Date.parse("2026-11-16T16:58:00Z");
const costAtFirstVerdict = S.conform.costs.filter((c) => c.at <= firstVerdict).at(-1).cost;

const visits = [
  { station: "discover", runs: [run(S.setup, { costUsd: total("setup") }), run(S.discover, { costUsd: total("discover"), outputs: [`${T}/topic.md`] }), run(S["discover-system"], { costUsd: total("discover-system"), outputs: [`${T}/system-map.md`, `${T}/behaviour.md`, `${T}/understanding.md`] })],
    events: (end) => [{ at: end, by: OWNER, kind: "confirmed", what: "understanding" }, ...["D-1", "D-2", "D-3", "D-4", "D-5", "D-6"].map((what) => ({ at: end, by: OWNER, kind: "decision", what, owner: OWNER.login }))] },
  { station: "specify", runs: [run(S.specify, { costUsd: total("specify"), outputs: [`${SP}/spec.md`] })], events: (end) => [{ at: end, by: OWNER, kind: "approved", what: "spec" }] },
  { station: "clarify", runs: [run(S.clarify, { costUsd: total("clarify"), outputs: [`${SP}/spec.md`] })] },
  { station: "plan", runs: [run(S.plan, { costUsd: total("plan"), outputs: [`${SP}/plan.md`] })] },
  { station: "tasks", runs: [run(S.tasks, { costUsd: total("tasks"), outputs: [`${SP}/tasks.md`] })] },
  { station: "implement", runs: [run(S.implement, { costUsd: total("implement"), outputs: [`${SP}/tasks.md`] }), run(S["implement-live"], { costUsd: total("implement-live") }), run(S.build, { costUsd: total("build") }), run(S.inspect, { costUsd: total("inspect") }), run(S.docs, { costUsd: total("docs"), outputs: ["docs/index.html", "docs/story/index.html"] })] },
  { station: "conform", runs: [run(S.conform, { to: firstVerdict, costUsd: costAtFirstVerdict })], exit: { verdict: "NOT_READY", met: 18, waiting: 9, notRun: 0, failed: 4 } },
  { station: "conform", runs: [run(S.conform, { from: firstVerdict, costUsd: total("conform") - costAtFirstVerdict, outputs: ["docs/adr/README.md"] })], exit: { verdict: "NOT_READY", met: 28, waiting: 3, notRun: 0, failed: 0 } },
  { station: "ship", runs: [run(S.ship, { costUsd: total("ship") })], exit: { verdict: "NOT_READY", met: 29, waiting: 2, notRun: 0, failed: 0 },
    events: (end) => [{ at: end, by: OWNER, kind: "handed-over", what: "deploy steps", to: "engineering" }] }
];

const cards = visits.map((v, i) => {
  const startedAt = v.runs[0].run.startedAt, endedAt = v.runs.at(-1).run.endedAt;
  return { seq: i + 1, station: v.station, superseded: false, stale: false, reconstructed: false, startedAt, endedAt,
    receipt: { schema: "akka.receipt/v1", idea: IDEA, station: v.station, seq: i + 1, reconstructed: false, runs: v.runs.map((r) => r.run),
      exitConditions: v.exit ? { manifest: ".akka/exit-condition-results.json", target: "release", ...v.exit } : null },
    events: v.events?.(endedAt) ?? [] };
});
const allRuns = visits.flatMap((v) => v.runs);
const sum = (f) => allRuns.reduce((n, r) => n + f(r.run), 0);
const costUsd = Math.round(sum((r) => r.usage.costUsd) * 100) / 100;
const record = {
  idea: IDEA, startedAt: cards[0].startedAt, days: 1, costUsd,
  totals: {
    runs: allRuns.length,
    tokens: sum((r) => r.usage.models.reduce((n, m) => n + m.inputTokens + m.outputTokens + m.cacheReadTokens + m.cacheWriteTokens, 0)),
    requests: sum((r) => r.usage.requests), toolCalls: sum((r) => r.usage.toolCalls),
    filesChanged: changed(commits[0].hash, commits.at(-1).hash).length,
    runSeconds: Math.round(sum((r) => (Date.parse(r.endedAt) - Date.parse(r.startedAt)) / 1000))
  },
  cards
};

const last = (station) => cards.filter((c) => c.station === station).at(-1);
const STATIONS = ["discover", "specify", "clarify", "plan", "tasks", "implement", "review", "conform", "ship"];
const status = (s) => (s === "review" ? "skipped" : s === "ship" ? "now" : "done");
const summary = {
  id: IDEA, title: "Loan applications", derived: false, project: { kind: "extends" }, owner: OWNER,
  topic: "loan-applications", spec: IDEA, lane: LANE, limitUsd: LIMIT_USD, advance: "step", costUsd, days: 1,
  createdAt: cards[0].startedAt, at: "ship", method: null,
  stations: STATIONS.map((s) => ({ station: s, status: status(s), endedAt: s === "ship" ? null : last(s)?.endedAt ?? null })),
  state: "with", shippedAs: null, withWho: "engineering", now: "Engineering declares the deploy steps", waitsOnYou: 0,
  paused: null, dropped: null, followUpOf: null, splitFrom: null
};
const COMMAND = { discover: "/akka:discover", specify: "/akka:specify", clarify: "/akka:clarify", plan: "/akka:plan", tasks: "/akka:tasks", implement: "/akka:implement", review: "/akka:review", conform: "/akka:conform", ship: "/akka:ship" };
const sampleLane = read(fixture("companion-specify-ideas.json"), "/specify/loan-origination/ideas/002-notices-contests-notifications").lane;
const laneDetail = { conform: ["done", "29 of 31 conditions met; 2 need a running service"], platform: ["done", null], commit: ["done", null], "handed-over": ["now", "Engineering declares the deploy steps"] };
const detail = {
  idea: summary, words: WORDS,
  stations: STATIONS.map((s) => {
    const c = last(s), first = cards.find((x) => x.station === s);
    return { station: s, status: status(s), command: COMMAND[s], startedAt: first?.startedAt ?? null, endedAt: s === "ship" ? null : c?.endedAt ?? null,
      outputs: c?.receipt.runs.flatMap((r) => r.outputs) ?? [],
      approval: s === "specify" ? { required: true, state: "approved", at: c.endedAt, by: OWNER } : null,
      waits: [], running: null,
      method: s === "discover" ? { current: null, done: ["Research", "Concepts", "System", "Confirm", "Mock"] } : null,
      progress: s === "implement" ? { done: 35, total: 62 } : null,
      exitConditions: s === "conform" ? c.receipt.exitConditions && { verdict: "NOT_READY", met: 28, waiting: 3, notRun: 0, failed: 0 } : null };
  }),
  next: null, sharedComponents: [],
  lane: { lane: LANE, name: sampleLane.name, steps: sampleLane.steps.map((st) => ({ ...st, status: laneDetail[st.key]?.[0] ?? st.status, detail: laneDetail[st.key]?.[1] ?? st.detail })) }
};

const full = STAGE === "full";
answer(BASE, { viewer: OWNER, ideas: full ? [summary] : [], counts: { inMotion: full ? 1 : 0, needs: 0, running: 0, with: full ? 1 : 0, shipped: 0 } });
if (full) {
  answer(`${BASE}/${IDEA}`, detail);
  answer(`${BASE}/${IDEA}/record`, record);
  const PAGE = 200;
  for (const { run: r, turns } of allRuns) {
    const path = `${BASE}/${IDEA}/runs/${r.id}/transcript`;
    for (let from = 0; from < turns.length; from += PAGE) {
      const body = { run: r.id, total: turns.length, cursor: String(from), nextCursor: from + PAGE < turns.length ? String(from + PAGE) : null, turns: turns.slice(from, from + PAGE), q: null, matches: [] };
      answer(from === 0 ? `${path}?limit=${PAGE}` : `${path}?cursor=${from}&limit=${PAGE}`, body);
    }
  }
}

if (!existsSync(TO)) throw new Error(`no fixtures folder at ${TO}`);
writeFileSync(OUT, JSON.stringify({ recordedAt: new Date().toISOString(), answers }));
console.log(`${STAGE}: ${answers.length} answers -> ${OUT}`);
if (full) {
  console.log(`cost $${costUsd} of $${LIMIT_USD}; ${record.totals.runs} runs; ${(record.totals.tokens / 1e6).toFixed(1)}M tokens; ${record.totals.requests} requests; ${record.totals.toolCalls} tool calls; ${record.totals.filesChanged} files`);
  for (const c of cards) console.log(`  ${c.seq} ${c.station.padEnd(9)} ${c.startedAt.slice(11, 16)}-${c.endedAt.slice(11, 16)} ${c.receipt.runs.map((r) => `${r.command} $${r.usage.costUsd} ${r.usage.requests}req ${r.commitStart}>${r.commitEnd}`).join(" | ")}`);
}
