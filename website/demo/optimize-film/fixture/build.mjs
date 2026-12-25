// Builds the demo fixture for the Optimize walkthrough: one week of the Loan Origination Assistant's AI spend,
// told the same way on every page the film visits. The console's own demo data was written page by page and
// does not reconcile, and the film follows one change across eight pages.
//   node website/demo/optimize-film/fixture/build.mjs [--state=before|after] [--to=<fixtures folder>]
// The shapes of the answers come from capture/reads/*.json, which capture/reads.mjs recorded from the console.
// The figures are the film's own (storyboard-walkthrough.md, "Figures the fixture must hold"), and this file is
// the one place they are written. The console's demo mode reads every JSON file in its fixtures folder, and this
// file's name sorts first, so its answers win where another fixture answers the same read.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
const READS = join(DIR, "..", "capture", "reads");
const arg = (name, dflt) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? dflt;
const STATE = arg("state", "before");
const TO = arg("to", "C:/Users/tyler/kc-optimize-film/apps/local-console/src/core/demo/fixtures");
const AFTER = STATE === "after";
// The moment the console is opened at (--now). The demo store moves every time in an answer by the gap between
// the page's clock and the file's date, so the file is dated at that moment and the times stay as written here.
const NOW = arg("now", "2026-11-24T19:00:20Z");

/* ---------- what the console read, as recorded ---------- */
const recorded = readdirSync(READS).filter((f) => f.endsWith(".json")).flatMap((f) => JSON.parse(readFileSync(join(READS, f), "utf8")));
/** The recorded answer to the first read whose address has every one of `parts`, as a copy to change. */
const template = (...parts) => {
  const hit = recorded.find((r) => parts.every((p) => r.url.includes(p)));
  if (!hit) throw new Error(`no recorded read has ${parts.join(" and ")}`);
  return structuredClone(hit.body);
};
const answers = [];
const answer = (api, path, body, method = "GET") => answers.push({ method, api, path, status: 200, body });

/* ---------- the week, as cells that every division adds up from ----------
   One cell is one use case on one model. spend and prior are the week and the week before, in dollars.
   read and write are tokens a request. The applicant questions are the row the film follows: 10,600 tokens read
   at $2.40 a million and 600 written at $16.00 a million are $0.035 a request. */
const UC = { applicant: ["a1c9e210", "applicant-question"], eligibility: ["b7d40f3c", "eligibility-assessment"], notice: ["c93e11a8", "adverse-action-notice"],
  deadline: ["d05f72e4", "deadline-extension"], document: ["e61a8b90", "document-check"], none: ["", ""] };
const CELLS = [
  { uc: "applicant", model: "frontier-large", team: "customer-support", agent: "applicant-support", ex: 61900, spend: 2165, exPrior: 54600, prior: 1620, read: 10600, write: 600 },
  { uc: "eligibility", model: "frontier-large", team: "lending-operations", agent: "eligibility-assessor", ex: 9250, spend: 1203, exPrior: 8790, prior: 1130, read: 46000, write: 1200 },
  { uc: "notice", model: "reasoner-pro", team: "compliance", agent: "notice-writer", ex: 2580, spend: 722, exPrior: 2500, prior: 700, read: 18000, write: 2400, reason: 3600 },
  { uc: "deadline", model: "reasoner-pro", team: "customer-support", agent: "deadline-extension-judge", ex: 930, spend: 260, exPrior: 876, prior: 245, read: 18000, write: 2400, reason: 3600 },
  { uc: "deadline", model: "frontier-mini", team: "customer-support", agent: "deadline-extension-judge", ex: 1000, spend: 77, exPrior: 974, prior: 75, read: 180000, write: 11500 },
  { uc: "document", model: "frontier-mini", team: "lending-operations", agent: "support-answer-judge", ex: 54800, spend: 241, exPrior: 52300, prior: 230, read: 10600, write: 600 },
  { uc: "none", model: "frontier-large", team: "lending-operations", agent: "", ex: 60, spend: 3, exPrior: 40, prior: 2, read: 16000, write: 700 },
  { uc: "none", model: "frontier-mini", team: "lending-operations", agent: "", ex: 6040, spend: 141, exPrior: 2660, prior: 62, read: 60000, write: 2600 },
];
// After the change the week before is the week the film opened on, and every use case but one had the same week
// again. The applicant questions are answered by frontier-mini, at $0.0044 a request.
if (AFTER) { for (const c of CELLS) Object.assign(c, { prior: c.spend, exPrior: c.ex }); Object.assign(CELLS[0], { model: "frontier-mini", spend: 272 }); }
const SYSTEM = "loan-origination";
// The share of each use case's prompt tokens that the provider read from its cache. The applicant questions change
// the start of their prompt on every request, so almost none of it is read from the cache. The use cases answered by
// frontier-mini share one figure: were they to differ, a change in their mix alone would move the model's share
// from week to week, and Savings would raise that as a finding.
const CACHED = { applicant: 0.004, eligibility: 0.46, notice: 0.31, deadline: 0.44, document: 0.44, none: 0.44 };

const money = (n) => n.toFixed(16);
const tokensOf = (cells, ex) => {
  const t = { input: 0, cacheRead: 0, cacheWrite: 0, output: 0, reasoning: 0 };
  // A cell's prompt tokens are split into those the provider read from its cache, those it wrote to the cache, and
  // the rest, which are paid at the full input price.
  for (const c of cells) {
    const prompt = c[ex] * c.read, read = Math.round(prompt * CACHED[c.uc]), wrote = Math.round(prompt * CACHED[c.uc] * 0.08);
    t.input += prompt - read - wrote; t.cacheRead += read; t.cacheWrite += wrote; t.output += c[ex] * c.write; t.reasoning += c[ex] * (c.reason ?? 0);
  }
  return { total: t.input + t.cacheRead + t.cacheWrite + t.output + t.reasoning, ...t, measured: ["INPUT", "CACHE_READ", "CACHE_WRITE", "OUTPUT", "REASONING"] };
};
/** The usage of some cells in the week (ex, spend) or in the week before (exPrior, prior). */
const usage = (cells, ex = "ex", spend = "spend") => {
  const n = cells.reduce((a, c) => a + c[ex], 0);
  return { tags: {}, exchanges: n, outcomes: { refused: Math.round(n * 0.004), failed: Math.round(n * 0.002) },
    spend: { value: money(cells.reduce((a, c) => a + c[spend], 0)), per: "period", unit: "USD" }, tokens: tokensOf(cells, ex),
    unpriced: { exchanges: 0, tokens: 0 }, findings: [] };
};
const differenceOf = (now, was) => ({ exchanges: now.exchanges - was.exchanges,
  spend: { value: money(Number(now.spend.value) - Number(was.spend.value)), per: "period", unit: "USD" },
  tokens: Object.fromEntries(Object.entries(now.tokens).map(([k, v]) => [k, typeof v === "number" ? v - was.tokens[k] : v])) });

/* ---------- the ways a period is divided ---------- */
const KEYS = {
  model: (c) => ({ model: c.model }),
  useCase: (c) => ({ useCase: UC[c.uc][0], useCaseLabel: UC[c.uc][1] }),
  system: () => ({ systemId: SYSTEM }),
  service: () => ({ serviceId: SYSTEM }),
  agent: (c) => ({ agentId: c.agent }),
  app: (c) => ({ app: { "customer-support": "applicant-portal", "lending-operations": "underwriting-desk", compliance: "notice-batch" }[c.team] }),
  "tag:team": (c) => ({ tags: { team: c.team } }),
};
/** The rows of a division such as "useCase,model": one for each distinct value, in order of spend. */
const divide = (by, row) => {
  const parts = by.split(","), groups = new Map();
  for (const c of CELLS) {
    const keys = Object.assign({}, ...parts.map((p) => KEYS[p](c))), id = JSON.stringify(keys);
    if (!groups.has(id)) groups.set(id, { keys, cells: [] });
    groups.get(id).cells.push(c);
  }
  return [...groups.values()].map((g) => row(g.keys, g.cells)).sort((a, b) => b.sort - a.sort).map(({ sort, ...r }) => r);
};
const worked = (cells, ex, spend) => {
  const u = usage(cells, ex, spend), conversations = Math.round(u.exchanges / 1.9);
  return { conversations, ungrouped: Math.round(u.exchanges * 0.04), spend: u.spend, tokens: u.tokens,
    costPer: { value: money(Number(u.spend.value) / conversations), per: "completed conversation", unit: "USD" },
    tokensPer: { value: (u.tokens.total / conversations).toFixed(4), per: "completed conversation", unit: "" } };
};
const complete = { state: "complete", exchangesRefused: 0, exchangesFailed: 0, artifactsUnreadable: 0, hoursUnknown: 0, hoursNotAccumulated: 0 };

const spendBody = (by) => {
  const b = template("/api/optimize/spend?", "by=useCase");
  b.division = { by }; b.completeness = complete; b.findings = [];
  b.completedWork = { ...b.completedWork, ...worked(CELLS, "ex", "spend") };
  b.total = usage(CELLS);
  b.rows = divide(by, (keys, cells) => { const u = usage(cells); return { ...keys, ...u, tags: keys.tags ?? {}, sort: Number(u.spend.value) }; });
  return b;
};
const compareBody = (by) => {
  const b = template("/api/optimize/spend/compare", "by=model");
  b.division = { by };
  for (const [side, ex, spend] of [["period", "ex", "spend"], ["against", "exPrior", "prior"]]) {
    b[side].completeness = complete; b[side].findings = []; b[side].permanence = "reported";
    b[side].completedWork = { ...b[side].completedWork, ...worked(CELLS, ex, spend) };
  }
  b.permanence = "reported";
  const now = usage(CELLS), was = usage(CELLS, "exPrior", "prior");
  b.total = { tags: {}, period: now, against: was, difference: differenceOf(now, was) };
  b.completedWorkDifference = { value: money(Number(b.period.completedWork.costPer.value) - Number(b.against.completedWork.costPer.value)), per: "completed conversation", unit: "USD" };
  b.rows = divide(by, (keys, cells) => { const p = usage(cells), a = usage(cells, "exPrior", "prior");
    return { ...keys, tags: keys.tags ?? {}, period: p, against: a, difference: differenceOf(p, a), sort: Number(p.spend.value) }; });
  return b;
};
// The console asks for a division by its `by` parameter. The demo store answers a read with the recorded answer
// whose query is most like the request's, so each answer names the period's parameters too: with them it ties
// the console's own answer for the same division, and this file wins a tie.
for (const by of ["model", "useCase", "useCase,model", "model,useCase", "system", "app", "tag:team", "system,service,agent"]) {
  answer("optimize", `/spend?from=film&to=film&by=${encodeURIComponent(by)}`, spendBody(by));
  answer("optimize", `/spend/compare?from=film&to=film&againstFrom=film&againstTo=film&by=${encodeURIComponent(by)}`, compareBody(by));
}
// Savings reads each whole day of the week by itself, to state a saving as a range per day. A day is its share of
// the week's requests, tokens and cost; the weekend is quieter. The dates are those of the film's own moment (NOW
// in ../walkthrough/capture/lib.mjs).
const COUNTS = new Set(["exchanges", "refused", "failed", "total", "input", "cacheRead", "cacheWrite", "output", "reasoning", "conversations", "ungrouped"]);
const share = (node, k, key) => {
  if (Array.isArray(node)) return node.map((v) => share(v, k));
  if (typeof node === "number") return COUNTS.has(key) ? Math.round(node * k) : node;
  if (!node || typeof node !== "object") return node;
  if (key === "spend" && typeof node.value === "string") return { ...node, value: money(Number(node.value) * k) };
  return Object.fromEntries(Object.entries(node).map(([name, v]) => [name, share(v, k, name)]));
};
[["18", 0.156], ["19", 0.158], ["20", 0.152], ["21", 0.112], ["22", 0.108], ["23", 0.154]].forEach(([day, k]) => {
  const from = `2026-11-${day}T00:00:00Z`, to = `2026-11-${String(Number(day) + 1)}T00:00:00Z`;
  answer("optimize", `/spend?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&by=${encodeURIComponent("useCase,model")}`, share(spendBody("useCase,model"), k));
});

/* ---------- the use cases the gateway recognizes, and the model each is routed to ---------- */
{
  const named = Object.entries(UC).filter(([, [id]]) => id), all = CELLS.reduce((n, c) => n + c.ex, 0);
  answer("optimize", "/routing/use-cases", { useCases: named.map(([uc, [id, label]], i) => { const requests = CELLS.filter((c) => c.uc === uc).reduce((n, c) => n + c.ex, 0);
    return { id, label, requests, share: requests / all, spread: 0.97 - 0.015 * i, settled: true }; }), belowThreshold: 0, belowThresholdShare: 0, capInForce: false });
  // One version each: the model the use case has been answered by since it was named. After the change the
  // applicant questions have a second version, on the smaller model.
  for (const [uc, [, label]] of named) {
    const first = uc === "applicant" ? "frontier-large" : CELLS.find((c) => c.uc === uc).model;
    const version = (number, model, reason, publishedAt) => ({ number, destinations: [{ model, mode: "FLEET", sharePercent: 100 }], author: "officer@example.com", reason, publishedAt });
    const versions = [version(1, first, null, "2026-10-14T16:20:00Z")];
    if (AFTER && uc === "applicant") versions.push(version(2, "frontier-mini", "applicant-questions-mini promoted", "2026-11-25T17:40:00Z"));
    answer("optimize", `/routing/policies/${label}`, { useCase: label, versions, veto: null, updatedAt: versions.at(-1).publishedAt });
  }
}

// Every request in the film goes through the gateway, so no usage is imported from outside it.
answer("optimize", "/spend?from=film&to=film&by=model&imported=true", { ...spendBody("model"), imported: { basis: "imported", exchanges: 0, tokens: 0, spend: "0", unit: "USD", unpriced: 0, rows: [] } });

/* ---------- why the week cost more than the week before: the causes add up to the change ---------- */
{
  const b = template("/optimize/spend/bridge");
  const term = (name, parts) => ({ term: name, amount: parts.reduce((a, [, n]) => a + n, 0),
    useCases: parts.map(([uc, amount]) => (uc === "none" ? { useCase: "", label: null, noUseCase: true, amount } : { useCase: UC[uc][0], label: UC[uc][1], amount })) });
  b.prior = 4064; b.current = 4812; b.catalogVersion = 3;
  b.terms = AFTER
    ? [term("volume", []), term("mix", [["applicant", -1893]]), term("prompt", []), term("cache", []), term("response", []), term("price", []), { term: "other", amount: 0, useCases: [] }]
    : [term("volume", [["applicant", 390], ["eligibility", 60], ["notice", 22], ["none", 19], ["document", 11], ["deadline", 10]]), term("mix", []),
       term("prompt", [["applicant", 155], ["none", 61], ["eligibility", 13], ["deadline", 7]]), term("cache", []), term("response", []), term("price", []), { term: "other", amount: 0, useCases: [] }];
  if (AFTER) { b.prior = 4812; b.current = 2919; }
  answer("companion", "/optimize/spend/bridge", b, "POST");
}

/* ---------- the price catalog: three models, each price with its source and date ---------- */
{
  const b = template("/api/optimize/pricing/catalog");
  const entry = (name, provider, input, cacheRead, cacheWrite, output, reasoning) => ({ ...b.models[0], model: { provider, name, version: "1" }, servedName: name, assigned: false,
    input, cacheRead, cacheWrite, output, reasoning, version: 3, sourceUrl: `https://${provider}.example/pricing`, asOf: "2026-11-10", note: null, allocation: null });
  b.models = [entry("frontier-large", "vendor-a", 2.4, 0.24, 3, 16, null), entry("reasoner-pro", "vendor-b", 6, 0.6, 7.5, 30, 30), entry("frontier-mini", "vendor-c", 0.3, 0.03, 0.375, 2, null)];
  // A version is published before it takes effect.
  b.publishedAt = new Date(Date.parse(b.effectiveAt) - 2 * 3600e3).toISOString();
  answer("optimize", "/pricing/catalog", b);
  // The versions before it: the catalog opened with two models, and a price changed once before this version.
  const version = (n, daysBefore, models) => { const at = Date.parse(b.effectiveAt) - daysBefore * 86400e3;
    return { version: n, effectiveAt: new Date(at).toISOString(), publishedAt: new Date(at - 2 * 3600e3).toISOString(), models }; };
  answer("optimize", "/pricing/catalog/versions", { versions: [version(3, 0, 3), version(2, 27, 3), version(1, 70, 2)] });
}

/* ---------- the month's budgets: the system's, and one for each team ----------
   November has 30 days and the film stands on day 22. Before the change the system is projected over its budget;
   after it, within. */
{
  const b = template("/optimize/budgets/assess");
  const period = { kind: "month", from: "2026-11-01T00:00:00Z", to: "2026-12-01T00:00:00Z", label: "November 2026" };
  // A budget with no hard cap carries no cap at all.
  const budget = (base, id, name, scope, owner, amount, burn, point, low, high, status, runOut) => (({ cap, ...rest }) => rest)({ ...base, id, name, scope, owner: { name: owner, email: `${owner.toLowerCase().replace(/[^a-z]+/g, ".")}@northmere.example` },
    period, amount, burn, planToDate: Math.round((amount * 22) / 30), ahead: +(burn / ((amount * 22) / 30) - 1).toFixed(3),
    currentRate: { amount: Math.round(burn / 16), per: "weekday" }, dailyAllowance: Math.max(0, Math.round((amount - burn) / 8)),
    forecast: { ...base.forecast, point, range: { low, high } }, runOut: runOut ? { on: runOut, from: runOut, to: runOut } : null, status,
    since: "2026-11-18T08:00:00Z", thresholds: [], hardCap: false });
  const team = (value) => ({ division: "team", key: "team", value, narrow: null, keys: [{ by: "tag:team", value }] });
  const [g, t] = b.budgets;
  b.period = { label: "November 2026", from: period.from, to: period.to, day: 22, days: 30 };
  b.gateway = { burn: 14960, amount: 20000 }; b.systemShare = 14960; b.armed = 0;
  b.budgets = AFTER
    ? [budget(g, "gateway", "All traffic", g.scope, "A. Morgan", 20000, 14960, 19620, 19240, 20010, "within", null),
       budget(t, "team-customer-support", "Customer support team", team("customer-support"), "M. Ortiz", 10500, 7780, 9580, 9390, 9780, "within", null),
       budget(t, "team-lending-operations", "Lending operations team", team("lending-operations"), "D. Okafor", 7000, 4937, 6910, 6770, 7050, "at-risk", null),
       budget(t, "team-compliance", "Compliance team", team("compliance"), "A. Lindqvist", 3300, 2243, 3130, 3070, 3190, "within", null)]
    : [budget(g, "gateway", "All traffic", g.scope, "A. Morgan", 20000, 14960, 20930, 20510, 21350, "forecast-over", "2026-11-29"),
       budget(t, "team-customer-support", "Customer support team", team("customer-support"), "M. Ortiz", 10500, 7780, 10430, 10220, 10640, "at-risk", null),
       budget(t, "team-lending-operations", "Lending operations team", team("lending-operations"), "D. Okafor", 7000, 4937, 6910, 6770, 7050, "at-risk", null),
       budget(t, "team-compliance", "Compliance team", team("compliance"), "A. Lindqvist", 3300, 2243, 3130, 3070, 3190, "within", null)];
  answer("companion", "/optimize/budgets/assess", b, "POST");
}

/* ---------- avoidable cost by kind, and the two opportunities the film reads ---------- */
{
  const b = template("/companion/optimize/efficiency");
  const kind = (k, current, prior) => ({ ...b.wasteByKind.find((w) => w.kind === k), current, prior });
  b.wasteByKind = [kind("cache", 612, 498), kind("duplicates", 203, 188), kind("attempts", 148, 131)];
  b.failedSpend = { current: 148, prior: 131, unavailable: null };
  b.cacheReadShare = { current: 0.004, prior: 0.006, unavailable: null };
  b.promptTokensPerRequest = { current: 10600, prior: 9870, unavailable: null };
  const cache = b.opportunities.find((o) => o.kind === "cache"), repeats = b.opportunities.find((o) => o.kind === "duplicates");
  b.opportunities = [
    { ...cache, id: "cache:applicant-question:frontier-large:applicant-support", title: "Cache applicant-support's stable prompt prefix", useCase: "applicant-question", agent: "applicant-support",
      perDay: { low: 58, high: 81 }, facts: [{ label: "Measured on", value: "61,900 requests from applicant-support" }, { label: "Stable prefix", value: "8,900 tokens, estimated · one fingerprint on 99.1% of requests" },
        { label: "Cache-read share", value: "0.4% · down 0.2 points from 0.6%" }, { label: "Rates", value: "Catalog version 3: input $2.40, cache read $0.24, cache write $3.00 per million" }] },
    { ...repeats, id: "duplicates:applicant-question:frontier-large:applicant-support", title: "Answer repeated applicant questions once", useCase: "applicant-question", agent: "applicant-support", caller: null,
      perDay: { low: 17, high: 29 } },
  ];
  b.savingsAvailable = { perDay: { low: 75, high: 110 }, noQualityRisk: { low: 75, high: 110 }, scope: "all" };
  // After the change the same prompts go to frontier-mini at an eighth of the price, so an eighth remains avoidable.
  const after = (body) => { const small = JSON.parse(JSON.stringify(body).replaceAll("frontier-large", "frontier-mini").replace("input $2.40, cache read $0.24, cache write $3.00", "input $0.30, cache read $0.03, cache write $0.375"));
    small.wasteByKind = [kind("cache", 77, 612), kind("duplicates", 26, 203), kind("attempts", 148, 148)];
    small.failedSpend = { current: 148, prior: 148, unavailable: null };
    small.opportunities[0].perDay = { low: 7, high: 10 }; small.opportunities[1].perDay = { low: 2, high: 4 };
    small.savingsAvailable = { perDay: { low: 9, high: 14 }, noQualityRisk: { low: 9, high: 14 }, scope: "all" };
    return small; };
  answer("companion", "/optimize/efficiency", AFTER ? after(b) : b, "POST");
  answer("companion", "/optimize/efficiency/dismissals", { dismissals: [] });
}

/* ---------- the changes: proposed before the film's change is made, and in the ledger after it ---------- */
{
  const b = template("/companion/optimize/changes");
  const proposed = b.changes.find((c) => c.state === "proposed" && c.kind === "model-swap"), live = b.changes.find((c) => c.id === "2026-09-20-ticket-summary");
  const swap = { ...proposed, id: "2026-11-20-applicant-question", title: "applicant-question on frontier-mini", scope: { useCase: "applicant-question", ruleset: null, rule: null }, from: "frontier-large", to: "frontier-mini",
    proposedAt: "2026-11-20T09:00:00Z", proposedBy: "officer@example.com",
    estimate: { ...proposed.estimate, perDay: { low: 248, high: 279 }, basis: "Trial on the seven days ended November 19, 2026" },
    quality: { decision: "meets", difference: -0.6, interval: { low: -1.9, high: 0.7 }, tolerance: 3, note: null }, trial: { requests: 600, of: 61900, cost: 2.64, state: "done" } };
  b.changes = AFTER
    ? [{ ...live, ...swap, state: "live", approvedAt: "2026-11-24T20:30:00Z", liveSince: "2026-11-28T17:40:00Z", estimate: { ...swap.estimate, frozenAt: "2026-11-24T20:30:00Z" }, quality: null, trial: null,
        realized: { ...live.realized, window: { from: "2026-11-28T18:00:00Z", to: "2026-12-03T18:00:00Z" }, days: 5, of: 7, perDay: 262, estimateAtVolume: { low: 248, high: 279 }, status: "within", catalogVersion: 3, rolling: 262 } }]
    : [swap];
  answer("companion", "/optimize/changes?profile=default", b);
}

/* ---------- the gateway's coverage: every agent of the system sends its requests through the gateway ---------- */
{
  const b = template("/companion/gateway/coverage");
  const one = b.agents[0];
  const agent = (name, calls, model, minutesAgo) => ({ ...one, agent: name, modelCalls: calls, viaGateway: calls, direct: 0, lastDirect: null, modelsDirect: [], modelsViaGateway: [model],
    lastViaGateway: new Date(Date.now() - minutesAgo * 60000).toISOString() });
  b.agents = [agent("applicant-support", 61900, AFTER ? "frontier-mini" : "frontier-large", 1), agent("deadline-extension-judge", 1930, "reasoner-pro", 6), agent("eligibility-assessor", 9250, "frontier-large", 2),
    agent("notice-writer", 2580, "reasoner-pro", 9), agent("support-answer-judge", 54800, "frontier-mini", 1)];
  b.quiet = []; b.traces = 130460;
  answer("companion", `/gateway/coverage?system=${SYSTEM}&days=7`, b);
}

/* ---------- routing is unlocked, except while the owner looks into the rolled back experiment (--lock=on) ---------- */
answer("optimize", "/routing/lock", arg("lock", "off") === "on"
  ? { locked: true, lockedBy: "officer@example.com", lockedAt: new Date(Date.parse(NOW) - 40 * 60e3).toISOString(), reason: "Looking into the eligibility experiment before any routing change." }
  : { locked: false });
// The chain in force names its two callouts in plain words: public material does not name the proxy's contracts.
{
  const b = template("/optimize/routing/info");
  b.pipeline.chains.forEach((c) => { c.callout = c.callout === "ext-proc" ? "request path" : "authorization"; });
  b.dataPlane.address = "https://gateway.northmere.example";
  answer("optimize", "/routing/info", b);
}

/* ---------- the conversations behind the costliest row: Activity's conversations, one conversation, its trace ----------
   The console's sample has applicant-support on frontier-mini with a five thousand token prompt. In the film it
   answers on frontier-large until the change, with the eleven thousand token prompt the week's figures rest on. */
const SUPPORT_MODEL = AFTER ? "frontier-mini" : "frontier-large", SUPPORT_VENDOR = AFTER ? "vendor-c" : "vendor-a";
const RATE = { "frontier-large": [2.4, 16], "frontier-mini": [0.3, 2] }[SUPPORT_MODEL];
const PROMPT = 11040 / 5088, ANSWER = 1.19;
const costOf = (input, output) => +((input * RATE[0] + output * RATE[1]) / 1e6).toFixed(6);
/** A recorded answer about applicant-support, on the film's model, prompt and prices. The judge's own spans are left as they are. */
const support = (node) => {
  if (Array.isArray(node)) return node.map(support);
  if (typeof node === "string") return node.replaceAll("frontier-mini", SUPPORT_MODEL).replaceAll("stub-frontier", SUPPORT_VENDOR).replace("Use case applicant-support matched", "Use case applicant-question matched");
  if (!node || typeof node !== "object") return node;
  if (node.component === "support-answer-judge") return node;
  const out = Object.fromEntries(Object.entries(node).map(([k, v]) => [k, support(v)]));
  if (typeof node.tokens?.input === "number") {
    const input = Math.round(node.tokens.input * PROMPT), output = Math.round(node.tokens.output * ANSWER);
    out.tokens = { ...node.tokens, input, output, total: input + output };
    if (typeof node.cost === "number") out.cost = costOf(input, output);
  }
  if (typeof node["gen_ai.usage.input_tokens"] === "number") { out["gen_ai.usage.input_tokens"] = Math.round(node["gen_ai.usage.input_tokens"] * PROMPT); out["gen_ai.usage.output_tokens"] = Math.round(node["gen_ai.usage.output_tokens"] * ANSWER); }
  for (const k of ["classifier.label", "x-optimize-use-case"]) if (out[k] === "applicant-support") out[k] = "applicant-question";
  if (out.name === "Use case" && out.value === "applicant-support") out.value = "applicant-question";
  return out;
};
{
  const CONV = "support-A-1088-0b7e", FLOW = "flow-f7b5e911", TRACE = "8e2e8c3967e66f88abb3549633c61b1e";
  answer("companion", `/traces/conversations/${CONV}`, support(template(`/traces/conversations/${CONV}`)));
  answer("companion", `/traces/flows/flow/${FLOW}`, support(template(`/traces/flows/flow/${FLOW}`)));
  answer("companion", `/traces/${TRACE}`, support(template(`/traces/${TRACE}`)));

  // The week's applicant-support conversations, the costliest first. The three the console's sample holds open to
  // their own turns; the others are rows of the list.
  const list = template("/traces/conversations?", "agent=applicant-support", "sort=cost", "limit=50");
  const own = list.rows.map(support), one = own.find((r) => r.id === CONV);
  const more = [
    ["support-A-1101-7c2a", "Can I change the term of my loan on A-1101 from 48 to 60 months?", 3],
    ["support-A-1042-9f31", "How do I contest the decision on A-1042?", 3],
    ["support-A-1090-22d8", "I uploaded my payslip for A-1090. Did you receive it?", 2],
    ["support-A-1104-b0e4", "Why do you need three months of bank statements for A-1104?", 2],
    ["support-A-1088-6a17", "Can I get more time to send my bank statement for A-1088?", 2],
    ["support-A-1077-3e9c", "When will I hear back about A-1077?", 1],
    ["support-A-1095-c5b2", "What does the status DOCUMENTS_REQUESTED mean on A-1095?", 1],
    ["support-A-1110-08fd", "Is my application A-1110 complete?", 1],
    ["support-A-1069-d471", "Can someone call me about A-1069?", 1],
  ].map(([id, firstMessage, turns], i) => {
    const input = Math.round(one.tokens.input * turns * (1.04 - 0.013 * i)), output = Math.round(one.tokens.output * turns * (1.1 - 0.02 * i));
    const startedAt = new Date(Date.parse(one.startedAt) - (i + 1) * 47 * 60e3).toISOString();
    return { ...one, id, firstMessage, turns, flows: turns, tokens: { ...one.tokens, input, output, total: input + output }, cost: costOf(input, output),
      startedAt, endedAt: new Date(Date.parse(startedAt) + turns * 41e3).toISOString(), durationMs: turns * 2700 + 310 * i,
      evaluations: { ...one.evaluations, passed: turns } };
  });
  const rows = [...own, ...more].sort((a, b) => b.cost - a.cost);
  // The same conversations where a row of Costs opens in place: the use case's costliest, by their ids.
  answer("optimize", `/spend/conversations?from=film&to=film&limit=200&useCase=${UC.applicant[0]}`, { ranking: { of: "cost" }, filter: { useCase: UC.applicant[0] },
    rows: rows.map((r) => ({ conversation: r.id, systemId: "loan-origination", tags: {}, exchanges: r.turns, spend: { value: r.cost.toFixed(4), per: "period", unit: "USD", absent: "" }, unpriced: { exchanges: 0, tokens: 0 } })) });
  const WEEK = 48300, DONE = 46100, tokens = tokensOf(CELLS.filter((c) => c.uc === "applicant"), "ex"), spend = CELLS[0].spend;
  const summary = (conversations, completed, cost, outcomes) => ({ ...list.summary, conversations, completed, cost,
    tokens: { input: tokens.input + tokens.cacheRead + tokens.cacheWrite, output: tokens.output, total: tokens.total, cached: tokens.cacheRead },
    agents: [{ ...list.summary.agents[0], agent: "applicant-support", conversations, completed, cost,
      tokens: { input: tokens.input + tokens.cacheRead + tokens.cacheWrite, output: tokens.output, total: tokens.total, cached: tokens.cacheRead } }],
    outcomes, flags: [{ flag: "off-flow", conversations: Math.round(conversations * 0.03) }] });
  const all = summary(WEEK, DONE, spend, [{ outcome: "finalized", reason: "Answered", conversations: DONE },
    { outcome: "dropped", reason: "Caller stopped mid-flow", conversations: 1750 }, { outcome: "failed", reason: "Model call failed", conversations: 450 }]);
  const q = "from=film&to=film&service=loan-origination&agent=applicant-support";
  answer("companion", `/traces/conversations?${q}&sort=cost&limit=50`, { ...list, rows, total: WEEK, summary: all });
  answer("companion", `/traces/conversations?${q}&limit=50`, { ...list, rows: [...rows].sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt)), total: WEEK, summary: all });
  answer("companion", `/traces/conversations?${q}&limit=1`, { ...list, rows: rows.slice(0, 1), total: WEEK, summary: all });
  // The week before, which the cards compare with. The console asks for it by its dates, to the minute, counted
  // back from the film's moment (walkthrough/capture/lib.mjs, NOW).
  const PRIOR = "from=2026-11-10T19:00:00.000Z&to=2026-11-17T19:00:00.000Z&service=loan-origination&agent=applicant-support";
  answer("companion", `/traces/conversations?${PRIOR}&limit=1`, { ...list, rows: rows.slice(0, 1), total: 42600,
    summary: summary(42600, 40700, CELLS[0].prior, [{ outcome: "finalized", reason: "Answered", conversations: 40700 }]) });
  // The cards count the conversations of one status each: the failed ones are errors, and none was blocked or refused.
  const none = { ...list, rows: [], total: 0, summary: { ...summary(0, 0, 0, []), flags: [] } };
  answer("companion", `/traces/conversations?${q}&status=error&limit=1`, { ...none, total: 450, summary: summary(450, 0, 14.2, [{ outcome: "failed", reason: "Model call failed", conversations: 450 }]) });
  for (const status of ["blocked", "refused", "exception"]) answer("companion", `/traces/conversations?${q}&status=${status}&limit=1`, none);

  // The agents, each on the model its use case is answered by, with the week's requests and evaluation results.
  const agents = template("/traces/agents?service=loan-origination");
  const AGENT = { "applicant-support": [[SUPPORT_MODEL], "applicant", 59670, 2230], "eligibility-assessor": [["frontier-large"], "eligibility", 8930, 320],
    "notice-writer": [["reasoner-pro"], "notice", 2510, 70], "deadline-extension-judge": [["reasoner-pro", "frontier-mini"], "deadline", 0, 0],
    "support-answer-judge": [["frontier-mini"], "document", 0, 0] };
  for (const r of agents.rows) {
    const [models, uc, passed, failed] = AGENT[r.name], cells = CELLS.filter((c) => c.uc === uc), t = tokensOf(cells, "ex");
    Object.assign(r, { models, calls: cells.reduce((n, c) => n + c.ex, 0), tokens: { input: t.input + t.cacheRead + t.cacheWrite, output: t.output, total: t.total },
      evaluations: { ...r.evaluations, passed, failed, inconclusive: 0 } });
  }
  answer("companion", "/traces/agents?service=loan-origination&limit=50", agents);
}

/* ---------- routing: the destinations, the rulesets, what each route cost, and the preview of one draft rule ----------
   A destination is named as the price catalog names the model it serves, because the preview prices a move by the
   catalog entry of that name. The applicant questions match no rule before the change, so they fall to the default. */
{
  const named = Object.entries(UC).filter(([, [id]]) => id);
  const OWNER = { applicant: "customer-support", eligibility: "lending-operations", notice: "compliance", deadline: "customer-support", document: "lending-operations" };
  const reg = template("/routing/use-cases?registered=true");
  answer("optimize", "/routing/use-cases?registered=true", { ...reg, registered: named.map(([uc, [, label]]) => ({ ...reg.registered[0], slug: label,
    label: label[0].toUpperCase() + label.slice(1).replaceAll("-", " "), owner: OWNER[uc], criticality: uc === "notice" || uc === "eligibility" ? "high" : "medium" })) });
  const manifests = template("/routing/manifests");
  answer("optimize", "/routing/manifests", { ...manifests, manifests: [{ ...manifests.manifests[0], tag: "lending-routing-20261106-1853", useCases: named.length }] });

  const DEST = [["frontier-large", "vendor-a", "the general-purpose default"], ["frontier-mini", "vendor-c", "small and fast"], ["reasoner-pro", "vendor-b", "for work that needs deliberation"]];
  const dest = template("/routing/destinations").destinations[1];
  answer("optimize", "/routing/destinations", { destinations: DEST.map(([name, provider, what]) => ({ ...dest, name, description: `${name}, ${what}`,
    model: `${provider}/${name}:v1`, provider, providerModel: name, routed: "yes" })) });

  const from = (agent) => ({ attribute: "header.x-optimize-app", equals: agent });
  const RULES = [
    { id: "notices-on-reasoner", priority: 100, match: from("notice-writer"), outcome: { toDestination: "reasoner-pro", useCase: "adverse-action-notice" } },
    { id: "eligibility-on-large", priority: 110, match: from("eligibility-assessor"), outcome: { toDestination: "frontier-large", useCase: "eligibility-assessment" } },
    { id: "deadline-by-complexity", priority: 120, match: from("deadline-extension-judge"), outcome: { byClassifier: { classifier: "complexity-router-v2", input: "text.lastUserMessage",
      destinations: { simple: "frontier-mini", complex: "reasoner-pro" }, onFailure: "default", affinity: "conversation" } } },
    { id: "document-check-on-mini", priority: 150, match: from("support-answer-judge"), outcome: { toDestination: "frontier-mini", useCase: "document-check" } },
    { id: "staging-on-mini", priority: 200, match: { attribute: "header.x-optimize-env", equals: "staging" }, outcome: { toDestination: "frontier-mini" } },
  ];
  const DRAFT = { id: "applicant-questions-on-mini", priority: 90, match: from("applicant-support"), outcome: { toDestination: "frontier-mini", useCase: "applicant-question" } };
  const REVISION = AFTER ? 7 : 6;
  const ruleset = { ...template("/routing/rulesets/routing"), revision: REVISION, defaultDestination: "frontier-large",
    destinations: DEST.map(([name, , what]) => ({ label: name, description: `${name}, ${what}` })), rules: AFTER ? [DRAFT, ...RULES] : RULES };
  answer("optimize", "/routing/rulesets/routing", ruleset);
  const list = template("/routing/rulesets");
  answer("optimize", "/routing/rulesets", { ...list, rulesets: list.rulesets.map((r) => (r.name === "routing" ? { ...r, revision: REVISION } : r)) });
  const history = template("/routing/rulesets/routing/history"), at = history.entries.map((e) => e.at);
  const entry = (revision, change, ruleId, caller, when) => ({ revision, change, ...(ruleId ? { ruleId } : {}), caller, at: when });
  answer("optimize", "/routing/rulesets/routing/history", { name: "routing", entries: [entry(1, "created the ruleset", null, "r.chen@example.com", at[0]),
    ...RULES.map((r, i) => entry(i + 2, "added a rule", r.id, i % 2 ? "r.chen@example.com" : "officer@example.com", at[Math.min(i + 1, at.length - 1)])),
    ...(AFTER ? [entry(7, "added a rule", DRAFT.id, "officer@example.com", "2026-11-25T17:40:00Z")] : [])] });

  // The rulesets that tag a request: the team's and the use case's are under the film's names.
  const tags = (path, labels, values) => { const t = template(path); t.destinations = [...labels.map((l) => ({ label: l, description: `${l} work` })), t.destinations.at(-1)];
    t.rules[0].outcome.byAttribute.values = values; answer("optimize", path, t); };
  tags("/routing/rulesets/team", ["customer-support", "lending-operations", "compliance"], { "support-desk": "customer-support", "lending-ops": "lending-operations", "compliance-office": "compliance" });
  tags("/routing/rulesets/use-case", named.map(([, [, label]]) => label), Object.fromEntries(named.map(([, [, label]]) => [label, label])));

  // What each route cost in the week, with its tokens by class: a preview prices a move from these.
  const route = (basis, rule, destination) => ({ basis, ruleset: "routing", revision: REVISION, rule, destination });
  const row = (r, cells) => { const u = usage(cells); return { route: r, exchanges: u.exchanges, spend: u.spend, outcomes: u.outcomes, tokens: u.tokens, sort: Number(u.spend.value) }; };
  const cells = (uc, model) => CELLS.filter((c) => c.uc === uc && (!model || c.model === model));
  const fallback = route("default", "", "frontier-large"), moved = route("rule", DRAFT.id, "frontier-mini");
  const rows = [
    ...(AFTER ? [row(moved, cells("applicant")), row(fallback, cells("none", "frontier-large"))] : [row(fallback, [...cells("applicant"), ...cells("none", "frontier-large")])]),
    row(route("rule", "eligibility-on-large", "frontier-large"), cells("eligibility")), row(route("rule", "notices-on-reasoner", "reasoner-pro"), cells("notice")),
    row(route("rule", "deadline-by-complexity", "reasoner-pro"), cells("deadline", "reasoner-pro")), row(route("rule", "deadline-by-complexity", "frontier-mini"), cells("deadline", "frontier-mini")),
    row(route("rule", "document-check-on-mini", "frontier-mini"), cells("document")), row(route("rule", "staging-on-mini", "frontier-mini"), cells("none", "frontier-mini")),
  ].sort((a, b) => b.sort - a.sort).map(({ sort, ...r }) => r);
  answer("optimize", "/spend?from=film&to=film&by=route", { ...template("by=route"), division: { by: "route" }, rows });

  // The preview of the draft: every recorded request of the period read, and those the draft rule would move.
  const pv = template("/routing/previews");
  const run = { ...pv, draft: { ...pv.draft, defaultDestination: "frontier-large", destinations: ruleset.destinations, rules: [DRAFT, ...RULES] }, samplePercent: 100, startedBy: "users/officer",
    progress: { ...pv.progress, requestsRead: 8840 }, unchanged: 2650,
    moves: [{ from: { basis: "default", ruleset: "routing", destination: "frontier-large" }, to: { basis: "rule", ruleset: "routing", rule: DRAFT.id, destination: "frontier-mini" }, requests: 6190, examples: pv.moves[0].examples }],
    notPreviewable: {}, unreadHours: [] };
  answer("optimize", "/routing/previews", run, "POST");
  answer("optimize", `/routing/previews/${pv.id}`, run);
}

/* ---------- the use cases, each week against the week before ----------
   The gateway found the five from the traffic and the owner named them. None changed its model or its traffic in
   the week, so the page raises nothing. */
{
  const a = template("/optimize/use-cases/assess"), sum = (cells, k) => cells.reduce((n, c) => n + c[k], 0);
  const labelled = CELLS.filter((c) => c.uc !== "none"), rest = CELLS.filter((c) => c.uc === "none");
  const each = (cells) => ({ spend: { current: sum(cells, "spend"), prior: sum(cells, "prior") },
    perRequest: { current: +(sum(cells, "spend") / sum(cells, "ex")).toFixed(4), prior: +(sum(cells, "prior") / sum(cells, "exPrior")).toFixed(4) } });
  a.identifiedBy = { ...a.identifiedBy, manifest: "v3", manifestUnread: false };
  a.attributedShare = { current: +(sum(labelled, "spend") / sum(CELLS, "spend")).toFixed(3), prior: +(sum(labelled, "prior") / sum(CELLS, "prior")).toFixed(3) };
  a.useCases = Object.entries(UC).filter(([, [id]]) => id).map(([uc, [id, label]], i) => { const cells = CELLS.filter((c) => c.uc === uc);
    return { ...a.useCases[0], id, label, agreement: 0.99 - 0.01 * i, ...each(cells), requests: { current: sum(cells, "ex"), prior: sum(cells, "exPrior") },
      share: { current: +(sum(cells, "ex") / sum(CELLS, "ex")).toFixed(3), prior: +(sum(cells, "exPrior") / sum(CELLS, "exPrior")).toFixed(3) },
      result: "unchanged", since: null, routingChange: null, mix: [], sent: [], answers: [], bridge: [], opportunities: uc === "applicant" && !AFTER ? 2 : 0 }; })
    .sort((x, y) => y.spend.current - x.spend.current);
  a.noUseCase = { ...a.noUseCase, ...each(rest), belowThresholdShare: 0.031, parts: [
    { part: "rule-answered", spend: { current: rest[1].spend, prior: rest[1].prior } }, { part: "no-rule-answered", spend: { current: rest[0].spend, prior: rest[0].prior } },
    { part: "not-recorded", spend: { current: 0, prior: 0 } }] };
  answer("companion", "/optimize/use-cases/assess", a, "POST");
}

/* ---------- the experiments, at each stage of the film (--try) ----------
   applicant-questions-mini sends a share of the applicant questions to frontier-mini, a step at a time, under two
   limits. eligibility-mini tried the same model on eligibility assessments and crossed its limit at 5%, so the
   gateway rolled it back. A day has 8,840 applicant questions and 1,320 eligibility assessments. */
{
  const STAGES = ["none", "draft", "five", "twentyfive", "fifty", "hundred", "promoted"], TRY = arg("try", AFTER ? "promoted" : "none"), stage = STAGES.indexOf(TRY);
  if (stage < 0) throw new Error(`--try is one of ${STAGES.join(", ")}`);
  const OWNER = "users/officer", LIMITS = [{ figure: "costPerThousand", bound: "max", value: -50 }, { figure: "failedShare", bound: "max", value: 0.5 }];
  const match = (agent) => ({ attribute: "header.x-optimize-app", equals: agent });
  const arm = (destination, exchanges, perThousand, failedShare) => ({ destination, failed: Math.round(exchanges * failedShare / 100), unpriced: 0, exchanges,
    spend: (exchanges * perThousand / 1000).toFixed(4), unit: "USD", costPerThousand: perThousand.toFixed(6), failedShare });
  /** Where the limits stand over the 24 hours to `at`, for a candidate on `percent` of `day` requests. */
  const check = (at, day, percent, baseline, candidate) => { const to = Date.parse(at);
    // At 100% the window still holds the four hours before the last step, when half the requests kept the baseline.
    const n = percent === 100 ? day - Math.round(day / 12) : Math.round(day * percent / 100);
    const arms = { baseline: arm("frontier-large", day - n, ...baseline), candidate: arm("frontier-mini", n, ...candidate) };
    const cost = +((candidate[0] / baseline[0] - 1) * 100).toFixed(4), failed = +(candidate[1] - baseline[1]).toFixed(1);
    const limits = [{ ...LIMITS[0], change: cost, verdict: cost <= -50 ? "within" : "crossed" }, { ...LIMITS[1], change: failed, verdict: failed <= 0.5 ? "within" : "crossed" }];
    return { checkedAt: at, usageThrough: at, window: { from: new Date(to - 24 * 3600e3).toISOString(), to: at, hours: 24, completeness: "complete" }, arms, limits, crossed: limits.some((l) => l.verdict === "crossed") }; };
  const entry = (revision, change, at, more = {}) => ({ revision, change, caller: OWNER, at, ...more });

  // applicant-questions-mini
  const STEPS = [5, 25, 50, 100], step = Math.max(0, Math.min(stage - 1, 4)), percent = step ? STEPS[step - 1] : 0;
  const moves = [
    entry(1, "created", "2026-11-24T20:10:00Z"),
    entry(3, "started", "2026-11-24T20:30:00Z", { reason: "Offline evaluation passed", action: "start", step: 1, candidatePercent: 5 }),
    entry(5, "advanced", "2026-11-25T20:40:00Z", { reason: "5% read within both limits for 24 hours", action: "advance", step: 2, candidatePercent: 25 }),
    entry(7, "advanced", "2026-11-26T20:50:00Z", { reason: "25% read within both limits for 24 hours", action: "advance", step: 3, candidatePercent: 50 }),
    entry(9, "advanced", "2026-11-27T21:00:00Z", { reason: "50% read within both limits for 24 hours", action: "advance", step: 4, candidatePercent: 100 }),
    entry(11, "promoted", "2026-11-28T17:40:00Z", { reason: "100% read within both limits for 20 hours", action: "promote", targetRevision: 7 }),
  ].slice(0, stage);
  const stands = percent ? check(new Date(Date.parse(NOW) - 20e3).toISOString(), 8840, percent, [35, 0.2], [4.38, 0.2 + (step === 3 ? 0.1 : 0)]) : null;
  const kept = stands ? [6, 12, 18].map((h) => ({ at: new Date(Date.parse(stands.checkedAt) - h * 3600e3).toISOString(), ...check(new Date(Date.parse(stands.checkedAt) - h * 3600e3).toISOString(), 8840, percent, [35, 0.2], [4.38, 0.2]) })).reverse() : [];
  const first = { name: "applicant-questions-mini", revision: moves.at(-1)?.revision ?? 1, state: stage === 6 ? "promoted" : stage >= 2 ? "running" : "draft",
    target: { ruleset: "routing", match: match("applicant-support"), priority: 90, baseline: "frontier-large" }, candidate: "frontier-mini", baseline: "frontier-large", steps: STEPS, step,
    candidatePercent: percent, limits: LIMITS, windowHours: 24, onCrossed: "rollback", origin: "2026-11-24-applicant-question-frontier-mini", createdBy: OWNER, createdAt: "2026-11-24T20:10:00Z", history: moves, checks: kept };

  // eligibility-mini, from the second day on
  const crossedAt = "2026-11-26T03:00:00Z", crossed = check(crossedAt, 1320, 5, [130.1, 0.4], [18.9, 1.6]);
  const second = { name: "eligibility-mini", revision: 5, state: "rolled-back", target: { ruleset: "routing", match: match("eligibility-assessor"), priority: 105, baseline: "frontier-large" },
    candidate: "frontier-mini", baseline: "frontier-large", steps: [5, 25, 100], step: 1, candidatePercent: 0, limits: LIMITS, windowHours: 24, onCrossed: "rollback", createdBy: OWNER, createdAt: "2026-11-25T21:00:00Z",
    history: [entry(1, "created", "2026-11-25T21:00:00Z"), entry(3, "started", "2026-11-25T21:10:00Z", { reason: "Offline evaluation passed", action: "start", step: 1, candidatePercent: 5 }),
      { ...entry(5, "rolled-back", crossedAt, { reason: "Failed share over its limit", action: "rollback", step: 1, candidatePercent: 0 }), caller: "experiment-limits" }],
    checks: [{ at: crossedAt, ...crossed, action: { action: "rollback", outcome: "taken" } }] };
  // An experiment of the month before, so the page has a record before the film's own.
  const old = { name: "deadline-complexity-split", revision: 9, state: "promoted", target: { ruleset: "routing", match: match("deadline-extension-judge"), priority: 120, baseline: "reasoner-pro" },
    candidate: "frontier-mini", baseline: "reasoner-pro", steps: [10, 50, 100], step: 3, candidatePercent: 100, limits: LIMITS, windowHours: 24, onCrossed: "hold", createdBy: "users/r.chen", createdAt: "2026-10-19T15:00:00Z",
    history: [entry(1, "created", "2026-10-19T15:00:00Z"), entry(9, "promoted", "2026-10-25T16:30:00Z", { reason: "100% read within both limits", action: "promote" })].map((e) => ({ ...e, caller: "users/r.chen" })), checks: [] };

  const shown = [...(stage >= 3 ? [second] : []), ...(stage >= 1 ? [first] : []), old];
  const rowOf = (e) => ({ name: e.name, state: e.state, ruleset: "routing", candidate: e.candidate, baseline: e.baseline, candidatePercent: e.candidatePercent, step: e.step, stepCount: e.steps.length,
    ...(e.origin ? { origin: e.origin } : {}), createdBy: e.createdBy, createdAt: e.createdAt, updatedAt: e.history.at(-1).at });
  answer("optimize", "/routing/experiments?offset=0&pageSize=200", { experiments: shown.map(rowOf), total: shown.length, offset: 0, pageSize: 100 });
  for (const e of shown) answer("optimize", `/routing/experiments/${e.name}`, e);
  if (stands) answer("optimize", "/routing/experiments/applicant-questions-mini/check", { experiment: first.name, ...stands });
  if (stage >= 3) answer("optimize", "/routing/experiments/eligibility-mini/check", { experiment: second.name, ...crossed });
  const canaries = template("/routing/deployment/canaries");
  answer("optimize", "/routing/deployment/canaries", { ...canaries, tag: "lending-routing-20261106-1853",
    canaries: first.state === "running" ? [{ label: "applicant-question", baseline: "frontier-large", candidate: "frontier-mini", candidatePercent: percent, revision: first.revision, experiment: first.name }] : [] });
}

/* ---------- the training runs, under the lending system's names ----------
   The film only points at training: a small model trained on the system's own recorded applicant questions. The
   console's sample runs are kept as they are, and renamed. */
{
  const NAMES = [["support-triage", "applicant-questions"], ["Routes inbound tickets to a queue.", "Answers applicant questions from the recorded requests."], ["triage-heldout", "questions-heldout"],
    ["billing-intents", "notice-drafts"], ["acme/", "lending/"], ["triage", "questions"]];
  const renamed = (body) => JSON.parse(NAMES.reduce((text, [from, to]) => text.replaceAll(from, to), JSON.stringify(body)));
  // The projects, their scores, the runs and the evaluations, each at the address the console read it by, so the
  // film's answer is the nearest.
  const seen = new Set();
  for (const r of recorded) {
    const path = r.url.split("/api/optimize")[1];
    if (!path || !/^\/training\/(projects|runs|evaluations)(\/[0-9a-f]+\/scores)?(\?|$)/.test(path) || seen.has(path)) continue;
    seen.add(path);
    answer("optimize", path, renamed(r.body));
  }
}

writeFileSync(join(TO, "aaa-film-optimize.json"), JSON.stringify({ recordedAt: NOW, answers }, null, 1));
console.log(`${STATE}: ${answers.length} answers written to ${join(TO, "aaa-film-optimize.json")}`);
