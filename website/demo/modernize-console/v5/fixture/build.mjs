// Builds the demo fixture that gives the Loan Applications system its idea and the idea's record, for the
// ten-minute film. The real part comes from the factory run kept in ../../../modernize-walkthrough/capture/runs:
// each command's models, tokens, cost and transcript, and the project's own commits. The film's story adds what
// that run did not have, and build marks it: a Review that sends the idea back to Plan, the second visits of
// Plan, Tasks, Implement and Review, and a release on the Deploy to Akka lane. Times are laid out on the film's
// own calendar, so the visits follow each other in order.
//   node website/demo/modernize-console/v5/fixture/build.mjs [--stage=<stage>] [--to=<fixtures folder>]
// The console's demo mode reads every JSON file in its fixtures folder, and this file's name sorts first, so its
// answers win where another fixture answers the same read. Stages follow the film:
//   before    the systems without Loan Applications
//   started   Loan Applications is the active system and has no idea yet
//   discover  the idea has just started and is at Discover
//   specify   at Specify, with the specification waiting for approval
//   clarify   at Clarify, with two questions waiting
//   conform   at Conform after its second run, with a sign-off waiting
//   shipped   the whole record, live on the platform (the default)
//   run:N     the idea after N visits, with the last visit's command still running; run:N:K keeps K turns of its transcript
//   live      Discover at a fraction of its run (--step, --of, --span0, --span1, --turnsPer)
// --design=first gives the Design page the first plan's components, before Review's finding.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { designAnswers } from "./design.mjs";
import { extraAnswers, RELEASE_GATES } from "./extra.mjs";
import { plain, summaryOf } from "./plain.mjs";

const DIR = dirname(fileURLToPath(import.meta.url));
const WALK = join(DIR, "..", "..", "..", "modernize-walkthrough");
const RUNS = join(WALK, "capture", "runs");
const PROJECT = join(WALK, "project");
// A flag given twice takes its last value, so a scene can override the flags of a stage it builds on.
const arg = (name, dflt) => process.argv.findLast((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? dflt;
const STAGE = arg("stage", "shipped");
const TO = arg("to", "C:/Users/tyler/kc-film-v5/apps/local-console/src/core/demo/fixtures");
const OUT = join(TO, "companion-film-loan-applications-ideas.json");

const SYSTEM = "loan-applications";
const IDEA = "001-loan-applications";
const BASE = `/specify/${SYSTEM}/ideas`;
const OWNER = { login: "Alex Morgan", source: "git" };
const LANE = "akka", LIMIT_USD = 200;
const WORDS = "Analyze our existing loan application system, and help me design and build its replacement on Akka.";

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
  let at = null;
  const pending = new Map();
  for (const line of lines) {
    let o; try { o = JSON.parse(line); } catch { continue; }
    if (o.timestamp) at = Date.parse(o.timestamp);
    if (o.type === "result") { costs.push({ at, cost: o.total_cost_usd }); continue; }
    const top = !o.parent_tool_use_id;
    if (o.type === "assistant") {
      const m = o.message;
      if (m.usage && m.id) calls.set(m.id, { at, model: m.model, u: m.usage });
      for (const b of m.content ?? []) {
        if (b.type === "tool_use") { if (top) { const e = { at, kind: "tool", tool: { name: b.name.replace(/^mcp__(plugin_akka_)?akka__/, ""), arg: toolArg(b.input ?? {}), summary: "", result: "" } }; pending.set(b.id, e); events.push(e); } }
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
  return { step, first, events, calls: [...calls.values()], costs, end: at };
}

const turnsOf = (events, shift) => events.filter((e) => !(e.kind === "tool" && e.tool.arg.includes("\**"))).filter((e) => !(e.kind === "tool" && /tool_use_error|^Exit code [1-9]|requires approval|can execute commands|contains multiple operations/.test(e.tool.result ?? ""))).map((e, n) => ({ n, kind: e.kind, at: iso(e.at + shift), ...(e.kind === "person" ? { who: OWNER.login, text: plain(e.text) } : e.kind === "model" ? { model: e.model, text: plain(e.text) } : { tool: { ...e.tool, summary: summaryOf(e.tool.summary) } }) }));
const runId = (startedAt, seed) => `r-${iso(startedAt).slice(0, 16).replace(/[-:]/g, "").replace("T", "-")}-${createHash("sha1").update(seed).digest("hex").slice(0, 4)}`;

// A real run: the part of a session between two instants, with the usage of the model calls made in it. `at` is
// when the film's calendar starts it; its own times move by the same amount.
function run(s, { from = -Infinity, to = Infinity, costUsd, outputs = [], at }) {
  const events = s.events.filter((e) => e.at > from && e.at <= to);
  const calls = s.calls.filter((c) => c.at > from && c.at <= to);
  const realStart = events[0].at, realEnd = Math.max(events.at(-1).at, calls.at(-1)?.at ?? 0);
  const shift = at - realStart, startedAt = at, endedAt = realEnd + shift;
  const id = runId(startedAt, s.step + from);
  const byModel = new Map();
  for (const c of calls) {
    const m = byModel.get(c.model) ?? { model: c.model, requests: 0, inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0 };
    m.requests++; m.inputTokens += c.u.input_tokens ?? 0; m.outputTokens += c.u.output_tokens ?? 0;
    m.cacheReadTokens += c.u.cache_read_input_tokens ?? 0; m.cacheWriteTokens += c.u.cache_creation_input_tokens ?? 0;
    byModel.set(c.model, m);
  }
  const [command, ...rest] = s.first.split(/\s+/);
  const a = commitAt(realStart), b = commitAt(realEnd + 90_000);
  const paths = changed(a, b);
  return {
    turns: turnsOf(events, shift), endedAt,
    run: {
      id, command, args: rest.join(" ").slice(0, 200), startedAt: iso(startedAt), endedAt: iso(endedAt), outcome: "ok", error: null,
      by: { ...OWNER, gatewayCaller: null }, where: "laptop", harness: "claude-code",
      commitStart: a, commitEnd: b || null, filesChanged: { count: paths.length, paths: [...paths].sort((x, y) => Number(y.includes("/src/main/")) - Number(x.includes("/src/main/"))).slice(0, 50) },
      outputs: outputs.map((path) => ({ path, commit: b })), tasks: [],
      usage: { models: [...byModel.values()], requests: calls.length, toolCalls: events.filter((e) => e.kind === "tool").length, costUsd: Math.round(costUsd * 100) / 100, source: "gateway-window" },
      exchanges: [], transcript: { path: `transcripts/${id}.jsonl`, kept: "full", until: null }
    }
  };
}

// A run the story adds: its command, what the model said and did, and a size in proportion to a short real run.
function sim({ command, args = "", at, minutes, costUsd, model, says, reads = [], writes = [], outputs = [], commit, files = [] }) {
  const end = at + minutes * 60_000, id = runId(at, command + args + at);
  const steps = [{ kind: "person", text: `${command} ${args}`.trim() }, ...reads.map((p) => ({ kind: "tool", tool: { name: "Read", arg: p, summary: "loaded", result: "" } })),
    ...says.map((text) => ({ kind: "model", model, text })), ...writes.map((p) => ({ kind: "tool", tool: { name: "Write", arg: p, summary: "written", result: "" } }))];
  const events = steps.map((e, i) => ({ ...e, at: at + Math.round(((end - at) * i) / Math.max(1, steps.length - 1)) }));
  const requests = Math.max(4, Math.round(costUsd * 9)), tokens = Math.round(costUsd * 1_750_000);
  return {
    turns: turnsOf(events, 0), endedAt: end,
    run: {
      id, command, args, startedAt: iso(at), endedAt: iso(end), outcome: "ok", error: null,
      by: { ...OWNER, gatewayCaller: null }, where: "laptop", harness: "claude-code",
      commitStart: commit, commitEnd: commit, filesChanged: { count: files.length, paths: files },
      outputs: outputs.map((path) => ({ path, commit })), tasks: [],
      usage: { models: [{ model, requests, inputTokens: Math.round(tokens * 0.04), outputTokens: Math.round(tokens * 0.02), cacheReadTokens: Math.round(tokens * 0.9), cacheWriteTokens: Math.round(tokens * 0.04) }], requests, toolCalls: reads.length + writes.length, costUsd, source: "gateway-window" },
      exchanges: [], transcript: { path: `transcripts/${id}.jsonl`, kept: "full", until: null }
    }
  };
}

const S = Object.fromEntries(["setup", "discover", "discover-system", "specify", "clarify", "plan", "tasks", "implement", "implement-live", "build", "inspect", "docs", "conform", "ship"].map((k) => [k, session(k)]));
const total = (k) => S[k].costs.at(-1).cost;
const MODEL = S.plan.calls[0].model;
const T = "discovery/topics/loan-applications", SP = "specs/001-loan-applications";
const HEAD = commits.at(-1).hash;
// Conform ran its checks twice in one session: the first full verdict, then the fixes and the checks again. The
// first run ends with its report of that verdict. The second ends with the film's story, in which every failure is
// fixed and one sign-off waits, so no report of an unready build is part of it.
const firstReport = Date.parse("2026-11-16T17:00:00Z");
S.conform.events = S.conform.events.filter((e) => !(e.kind === "model" && (e.text.startsWith("The engine returned") || (e.at > firstReport && /NOT.?READY/.test(e.text)))))
  .map((e) => (e.kind === "tool" && e.at > firstReport && /NOT.?READY/.test(`${e.tool.result} ${e.tool.summary}`) ? { ...e, tool: { ...e.tool, summary: "done", result: "" } } : e));
const lastEvent = S.conform.events.at(-1).at;
S.conform.events.push({ at: lastEvent + 20_000, kind: "model", model: MODEL, text: "All four failures from the first run are fixed, and the checks have run again with none failing. One condition is yours to sign: every architecture decision is recorded. With your signature the verdict is ready to ship." });
const firstVerdict = Date.parse("2026-11-16T16:58:00Z");
const costAtFirstVerdict = S.conform.costs.filter((c) => c.at <= firstVerdict).at(-1).cost;

// The film's calendar: when each visit starts. Runs inside a visit follow each other five minutes apart.
const day = (d, hm) => Date.parse(`2026-11-${String(d).padStart(2, "0")}T${hm}:00Z`);
const seq = (start, makers) => { let at = start; return makers.map((make) => { const r = make(at); at = r.endedAt + 5 * 60_000; return r; }); };
const FINDING = "R-1. EligibilityCheckConsumer calls the core banking system for the client's open loans each time an application is submitted. Every eligibility check waits on that call, and a core banking outage stops the checks. Keep each client's open loans in an entity of their own, kept current by events from core banking, and read it in the check. This changes the design, so the idea goes back to Plan.";
const CHANGE = "Decision 20. ClientOpenLoansEntity, a key value entity for each client, holds the client's open loans. LoanHandoverConsumer updates it from core banking events. EligibilityCheckConsumer reads it and no longer calls core banking during a check.";

const visits = [
  { station: "discover", at: day(2, "09:00"), runs: (t) => seq(t, [(at) => run(S.setup, { costUsd: total("setup"), at }), (at) => run(S.discover, { costUsd: total("discover"), outputs: [`${T}/topic.md`], at }), (at) => run(S["discover-system"], { costUsd: total("discover-system"), outputs: [`${T}/system-map.md`, `${T}/behaviour.md`, `${T}/understanding.md`], at })]),
    events: (end) => [{ at: end, by: OWNER, kind: "confirmed", what: "understanding" }, ...["D-1", "D-2", "D-3", "D-4", "D-5", "D-6"].map((what) => ({ at: end, by: OWNER, kind: "decision", what, owner: OWNER.login }))] },
  { station: "specify", at: day(3, "09:00"), runs: (t) => seq(t, [(at) => run(S.specify, { costUsd: total("specify"), outputs: [`${SP}/spec.md`], at })]), events: (end) => [{ at: end, by: OWNER, kind: "approved", what: "spec" }] },
  { station: "clarify", at: day(3, "14:00"), runs: (t) => seq(t, [(at) => run(S.clarify, { costUsd: total("clarify"), outputs: [`${SP}/spec.md`], at })]) },
  { station: "plan", at: day(4, "09:00"), runs: (t) => seq(t, [(at) => run(S.plan, { costUsd: total("plan"), outputs: [`${SP}/plan.md`], at })]) },
  { station: "tasks", at: day(4, "13:00"), runs: (t) => seq(t, [(at) => run(S.tasks, { costUsd: total("tasks"), outputs: [`${SP}/tasks.md`], at })]) },
  { station: "implement", at: day(5, "09:00"), runs: (t) => seq(t, [(at) => run(S.implement, { costUsd: total("implement"), outputs: [`${SP}/tasks.md`], at })]) },
  { station: "review", at: day(6, "09:00"), story: true, back: "plan", note: "The eligibility check waits on core banking for every application. Keep each client's open loans in an entity and read it in the check.",
    runs: (t) => [sim({ command: "/akka:review", at: t, minutes: 24, costUsd: 3.4, model: MODEL, commit: HEAD, reads: [`${SP}/spec.md`, `${SP}/plan.md`, "src/main/java/com/example/application/EligibilityCheckConsumer.java"], says: ["Reading the specification, the plan and the build against the practices of the Akka runtime.", FINDING] })] },
  { station: "plan", at: day(6, "11:00"), story: true,
    runs: (t) => [sim({ command: "/akka:plan", args: "Review finding R-1", at: t, minutes: 18, costUsd: 2.6, model: MODEL, commit: HEAD, reads: [`${SP}/plan.md`], says: ["Reading the plan and Review finding R-1.", CHANGE], writes: [`${SP}/plan.md`], outputs: [`${SP}/plan.md`], files: [`${SP}/plan.md`] })] },
  { station: "tasks", at: day(6, "13:00"), story: true,
    runs: (t) => [sim({ command: "/akka:tasks", at: t, minutes: 9, costUsd: 1.2, model: MODEL, commit: HEAD, reads: [`${SP}/plan.md`, `${SP}/tasks.md`], says: ["Adding the tasks for ClientOpenLoansEntity and its events, and changing the eligibility check's tasks to read it."], writes: [`${SP}/tasks.md`], outputs: [`${SP}/tasks.md`], files: [`${SP}/tasks.md`] })] },
  { station: "implement", at: day(9, "09:00"), runs: (t) => seq(t, [(at) => run(S["implement-live"], { costUsd: total("implement-live"), at }), (at) => run(S.build, { costUsd: total("build"), at }), (at) => run(S.inspect, { costUsd: total("inspect"), at }), (at) => run(S.docs, { costUsd: total("docs"), outputs: ["docs/index.html", "docs/story/index.html"], at })]) },
  { station: "review", at: day(9, "15:00"), story: true,
    runs: (t) => [sim({ command: "/akka:review", at: t, minutes: 16, costUsd: 2.1, model: MODEL, commit: HEAD, reads: [`${SP}/plan.md`, "src/main/java/com/example/application/ClientOpenLoansEntity.java"], says: ["Reading the build against the changed plan.", "The eligibility check reads ClientOpenLoansEntity and makes no call to core banking. No findings."] })] },
  { station: "conform", at: day(10, "09:00"), runs: (t) => seq(t, [(at) => run(S.conform, { to: firstReport, costUsd: costAtFirstVerdict, at })]), exit: { verdict: "NOT_READY", met: 18, waiting: 9, notRun: 0, failed: 4 } },
  { station: "conform", at: day(10, "13:00"), runs: (t) => seq(t, [(at) => run(S.conform, { from: firstReport, costUsd: total("conform") - costAtFirstVerdict, outputs: ["docs/adr/README.md"], at })]), exit: { verdict: "READY_TO_SHIP", met: 31, waiting: 0, notRun: 0, failed: 0 },
    events: (end) => [{ at: end, by: OWNER, kind: "signed-off", what: "PROJ-ADR-RECORDED" }] },
  // The real rebuild was not deployed, so the release is the film's story.
  { station: "ship", at: day(11, "09:00"), story: true,
    runs: (t) => [sim({ command: "/akka:ship", args: "release", at: t, minutes: 4, costUsd: 1.18, model: MODEL, commit: HEAD, reads: [".akka/exit-condition-results.json"], says: ["Every exit condition for release is met: 31 of 31.", "The Akka platform signed the control bundle for this release. The service is deployed to the project loan-applications, its route is set up, and it is serving traffic."] })], exit: { verdict: "READY_TO_SHIP", met: 31, waiting: 0, notRun: 0, failed: 0 },
    events: (end) => [{ at: end + 20 * 60_000, by: OWNER, kind: "shipped", what: "live", ref: HEAD }] }
];

const STATIONS = ["discover", "specify", "clarify", "plan", "tasks", "implement", "review", "conform", "ship"];
// How far each stage of the film has come: the number of visits made, and where the idea stands.
const STAGES = {
  discover: { visits: 1, at: "discover", state: "running", now: "Research" },
  specify: { visits: 2, at: "specify", state: "needs", now: "spec.md to approve" },
  clarify: { visits: 3, at: "clarify", state: "needs", now: "2 questions" },
  conform: { visits: 13, at: "conform", state: "needs", now: "1 sign-off" },
  shipped: { visits: 14, at: "ship", state: "shipped", now: "Live" }
};
const RUN = /^run:(\d+)(?::(\d+))?$/.exec(STAGE);
const ST = RUN ? { visits: +RUN[1], at: visits[+RUN[1] - 1].station, state: "running", now: "Running", turns: RUN[2] === undefined ? null : +RUN[2] } : STAGES[STAGE];

if (STAGE === "live") {
  // How far each discovery step has come, 0 to 1, when the whole station is a fraction p done. Steps run in this
  // order and take these shares of the station's time.
  // --span0 and --span1 bound the part of the run the steps cover, so a scene can stay inside one discovery step.
  const K = +arg("of", "30"), STEP = +arg("step", "0"), P0 = +arg("span0", "0"), p = Math.min(1, P0 + ((+arg("span1", "1") - P0) * STEP) / K);
  const ORDER = [["Inputs", 0.08], ["Research", 0.36], ["Concepts", 0.1], ["System", 0.26], ["Mocks", 0.06], ["Confirm", 0.14]];
  const prog = {}; let acc = 0;
  for (const [name, share] of ORDER) { prog[name] = Math.min(1, Math.max(0, (p - acc) / share)); acc += share; }
  const current = ORDER.find(([name]) => prog[name] < 1)?.[0] ?? "Confirm";
  const part = (list, f) => list.slice(0, Math.round(list.length * f));

  const source = fixture("companion-loan-applications.json"), topicPath = `/specify/${SYSTEM}/discovery/topics/loan-applications`;
  const topic = structuredClone(read(source, topicPath)), src = structuredClone(read(source, `${topicPath}/sources`));
  const stepOf = (f) => (f.file === "research.md" ? "Research" : f.file === "concepts.md" ? "Concepts" : "System");
  topic.findings = ["Research", "Concepts", "System"].flatMap((name) => part(topic.findings.filter((f) => stepOf(f) === name), prog[name]));
  topic.understanding = part(topic.understanding, prog.Confirm);
  topic.mocks = part(topic.mocks, prog.Mocks);
  topic.steps = topic.steps.map((st) => {
    const f = prog[st.name];
    if (f === undefined) return { ...st, state: "not-run", count: null };
    return f >= 1 ? st : f > 0 ? { ...st, state: "in-progress", count: Math.round(st.count * f) } : { ...st, state: "not-run", count: null };
  });
  const c = topic.topic.counts, confirmed = topic.findings.filter((f) => f.status === "confirmed").length;
  Object.assign(c, { findings: topic.findings.length, confirmed, inferred: Math.min(c.inferred, topic.findings.length - confirmed), observed: 0,
    understanding: topic.understanding.length, openUnderstanding: 0, mocks: topic.mocks.length, mocksPending: 0 });
  // The owner's own materials are read during Inputs; what discovery gathers and probes arrives with Research and System.
  const given = src.sources.filter((x) => x.origin === "provided"), found = src.sources.filter((x) => x.origin !== "provided");
  const unread = src.sources.find((x) => x.status !== "read")?.status ?? "unread";
  src.sources = [...given.map((x, i) => (i < Math.round(given.length * prog.Inputs) ? x : { ...x, status: unread, citedBy: [] })), ...part(found, (prog.Research + prog.System) / 2)];
  src.wanted = src.wanted.filter((_, i) => [prog.Research > 0.5, prog.System > 0.3, prog.System > 0.8, prog.Confirm > 0.5][i] ?? false);
  answer(topicPath, topic);
  answer(`${topicPath}/sources`, src);

  // The idea's record so far: the project set up, and the discovery command running with the turns made so far.
  const startAt = day(2, "09:00");
  const setup = run(S.setup, { costUsd: total("setup"), at: startAt });
  const whole = { step: "discover-live", first: S.discover.first, events: [...S.discover.events, ...S["discover-system"].events.slice(1)], calls: [...S.discover.calls, ...S["discover-system"].calls] };
  const live = run(whole, { costUsd: 0, at: setup.endedAt + 5 * 60_000 });
  // --turnsPer adds that many transcript turns a step, so the transcript grows a line at a time on screen.
  const per = arg("turnsPer", null);
  const turns = live.turns.slice(0, Math.max(2, per === null ? Math.round(live.turns.length * p) : Math.round(live.turns.length * P0) + Math.round(STEP * +per)));
  Object.assign(live.run, { endedAt: null, outcome: null, commitEnd: null, filesChanged: null, usage: null, outputs: [] });
  const card = { seq: 1, station: "discover", superseded: false, stale: false, reconstructed: false, startedAt: setup.run.startedAt, endedAt: null,
    receipt: { schema: "akka.receipt/v1", idea: IDEA, station: "discover", seq: 1, reconstructed: false, runs: [setup.run, live.run], exitConditions: null }, events: [] };
  const METHOD = { Inputs: "Research", Research: "Research", Concepts: "Concepts", System: "System", Mocks: "Mock", Confirm: "Confirm" };
  const doneMethods = [...new Set(ORDER.filter(([name]) => prog[name] >= 1 && name !== "Inputs").map(([name]) => METHOD[name]))];
  const STATIONS9 = ["discover", "specify", "clarify", "plan", "tasks", "implement", "review", "conform", "ship"];
  const summary = {
    id: IDEA, title: "Loan applications", derived: false, project: { kind: "new", name: "Loan Applications", movedTo: null }, owner: OWNER,
    topic: "loan-applications", spec: IDEA, lane: LANE, limitUsd: LIMIT_USD, runLimitMinutes: 120, runStartedAt: live.run.startedAt, advance: "step", costUsd: setup.run.usage.costUsd, costUnknown: null, unpricedModels: [], days: 1,
    createdAt: card.startedAt, at: "discover", method: METHOD[current],
    stations: STATIONS9.map((st) => ({ station: st, status: st === "discover" ? "now" : "later", endedAt: null })),
    state: "running", shippedAs: null, withWho: null, now: current, waitsOnYou: 0, paused: null, dropped: null, followUpOf: null, splitFrom: null
  };
  const lane = read(fixture("companion-specify-ideas.json"), "/specify/loan-origination/ideas/001-loan-intake-underwriting").lane;
  const detail = {
    idea: summary, words: WORDS,
    stations: STATIONS9.map((st) => ({ station: st, status: st === "discover" ? "now" : "later", command: `/akka:${st}`, startedAt: st === "discover" ? card.startedAt : null, endedAt: null,
      outputs: [], approval: null, waits: [], running: st === "discover" ? { run: live.run.id, command: live.run.command, args: live.run.args, startedAt: live.run.startedAt } : null,
      method: st === "discover" ? { current: METHOD[current], done: doneMethods } : null, progress: null, exitConditions: null })),
    next: null, sharedComponents: [],
    lane: { lane: LANE, name: lane.name, steps: lane.steps.map((st) => ({ ...st, status: "later", detail: st.key === "deploy" ? `Akka, project ${SYSTEM}` : st.detail })) }
  };
  answer(BASE, { viewer: OWNER, ideas: [summary], counts: { inMotion: 1, needs: 0, running: 1, with: 0, shipped: 0 } });
  answer(`${BASE}/${IDEA}`, detail);
  answer(`${BASE}/${IDEA}/record`, { idea: IDEA, startedAt: card.startedAt, days: 1, costUsd: setup.run.usage.costUsd,
    totals: { runs: 2, tokens: 0, requests: setup.run.usage.requests, toolCalls: setup.run.usage.toolCalls, filesChanged: 0, runSeconds: 60 }, cards: [card] });
  for (const [r, t] of [[setup.run, setup.turns], [live.run, turns]])
    answer(`${BASE}/${IDEA}/runs/${r.id}/transcript?limit=200`, { run: r.id, total: Math.min(t.length, 200), cursor: "0", nextCursor: null, turns: t.slice(-200).map((x, n) => ({ ...x, n })), q: null, matches: [] });
  console.log(`live ${p.toFixed(2)}: ${current}; ${topic.findings.length} findings, ${src.sources.length} sources, ${src.wanted.length} wishes, ${topic.understanding.length} statements, ${turns.length} turns`);
} else if (ST) {
  const made = visits.slice(0, ST.visits).map((v) => ({ ...v, made: v.runs(v.at) }));
  // The first stage shows the idea a few minutes in: the setup run is done and discovery is running.
  if (STAGE === "discover") made[0].made = made[0].made.slice(0, 1);
  // A running visit: its last command has started and not ended, and the visit has no events yet.
  const running = RUN ? made.at(-1).made.at(-1) : null;
  if (running) {
    if (ST.turns !== null) running.turns = running.turns.slice(0, Math.max(1, ST.turns));
    Object.assign(running.run, { endedAt: null, outcome: null, commitEnd: null, filesChanged: null, usage: null, outputs: [] });
  }
  const cards = made.map((v, i) => {
    const startedAt = v.made[0].run.startedAt, endedAt = v.made.at(-1).run.endedAt;
    return { seq: i + 1, station: v.station, superseded: false, stale: false, reconstructed: false, startedAt, endedAt,
      receipt: { schema: "akka.receipt/v1", idea: IDEA, station: v.station, seq: i + 1, reconstructed: false, runs: v.made.map((r) => r.run),
        exitConditions: v.exit && endedAt !== null ? { manifest: ".akka/exit-condition-results.json", target: "release", ...v.exit } : null },
      events: endedAt === null ? [] : v.events?.(Date.parse(endedAt)).map((e) => ({ ...e, at: iso(e.at) })) ?? [] };
  });
  // A send-back: the visit it came from records it, and every earlier visit of a station that ran again is superseded.
  made.forEach((v, i) => {
    if (!v.back || cards[i].endedAt === null) return;
    const from = cards[i], at = from.endedAt;
    from.events.push({ at, by: OWNER, kind: "sent-back", what: v.back, note: v.note });
    for (let s = STATIONS.indexOf(v.back); s <= STATIONS.indexOf(v.station); s++) {
      const old = cards.slice(0, i + 1).filter((c) => c.station === STATIONS[s]).at(-1);
      const again = cards.slice(i + 1).find((c) => c.station === STATIONS[s]);
      if (!old || !again) continue;
      old.superseded = true;
      (old === from ? from : old).events.push({ at, by: OWNER, kind: "superseded", what: "receipt", ref: String(again.seq) });
      if (STATIONS[s] === v.back && old !== from) from.events.push({ at, by: OWNER, kind: "superseded", what: "receipt", ref: String(again.seq) });
    }
  });

  const allRuns = made.flatMap((v) => v.made);
  const sum = (f) => allRuns.filter((r) => r.run.usage).reduce((n, r) => n + f(r.run), 0);
  const costUsd = Math.round(sum((r) => r.usage.costUsd) * 100) / 100;
  const days = Math.max(1, Math.ceil((Date.parse(cards.at(-1).endedAt ?? cards.at(-1).startedAt) - Date.parse(cards[0].startedAt)) / 86_400_000));
  const record = {
    idea: IDEA, startedAt: cards[0].startedAt, days, costUsd,
    totals: {
      runs: allRuns.length,
      tokens: sum((r) => r.usage.models.reduce((n, m) => n + m.inputTokens + m.outputTokens + m.cacheReadTokens + m.cacheWriteTokens, 0)),
      requests: sum((r) => r.usage.requests), toolCalls: sum((r) => r.usage.toolCalls),
      filesChanged: changed(commits[0].hash, HEAD).length,
      runSeconds: Math.round(sum((r) => (Date.parse(r.endedAt) - Date.parse(r.startedAt)) / 1000))
    },
    cards
  };

  const last = (station) => cards.filter((c) => c.station === station).at(-1);
  const here = STATIONS.indexOf(ST.at), shipped = STAGE === "shipped";
  const status = (s) => { const i = STATIONS.indexOf(s); return shipped || i < here ? "done" : i === here ? "now" : "later"; };
  const since = cards.at(-1).endedAt;
  const WAITS = {
    specify: [{ id: "specify:approval:spec.md", kind: "approval", station: "specify", who: "you", title: "Approve the specification", detail: "Three stories and thirty seven requirements for loan applications. Approve, or decline and say what is wrong.", ref: "spec.md", since, answers: ["approve", "decline"], tasks: [], decision: null }],
    clarify: [
      { id: "clarify:question:Q-1", kind: "question", station: "clarify", who: "you", title: "May an approver change the amount of an application before approving it?", detail: "Question 1 of 2. Recommended: no; the loan officer corrects it and submits it again.", ref: "Q-1", since, answers: ["answer"], tasks: [], decision: null },
      { id: "clarify:question:Q-2", kind: "question", station: "clarify", who: "you", title: "How long does a not-eligible application stay open for correction?", detail: "Question 2 of 2. Recommended: thirty days.", ref: "Q-2", since, answers: ["answer", "decision"], tasks: [], decision: null }],
    conform: [{ id: "conform:signoff:PROJ-ADR-RECORDED", kind: "signoff", station: "conform", who: "you", title: "Sign off PROJ-ADR-RECORDED", detail: "Every architecture decision is recorded, including the change made after Review. Before release.", ref: "PROJ-ADR-RECORDED", since, answers: ["signoff", "decline"], tasks: [], decision: null }]
  };
  const waits = WAITS[STAGE] ?? [];
  const summary = {
    id: IDEA, title: "Loan applications", derived: false, project: { kind: "new", name: "Loan Applications", movedTo: null }, owner: OWNER,
    topic: "loan-applications", spec: IDEA, lane: LANE, limitUsd: LIMIT_USD, runLimitMinutes: 120, runStartedAt: running?.run.startedAt ?? null, advance: "step", costUsd, costUnknown: null, unpricedModels: [], days,
    createdAt: cards[0].startedAt, at: ST.at, method: null,
    stations: STATIONS.map((s) => ({ station: s, status: status(s), endedAt: status(s) === "done" ? last(s)?.endedAt ?? null : null })),
    state: ST.state, shippedAs: shipped ? "live" : null, withWho: null, now: ST.now, waitsOnYou: waits.length,
    paused: null, dropped: null, followUpOf: null, splitFrom: null
  };
  const COMMAND = { discover: "/akka:discover", specify: "/akka:specify", clarify: "/akka:clarify", plan: "/akka:plan", tasks: "/akka:tasks", implement: "/akka:implement", review: "/akka:review", conform: "/akka:conform", ship: "/akka:ship" };
  const lane = read(fixture("companion-specify-ideas.json"), "/specify/loan-origination/ideas/001-loan-intake-underwriting").lane;
  const conformExit = last("conform")?.receipt.exitConditions;
  const detail = {
    idea: summary, words: WORDS,
    stations: STATIONS.map((s) => {
      const c = last(s), first = cards.find((x) => x.station === s), now = status(s) === "now";
      return { station: s, status: status(s), command: COMMAND[s], startedAt: first?.startedAt ?? null, endedAt: status(s) === "done" ? c?.endedAt ?? null : null,
        outputs: c?.receipt.runs.flatMap((r) => r.outputs) ?? [],
        approval: s === "specify" && c ? (STAGE === "specify" || (running && ST.at === "specify") ? { required: true, state: "open", at: null, by: null } : { required: true, state: "approved", at: c.endedAt, by: OWNER }) : null,
        waits: now ? waits : [], running: now && running ? { run: running.run.id, command: running.run.command, args: running.run.args, startedAt: running.run.startedAt } : null,
        method: s === "discover" ? (STAGE === "discover" ? { current: "Research", done: [] } : { current: null, done: ["Research", "Concepts", "System", "Confirm", "Mock"] }) : null,
        progress: s === "implement" && c ? { done: now && running ? +arg("done", "0") : 62, total: 62 } : null,
        exitConditions: s === "conform" && conformExit ? { verdict: conformExit.verdict, met: conformExit.met, waiting: conformExit.waiting, notRun: conformExit.notRun, failed: conformExit.failed } : null };
    }),
    next: null, sharedComponents: [],
    lane: { lane: LANE, name: lane.name, steps: lane.steps.map((st) => ({ ...st, status: shipped ? "done" : "later", detail: st.key === "deploy" ? `Akka, project ${SYSTEM}` : st.detail })) }
  };

  answer(BASE, { viewer: OWNER, ideas: [summary], counts: { inMotion: shipped ? 0 : 1, needs: ST.state === "needs" ? 1 : 0, running: ST.state === "running" ? 1 : 0, with: 0, shipped: shipped ? 1 : 0 } });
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
  console.log(`cost $${costUsd} of $${LIMIT_USD}; ${record.totals.runs} runs; ${days} days; ${(record.totals.tokens / 1e6).toFixed(1)}M tokens`);
  for (const c of cards) console.log(`  ${String(c.seq).padStart(2)} ${c.station.padEnd(9)} ${c.startedAt.slice(5, 16)} to ${c.endedAt?.slice(5, 16) ?? "running"} ${c.superseded ? "superseded " : ""}${c.receipt.runs.map((r) => `${r.command} $${r.usage?.costUsd ?? "running"}`).join(" | ")}${c.events.length ? "  events: " + c.events.map((e) => e.kind + (e.ref ? ">" + e.ref : "")).join(",") : ""}`);
} else if (STAGE === "started") {
  answer(BASE, { viewer: OWNER, ideas: [], counts: { inMotion: 0, needs: 0, running: 0, with: 0, shipped: 0 } });
} else if (STAGE !== "before") {
  throw new Error(`unknown stage ${STAGE}`);
}

// What each stage shows of the standard, the screens, the probes, the gates and the plan. --mocks, --settled,
// --probes=approved, --gates and --plan=ready|run|ask|done override the stage's own.
const visit = RUN ? +RUN[1] : STAGE === "shipped" ? 14 : STAGE === "conform" ? 13 : STAGE === "clarify" ? 3 : STAGE === "specify" ? 2 : STAGE === "discover" || STAGE === "live" ? 1 : 0;
const bandRun = answers.find((a) => a.path === `${BASE}/${IDEA}/record`)?.body.cards[5]?.receipt.runs[0];
const planAt = arg("plan", null);
const planFlags = planAt && {
  done: +arg("done", planAt === "done" ? "62" : planAt === "ready" ? "0" : "23"), agents: planAt === "run" || planAt === "ask" ? 4 : 0, ask: planAt === "ask",
  held: planAt !== "done", running: planAt === "run" || planAt === "ask", runId: bandRun?.id ?? "r-20261105-0900-0001", startedAt: bandRun?.startedAt ?? "2026-11-05T09:00:00Z"
};
const made = extraAnswers({ answer: (path, body) => answers.push({ method: "GET", api: "companion", path, status: 200, body }), fixture, read, flags: {
  mocks: arg("mocks", "accepted"), settled: arg("settled", visit > 1 || STAGE === "shipped" ? "yes" : "no") === "yes", probesApproved: arg("probes", visit > 1 || STAGE === "shipped" ? "approved" : "waiting") === "approved",
  gates: arg("gates", visit < 4 ? "none" : visit < 5 ? "planned" : visit < 7 ? "held" : "approved"), starting: STAGE === "started", shipped: STAGE === "shipped", signed: STAGE === "shipped" || visit >= 14, plan: planFlags,
  reviews: +arg("reviews", STAGE === "shipped" || visit >= 14 ? "4" : "0"), cutover: arg("cutover", STAGE === "shipped" || visit >= 14 ? "yes" : "no") === "yes", checked: STAGE === "shipped" || visit >= 13
} });
const detail = answers.find((a) => a.path === `${BASE}/${IDEA}`)?.body;
const specAnswer = answers.find((a) => a.path === `/specify/${SYSTEM}/specs/${IDEA}`)?.body;
if (specAnswer?.spec) specAnswer.spec.summary = "Loan officers enter loan applications, each is checked against the bank's lending rules when it is submitted, and approvers decide the eligible ones.";
if (detail && made.decision) {
  const d = made.decision, st = detail.stations.find((x) => x.station === "implement");
  st.waits = [{ id: "implement:question:Q-3", kind: "question", station: "implement", who: "you", title: d.question, detail: `Raised by Agent 2 in Implement. Blocks ${made.asked.join(" and ")}. Recommended: B.`, ref: "Q-3", since: d.raised.at, answers: ["decision"], tasks: made.asked, decision: d }];
  Object.assign(detail.idea, { state: "needs", now: "1 decision", waitsOnYou: 1 });
}
if (detail && arg("gatewait", null)) {
  const st = detail.stations.find((x) => x.station === "implement");
  st.waits = [{ id: "implement:gate:G-6", kind: "gate", station: "implement", who: "you", title: "Approve the cutover plan", detail: "G-6, Cutover plan.", ref: "G-6", since: "2026-11-09T10:00:00Z", answers: ["approve"], tasks: [], decision: null }];
}
// At Conform the bank's four release reviews and the cutover plan wait on their reviewers, each a gate before release.
if (detail && STAGE === "conform") {
  const reviews = +arg("reviews", "0"), cutover = arg("cutover", "no") === "yes";
  const gateWait = (id, title, who) => ({ id: `conform:gate:${id}`, kind: "gate", station: "conform", who, title, detail: `${id}. Before release.`, ref: id, since: "2026-11-10T13:30:00Z", answers: ["approve"], tasks: [], decision: null });
  // A gate's card stays once it is approved, and reads Approved.
  const waits = [...RELEASE_GATES.map(([id, , what, , approver]) => gateWait(id, `Approve ${what}`, approver)), gateWait("G-6", "Approve the cutover plan", "operations")];
  detail.stations.find((x) => x.station === "conform").waits = waits;
  const open = 4 - reviews + (cutover ? 0 : 1);
  Object.assign(detail.idea, { now: open ? `${open} review gate${open > 1 ? "s" : ""}` : "Ready to ship", waitsOnYou: 0, state: open ? "needs" : "running" });
}
// Clarify's first question offers its answers as buttons.
const clar = detail?.stations.find((x) => x.station === "clarify")?.waits[0];
if (clar) Object.assign(clar, { answers: ["decision"], decision: { id: "Q-1", question: clar.title, owner: "owner of lending operations", options: [{ key: "A", text: "No. The loan officer corrects it and submits it again." }, { key: "B", text: "Yes, with a written reason." }], recommended: "A", reason: "The check then covers every amount that can be approved.", phase: null, raised: { at: clar.since, run: null, agent: null, turn: 0 }, blocks: [], status: "open", decided: null } });

// The component designs the Design page draws, as the first plan or as the system was built.
if (STAGE !== "before" && STAGE !== "started")
  for (const [path, body] of designAnswers(read(fixture("companion-loan-applications.json"), "/specify/loan-applications/design/components"), arg("design", "") === "first")) answer(path, body);

// What discovery and the specification hold is shown as text too.
const bare = (v) => (typeof v === "string" ? v.replace(/\*\*|`/g, "") : Array.isArray(v) ? v.map(bare) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, bare(x)])) : v);
for (const path of [`/specify/${SYSTEM}/discovery/topics/${SYSTEM}`, `/specify/${SYSTEM}/discovery/topics/${SYSTEM}/sources`, `/specify/${SYSTEM}/specs/${IDEA}`]) {
  const mine = answers.find((a) => a.path === path);
  if (mine) mine.body = bare(mine.body);
  else answer(path, bare(read(fixture("companion-loan-applications.json"), path)));
}

if (!existsSync(TO)) throw new Error(`no fixtures folder at ${TO}`);
const record = answers.find((a) => a.path === `${BASE}/${IDEA}/record`)?.body;
const lastCard = record?.cards.at(-1);
const nowAt = !lastCard ? day(2, "08:55") : Date.parse(lastCard.endedAt ?? lastCard.receipt.runs.at(-1).startedAt) + 7 * 60_000;
writeFileSync(join(DIR, "..", "capture", "now.json"), JSON.stringify({ now: nowAt }));
writeFileSync(OUT, JSON.stringify({ recordedAt: new Date(nowAt).toISOString(), answers }));
console.log(`${STAGE}: ${answers.length} answers -> ${OUT}`);
