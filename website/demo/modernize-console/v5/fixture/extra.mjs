// The parts of the console that the fourth cut shows and the rebuild's record does not hold: the bank's experience
// standard, its probe and the project's, the proposed screens, review gates, the plan with its agents, and the
// project's own exit condition. All of it is written for the film.
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = join(DIR, "..", "..");
const WEBAPP = join(ROOT, "v3", "webapp");
const TASKS = join(ROOT, "..", "modernize-walkthrough", "project", "specs", "001-loan-applications", "tasks.md");
const SYSTEM = "loan-applications", IDEA = "001-loan-applications", P = `/specify/${SYSTEM}`;
const SPEC = `specs/${IDEA}`;
const BANK = { login: "alex.morgan@northmere.example", source: "akka-login" };
const SOURCE = "https://github.com/northmere-bank/specify-governance";
const NEW = "New loan application", REVIEW = "Review an application", SCREENS = [NEW, REVIEW];

/* ---- The experience standard ---- */
const rule = (id, part, text, setBy = "company", condition = null, group = "") =>
  ({ id, part, rule: text, group, check: condition ? { condition, applies: true } : null, setBy });
export const RULES = [
  rule("XP-DS-1", "design-system", "Screens are built from the Northmere design system."),
  rule("XP-DS-2", "design-system", "A component the design system lacks is proposed to it before it is used."),
  rule("XP-BR-1", "brand", "Colour, type, spacing and radius come from the brand tokens.", "company", "EXP-TOKENS-ONLY"),
  rule("XP-BR-2", "brand", "The Northmere mark is used at its given sizes and is never recoloured."),
  rule("XP-A-1", "accessibility", "Every screen meets WCAG 2.1 at level AA.", "company", "EXP-A11Y-WCAG-2.1-AA"),
  rule("XP-A-2", "accessibility", "Every task can be completed with a keyboard alone."),
  rule("XP-W-1", "writing", "An error says what happened and what the person can do next."),
  rule("XP-W-2", "writing", "Money is written with its separators, and a term says its unit."),
  rule("XP-P-1", "patterns", "A decision a person cannot undo asks first and names what follows."),
  rule("XP-P-2", "patterns", "Pages load within the Core Web Vitals targets.", "company", "PERF-WEB-VITALS"),
  rule("PXP-W-1", "writing", "A refusal names the lending rule the application did not meet, and its limit.", "project", "LOAN-REFUSAL-NAMES-RULE"),
];
const PARTS = [["design-system", "Design system"], ["brand", "Brand"], ["accessibility", "Accessibility"], ["writing", "Writing"], ["patterns", "Patterns"]];
const byId = (id) => RULES.find((r) => r.id === id);

function experienceStandard(answer) {
  const company = RULES.filter((r) => r.setBy === "company"), project = RULES.filter((r) => r.setBy === "project");
  const checked = RULES.filter((r) => r.check).length;
  answer(`${P}/design/experience`, {
    company: { rules: company.length, standard: true, policy: ".akka/governance/policy.yaml", source: SOURCE, fetchedAt: "2026-11-02T08:40:00Z" },
    project: { rules: project.length, file: ".akka/experience.yaml", exists: true },
    checked: { total: RULES.length, checked, readOnly: RULES.length - checked, unresolved: 0 },
    parts: PARTS.map(([part, name]) => ({ part, name, rules: RULES.filter((r) => r.part === part) })),
    tokens: {
      colours: { setBy: "company", items: [{ name: "Northmere green", value: "#0F4C3A" }, { name: "Branch green", value: "#17694F" }, { name: "Mint", value: "#E6F2EC" }, { name: "Ink", value: "#17211D" }, { name: "Alert red", value: "#A3261C" }] },
      type: { setBy: "company", family: "Georgia headings, Segoe UI text", scale: [{ name: "Title", size: 34, weight: 600 }, { name: "Heading", size: 22, weight: 600 }, { name: "Body", size: 17, weight: 400 }, { name: "Detail", size: 15, weight: 400 }] },
      shape: { setBy: "company", items: [{ name: "Radius", kind: "radius", px: 8 }, { name: "Spacing", kind: "spacing", px: 4 }, { name: "Rules", kind: "line", px: 1 }] },
    },
    groups: [], screens: [{ name: "Form with answer", line: "The entry form on the left and the answer on the right.", setBy: "company" }, { name: "Review with facts", line: "The facts on the left and the decision on the right.", setBy: "company" }],
    problems: [],
  });
  for (const r of RULES) answer(`${P}/design/experience/rules/${r.id}`, { rule: r, setIn: r.setBy === "company" ? SOURCE : ".akka/experience.yaml", changeable: r.setBy === "project",
    verification: r.check ? { method: "drives the UI in a browser", detail: "akka_browser" } : null });
  answer(`${P}/design/experience/deriving`, { ideas: [], problems: [] });
}

/* ---- The proposed screens: the bank's own web screens, as single self-contained files ---- */
const CSS = readFileSync(join(WEBAPP, "app.css"), "utf8");
const inline = (html) => html.replace(/<link rel="stylesheet" href="app\.css">/, `<style>${CSS}</style>`).replace(/<link rel="icon"[^>]*>/, "").replace(/<script>[\s\S]*?<\/script>/, "").replace(/<!--[\s\S]*?-->/, "");
const APP = readFileSync(join(WEBAPP, "app.html"), "utf8");
const answered = (rules) => `<div class="card"><h2>Application LA-000413</h2><p class="answer no">Not eligible</p><p>This application did not meet the lending rules. It has not been sent to the approvers.</p>${rules ? '<div class="rule" data-new="The lending rule not met, and its limit"><strong>Amount is above the largest allowed for this product</strong>A Small Business Loan may be at most 100,000. This application asks for 120,000.<br><small data-new="The policy section the rule comes from">Lending policy, section 2: Products</small></div>' : ""}<div class="actions"><button class="alt" type="button">Correct and submit again</button></div></div>`;
const officer = (rules) => inline(APP).replace('id="amount" inputmode="numeric" placeholder="Amount"', 'id="amount" value="120,000"').replace('id="term" inputmode="numeric" placeholder="Months"', 'id="term" value="60"')
  .replace('<div id="answer"><div class="empty">The answer appears here as soon as the application is submitted.</div></div>', `<div id="answer">${answered(rules)}</div>`);
const HTML = {
  "new-loan-application.1": officer(false),
  "new-loan-application.2": officer(true),
  "review-an-application.1": inline(readFileSync(join(WEBAPP, "approver.html"), "utf8")),
};
const mockFile = (name) => `.akka/record/${IDEA}/mocks/${name}.html`;
const screenFile = (screen) => `.akka/screens/${screen}.html`;
export const COMMENT = "Show which lending rule the application did not meet, and its limit.";

// state: "waiting" both wait; "sentback" the officer's screen is sent back; "again" its second version waits; "accepted".
function mocks(answer, state) {
  const v2 = state === "again" || state === "accepted";
  const accepted = (version) => ({ against: 0, at: "2026-11-02T15:10:00Z", by: BANK, kind: "accepted", version });
  const mock = (screen, title, about, usedBy, version, st) => ({
    about, accepted: st === "accepted" ? accepted(version) : null, change: "new", current: 0, drawnAgainst: 0, file: mockFile(`${screen}.${version}`), others: [], rules: null, screen,
    sentBack: st === "sent-back" ? { kind: "sent-back", against: 0, by: BANK, at: "2026-11-02T14:20:00Z", comment: COMMENT, version } : null, stale: false, state: st, title, today: null, usedBy, version,
  });
  const list = [
    mock("new-loan-application", NEW, "A loan officer enters an application and reads the answer.", "Loan officer", v2 ? 2 : 1, state === "accepted" ? "accepted" : state === "sentback" ? "sent-back" : "waiting"),
    mock("review-an-application", REVIEW, "An approver reads an eligible application and approves or rejects it.", "Approver", 1, state === "accepted" ? "accepted" : "waiting"),
  ];
  const n = (s) => list.filter((m) => m.state === s).length;
  answer(`${P}/ideas/${IDEA}/mocks`, { allAccepted: state === "accepted", idea: IDEA, mocks: list,
    figures: { accepted: n("accepted"), changed: 0, new: 2, removed: 0, rules: null, screens: 2, sentBack: n("sent-back"), waiting: n("waiting") } });
  for (const [name, text] of Object.entries(HTML)) answer(`${P}/file?path=${encodeURIComponent(mockFile(name))}`, { path: mockFile(name), text });
}

function screens(answer, shipped) {
  const items = [["new-loan-application", NEW, "Loan officer", "new-loan-application.2", 2, "A loan officer enters an application and reads the answer."], ["review-an-application", REVIEW, "Approver", "review-an-application.1", 1, "An approver reads an eligible application and approves or rejects it."]];
  const one = ([screen, title, usedBy, mock, version, about]) => ({ definedBy: { about, change: "new", idea: IDEA, mock: mockFile(mock), shippedAt: "2026-11-11T09:24:00Z", title: "Loan applications", version }, file: screenFile(screen), openIdeas: 0, screen, title, usedBy, version: 1 });
  answer(`${P}/design/screens`, { accepted: shipped ? 2 : 0, adding: [], beingAdded: 0, beingChanged: 0, changing: [], cut: null, damaged: [], ideasUnread: [], withoutMock: 0, folder: ".akka/screens/",
    groups: shipped ? [{ usedBy: "Loan officer", screens: [one(items[0])] }, { usedBy: "Approver", screens: [one(items[1])] }] : [] });
  for (const it of items) {
    answer(`${P}/design/screens/${it[0]}`, { ...one(it), rules: null, changedBy: [], history: [] });
    answer(`${P}/file?path=${encodeURIComponent(screenFile(it[0]))}`, { path: screenFile(it[0]), text: HTML[it[3]] });
  }
}

/* ---- Discover's Experience step and Specify's experience requirements ---- */
const APPLIES = [["XP-DS-1", SCREENS], ["XP-BR-1", SCREENS], ["XP-BR-2", SCREENS], ["XP-A-1", SCREENS], ["XP-A-2", SCREENS], ["XP-W-1", [NEW]], ["XP-W-2", SCREENS], ["XP-P-1", [REVIEW]], ["PXP-W-1", [NEW]]];
const NOT = [["XP-DS-2", "No component the design system lacks is needed."], ["XP-P-2", "Conform measures it on the running service."]];
function discoverExperience(answer, settled) {
  const s = (value) => (settled ? { answer: value, by: BANK.login, date: "2026-11-02" } : null);
  const questions = [
    { id: "XQ-1", question: "An application can fail more than one lending rule. The standard does not say how many a refusal shows.", nearestRule: "PXP-W-1", recommended: "Show every rule it did not meet, each with its limit.", history: [] },
    { id: "XQ-2", question: "An approver reads an application on a screen the officer filled. The standard does not say whether the officer is named there.", nearestRule: "XP-P-1", recommended: "Yes. The approver sees who entered the application.", history: [] },
  ].map((q) => ({ ...q, settled: s(q.recommended) }));
  answer(`${P}/discovery/topics/${SYSTEM}/experience`, {
    topic: SYSTEM, file: `discovery/${SYSTEM}/experience.yaml`, exists: true,
    counts: { rules: RULES.length, applies: APPLIES.length, doesNotApply: NOT.length, notPlaced: 0, screens: 2, new: 2, changed: 0, questions: 2, toSettle: settled ? 0 : 2 },
    screens: SCREENS.map((name) => ({ name, change: "new" })), questions,
    applies: APPLIES.map(([id, on]) => ({ rule: byId(id), screens: on, allScreens: on.length === 2, answeredBy: [] })),
    doesNotApply: NOT.map(([id, why]) => ({ rule: byId(id), why })), notPlaced: [], problems: [],
  });
}
function specExperience(answer) {
  const req = [["XP-DS-1", "Both screens MUST be built from the Northmere design system."], ["XP-BR-1", "Colour, type, spacing and radius on both screens MUST come from the brand tokens."], ["XP-A-1", "Both screens MUST meet WCAG 2.1 at level AA."], ["XP-A-2", "Entering and deciding an application MUST be possible with a keyboard alone."], ["PXP-W-1", "A not-eligible answer MUST name each lending rule the application did not meet, and its limit."], ["XP-P-1", "Rejecting an application MUST ask first and require a reason."]];
  answer(`${P}/specs/${IDEA}/experience`, { spec: IDEA, topics: [SYSTEM], problems: [],
    requirements: req.map(([id, text], i) => ({ id: `XR-00${i + 1}`, text, ruleId: id, rule: byId(id), screens: id === "PXP-W-1" ? [NEW] : id === "XP-P-1" ? [REVIEW] : SCREENS, allScreens: !["PXP-W-1", "XP-P-1"].includes(id), problem: null })) });
}

function tracedSpec(answer, fixture, read) {
  const spec = structuredClone(read(fixture("companion-loan-applications.json"), `${P}/specs/${IDEA}`));
  const tasks = spec.tasks.groups.flatMap((g) => g.tasks);
  spec.requirements.forEach((r, i) => { const t = tasks[(i * 5 + 3) % tasks.length]; t.text += ` (${r.id})`; });
  const byId = new Map(tasks.map((t) => [t.id, t]));
  spec.tasks.groups = taskPhases().map((p) => ({ id: String(p.n), name: p.name, tasks: p.tasks.map((t) => byId.get(t.id)).filter(Boolean) }));
  answer(`${P}/specs/${IDEA}`, spec);
}

function sources(answer) {
  const project = join(ROOT, "..", "modernize-walkthrough", "project");
  for (const file of readdirSync(join(project, "src"), { recursive: true }).filter((f) => f.endsWith(".java"))) {
    const path = `src/${file.replaceAll("\\", "/")}`;
    answer(`${P}/file?path=${encodeURIComponent(path)}`, { path, text: readFileSync(join(project, path), "utf8") });
  }
}

/* ---- Probes ---- */
function probes(answer, fixture, read, approved, starting) {
  const base = read(fixture("companion-specify-changes.json"), "/specify/loan-origination/discovery/probes").probes.filter((p) => p.source === "built in");
  const own = (name, answers, effect, needs, does, run, what) => ({ name, group: "Behaviour", answers, effect, needs: [needs], needsOneOf: false, studyLevels: ["run"], source: "project", does, run, timeoutSeconds: 600, what,
    approval: approved ? { decision: "approved", by: BANK.login, at: "2026-11-02T10:05:00Z", note: "" } : null, needsApproval: true, approvalStale: false, programChanged: false });
  const list = [
    { name: "personal-data-map", group: "Interface and reachability", answers: "which tables, columns and log statements hold personal data, by the bank's field list", effect: "passive", needs: ["source"], needsOneOf: false, studyLevels: ["read", "run", "diff"], source: "company",
      does: "Reads the source and the schema files and lists where personal data is kept. It runs nothing and calls nothing.", run: ["python3", "policy/probes/personal_data_map.py"], timeoutSeconds: 120, what: "sha256:4c0d71e2",
      approval: { decision: "approved", by: BANK.login, at: "2026-10-19T14:02:00Z", note: "" }, needsApproval: false, approvalStale: false, programChanged: false },
    own("database-query", "what the core banking database holds for the questions asked", "read", "database", "Runs read-only queries against the core banking database and reports counts, the schema and masked values. It changes nothing.",
      ["python3", `discovery/${SYSTEM}/evidence/database_queries.py`, "--url-env", "FINERACT_DB_URL"], "sha256:9a3e55b1"),
    own("test-applications", "what the existing system does when loan applications are submitted to it", "change", "http", "Submits test applications to the running test copy at the edge of each lending rule and reads the decision each one gets. It creates application records in that copy.",
      ["python3", `discovery/${SYSTEM}/evidence/test_applications.py`], "sha256:e27d0f4c"),
    ...base,
  ];
  answer(`${P}/discovery/probes`, { refusals: [], probes: starting ? list.map((p) => ({ ...p, needs: ["source"], needsOneOf: false })) : list });
}

/* ---- Exit conditions from the bank's governance policy: its privacy, security, model risk and architecture reviews ---- */
// [id, review, subject, condition, how it is checked, the check, stage, signed by a person]
export const COMPANY = [
  ["BANK-PRIV-DATA-MAP", "privacy", "security-compliance", "Every table, column and log statement that holds personal data is listed in the personal-data map.", "reads project files", "personal-data-map probe", "review", false],
  ["BANK-PRIV-NO-ID-IN-LOGS", "privacy", "security-compliance", "No log line holds an applicant's name, national identification number, date of birth, address or email address.", "runs a command", "mvn -q test -Dtest=LogPrivacyTest", "review", false],
  ["BANK-PRIV-ID-BY-ROLE", "privacy", "security-compliance", "An applicant's identifiers are returned only to a caller whose role may see them.", "runs a command", "mvn -q test -Dtest=IdentifierAccessTest", "review", false],
  ["BANK-SEC-IDENTITY", "security", "security-compliance", "Every endpoint rejects a request that carries no valid bank identity.", "runs a command", "mvn -q test -Dtest=EndpointIdentityTest", "review", false],
  ["BANK-SEC-VULNERABILITIES", "security", "pipeline-scanning", "No dependency has a known vulnerability rated high or critical.", "runs a scanner", "dependency scan of the built service", "release", false],
  ["BANK-RISK-HUMAN-DECLINES", "model risk", "security-compliance", "A person decides every declined application.", "runs a command", "mvn -q test -Dtest=DeclineDecisionTest", "review", false],
  ["BANK-RISK-DECISION-RECORD", "model risk", "data-integrity", "Every decision is recorded with its reasons and the person who made it.", "runs a command", "mvn -q test -Dtest=DecisionRecordTest", "review", false],
  ["BANK-RISK-CONTEST-REVIEWER", "model risk", "security-compliance", "A contested decision goes to a reviewer who did not make it.", "runs a command", "mvn -q test -Dtest=ContestReviewerTest", "release", false],
  ["BANK-ARCH-DECISIONS", "architecture", "documentation-training", "Every architecture decision is recorded with its reason and accepted by the architecture review board.", "reads a review record", "docs/adr accepted by the board", "release", true],
];
const company = ([id, , subject, invariant, method, detail, tier, signed], result) => ({ id, tier: "product", dod_type: subject, provenance: "organization", invariant, signal: "static", probe: "", pass: "",
  autonomy: signed ? "human-signoff" : "auto", check: "inline", default_level: "ON", ship_tier: tier, level: "ON", locked: true, source: "corporate", included: true, default_ship_tier: tier, result,
  verification: { method, detail }, citedBy: [], signoff: signed ? { decision: "signed", by: "Architecture review board", at: "2026-11-10T15:20:00Z", note: "" } : null, own: false, ownCheck: null, commandApproved: true, commandHash: null });

/* ---- Exit conditions: the project's, with the fields the console's management screens read ---- */
const DETAIL = { "EXP-TOKENS-ONLY": "token scan of the built screens", "EXP-A11Y-WCAG-2.1-AA": "akka_browser + axe audit", "LOAN-REFUSAL-NAMES-RULE": "mvn -q test -Dtest=RefusalTest", "PERF-WEB-VITALS": "akka_browser perf trace" };
function auditors(answer, fixture, read, { signed }) {
  const old = read(fixture("companion-loan-applications.json"), `${P}/auditors`);
  const cond = (id, invariant, ownCheck, tier, result) => ({ id, tier: "product", dod_type: "functional", provenance: "developer", invariant, signal: ownCheck?.form ?? "static", probe: "", pass: "", autonomy: "auto", check: "inline", default_level: "ON-BUT-DEV-CONFIGURABLE",
    ship_tier: tier, level: "ON-BUT-DEV-CONFIGURABLE", locked: false, source: "custom", included: true, default_ship_tier: tier, result, verification: { method: "runs a command", detail: DETAIL[id] ?? "" }, citedBy: [], signoff: null, own: false, ownCheck: null, commandApproved: false, commandHash: null });
  const green = { status: "GREEN", detail: "", verified_at: "2026-11-10T13:08:00Z" };
  const conditions = old.conditions.map((c) => ({ own: false, ownCheck: null, commandApproved: false, commandHash: null, signoff: null, ...c, source: ["akka", "corporate", "custom"].includes(c.source) ? c.source : "custom" }));
  const add = (c) => { const i = conditions.findIndex((x) => x.id === c.id); if (i < 0) conditions.push(c); else conditions[i] = c; };
  add(cond("EXP-TOKENS-ONLY", "Screens take every colour, size and space from the brand tokens.", null, "review", green));
  add(cond("EXP-A11Y-WCAG-2.1-AA", "The UI meets WCAG 2.1 AA accessibility.", null, "review", signed ? green : { status: "OPEN", detail: "needs a sign-off", verified_at: "2026-11-10T13:08:00Z" }));
  add(cond("LOAN-REFUSAL-NAMES-RULE", "Every refusal names the lending rule and its limit.", null, "review", green));
  add(cond("PERF-WEB-VITALS", "Core Web Vitals meet target thresholds.", null, "release", green));
  for (const c of COMPANY) add(company(c, green));
  answer(`${P}/auditors`, { ...old, conditions });
}

/* ---- Review gates ---- */
// The data model gate holds Phase 2. The bank's four release reviews and the cutover plan are gates before release
// (phase 0); each is approved by its own reviewer, whose login the approval records.
const REVIEWER = (who) => ({ login: `${who}@northmere.example`, source: "akka-login" });
const gate = (id, phase, kind, what, artifact, approver, approved, by = BANK) => ({ id, phase, kind, what, artifact: `${SPEC}/${artifact}`, screen: null, approver, version: 1, declaredAt: "2026-11-04T09:20:00Z", declaredBy: BANK,
  state: approved ? "approved" : "waiting", approved: approved ? { by, at: approved, note: "" } : null, reason: null,
  approvable: !approved, digest: null });
export const RELEASE_GATES = [
  ["G-2", "Privacy", "the privacy review", "reviews/privacy.md", "privacy office", "privacy.office", "2026-11-10T14:05:00Z"],
  ["G-3", "Information security", "the information security review", "reviews/information-security.md", "information security", "infosec", "2026-11-10T14:25:00Z"],
  ["G-4", "Model risk", "the model risk review", "reviews/model-risk.md", "model risk", "model.risk", "2026-11-10T14:50:00Z"],
  ["G-5", "Architecture", "the architecture review", "reviews/architecture.md", "architecture review board", "architecture.board", "2026-11-10T15:20:00Z"],
];
// state: "none", "planned" (every gate waits), "held" or "approved" (the data model approved); reviews: how many of
// the four release reviews are approved; cutover: whether operations approved the cutover plan.
function gates(answer, state, reviews, cutover) {
  answer(`${P}/ideas/${IDEA}/gates`, { idea: IDEA, gates: state === "none" ? [] : [
    gate("G-1", 2, "data-model", "the data model of a loan application", "data-model.md", "owner of lending operations", state === "planned" ? null : "2026-11-05T08:50:00Z"),
    ...RELEASE_GATES.map(([id, kind, what, file, approver, login, at], i) => gate(id, 0, kind, what, file, approver, i < reviews ? at : null, REVIEWER(login))),
    gate("G-6", 0, "cutover-plan", "the cutover plan", "cutover.md", "operations", cutover ? "2026-11-10T16:00:00Z" : null, REVIEWER("operations")),
  ] });
}

/* ---- The files the gates open: what each review is judged on, with Conform's results once it has run ---- */
const CONDITIONS = {
  privacy: ["BANK-PRIV-DATA-MAP", "BANK-PRIV-NO-ID-IN-LOGS", "BANK-PRIV-ID-BY-ROLE"],
  security: [["PROJ-SCAN-SAST-CLEAN", "Static analysis reports no critical findings."], ["SEC-SECRETS-NOT-COMMITTED", "No secret or credential is committed to the repository."], ["NEVER-UNPINNED-DEP", "Every dependency is held at a fixed version, with a lockfile."], ["SEC-AUTHZ-ENFORCED", "Every endpoint rejects a request it is not authorized to serve."], "BANK-SEC-IDENTITY", "BANK-SEC-VULNERABILITIES"],
  risk: ["BANK-RISK-HUMAN-DECLINES", "BANK-RISK-DECISION-RECORD", "BANK-RISK-CONTEST-REVIEWER"],
  architecture: ["BANK-ARCH-DECISIONS"],
};
function reviewFiles(answer, checked) {
  const said = Object.fromEntries(COMPANY.map((c) => [c[0], c[3]]));
  const table = (list) => ["| Condition | What it states | Result |", "|---|---|---|",
    ...list.map((c) => { const [id, text] = Array.isArray(c) ? c : [c, said[c]]; return `| ${id} | ${text} | ${checked ? "Met, November 10" : "Not run yet"} |`; })].join("\n");
  const file = (path, text) => answer(`${P}/file?path=${encodeURIComponent(`${SPEC}/${path}`)}`, { path: `${SPEC}/${path}`, text });
  const book = "The reviewer receives the System book for audit, with applicant data withheld.";
  file("reviews/privacy.md", `# Privacy review\n\nThe bank's governance policy requires a privacy review before a system that decides loans is released. The privacy office approves this gate.\n\n## Conditions\n\n${table(CONDITIONS.privacy)}\n\n## What the review reads\n\n- The personal-data map, docs/privacy/personal-data-map.md, written by the personal-data-map probe.\n- ${book}\n`);
  file("reviews/information-security.md", `# Information security review\n\nThe bank's governance policy requires an information security review before release. Information security approves this gate.\n\n## Conditions\n\n${table(CONDITIONS.security)}\n\n## What the review reads\n\n- The static analysis and dependency scan reports of the built service.\n- ${book}\n`);
  file("reviews/model-risk.md", `# Model risk review\n\nThe bank's model risk policy covers every system that decides loans. Model risk approves this gate.\n\n## Conditions\n\n${table(CONDITIONS.risk)}\n\n## What the review reads\n\n- The lending rules, as the specification states them, and the decision record of each application.\n- ${book}\n`);
  file("reviews/architecture.md", `# Architecture review\n\nThe architecture review board approves this gate.\n\n## Conditions\n\n${table(CONDITIONS.architecture)}\n\n## What the review reads\n\n- The architecture decisions, docs/adr, each with its reason.\n- The architecture map on the Design page.\n- The return from Review to Plan on November 9: every eligibility check waited on a call to the core banking system. The changed plan keeps each client's open loans in ClientOpenLoansEntity, kept current by events from core banking.\n- ${book}\n`);
  file("cutover.md", `# Cutover plan\n\nOperations approves this plan before lending moves from Fineract to the new system.\n\n## 1. Run side by side\n\nEvery application goes to Fineract and to the new system. The applicant receives Fineract's decision. Both decisions are recorded as a pair.\n\n## 2. Compare\n\nThe exit condition CUTOVER-DECISIONS-MATCH states that every decision the new system makes matches Fineract's, or that the difference is explained. Conform checks it each day.\n\n## 3. Switch\n\nWhen the condition has been met for thirty days, applications go only to the new system. Fineract stays available to read, so the bank can switch back.\n`);
  file("data-model.md", `# Data model of a loan application\n\nThe owner of lending operations approves this gate before Phase 2.\n\nA loan application holds its client, its product, amount and term, the facts about the client when it was submitted, each eligibility answer, the decision, and the hand-over to core banking.\n`);
}

/* ---- The plan: the real task list laid out in ten phases, with agents working in parallel ---- */
const PHASES = [["Core banking connection", "Ph1"], ["Lending rules and the application record", "Ph2"], ["Submitting and the answer", "Ph3"], ["Deciding", "Ph4"], ["Hand-over", "Ph5"], ["Counts and keeping records", "Ph6"], ["Screens", "Ph7"], ["Polish", "Ph8"]];
function readTasks() {
  const lines = readFileSync(TASKS, "utf8").split(/\r?\n/).filter((l) => /^- \[.\] T\d+/.test(l));
  return lines.map((l) => {
    const id = /T\d{3}/.exec(l)[0], ph = /\[(Ph\d)\]/.exec(l)?.[1] ?? "Ph8", story = /\[(US\d)\]/.exec(l)?.[1] ?? null;
    const text = l.replace(/^- \[.\] T\d+\s*/, "").replace(/\[[^\]]*\]\s*/g, "").replace(/`/g, "");
    const title = text.split(/[:(.]\s| in src| in `| — /)[0].slice(0, 72).trim();
    const deps = [...(/depends on ([^)]*)/.exec(l)?.[1] ?? "").matchAll(/T\d{3}/g)].map((m) => m[0]);
    const files = [...l.matchAll(/`(src\/[^`]+|discovery\/[^`]+)`/g)].map((m) => m[1]).slice(0, 3);
    return { id, ph, story, title, deps, files, parallel: l.includes("[P]"), text };
  });
}
export function taskPhases() {
  const all = readTasks();
  return PHASES.map(([name, ph], i) => ({ id: `P${i + 1}`, n: i + 1, name, tasks: all.filter((t) => t.ph === ph) }));
}
// done: tasks finished, counted in phase order. agents: how many tasks run at once. ask: a question holds two tasks.
function plan(answer, { done, agents: working, ask, held, runId, startedAt, running }) {
  const phases = taskPhases(), order = phases.flatMap((p) => p.tasks.map((t) => ({ ...t, phase: p.id })));
  const at = (min) => new Date(Date.parse(startedAt) + min * 60_000).toISOString().replace(/\.\d+Z$/, "Z");
  const rest = order.slice(done);
  const asked = ask ? rest.slice(working, working + 2).map((t) => t.id) : [];
  const live = rest.slice(0, working).filter((t) => !(held && t.phase === "P8")).map((t, i) => ({ id: t.id, agent: `agent-${i + 1}`, t }));
  const tasks = order.map((t, i) => {
    const a = live.find((x) => x.id === t.id), isAsked = asked.includes(t.id), isHeld = held && t.phase === "P8";
    const state = i < done ? "done" : a ? "running" : isAsked ? "needs" : isHeld ? "needs-blocked" : i < done + working + 5 ? "ready" : "not-ready";
    return { id: t.id, phase: t.phase, story: t.story, title: t.title, parallel: t.parallel, deps: t.deps, addedIn: 1, state, agent: a?.agent ?? null, after: null, wait: isAsked ? "implement:question:Q-3" : null,
      done: i < done ? { seq: 6, run: runId, agent: `agent-${(i % 4) + 1}`, minutes: 3 + ((i * 7) % 23), costUsd: Math.round((0.3 + ((i * 13) % 29) / 10) * 100) / 100 } : null, hold: null, next: false, owner: null };
  });
  const decision = { id: "Q-3", question: "How long may the eligibility check wait for core banking before it answers?", owner: "owner of lending operations",
    options: [{ key: "A", text: "Ten seconds, then ask the officer to submit again." }, { key: "B", text: "Thirty seconds, and keep the application as being checked until core banking answers." }, { key: "C", text: "Wait without a limit." }],
    recommended: "B", reason: "No application is lost, and the officer sees that it is still being checked.", phase: "P3", raised: { at: at(52), run: runId, agent: "agent-2", turn: 18 }, blocks: asked, status: "open", decided: null };
  const minutes = (n) => Array.from({ length: 10 }, (_, k) => ({ turns: (k * 3 + n) % 4, toolCalls: (k + n * 2) % 4, tokens: ((k * 7 + n * 5) % 11) * 2600 }));
  const agents = running ? live.map((x, i) => ({ id: x.agent, n: i + 1, model: "claude-opus-5-5", phase: x.t.phase, task: x.id, taskSince: at(50 + i), startedAt: at(2 + i), endedAt: null, ticked: [], turns: 31 + i * 9, tokens: 940_000 + i * 310_000, costUsd: 2.1 + i * 0.7,
    activity: { lastAt: at(58), kind: ["edit", "test", "edit", "command"][i % 4], what: null, open: false, minutes: minutes(i + 1) } })) : [];
  const doneIds = new Set(order.slice(0, done).map((t) => t.id));
  const ps = phases.map((p) => {
    const d = p.tasks.filter((t) => doneIds.has(t.id)).length, here = agents.filter((a) => a.phase === p.id).map((a) => a.id);
    return { id: p.id, n: p.n, name: p.name, story: null, gate: "", total: p.tasks.length, done: d, doneHere: d, agents: here, state: d === p.tasks.length ? "done" : here.length || p.tasks.some((t) => t.id === order[done]?.id) ? "active" : "not-started" };
  });
  const version = { v: 1, seq: 5, run: runId, at: startedAt, by: "tasks", note: "", phaseCount: 8, taskCount: order.length, approved: true, added: [], removed: [] };
  answer(`${P}/ideas/${IDEA}/plan`, {
    idea: IDEA, runStatus: running ? { engine: "claude-code", agentsReason: null, check: { available: false, reason: "Claude Code takes no question until the run ends" }, stopAgent: { available: false, reason: "Claude Code cannot stop one sub-agent of a run" } } : null,
    visit: { seq: 6, station: "implement", n: 1, startedAt, endedAt: running ? null : at(190), outcome: running ? null : "ok", superseded: false, latest: true },
    version, versions: [version], baseline: 1,
    counts: { total: order.length, done, doneHere: done }, phases: ps, tasks, ready: tasks.filter((t) => t.state === "ready").map((t) => t.id), agents,
    waits: ask ? [{ id: "implement:question:Q-3", kind: "question", who: "you", title: decision.question, tasks: asked, decision: "Q-3" }] : [], decisions: ask ? [decision] : [], changes: null, projection: null,
  });
  // The visits before Implement, so a past station's plan band can be worked out: the plan's first version came at Tasks.
  const before = [["discover", "11-02T09:00", "11-02T09:30"], ["specify", "11-03T09:00", "11-03T09:20"], ["clarify", "11-03T14:00", "11-03T14:30"], ["plan", "11-04T09:00", "11-04T09:13"], ["tasks", "11-04T13:00", "11-04T13:05"]]
    .map(([station, from, to], i) => ({ seq: i + 1, station, n: 1, startedAt: `2026-${from}:00Z`, endedAt: `2026-${to}:00Z`,
    outcome: "ok", superseded: false, costUsd: 0, planVersion: station === "tasks" ? 1 : 0, ticks: [], agents: [] }));
  answer(`${P}/ideas/${IDEA}/plan/visits`, { limitUsd: 200, versions: [{ v: 1, phases: phases.map((p) => ({ id: p.id, name: p.name, gate: null, story: null })), tasks: order.map((t) => t.id) }], removed: [], visits: before });
  for (const a of agents) {
    const t = order.find((x) => x.id === a.task), turn = (n, more) => ({ n, at: at(50 + n), agent: a.id, ...more });
    const turns = [turn(1, { kind: "model", model: a.model, text: `Starting ${t.id}: ${t.title}.` }), turn(2, { kind: "tool", tool: { name: "Read", arg: t.files[0] ?? `${SPEC}/plan.md`, summary: "loaded", result: "" } }),
      turn(3, { kind: "model", model: a.model, text: "The task's file is read against the data model. Writing it now." }), turn(4, { kind: "tool", tool: { name: "Write", arg: t.files[0] ?? `${SPEC}/tasks.md`, summary: "written", result: "" } }), turn(5, { kind: "tool", tool: { name: "akka_maven_compile", arg: "", summary: "passed", result: "" } })];
    answer(`${P}/ideas/${IDEA}/runs/${runId}/transcript?agent=${a.id}`, { run: runId, total: turns.length, cursor: "0", nextCursor: null, turns, q: null, matches: [], policyError: null });
  }
  return ask ? { decision, asked } : {};
}

export function extraAnswers({ answer, fixture, read, flags }) {
  experienceStandard(answer);
  mocks(answer, flags.mocks);
  screens(answer, flags.shipped);
  discoverExperience(answer, flags.settled);
  specExperience(answer);
  tracedSpec(answer, fixture, read);
  sources(answer);
  probes(answer, fixture, read, flags.probesApproved, flags.starting);
  auditors(answer, fixture, read, flags);
  gates(answer, flags.gates, flags.reviews ?? 0, flags.cutover ?? false);
  reviewFiles(answer, flags.checked ?? false);
  answer(`${P}/start-choices`, { basis: "no-idea", from: null, lane: "akka", skipped: [], skippedMore: false });
  return flags.plan ? plan(answer, flags.plan) : {};
}
