// Runs one Claude Code session for a factory step and prints a readable transcript live.
//
//   node capture/session.mjs <step> [first message] [--cwd DIR] [--model NAME]
//
// Without a first message, it is read from capture/runs/<step>/first-message.txt (record.ps1 writes it there,
// which keeps quoting out of the Windows Terminal command line).
//
// Each time the assistant ends a turn with a question, the next answer is taken from capture/answers/<step>.md
// (answers separated by a line "---", consumed in order; the file is polled, so answers can be written while the
// session waits). Every turn waits for the next answer: an owner's answer, "continue", or /exit, which ends the step; so does an answer
// that reads "/exit".
//
// Writes capture/runs/<step>/stream.jsonl (raw stream), transcript.txt (the rendered transcript, no colour) and
// exit.json (written last, which is what record.ps1 waits for).

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync, createWriteStream } from "node:fs";
import { delimiter, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const WALKTHROUGH = resolve(HERE, "..");
const PLUGIN_DIR = join(WALKTHROUGH, "tools", "ai-marketplace-pr46", "plugins", "akka");
// The installed akka CLI serves templates from <project>/.akka/templates, and otherwise from a clone of the
// marketplace named by these variables. Pointing them at the PR clone gives the session the discovery templates
// (research, topic, system-map, ...) and makes /akka:setup install the PR's templates into the project.
const MARKETPLACE_ENV = {
  AKKA_MARKETPLACE_REPO: join(WALKTHROUGH, "tools", "ai-marketplace-pr46"),
  AKKA_MARKETPLACE_REF: "unified-console",
};

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  if (i < 0) return fallback;
  const [, value] = args.splice(i, 2);
  return value;
};
const cwd = resolve(opt("--cwd", join(WALKTHROUGH, "project")));
const model = opt("--model", undefined);
const [step, ...rest] = args;
if (!step) {
  console.error("usage: node capture/session.mjs <step> [first message] [--cwd DIR] [--model NAME]");
  process.exit(2);
}
const runDir = join(HERE, "runs", step);
mkdirSync(runDir, { recursive: true });
const firstFile = join(runDir, "first-message.txt");
const firstMessage = rest.length ? rest.join(" ") : existsSync(firstFile) ? readFileSync(firstFile, "utf8").trim() : "";
if (!firstMessage) {
  console.error(`no first message: pass one, or write ${firstFile}`);
  process.exit(2);
}
const answersFile = join(HERE, "answers", `${step}.md`);

// ------------------------------------------------------------------ output

const transcriptPath = join(runDir, "transcript.txt");
writeFileSync(transcriptPath, "");
const raw = createWriteStream(join(runDir, "stream.jsonl"));

const C = { dim: "\x1b[2m", bold: "\x1b[1m", cyan: "\x1b[36m", yellow: "\x1b[33m", green: "\x1b[32m",
  red: "\x1b[31m", magenta: "\x1b[35m", reset: "\x1b[0m" };
const WIDTH = Math.max(60, Math.min(process.stdout.columns || 110, 140));

function out(text, colour = "") {
  process.stdout.write(colour ? colour + text + C.reset : text);
  appendFileSync(transcriptPath, text);
}
let atLineStart = true;
function line(text = "", colour = "") {
  if (!atLineStart) out("\n");
  out(text + "\n", colour);
  atLineStart = true;
}
function heading(label, colour) {
  line();
  line(label, C.bold + colour);
}
const short = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
const oneLine = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function toolSummary(name, input = {}) {
  const pick = input.command ?? input.file_path ?? input.path ?? input.pattern ?? input.url ?? input.skill
    ?? input.description ?? input.prompt ?? JSON.stringify(input);
  const label = name.replace(/^mcp__plugin_akka_akka__/, "akka:").replace(/^mcp__/, "");
  return `${label}  ${short(oneLine(pick), WIDTH - label.length - 6)}`;
}

function resultText(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) return content.map((c) => (c.type === "text" ? c.text : `[${c.type}]`)).join("\n");
  return JSON.stringify(content ?? "");
}

// ------------------------------------------------------------------ answers

let answersUsed = 0;
function nextAnswer() {
  if (!existsSync(answersFile)) return undefined;
  const parts = readFileSync(answersFile, "utf8").replace(/\r\n/g, "\n").split(/^---\s*$/m)
    .map((s) => s.trim()).filter(Boolean);
  if (parts.length <= answersUsed) return undefined;
  return parts[answersUsed++];
}
async function waitForAnswer() {
  line(`waiting for the owner's answer in ${answersFile} …`, C.dim);
  for (;;) {
    const a = nextAnswer();
    if (a !== undefined) return a;
    await sleep(1000);
  }
}
// Typed at a reading pace so the owner's reply is visible arriving on screen.
async function typeOut(text) {
  for (const ch of text) {
    out(ch, C.green);
    await sleep(ch === "\n" ? 120 : 18);
  }
  atLineStart = text.endsWith("\n");
}

// A turn waits for the owner when any of its last three paragraphs ends a sentence with a question mark or asks
// for a reply in words. Commands often follow a question with a suggested answer, so the question is rarely last.
const SENTENCE_QUESTION = /\?(?=["'’”)\]*_`]*(\s|$))/;
const ASKING_WORDS = /\b(Reply|Which|Should)\b/;
function asksOwner(text) {
  const paras = text.trim().split(/\n\s*\n/).slice(-3);
  return paras.some((p) => SENTENCE_QUESTION.test(p) || ASKING_WORDS.test(p));
}

// ------------------------------------------------------------------ session

// The project's permission lists are passed on the command line as well: Claude Code ignores a project's
// permissions.allow until the folder has been trusted interactively, and a recorded run never has been.
const projectSettingsFile = join(cwd, ".claude", "settings.json");
const perms = existsSync(projectSettingsFile)
  ? JSON.parse(readFileSync(projectSettingsFile, "utf8")).permissions ?? {}
  : {};
const claudeArgs = [
  "-p", "--output-format", "stream-json", "--input-format", "stream-json", "--verbose",
  "--include-partial-messages",
  "--plugin-dir", PLUGIN_DIR,
  // The akka MCP server is the only one the session reaches; the user's own servers stay out.
  "--strict-mcp-config", "--mcp-config", join(PLUGIN_DIR, ".mcp.json"),
  // Only the project's settings apply: its permission lists, and the user-scoped akka plugin switched off.
  "--setting-sources", "project,local",
  "--permission-mode", "default",
  // Questions must come as text so they can be answered from the answers file.
  "--disallowedTools", "AskUserQuestion", ...(perms.deny ?? []),
];
if (perms.allow?.length) claudeArgs.push("--allowedTools", ...perms.allow);
for (const dir of perms.additionalDirectories ?? []) claudeArgs.push("--add-dir", dir);
if (model) claudeArgs.push("--model", model);

// The akka CLI built from akka/cli main (tools/akka-cli) comes first on PATH, so both the session's `akka ...`
// commands and the akka MCP server (`akka mcp serve`) use it rather than the installed release.
const AKKA_CLI_DIR = join(WALKTHROUGH, "tools", "akka-cli");
const childEnv = { ...process.env, ...MARKETPLACE_ENV };
const pathKey = Object.keys(childEnv).find((k) => k.toUpperCase() === "PATH") ?? "PATH";
childEnv[pathKey] = AKKA_CLI_DIR + delimiter + (childEnv[pathKey] ?? "");

const child = spawn("claude", claudeArgs, { cwd, stdio: ["pipe", "pipe", "pipe"], env: childEnv });
child.stderr.on("data", (d) => raw.write(JSON.stringify({ type: "stderr", text: d.toString() }) + "\n"));

function send(text) {
  child.stdin.write(JSON.stringify({ type: "user", message: { role: "user", content: text } }) + "\n");
}

let turnText = "";
let streaming = false;
let sawDelta = false;
let finished = false;
let exitInfo = { step, cwd, model: model ?? "default" };

async function onTurnEnd(result) {
  exitInfo = { ...exitInfo, turns: (exitInfo.turns ?? 0) + 1, cost_usd: result.total_cost_usd,
    duration_ms: (exitInfo.duration_ms ?? 0) + (result.duration_ms ?? 0), last_subtype: result.subtype };
  // Every turn waits for the next line of the answers file: an owner's answer, "continue" while the
  // session still has work in hand, or /exit when the step is done. The driver never guesses the end.
  if (result.is_error) return finish("error");
  const answer = await waitForAnswer();
  if (answer.trim() === "/exit") return finish("owner ended the step");
  heading("Owner", C.green);
  await typeOut(answer + "\n");
  turnText = "";
  send(answer);
}

async function finish(reason) {
  if (finished) return;
  finished = true;
  line();
  line(`— ${reason} —`, C.dim);
  child.stdin.end();
  await sleep(3000);
  writeFileSync(join(runDir, "exit.json"), JSON.stringify({ ...exitInfo, reason, answersUsed }, null, 2));
  raw.end();
  process.exit(0);
}

let buffer = "";
child.stdout.on("data", (chunk) => {
  buffer += chunk.toString();
  let nl;
  while ((nl = buffer.indexOf("\n")) >= 0) {
    const l = buffer.slice(0, nl).trim();
    buffer = buffer.slice(nl + 1);
    if (!l) continue;
    raw.write(l + "\n");
    let e;
    try { e = JSON.parse(l); } catch { continue; }
    handle(e);
  }
});
child.on("exit", (code) => { if (!finished) finish(`claude exited (${code})`); });

function handle(e) {
  if (e.type === "stream_event") {
    const ev = e.event;
    if (ev?.type === "message_start") sawDelta = false;
    if (ev?.type === "content_block_start" && ev.content_block?.type === "text") {
      if (!streaming) heading("Claude", C.cyan);
      streaming = true;
    } else if (ev?.type === "content_block_delta" && ev.delta?.type === "text_delta") {
      sawDelta = true;
      out(ev.delta.text);
      turnText += ev.delta.text;
      atLineStart = ev.delta.text.endsWith("\n");
    }
    return;
  }
  if (e.type === "assistant") {
    for (const block of e.message?.content ?? []) {
      if (block.type === "text" && !sawDelta && block.text.trim()) {
        heading("Claude", C.cyan);
        line(block.text.trim());
        turnText += block.text;
      }
      if (block.type === "tool_use") {
        streaming = false;
        turnText = "";
        line(`  ▸ ${toolSummary(block.name, block.input)}`, C.yellow);
      }
    }
    return;
  }
  if (e.type === "user") {
    for (const block of e.message?.content ?? []) {
      if (block.type !== "tool_result") continue;
      const lines = resultText(block.content).split(/\r?\n/).filter((s) => s.trim());
      const colour = block.is_error ? C.red : C.dim;
      for (const s of lines.slice(0, 3)) line(`    ${short(s, WIDTH - 6)}`, colour);
      if (lines.length > 3) line(`    … ${lines.length - 3} more lines`, C.dim);
    }
    return;
  }
  if (e.type === "result") {
    streaming = false;
    onTurnEnd(e);
  }
}

heading(`Factory step: ${step}`, C.magenta);
line(`project: ${cwd}`, C.dim);
heading("Owner", C.green);
await typeOut(firstMessage + "\n");
send(firstMessage);
