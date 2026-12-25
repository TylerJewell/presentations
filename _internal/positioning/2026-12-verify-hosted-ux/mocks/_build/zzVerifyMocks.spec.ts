/* eslint-disable */
// Verify hosted-services mocks, wave 1 (local console), hosted case. Each screen is the
// live local console at ?demo=on with ops applied to its DOM, saved as a marked copy
// (pink labels from data-new) and a clean copy. Copied into integration-tests/ for a run
// and removed afterwards.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { expect, test } from "./backend";

const BUILD = "C:/Users/tyler/competition/_internal/positioning/2026-12-verify-hosted-ux/mocks/_build";
const OUT = "C:/Users/tyler/competition/_internal/positioning/2026-12-verify-hosted-ux/mocks";
const VX_CSS = readFileSync(`${BUILD}/vx.css`, "utf8");
const ONLY = process.env.MOCK_ONLY ? process.env.MOCK_ONLY.split(",") : null;

const MARK_CSS = `
[data-new]{outline:3px dashed #ff2bd6!important;outline-offset:2px!important}
.mock-wrap{display:block!important;min-width:0}
.mock-label{display:block;width:fit-content;max-width:100%;box-sizing:border-box;margin:0 0 8px;padding:4px 9px;border-radius:3px;background:#ff2bd6;color:#fff;font:600 13px/1.4 system-ui,sans-serif;white-space:normal;overflow-wrap:anywhere;text-align:left;letter-spacing:0;text-transform:none;pointer-events:none}
th > .mock-label,td > .mock-label{max-width:260px;margin:0 0 6px}
`;

// One CLI context and one host for every hosted surface (D5).
const CTX = "production-eu";
const HOST = "api.example-cloud.com";
const HOSTED_TXT = `Hosted in ${CTX} · ${HOST}`;
const HOSTED = `<span class="vx-chip ok">Hosted in ${CTX}</span>`;
const HOSTED_PLAIN = `<span class="vx-chip">Hosted in ${CTX}</span>`;
const LOCAL = `<span class="vx-chip">Local folder</span>`;
const HOLDER = `<div style="white-space:normal">Jordan Lee <span class="vx-chip">as recorded</span><br><span class="vx-muted">Head of compliance</span></div>`;
const JORDAN_MAIL = "jordan.lee@example.com";
const PRIYA_MAIL = "priya.shah@example.com";

type Loc = { sel?: string; text?: string; prefix?: boolean; tag?: string; closest?: string; up?: number };
type Op =
  | { op: "before" | "after" | "prepend" | "append" | "replaceInner"; at: Loc; html: string }
  | { op: "remove" | "removeFollowing" | "label" | "class" | "enable"; at: Loc; label?: string; cls?: string }
  | { op: "replaceText" | "replaceAll" | "replaceExact"; at: Loc; from: string; to: string }
  | { op: "removeAll"; sel: string }
  | { op: "addColumn"; at: Loc; header: string; label?: string; cellLabel?: string; cells: string[] };
type Pre = { click: string } | { wait: string };
interface Screen { n: string; url: string; pre?: Pre[]; ops: Op[] }

// Environment in the top bar, the bottom bar and the environment menu.
const ENV: Op[] = [
  { op: "replaceText", at: { sel: "[data-testid=environment-state]" }, from: "default", to: CTX },
  { op: "replaceAll", at: { sel: "[data-testid=bottom-environment]" }, from: "default", to: `${CTX} · ${HOST}` },
  { op: "replaceAll", at: { sel: "[data-testid=bottom-environment]" }, from: " · demo", to: "" },
  { op: "replaceAll", at: { sel: "body" }, from: "akka CLI: default", to: `akka CLI: ${CTX}` },
  { op: "replaceExact", at: { sel: "body" }, from: "default", to: CTX },
  { op: "replaceAll", at: { sel: "body" }, from: "api.kalix.io:443", to: `${HOST}:443` },
  { op: "replaceAll", at: { sel: "body" }, from: "demo · demo", to: "" },
];
const id = (email: string): Op => ({ op: "replaceAll", at: { sel: "[data-testid=identity]" }, from: "officer@example.com", to: email });

// Source line for the program header, on pages that carry a program-where line.
const SRC: Op = {
  op: "after",
  at: { sel: "[data-testid=program-where]" },
  html: `<div class="vx vx-muted" data-new="Source line: the program's source and read time, for example Hosted in the Acme environment, read 4 minutes ago." style="margin:4px 0 0">${HOSTED_TXT}, read 4 minutes ago</div>`,
};
const DROP_ADVISORY: Op[] = [{ op: "remove", at: { sel: "[data-testid=holds-advisory]" } }];
const DROP_ACTING: Op[] = [{ op: "remove", at: { sel: "[data-testid=acting-as]" } }, { op: "removeAll", sel: "[data-testid=demo-chip]" }];

const SCREENS: Screen[] = [
  // S-0A: Verify row, reachable.
  {
    n: "s0a-environment-reachable",
    url: "/programs?demo=on",
    pre: [{ click: "[data-testid=environment-menu]" }, { wait: "text=Environments" }],
    ops: [
      ...ENV,
      { op: "remove", at: { text: "No demo data answers this read.", tag: "*" } },
      {
        op: "after",
        at: { text: "Environments", tag: "*" },
        html: `<div class="vx" style="padding:10px 16px;border-bottom:1px solid var(--rule)">
  <div data-new="Verify state: the environment's reachability and read time. Retry appears only when a read fails." style="font-weight:600">Verify: ${CTX} · ${HOST}</div>
  <div class="vx-muted" style="margin:2px 0 0">Hosted in ${CTX} · ${HOST} · read 1 minute ago</div>
</div>`,
      },
    ],
  },
  // S-0A: Verify row, unreachable.
  {
    n: "s0a-environment-unreachable",
    url: "/programs?demo=on",
    pre: [{ click: "[data-testid=environment-menu]" }, { wait: "text=Environments" }],
    ops: [
      ...ENV,
      { op: "remove", at: { text: "No demo data answers this read.", tag: "*" } },
      {
        op: "after",
        at: { text: "Environments", tag: "*" },
        html: `<div class="vx" style="padding:10px 16px;border-bottom:1px solid var(--rule)">
  <div data-new="Verify state: the environment's reachability, with the action that clears it." style="font-weight:600">Verify: ${CTX} · ${HOST}</div>
  <div class="vx-muted" style="margin:2px 0 8px">Could not be reached · last read 4 minutes ago, at 9:58 AM</div>
  <button class="vx-btn">Retry now</button>
</div>`,
      },
    ],
  },
  // S-0A: programs list when Verify cannot be read.
  {
    n: "s0a-unreachable-list",
    url: "/programs?demo=on",
    ops: [
      ...ENV,
      {
        op: "before",
        at: { sel: "[data-testid=grid-scroll]" },
        html: `<div class="vx vx-banner" data-new="Read failure: the reason, the retry time and the last content read, shown in place of an empty list.">
  <b>Could not reach the Verify services for ${CTX} at ${HOST}.</b>
  The last read was at 9:58 AM, and the list below is that read. The next retry is at 10:04 AM.
</div>`,
      },
      {
        op: "addColumn",
        at: { text: "Folder", tag: "th" },
        header: "Source",
        label: "Source: where each program is held, as at the last read.",
        cells: [LOCAL, HOSTED, HOSTED, HOSTED, HOSTED],
      },
    ],
  },
  // S-0B: a person with no role in the hosted program.
  {
    n: "s0b-no-role",
    url: "/evidence/holds/consumer-lending-ai?demo=on",
    ops: [
      ...ENV,
      id(PRIYA_MAIL),
      SRC,
      { op: "remove", at: { sel: "[data-testid=hold-place]" } },
      { op: "removeFollowing", at: { sel: "[data-testid=holds-advisory]", up: 1 } },
      {
        op: "after",
        at: { sel: "[data-testid=holds-advisory]", up: 1 },
        html: `<div class="vx vx-card" data-new="No-role panel: the role this page needs, its holder and delegate, and no action.">
  <div class="vx-h">Legal holds need the head of compliance</div>
  <div class="vx-muted" style="font-size:13px;color:var(--foreground);margin-top:6px">You, Priya Shah, hold no role in Consumer lending AI, so this page has nothing for you to act on.
  Jordan Lee holds the head of compliance role, and Omar Haddad is the delegate.</div>
</div>`,
      },
      ...DROP_ADVISORY,
    ],
  },
  // S-0E: a system that belongs to two programs. One of the two is local.
  {
    n: "s0e-program-picker",
    url: "/evidence/holds/consumer-lending-ai?demo=on",
    ops: [
      ...ENV,
      SRC,
      ...DROP_ADVISORY,
      {
        op: "after",
        at: { sel: "[data-testid=back-link]" },
        html: `<div class="vx vx-card" style="margin-top:16px" data-new="Program picker: shows every program the system belongs to, with its source, and asks which one to read.">
  <div class="vx-h">Loan Origination Assistant is in two programs</div>
  <div class="vx-muted">Choose the program this page reads. Nothing is read until you choose.</div>
  <label class="vx-row" style="margin-top:8px"><input type="radio" name="pp"><span><b>Consumer lending AI</b> ${HOSTED}<br><span class="vx-muted">${HOST} · read 4 minutes ago</span></span></label>
  <label class="vx-row"><input type="radio" name="pp"><span><b>Hiring and HR AI</b> ${LOCAL}<br><span class="vx-muted">/Users/demo/programs/hiring-and-hr-ai · setting up; the system is proposed, not yet active</span></span></label>
  <div style="margin-top:10px"><button class="vx-btn primary">Read this program</button></div>
</div>`,
      },
    ],
  },
  // S-A1: programs list. One local row (setting up); the rest are hosted.
  {
    n: "a1-programs-list",
    url: "/programs?demo=on",
    ops: [
      ...ENV,
      {
        op: "before",
        at: { sel: "[data-testid=grid-scroll]" },
        html: `<div class="vx" style="margin:0 0 10px"><span class="vx-seg" data-new="Role filter: shows the programs where I hold a role.">
  <button aria-pressed="true">All programs</button><button aria-pressed="false">Where I hold a role</button></span></div>`,
      },
      { op: "class", at: { sel: "[data-testid=grid-scroll] table" }, cls: "vx-fold" },
      {
        op: "addColumn",
        at: { text: "Folder", tag: "th" },
        header: "Source",
        label: "Source: where each program is held. The one local row is a program still being set up, and it has not moved.",
        cells: [LOCAL, HOSTED, HOSTED, HOSTED, HOSTED],
      },
    ],
  },
  // S-C1: program home, hosted.
  {
    n: "c1-program-home",
    url: "/programs/consumer-lending-ai?demo=on",
    ops: [
      ...ENV,
      { op: "replaceAll", at: { sel: "[data-testid=program-facts]" }, from: "officer@example.com", to: "Alex Morgan" },
      { op: "replaceAll", at: { sel: "[data-testid=program-lifecycle]" }, from: "officer@example.com", to: "Alex Morgan" },
      {
        op: "before",
        at: { text: "Program", tag: "h2", up: 1 },
        html: `<div class="vx vx-muted" data-new="Source line: the program's source and read time, for example Hosted in the Acme environment, read 4 minutes ago." style="margin:-6px 0 14px">${HOSTED_TXT}, read 4 minutes ago</div>`,
      },
      {
        op: "before",
        at: { text: "Lifecycle", tag: "h2", up: 1 },
        html: `<div class="vx vx-card" data-new="Who signed what: each signature and decision, with the person and role.">
  <div class="vx-h2">Who signed what</div>
  <table class="vx-table"><thead><tr><th>When</th><th>What</th><th>Signed by</th><th>Role</th></tr></thead><tbody>
    <tr><td>Nov 12, 2026</td><td>Setup version 2 locked</td><td data-new="Actor line: the name stored with this record when it was written, with the role and the time.">Alex Morgan (as recorded)</td><td>Program owner</td></tr>
    <tr><td>Nov 25, 2026</td><td>Bundle 1 signed, loan origination assistant</td><td>Jordan Lee (as recorded)</td><td>Head of compliance</td></tr>
    <tr><td>Nov 29, 2026</td><td>Exception accepted: declined applicants can contest</td><td>Jordan Lee (as recorded)</td><td>Head of compliance</td></tr>
    <tr><td>Dec 2, 2026</td><td>Cycle 2 assessment frozen</td><td>Sam Okafor (as recorded)</td><td>Delegate for program owner</td></tr>
    <tr><td>Dec 4, 2026</td><td>Control drafted for review: model drift notice</td><td data-new="Drafted by: the person who holds the record, with the tool named in acted_by when an agent wrote it.">Sam Okafor (as recorded), drafted by Akka Specify</td><td>Delegate for program owner</td></tr>
  </tbody></table>
</div>`,
      },
      { op: "label", at: { sel: "[data-testid=program-open-findings]" }, label: "Open findings: each finding with its owner role and due date, read from the evidence service." },
      {
        op: "before",
        at: { text: "Upcoming triggers", tag: "h2", up: 1 },
        html: `<div class="vx vx-card" data-new="Overdue attestations: each attestation past its expiry, read from the evidence service.">
  <div class="vx-h2">Overdue attestations</div>
  <table class="vx-table"><thead><tr><th>Attestation</th><th>Attested by</th><th>Expired</th><th>Owner role</th></tr></thead><tbody>
    <tr><td>Model card for the scoring model</td><td>Example Assurance Ltd</td><td>Nov 30, 2026 <span class="vx-chip bad">Expired</span></td><td>Head of compliance</td></tr>
    <tr><td>Penetration test summary, Q3</td><td>Example Security Partners</td><td>Dec 1, 2026 <span class="vx-chip bad">Expired</span></td><td>Head of compliance</td></tr>
  </tbody></table>
</div>`,
      },
    ],
  },
  // S-J1: bundle signature for the signed-in signer.
  {
    n: "j1-bundle-signature",
    url: "/programs/consumer-lending-ai/cycles/2/sign?demo=on",
    ops: [
      ...ENV,
      id(JORDAN_MAIL),
      SRC,
      ...DROP_ACTING,
      {
        op: "replaceInner",
        at: { sel: "[data-testid=sign-bundles]" },
        html: `<div class="vx" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
  <div class="vx-card" style="margin:0" data-new="Signer: the person signing, their role, and whether they act as a delegate.">
    <div class="vx-h">Sign as Jordan Lee</div>
    <dl class="vx-dl" style="margin-top:8px"><dt>Signed in as</dt><dd>${JORDAN_MAIL}</dd><dt>Role</dt><dd>Head of compliance, principal</dd><dt>Bundle</dt><dd>Loan origination assistant, bundle 2</dd><dt>Author</dt><dd>Alex Morgan (not this signer)</dd></dl>
    <button class="vx-btn primary" style="margin-top:12px">Sign the bundle</button>
  </div>
  <div class="vx-card" style="margin:0" data-new="Platform signing: the key the platform holds for this signer, and the publication status.">
    <div class="vx-h">Platform signing</div>
    <dl class="vx-dl" style="margin-top:8px"><dt>Key</dt><dd>Held by the platform for ${JORDAN_MAIL}</dd><dt>Publication</dt><dd>Waiting: the registry does not yet publish signed bundles</dd><dt>Signed on</dt><dd>Not yet signed</dd></dl>
  </div>
</div>`,
      },
    ],
  },
  // S-J2: signature records on a bundle.
  {
    n: "j2-signature-records",
    url: "/programs/consumer-lending-ai/bundles/loan-origination-assistant/1?demo=on",
    ops: [
      ...ENV,
      SRC,
      ...DROP_ACTING,
      {
        op: "after",
        at: { sel: "[data-testid=bundle-facts]" },
        html: `<div class="vx vx-card" style="margin-top:20px" data-new="Signed record: each signature with its person, role, time and the outputs it releases.">
  <div class="vx-h2">Signature records</div>
  <table class="vx-table"><thead><tr><th>Signature</th><th>Signed by</th><th>Role</th><th>When</th><th>Releases</th></tr></thead><tbody>
    <tr><td>Bundle signature</td><td data-new="Actor line: the name stored with this record when it was written, with the role and the time.">Jordan Lee (as recorded)</td><td>Head of compliance</td><td>Oct 2, 2026, 08:00</td><td>Development pack, test pack</td></tr>
    <tr><td>Implementation signature</td><td>Jordan Lee (as recorded)</td><td>Head of compliance</td><td>Oct 9, 2026, 08:00</td><td>Gateway configuration, legal record</td></tr>
  </tbody></table>
</div>`,
      },
    ],
  },
  // K13: legal holds, enforced in the hosted environment.
  {
    n: "k13-holds",
    url: "/evidence/holds/consumer-lending-ai?demo=on",
    ops: [
      ...ENV,
      SRC,
      {
        op: "addColumn",
        at: { text: "Placed", tag: "th" },
        header: "Placed by",
        cellLabel: "Actor line: the person who placed the hold, their role, and the name stored with the record when it was placed.",
        cells: [HOLDER, HOLDER],
      },
      {
        op: "after",
        at: { sel: "[data-testid=holds-advisory]" },
        html: `<span class="vx-chip ok" data-new="Enforced: this hold blocks deletion and expiry of the records named here. The chip also names the hosted environment that holds the record.">Enforced · Hosted in ${CTX}</span>`,
      },
      ...DROP_ADVISORY,
    ],
  },
  // K14: place a hold. The person placing it is the signed-in head of compliance.
  {
    n: "k14-hold-place",
    url: "/evidence/holds/consumer-lending-ai/place?demo=on",
    ops: [
      ...ENV,
      id(JORDAN_MAIL),
      SRC,
      ...DROP_ADVISORY,
      {
        op: "replaceInner",
        at: { sel: "[data-testid=program-help]" },
        html: `<div class="vx" style="padding:12px 14px;background:var(--surface);border-radius:8px"><b>Held records are not deleted at the end of retention.</b> The head of compliance lifts a hold, and the environment records the lift and its date.
<div data-new="Enforced: a hold blocks deletion and expiry of the records it names, and the environment keeps the record of who placed it." style="margin-top:6px"></div></div>`,
      },
      {
        op: "after",
        at: { sel: "[data-testid=hold-reference]", up: 1 },
        html: `<div class="vx vx-card" style="max-width:520px" data-new="Placed by: the head of compliance, with the reason and reference, recorded at placement.">
  <div class="vx-muted">Placed by</div>
  <div style="margin:2px 0 8px">Jordan Lee, head of compliance (as recorded when placed)</div>
  <div class="vx-muted">The hold stores the reason, the reference, the name and the date, in ${CTX}.</div>
</div>`,
      },
    ],
  },
  // K15: the hold after the lift. The lift record is shown; no form.
  {
    n: "k15-hold-lift",
    url: "/evidence/holds/consumer-lending-ai/hd-5a1e000000000001/lift?demo=on",
    ops: [
      ...ENV,
      id(JORDAN_MAIL),
      SRC,
      ...DROP_ADVISORY,
      { op: "replaceText", at: { sel: "[data-testid=program-question]" }, from: "Lift the legal hold", to: "Legal hold lifted" },
      { op: "remove", at: { sel: "[data-testid=lift-note]", up: 1 } },
      { op: "remove", at: { sel: "[data-testid=lift-confirm]", up: 1 } },
      { op: "remove", at: { sel: "[data-testid=gate-reason]" } },
      { op: "replaceAll", at: { sel: "[data-testid=facts]" }, from: "jordan.lee@example.com, head of compliance,", to: "Jordan Lee, head of compliance (as recorded), placed" },
      {
        op: "after",
        at: { sel: "[data-testid=facts]" },
        html: `<div class="vx vx-card" style="max-width:720px;margin-top:16px" data-new="Lift record: who lifted the hold, the date, and the reason, as recorded.">
  <dl class="vx-dl">
    <dt>Lifted by</dt><dd>Jordan Lee, head of compliance (as recorded when lifted)</dd>
    <dt>Date</dt><dd>December 11, 2026, 10:14</dd>
    <dt>Reason</dt><dd>The ombudsman closed the complaint on December 9, 2026. The hold ends with this lift.</dd>
  </dl>
</div>`,
      },
    ],
  },
  // H2: oversight queue with the owning service.
  {
    n: "h2-oversight-queue",
    url: "/human/waiting?demo=on",
    ops: [
      ...ENV,
      {
        op: "addColumn",
        at: { text: "Queue", tag: "th" },
        header: "Owning service",
        label: "Owning service: the service that holds each event, so the decision goes to the right place.",
        cells: [
          "Loan Origination Assistant",
          "Loan Origination Assistant",
          "Loan Applications",
          "Loan Applications",
          "Loan Origination Assistant",
          "Loan Applications",
          "Loan Servicing Assistant",
        ],
      },
    ],
  },
  // H3: event decision panel for the signed-in person, who may not decide.
  {
    n: "h3-event-decision",
    url: "/human/waiting?demo=on",
    pre: [{ click: 'a[href*="/human/events/"]' }, { wait: "text=Open in Officers" }],
    ops: [
      ...ENV,
      { op: "replaceAll", at: { sel: "body" }, from: "Rehearsing as", to: "Signed in as" },
      { op: "replaceAll", at: { sel: "body" }, from: "events routed to .", to: "events routed to Template review." },
      {
        op: "before",
        at: { text: "Why this was raised", tag: "*" },
        html: `<div class="vx vx-card" data-new="Who may decide: the rule that lets me decide this event, or why I may not.">
  <div class="vx-h">You may not decide this event</div>
  <div class="vx-muted" style="font-size:13px;color:var(--foreground);margin-top:4px">This event sits in the Template review queue and needs a qualified overseer for Change authorization. Alex Morgan, signed in, is not one of the overseers named for it, so the decision buttons stay off.</div>
</div>`,
      },
    ],
  },
  // S-C-2: move a local program to the hosted context. The owner runs the import.
  {
    n: "c2-move-to-hosted",
    url: "/programs/hiring-and-hr-ai?demo=on",
    ops: [
      ...ENV,
      id(PRIYA_MAIL),
      {
        op: "before",
        at: { text: "Program", tag: "h2", up: 1 },
        html: `<div class="vx vx-card" data-new="Import summary: each record the import writes, with its count, before the import runs.">
  <div class="vx-h">Move Hiring and HR AI to ${CTX} · ${HOST}</div>
  <div class="vx-muted">Source: Local folder, /Users/demo/programs/hiring-and-hr-ai. Run by Priya Shah, owner (as recorded). Nothing is written until the import runs. When it finishes, the local folder becomes read-only.</div>
  <table class="vx-table" style="margin-top:10px"><thead><tr><th>Record</th><th>Count</th><th>Written to</th></tr></thead><tbody>
    <tr><td>Program setup versions</td><td class="n">1</td><td>programs</td></tr>
    <tr><td>Systems in the program</td><td class="n">1</td><td>programs</td></tr>
    <tr><td>Roles and holders</td><td class="n">2</td><td>programs</td></tr>
    <tr><td>Cycles, bundles and triggers</td><td class="n">0</td><td>programs, controls</td></tr>
    <tr><td>Findings, holds and attestations</td><td class="n">0</td><td>evidence</td></tr>
  </tbody></table>
  <div style="margin-top:12px;display:flex;gap:8px"><button class="vx-btn primary">Run the import as Priya Shah</button><button class="vx-btn">Cancel</button></div>
</div>`,
      },
    ],
  },
  // S-M3: folder read-only after the move. Local-only state.
  {
    n: "m3-folder-read-only",
    url: "/programs/workplace-technology?demo=on",
    ops: [
      ...ENV,
      { op: "remove", at: { sel: "[data-testid=program-change-setup]" } },
      { op: "remove", at: { sel: "[data-testid=program-retire]" } },
      { op: "replaceAll", at: { sel: "[data-testid=program-facts]" }, from: "officer@example.com", to: "Alex Morgan" },
      { op: "replaceAll", at: { sel: "[data-testid=program-lifecycle]" }, from: "officer@example.com", to: "Alex Morgan" },
      { op: "replaceAll", at: { sel: "[data-testid=program-lifecycle]" }, from: "sam.okafor@example.com", to: "Sam Okafor" },
      {
        op: "before",
        at: { text: "Program", tag: "h2", up: 1 },
        html: `<div class="vx vx-banner info" data-new="Read-only folder: this program moved to a hosted environment and takes no writes here.">
  <b>Read-only folder.</b> Source: Local folder, /Users/demo/programs/workplace-technology. The program moved to ${HOSTED_TXT} on December 9, 2026. This folder shows what was moved; changes are made in the hosted program.
</div>`,
      },
    ],
  },
];

// Runs in the browser. `a.ops` edits the console's DOM for one screen.
function applyOps(a: { ops: any[]; mxCss: string }): void {
  const norm = (s: string | null) => (s || "").replace(/\s+/g, " ").trim();
  const depth = (el: Element): number => { let d = 0; let p: Element | null = el; while (p) { d++; p = p.parentElement; } return d; };
  const find = (loc: any): HTMLElement => {
    let el: HTMLElement | null = null;
    if (loc.sel) el = document.querySelector(loc.sel) as HTMLElement | null;
    else {
      const hits = ([...document.querySelectorAll(loc.tag || "*")] as HTMLElement[]).filter((e) => {
        const t = norm(e.textContent);
        return loc.prefix ? t.startsWith(loc.text) : t === loc.text;
      });
      hits.sort((x, y) => norm(x.textContent).length - norm(y.textContent).length || depth(y) - depth(x));
      el = hits[0] || null;
    }
    if (!el) throw new Error("not found: " + JSON.stringify(loc));
    if (loc.closest) { el = el.closest(loc.closest) as HTMLElement | null; if (!el) throw new Error("no closest: " + JSON.stringify(loc)); }
    for (let i = 0; i < (loc.up || 0); i++) el = el.parentElement as HTMLElement;
    return el;
  };
  const textNodes = (root: Element): Text[] => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const out: Text[] = [];
    let n: Node | null;
    while ((n = w.nextNode())) out.push(n as Text);
    return out;
  };
  const addColumn = (op: any) => {
    const th0 = find({ ...op.at, tag: "th" }) as HTMLTableCellElement;
    const table = th0.closest("table") as HTMLTableElement;
    const idx = th0.cellIndex;
    const hdrRow = th0.parentElement as HTMLTableRowElement;
    const nth = th0.cloneNode(false) as HTMLElement;
    nth.textContent = op.header;
    if (op.label) nth.setAttribute("data-new", op.label);
    th0.insertAdjacentElement("afterend", nth);
    [...table.rows].filter((r) => r !== hdrRow && r.cells.length > idx).forEach((r, i) => {
      const ref = r.cells[idx];
      const c = ref.cloneNode(false) as HTMLElement;
      c.innerHTML = op.cells[i] ?? "";
      if (i === 0 && op.cellLabel) c.setAttribute("data-new", op.cellLabel);
      ref.insertAdjacentElement("afterend", c);
    });
  };
  for (const op of a.ops) {
    if (op.op === "addColumn") { addColumn(op); continue; }
    if (op.op === "removeAll") { document.querySelectorAll(op.sel).forEach((e) => e.remove()); continue; }
    if (op.op === "replaceExact") {
      const root = find(op.at);
      for (const n of textNodes(root)) {
        if ((n.textContent || "").trim() === op.from) n.textContent = n.textContent!.replace(op.from, op.to);
      }
      continue;
    }
    if (op.op === "replaceText" || op.op === "replaceAll") {
      const root = find(op.at);
      for (const n of textNodes(root)) {
        const v = n.textContent || "";
        if (!v.includes(op.from)) continue;
        n.textContent = op.op === "replaceAll" ? v.split(op.from).join(op.to) : v.replace(op.from, op.to);
      }
      continue;
    }
    const el = find(op.at);
    switch (op.op) {
      case "label": el.setAttribute("data-new", op.label); break;
      case "class": el.classList.add(op.cls); break;
      case "enable": el.removeAttribute("disabled"); el.style.opacity = "1"; break;
      case "remove": el.remove(); break;
      case "removeFollowing": { let n = el.nextElementSibling; while (n) { const nx = n.nextElementSibling; n.remove(); n = nx; } break; }
      case "before": el.insertAdjacentHTML("beforebegin", op.html); break;
      case "after": el.insertAdjacentHTML("afterend", op.html); break;
      case "prepend": el.insertAdjacentHTML("afterbegin", op.html); break;
      case "append": el.insertAdjacentHTML("beforeend", op.html); break;
      case "replaceInner": el.innerHTML = op.html; break;
    }
  }
  const st = document.createElement("style");
  st.id = "vx-css";
  st.textContent = a.mxCss;
  document.head.appendChild(st);
  // Scroll containers open to their full height so the capture shows the whole page.
  document.documentElement.style.height = "auto";
  document.body.style.height = "auto";
  document.querySelectorAll<HTMLElement>("*").forEach((e) => {
    const cs = getComputedStyle(e);
    if (["auto", "scroll", "hidden"].includes(cs.overflowY) && e.scrollHeight > e.clientHeight + 2 && e.tagName !== "BODY" && !e.matches("[data-testid=grid-scroll]")) {
      e.style.overflow = "visible";
      e.style.maxHeight = "none";
      e.style.height = "auto";
    }
  });
  document.querySelectorAll("script, link[rel=modulepreload], link[rel=preload]").forEach((e) => e.remove());
}

function cleanSnapshot(): string {
  const clone = document.documentElement.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("[data-new]").forEach((e) => e.removeAttribute("data-new"));
  clone.querySelectorAll("style#mock-marks").forEach((e) => e.remove());
  return clone.outerHTML;
}

function markSnapshot(markCss: string): string {
  const s = document.createElement("style");
  s.id = "mock-marks";
  s.textContent = markCss;
  document.head.appendChild(s);
  document.querySelectorAll<HTMLElement>("[data-new]").forEach((el) => {
    const lab = document.createElement("div");
    lab.className = "mock-label";
    lab.textContent = el.getAttribute("data-new") || "";
    if (el.tagName === "TH" || el.tagName === "TD") {
      const table = el.closest("table") as HTMLElement;
      table.parentNode!.insertBefore(lab, table);
    } else {
      const wrap = document.createElement("div");
      wrap.className = "mock-wrap";
      el.parentNode!.insertBefore(wrap, el);
      wrap.appendChild(lab);
      wrap.appendChild(el);
    }
  });
  return document.documentElement.outerHTML;
}

async function embedFonts(page: any, html: string, baseUrl: string): Promise<string> {
  const urls = new Set<string>();
  html.replace(/url\((["']?)([^"')\s]+\.(?:woff2|woff|ttf))(?:\?[^"')\s]*)?\1\)/g, (m: string, q: string, u: string) => { urls.add(u); return m; });
  let out = html;
  for (const u of urls) {
    const res = await page.request.get(new URL(u, baseUrl).href);
    if (!res.ok()) continue;
    const buf = await res.body();
    const ext = u.split(".").pop();
    const mime = ext === "woff2" ? "font/woff2" : ext === "woff" ? "font/woff" : "font/ttf";
    const uri = `data:${mime};base64,${buf.toString("base64")}`;
    out = out.split(`url(${u})`).join(`url(${uri})`).split(`url("${u}")`).join(`url(${uri})`).split(`url('${u}')`).join(`url(${uri})`);
  }
  return out;
}

test.beforeEach(async ({ page, backend }) => {
  backend.answer("GET /api/companion/mode", { mode: "production", apiVersion: 2, development: true } as any);
  await page.setViewportSize({ width: 1440, height: 900 });
  test.setTimeout(1200_000);
});

test("build the verify mocks, wave 1", async ({ page }) => {
  mkdirSync(OUT, { recursive: true });
  for (const s of SCREENS) {
    if (ONLY && !ONLY.includes(s.n)) continue;
    await page.goto(s.url, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);
    for (const step of s.pre || []) {
      if ("click" in step) await page.locator(step.click).first().click();
      else await expect(page.locator(step.wait).first()).toBeVisible({ timeout: 60_000 });
      await page.waitForTimeout(1200);
    }
    await page.waitForTimeout(800);
    await page.evaluate(applyOps, { ops: s.ops, mxCss: VX_CSS });
    const baseUrl = page.url();
    const clean: string = await page.evaluate(cleanSnapshot);
    const marked: string = await page.evaluate(markSnapshot, MARK_CSS);
    const markedFinal = await embedFonts(page, marked, baseUrl);
    const cleanFinal = await embedFonts(page, clean, baseUrl);
    writeFileSync(`${OUT}/${s.n}.html`, `<!DOCTYPE html>\n${markedFinal}`, "utf8");
    writeFileSync(`${OUT}/${s.n}.clean.html`, `<!DOCTYPE html>\n${cleanFinal}`, "utf8");
    await page.goto(pathToFileURL(`${OUT}/${s.n}.html`).href, { waitUntil: "load" });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/${s.n}.png`, fullPage: true });
    await page.goto(pathToFileURL(`${OUT}/${s.n}.clean.html`).href, { waitUntil: "load" });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/${s.n}.clean.png`, fullPage: true });
  }
});
