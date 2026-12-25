# Generates the migration mock fragments (inner HTML for each console screen).
# Every number lives in this file so that screens agree. Labels are the
# data-new attributes; the Playwright spec turns each into a pink label.
import html, os
OUT = "C:/Users/tyler/AppData/Local/Temp/claude/s/699422545260/scratchpad/mockfrag2"
BASE = "inline-flex flex-none items-center gap-[5px] rounded-md px-2 font-medium whitespace-nowrap h-[22px] text-xs"
GREEN = 'style="background:color-mix(in oklab, var(--success) 15%, transparent)"'
RED = 'style="background:color-mix(in oklab, var(--danger) 13%, transparent)"'
CODE_PRE = 'style="margin:0 0 8px;padding:10px 12px;border-radius:6px;background:rgba(127,127,127,.12);font:13px/1.5 ui-monospace,monospace;white-space:pre-wrap"'


def L(text):
    return f' data-new="{html.escape(text, quote=True)}"'


def pill(text, tone="grey"):
    if tone in ("pass", "done"):
        return f'<span class="{BASE} text-green-700 dark:text-green-300" {GREEN}>{text}</span>'
    if tone == "block":
        return f'<span class="{BASE} text-danger" {RED}>{text}</span>'
    if tone == "needs":
        return f'<span class="{BASE} text-amber-800 dark:text-amber-300 bg-amber-500/15 dark:bg-amber-400/13">{text}</span>'
    return f'<span class="{BASE} text-foreground/80 bg-foreground/8">{text}</span>'


def marks(current, done_upto):
    s = []
    for i in range(5):
        cls = "c" if i == current else ("p" if i <= done_upto else "")
        s.append(f'<s class="{cls}"></s>')
    return '<span class="mx-marks">' + "".join(s) + "</span>"


def tabs(active, label):
    items = [("Strategy", "strategy"), ("Plan", "plan"), ("Migration", "migration")]
    btns = "".join(
        f'<button type="button" class="ix-cmd" aria-pressed="{"true" if k == active else "false"}">{t}</button>'
        for t, k in items)
    return f'<div class="ix-seg2 mx-tabs" role="group" aria-label="Ship tabs" style="margin-bottom:6px"{L(label)}>{btns}</div>'


def ship_tabs(active):
    return tabs(active, "Ship tabs: Strategy, Plan and Migration. Strategy is read-only in this station.")


def th_label(label, text):
    return f'<th{L(label)}>{text}</th>'


# ---------------- sample data (one migration: loan servicing, today 10 Dec 2026) -------------
CAP_ROWS = [
    dict(name="Payment schedule lookups", stage="Retired", cur=4, done=4,
         attest="Attested · Migration lead · 1 Dec 2026", nxt="None. Retired.", waits="",
         data="In sync · reconciled 9 Dec", age="Measured · parity replay · 1 Dec", state=""),
    dict(name="Balance and payoff quotes", stage="New system", cur=3, done=3,
         attest="Attested · Migration lead · 3 Dec 2026", nxt="Retirement waits for the no-traffic window", waits="",
         data="In sync · reconciled 9 Dec", age="Measured · parity replay · 2 h ago", state=""),
    dict(name="Customer statements", stage="New system", cur=3, done=3,
         attest="Attested · Migration lead · 5 Dec 2026", nxt="Retirement waits for the no-traffic window", waits="",
         data="In sync · reconciled 9 Dec", age="Measured · parity replay · 40 min ago", state=""),
    dict(name="Payment posting", stage="Canary 5%", cur=2, done=1,
         attest="Attested · Migration lead · 1 Dec 2026", nxt="Decide whether to move from 5% to 25% of callers", waits="",
         data="14 records differ", age="Measured · parity replay · 12 min ago", state="needs"),
    dict(name="Escrow statements", stage="Shadow, day 10 of 14", cur=1, done=0,
         attest="Attested · Migration lead · 1 Dec 2026", nxt="Parity window ends Monday 14 December", waits="",
         data="In sync · reconciled 9 Dec", age="Measured · parity replay · 1 h ago", state=""),
    dict(name="Collections notices", stage="Shadow", cur=1, done=0,
         attest="Attested · Migration lead · 16 Nov 2026", nxt="Cannot read parity until change capture is reachable", waits="Change capture, Core operations",
         data="Not read since 09:40", age="No reading since 09:40", state="blocked"),
    dict(name="Rate changes", stage="Not started", cur=-1, done=-1,
         attest="No stage recorded", nxt="Starts when the readiness checks pass", waits="",
         data="Not started", age="Measured · readiness check · 2 days ago", state=""),
]

PLAN_TABLE_ROWS = [
    ("Payment schedule lookups", "4 · /schedule/lookup", "Route flip; reads only", "None"),
    ("Balance and payoff quotes", "6 · /quotes/payoff", "Route flip; writes replay to the old core", "None"),
    ("Customer statements", "3 · /statements", "Route flip; reads only", "None"),
    ("Payment posting", "5 · /payments/post", "Route flip; writes replay to the old core", "G-3 cutover plan, waiting for approval"),
    ("Escrow statements", "2 · /escrow/statements", "Route flip; reads only", "None"),
    ("Collections notices", "3 · /collections/notices", "Route flip; writes replay to the old core", "None"),
    ("Rate changes", "4 · /rates/changes", "Route flip; writes replay to the old core", "None"),
]
STAGE_PATH = "Shadow, Canary 5%, 25%, 50%, New system"

SIGNALS = ("This strategy needs 23 signals: 12 measured by Specify or the platform, "
           "5 measured through reads the customer granted, 4 attested, 2 with no source.")

STRATEGY_STAGES = [
    ("Replacement", "Strangler by capability", "Seven capabilities, ordered by risk", "Phased by cohort; parallel run; big bang"),
    ("Traffic", "Shadow, then canary at 5%, 25%, 50%, 100%", "Callers move in steps, and each step has a rollback", "Blue-green; feature flag by cohort; cohort routing"),
    ("Data", "Backfill plus change data capture from the old core. Exception: Collections notices, bulk copy with a freeze window", "The old core stays the source until each capability switches", "Bulk copy with a freeze window; dual write with reconciliation; expand and contract"),
    ("Proof", "Live shadow comparison: 14 clean days at 99.9% parity, plus a held-out replay set", "Shows parity on live traffic before any caller moves", "Replay of recorded traffic; statistical acceptance"),
    ("Rollback", "Fenced drain with reverse sync, triggered by a person", "Returns callers to the old system without losing writes", "Route flip; roll forward only"),
    ("Retirement", "Read-only for 30 days, then archive under the retention schedule", "The old side stays readable while the retention schedule runs", "Archive at once; keep warm for a set time"),
]

PROGRESS_LINE = "Retired 1 · New system 2 · Canary 1 · Shadow 2 · Not started 1"
PROGRESS_SRC = "How it is known: each count is from the stage records, each attested by the person who recorded the change."
FINISH = ("12 to 26 January 2027. Four capabilities remain, each with a 14-day parity window, three in parallel. "
          "Estimate, not a commitment; it rests on the parity windows above.")


# ---------------- PHASE 1 -------------------
def p1_01():
    checks = [
        ("Baseline measured", "pass", "Platform engineering", "14 days of old-system traffic", "Measured · Specify baseline replay · 2 days ago", "2 days"),
        ("Fixtures frozen", "pass", "Migration lead", "1,840 recorded requests", "Measured · Specify fixture hash · 3 days ago", "3 days"),
        ("Rollback rehearsed in staging", "pass", "Operations", "Rehearsal log, 3 min 40 s to roll back, measured in rehearsal", "Attested · Operations · 4 Dec · expires 4 Jan", "6 days"),
        ("Owners named for seven capabilities", "pass", "Migration lead", "7 of 7 named", "Measured · Akka platform record · 1 day ago", "1 day"),
        ("Parity replay tooling in place", "pass", "Platform engineering", "Replay run, 6 Dec", "Measured · Akka platform route · 4 days ago", "4 days"),
        ("Change freeze clear for 12 to 26 January", "pass", "Release management", "No change freeze overlaps the cut-over window", "Measured · Specify release calendar · 1 day ago", "1 day"),
        ("Old system's change capture reachable", "block", "Core operations", "Clears when the capture endpoint opens to the migration network", "No source · ask Core operations to attest the endpoint", "No reading since 09:40"),
        ("Network route in place", "block", "Core operations", "Clears when the route to the new subnet is approved", "No source · declare a probe or ask Core operations to attest", "6 days"),
    ]
    rows = []
    for name, tone, owner, ev, how, age in checks:
        st = "Passed" if tone == "pass" else "Blocked"
        rows.append(f'<tr><td>{name}</td><td>{pill(st, tone)}</td><td>{owner}</td><td>{ev}</td><td class="mx-plain">{how}</td><td class="mx-n">{age}</td></tr>')
    readiness = ('<table><thead><tr><th>Check</th><th>Status</th><th>Owner</th><th>Evidence</th><th>How it is known</th><th>Age</th></tr></thead>'
                 f'<tbody>{"".join(rows)}</tbody></table>'
                 '<p class="mx-plain" style="margin:8px 0 0">A check older than its maximum age counts as not ready. Maximum age: 14 days for measured checks, 30 days for attested checks.</p>')
    cap_rows = "".join(
        f'<tr><td class="mx-ttl">{n}</td><td class="mx-n">{r}</td><td class="mx-path">{STAGE_PATH}</td><td class="mx-n">14 days (default)</td><td>{rb}</td><td>{g}</td></tr>'
        for n, r, rb, g in PLAN_TABLE_ROWS)
    capabilities = ('<table class="mx-cap"><thead><tr><th>Capability</th><th>Routes</th><th>Stage path</th><th>Parity window</th><th>Rollback</th><th>Gate</th></tr></thead>'
                    f'<tbody>{cap_rows}</tbody></table>'
                    '<p class="mx-plain" style="margin:8px 0 0">Each parity window is editable per capability. Rollback times are an estimate, not measured, until the rollback is rehearsed in production.</p>')
    body = (
        tabs("plan", "Strategy tab: the six stage choices with the approval state of each. Read and write happen in this station.")
        + f'<div{L("Status sentence: states how many checks pass and which owners the blocking checks wait on.")} class="mx-block"><p class="mx-status" style="margin:0">Not ready to start: 6 of 8 checks pass. Two checks wait on Core operations.</p></div>'
        + f'<div{L("Can it start: states whether the start is possible and names each blocking check. There is no start button.")} class="mx-block"><p class="mx-k">Can it start</p><p style="margin:0">No. The migration cannot start until both checks below pass: the old system\'s change capture is reachable, and the network route is in place. Both wait on Core operations.</p></div>'
        + f'<div{L("Capabilities in order: each capability with its routes, stage path, parity window, rollback text and gate.")} class="mx-block"><p class="mx-h">Capabilities in order</p>{capabilities}</div>'
        + f'<div{L("Readiness checks: each check with its owner, evidence, source and age. A stale check counts as not ready.")} class="mx-block"><p class="mx-h">Readiness checks</p>{readiness}</div>'
        + '<div class="mx-grid">'
        + f'<div{L("Baseline of the old system: each value with its method, source and measurement date.")} class="ix-card mx-block"><p class="mx-h">Baseline, old system</p><ul class="mx-list"><li>p95 latency: 212 ms, measured 2 Dec 2026</li><li>Error rate: 0.11%, measured 2 Dec 2026</li><li>Throughput: 480 requests per second, measured once, date not recorded</li></ul><p class="mx-plain" style="margin:8px 0 0">Method: 14-day replay of recorded traffic. Source: Core operations monitoring export.</p></div>'
        + f'<div{L("Estimate as a range: the range and the data it rests on. A figure appears only where the data is complete.")} class="ix-card mx-block"><p class="mx-h">Estimate</p><p class="mx-status" style="margin:0 0 6px">5 to 8 weeks</p><p class="mx-line" style="margin:0">Rests on seven capabilities, a 14-day parity window each, three moving in parallel. The parallel run is an assumption, not measured.</p></div>'
        + '</div>')
    return f'<div class="mx">{body}</div>'


def p1_02():
    rows = "".join(
        f'<tr><td class="mx-ttl">{s}</td><td>{a}</td><td>{r}</td><td class="mx-plain">{o}</td><td>{pill("Proposed")}</td></tr>'
        for s, a, r, o in STRATEGY_STAGES)
    body = (ship_tabs("strategy")
            + f'<div{L("Version line: where and when the strategy was defined, and that it changes only in the Plan station.")} class="mx-block"><p class="mx-line" style="margin:0">Strategy version 3, defined in the Plan station on 2 December 2026 by the migration lead. It changes only in the Plan station.</p></div>'
            + f'<div{L("Status sentence: how many stages are chosen and how many signals have no source.")} class="mx-block"><p class="mx-status" style="margin:0">No stage is chosen yet: 6 proposed. 2 signals have no source yet.</p></div>'
            + f'<div{L("Six stages: the approach chosen for each stage, its reason, and the other approaches considered.")} class="mx-block"><p class="mx-h">Stages</p><table><thead><tr><th>Stage</th><th>Approach</th><th>Reason</th><th>Also considered</th><th>State</th></tr></thead><tbody>{rows}</tbody></table></div>'
            + f'<div{L("Coverage: the number of signals by source.")} class="mx-block"><p class="mx-h">Coverage</p><p style="margin:0">{SIGNALS}</p></div>')
    return f'<div class="mx">{body}</div>'


def p1_03():
    body = (ship_tabs("strategy")
            + f'<div{L("No strategy: says the migration has no strategy and names where it is defined.")} class="mx-block"><p class="mx-status" style="margin:0">This migration has no strategy.</p><p style="margin:6px 0 0">A strategy is defined in the idea\'s Plan station, with the agent, from the facts Discover recorded. Choosing writes the plan and moves nothing.</p></div>'
            + f'<div{L("Other tabs: say what the Plan and Migration tabs show without a strategy.")} class="mx-block"><p class="mx-h">Until then</p><ul class="mx-list"><li><b>Plan</b> shows the capabilities, readiness checks and estimate that the plan already holds, without the stage choices.</li><li><b>Migration</b> shows nothing to track: no capability has a stage record, and no stage is inferred from the old system.</li></ul></div>')
    return f'<div class="mx">{body}</div>'


def p1_04():
    steps = [
        ("1. Facts", "pass", "Approved", "Old side mirrors traffic; change capture is on; log retention is 21 days, attested by Core operations on 3 Dec."),
        ("2. Questions", "pass", "Approved", "Downtime allowed: none. Deadline: 18 January 2027. Risk accepted by the migration lead, 2 Dec."),
        ("3. Capabilities", "pass", "Approved", "Seven capabilities, ordered by risk, then by dependency."),
        ("4. Choice per stage", "grey", "Proposed", "Six stages proposed; none chosen. Choosing writes the plan and moves nothing."),
        ("5. Fit", "grey", "Proposed", "One conflict: fenced drain needs reverse sync on the data path; Collections notices uses a bulk copy, which has none. Resolution open."),
        ("6. Signals", "grey", "Proposed", SIGNALS),
        ("7. Pre-mortem", "grey", "Proposed", "Proposed risks, not evidence: replay misses a rounding path; log retention is shorter than the outage."),
        ("8. Estimate and approval", "grey", "Not yet defined", "The estimate waits on parts 4 and 5."),
    ]
    srows = "".join(f'<tr><td>{p}</td><td>{pill(s, t)}</td><td>{d}</td></tr>' for p, t, s, d in steps)
    stage_rows = "".join(
        f'<tr><td class="mx-ttl">{s}</td><td>{a}</td><td>{pill("Proposed")}</td><td class="mx-plain">{o}</td></tr>'
        for s, a, r, o in STRATEGY_STAGES)
    body = (
        f'<div{L("Migration step: the eight parts, each with its state. Approving a part starts nothing.")} class="mx-block"><p class="mx-h">Migration step</p><table><thead><tr><th>Part</th><th>State</th><th>What it shows</th></tr></thead><tbody>{srows}</tbody></table><p class="mx-plain" style="margin:8px 0 0">Approving a part records the decision and starts nothing. No step moves traffic or data.</p></div>'
        + f'<div{L("Status sentence: how many stages are proposed and how many signals have no source.")} class="mx-block"><p class="mx-status" style="margin:0">Strategy drafted from Discover: six stages proposed, none chosen. 2 signals have no source yet.</p></div>'
        + f'<div{L("Six stages: each proposed approach, its reason, and the other approaches considered.")} class="mx-block"><p class="mx-h">Stages</p><table><thead><tr><th>Stage</th><th>Proposed approach</th><th>State</th><th>Also considered</th></tr></thead><tbody>{stage_rows}</tbody></table></div>'
        + f'<div{L("Coverage: the number of signals by source.")} class="mx-block"><p class="mx-h">Coverage</p><p style="margin:0">{SIGNALS}</p></div>')
    return f'<div class="mx">{body}</div>'


def p1_05():
    approaches = [
        ("Backfill plus change data capture", "Proposed", "Replication slot active; log retention covering the outage; backfill counts", "Needs reverse sync for a fenced drain"),
        ("Bulk copy with a freeze window", "Not chosen", "A change freeze of 12 hours; old side read-only during the copy", "Ruled out for Payment posting: its writes continue during the copy"),
        ("Dual write with reconciliation", "Not chosen", "Changes to each writing service, which the migration team does not own", "Ruled out: writers are outside the migration team"),
        ("Expand and contract", "Not chosen", "A schema change on the old core", "Ruled out: the old core's schema is frozen until January"),
    ]
    arows = "".join(
        f'<tr><td class="mx-ttl">{a}</td><td>{pill(s, "pass" if s == "Proposed" else "grey")}</td><td>{n}</td><td class="mx-plain">{t}</td></tr>'
        for a, s, n, t in approaches)
    needs = [
        ("Replication slot active on the old core", "Measured from the customer's system (read granted) · 5 min ago", "pass", "Passed"),
        ("Log retention covers the outage (21 days)", "Attested · Core operations · 3 Dec · expires 3 Jan", "pass", "Passed"),
        ("Backfill counts match the old core", "Measured · Specify replay · 2 h ago", "pass", "Passed"),
        ("Reverse sync path for a fenced drain", "No source · declare a probe or ask Core operations to attest", "block", "Not ready"),
    ]
    nrows = "".join(f'<tr><td>{n}</td><td class="mx-plain">{src}</td><td>{pill(st, t)}</td></tr>' for n, src, t, st in needs)
    risks = [
        "Replay misses a rounding path in payoff quotes.",
        "The old core's log retention is shorter than a long outage.",
    ]
    rrows = "".join(f'<li>{r} <span class="mx-plain">Proposed risk, not evidence. Waiting for the migration lead to accept it.</span></li>' for r in risks)
    body = (
        f'<div{L("Data stage: the four approaches, the one proposed, and the choice that is not yet made.")} class="mx-block"><p class="mx-status" style="margin:0">Data: four approaches. The agent proposed backfill plus change data capture. No choice is made yet.</p><p class="mx-line" style="margin:4px 0 0">Choosing writes the plan. It moves no data.</p></div>'
        + f'<div{L("Approaches: what each needs and its trade-off. A ruled-out approach shows the reason.")} class="mx-block"><p class="mx-h">Approaches</p><table><thead><tr><th>Approach</th><th>State</th><th>What it needs</th><th>Trade-off or reason</th></tr></thead><tbody>{arows}</tbody></table></div>'
        + f'<div{L("Needs of the chosen approach: each need with its source and its state.")} class="mx-block"><p class="mx-h">Needs of the proposed approach</p><table><thead><tr><th>Need</th><th>How it is known</th><th>State</th></tr></thead><tbody>{nrows}</tbody></table></div>'
        + f'<div{L("Fit: each conflict between chosen approaches, in plain words, with the resolution still open.")} class="mx-block"><p class="mx-h">Fit</p><p style="margin:0">Fenced drain needs reverse sync on the data path. Collections notices uses a bulk copy, which has none. Resolution: open. A person decides it in the Plan station.</p></div>'
        + f'<div{L("Proposed risks, not evidence: each risk waits for a person to accept it.")} class="mx-block"><p class="mx-h">Pre-mortem</p><ul class="mx-list">{rrows}</ul></div>'
        + f'<div{L("Export: the approved plan as Markdown and CSV, with its version.")} class="mx-block"><p class="mx-h">Export</p><p style="margin:0">Plan version 3, with parts 1 to 3 approved. Each export carries the version and each part\'s state; proposed parts are marked as proposed.</p><p style="margin:8px 0 0"><button type="button" class="ix-cmd" aria-pressed="false">Export Markdown</button> <button type="button" class="ix-cmd" aria-pressed="false">Export CSV</button></p></div>')
    return f'<div class="mx">{body}</div>'


def p1_06():
    rows = [
        ("January go-live", "Production", "18 to 22 January 2027", "6", pill("Needs you", "needs")),
        ("Staging drop 12", "Staging", "Shipped 1 Dec 2026", "5", pill("Shipped", "done")),
        ("Test drop 14", "Test", "Shipped 3 Dec 2026", "4", pill("Shipped", "done")),
    ]
    trs = "".join(f'<tr><td class="mx-ttl">{n}</td><td>{e}</td><td>{w}</td><td class="mx-n">{i}</td><td>{s}</td></tr>' for n, e, w, i, s in rows)
    body = (
        f'<div{L("Status sentence: how many releases need you, and the release that needs you most.")}><p class="mx-status" style="margin:0">One release needs you: January go-live is not ready. 2 of its 6 ideas wait on checks.</p></div>'
        + f'<div{L("Releases list: each release with its environment, window, idea count and state word.")} class="mx-block"><table><thead><tr><th>Release</th><th>Environment</th><th>Window</th><th>Ideas</th><th>State</th></tr></thead><tbody>{trs}</tbody></table><p class="mx-plain" style="margin:8px 0 0">How it is known: states come from the release checks and the environment records, each read when this page loads.</p></div>')
    return f'<div class="mx">{body}</div>'


def p1_07():
    envs = [
        ("Test", "Test sign-off by Operations: Attested · Operations · 3 Dec · expires 3 Jan", "pass", "Passed"),
        ("Staging", "Rollback rehearsed in staging: Measured · release log · 5 Dec", "pass", "Passed"),
        ("Production", "Change freeze approved: Attested · Operations · 2 Dec · expires 2 Jan. Operations sign-off: No source, ask Operations to attest", "block", "Waiting"),
    ]
    erows = "".join(f'<tr><td class="mx-ttl">{e}</td><td class="mx-plain">{r}</td><td>{pill(s, t)}</td></tr>' for e, r, t, s in envs)
    body = (
        '<div class="mx-block" style="display:flex;gap:6px"><button type="button" class="ix-cmd" aria-pressed="false">Board</button><button type="button" class="ix-cmd" aria-pressed="true">Strategy</button></div>'
        + f'<div{L("Environment path: each environment with its required checks, how each is known, and its state.")} class="mx-block"><p class="mx-h">Environment path</p><table><thead><tr><th>Environment</th><th>Required checks and how each is known</th><th>State</th></tr></thead><tbody>{erows}</tbody></table></div>'
        + f'<div{L("Batching rule: the ideas the release takes and the cut-off for joining it.")} class="mx-block"><p class="mx-h">Batching rule</p><p style="margin:0">Takes six ideas: every idea that reaches Conform by 11 January 2027. Ideas after that cut-off wait for the next release.</p></div>'
        + f'<div{L("Window and freeze: the go-live window and the change freeze around it.")} class="mx-block"><p class="mx-h">Window and freeze</p><p style="margin:0">Go-live window: 18 to 22 January 2027. Change freeze: 14 to 22 January 2027, approved by Operations on 2 December.</p></div>'
        + f'<div{L("Release rollback: what returns, idea by idea, if the release goes back.")} class="mx-block"><p class="mx-h">Release rollback</p><ul class="mx-list"><li><span class="mx-ttl">Move loan servicing off the legacy core:</span> fenced drain with reverse sync, triggered by a person. Estimate, not measured: about 4 minutes.</li><li><span class="mx-ttl">Rate change alerts for borrowers:</span> feature flag off. Estimate, not measured: under a minute.</li><li><span class="mx-ttl">Other ideas:</span> each returns by its own rollback text, listed in its idea record.</li></ul></div>')
    return f'<div class="mx">{body}</div>'


# ---------------- PHASE 1: Design, User journeys -------------
def p1_08():
    rows = [
        ("Pay a monthly instalment", "Borrower", "Posts a payment and returns the new balance."),
        ("Get a payoff quote", "Borrower", "Returns the amount that clears the loan on a given date."),
        ("Download a statement", "Borrower", "Returns the statements for a chosen period."),
        ("Look up the payment schedule", "Borrower, servicing agent", "Returns the remaining instalments in order."),
        ("Change the interest rate", "Servicing agent", "Applies a dated rate change to the loan."),
    ]
    trs = "".join(f'<tr><td class="mx-ttl">{j}</td><td>{w}</td><td>{d}</td></tr>' for j, w, d in rows)
    table = ('<table><thead><tr>'
             + th_label("Journey: the name of the journey a row describes. Replaces the former Capability column.", "Journey")
             + f'<th>Who</th><th>What it does</th></tr></thead><tbody>{trs}</tbody></table>')
    body = (
        f'<div{L("User journeys: lists what a user can do, one row per journey. Replaces the former Capabilities tab.")} class="mx-block"><p class="mx-h">User journeys</p><p class="mx-plain" style="margin:0 0 8px">What a user can do with the loan servicing system. This tab was named Capabilities.</p>{table}</div>')
    return f'<div class="mx">{body}</div>'


# ---------------- PHASE 2 -------------------
def item_needs():
    return (f'<div{L("Item that needs you: the capability, its state word, and the decision. The decision is made outside Specify.")} class="mx-block">'
            f'<p class="mx-h">Needs you</p><ul class="mx-list"><li><span class="mx-ttl">Payment posting</span> &middot; {pill("Needs you", "needs")} Decide whether to move from 5% to 25% of callers. The decision is made outside Specify; Specify shows the new stage once an <code>akka specify</code> command records it.</li></ul></div>')


STAGE_LINE = ('<div' + L("Stage: the recorded stage with who recorded it and when, shown as attested.") + ' class="mx-block" style="margin-top:8px"><p style="margin:0"><b>Stage:</b> Canary 5% of callers. '
              '<span class="mx-plain">Attested · Migration lead · 1 Dec 2026 09:12.</span></p></div>')


def cap_table(with_needs):
    rows = []
    for c in CAP_ROWS:
        stage_html = f'{marks(c["cur"], c["done"]) if c["cur"] >= 0 else ""}<b class="font-medium">{c["stage"]}</b><div class="mx-plain">{c["attest"]}</div>'
        nxt = c["nxt"]
        if c["state"] == "needs":
            nxt = f'{nxt} {pill("Needs you", "needs")}' if with_needs else "Stays at 5% of callers until the decision is made"
        elif c["state"] == "blocked":
            nxt = f'{nxt} {pill("Blocked", "block")}'
        waits = f'<span class="mx-plain">{c["waits"]}</span>' if c["waits"] else '<span class="mx-plain">Nothing</span>'
        rows.append(f'<tr><td class="mx-ttl">{c["name"]}</td><td class="mx-path">{stage_html}</td><td>{nxt}</td><td>{waits}</td><td>{c["data"]}</td><td class="mx-plain">{c["age"]}</td></tr>')
    head = ('<tr><th>Capability</th><th>Stage</th><th>Next step</th><th>Waits on</th>'
            + th_label("Data state: whether each capability's data is in sync before its traffic moves.", "Data state")
            + '<th>Evidence age</th></tr>')
    return f'<table class="mx-cap"><thead>{head}</thead><tbody>{"".join(rows)}</tbody></table>'


def burnup():
    return ('<svg viewBox="0 0 560 150" width="100%" style="max-width:560px;display:block" aria-label="Capabilities at New system, plan and actual">'
            '<line x1="40" y1="110" x2="540" y2="110" stroke="var(--border)"/><line x1="40" y1="10" x2="40" y2="110" stroke="var(--border)"/>'
            '<g font-size="11" fill="var(--muted)" font-family="inherit">'
            '<text x="40" y="128">1 Dec</text><text x="140" y="128">8 Dec</text><text x="240" y="128">15 Dec</text><text x="340" y="128">22 Dec</text><text x="440" y="128">29 Dec</text><text x="520" y="128">5 Jan</text>'
            '<text x="6" y="14">7</text><text x="6" y="110">0</text></g>'
            '<polyline fill="none" stroke="var(--muted)" stroke-dasharray="4 4" stroke-width="1.5" points="40,110 140,95.7 240,67 340,52.7 440,38.4 540,10"/>'
            '<polyline fill="none" stroke="#10b981" stroke-width="2.5" points="40,110 140,67 240,67"/>'
            '<circle cx="40" cy="110" r="3" fill="#10b981"/><circle cx="140" cy="67" r="3" fill="#10b981"/><circle cx="240" cy="67" r="3" fill="#10b981"/>'
            '</svg>')


def traffic_block():
    return ('<div' + L("Traffic share: the share read from the Akka platform, with its unit and age, or not measured.") + ' class="mx-block"><p class="mx-h">Traffic share</p><ul class="mx-list">'
            '<li><span class="mx-ttl">Payment schedule lookups:</span> 100% of calls on the new system. Measured · Akka route · 2 min ago.</li>'
            '<li><span class="mx-ttl">Payment posting:</span> Not measured. The Akka platform has no weighted route for this capability yet, so the 5% is the planned share, not a measured one.</li>'
            '<li><span class="mx-ttl">Other capabilities:</span> Not measured, for the same reason.</li></ul></div>')


def top_status(text, number, number_label):
    return (f'<div{L("Status sentence and count: says whether the migration is moving, and how many items need you.")}>'
            f'<p class="mx-status" style="margin:0">{text}</p><p class="mx-line" style="margin:4px 0 0"><span class="mx-num">{number}</span>{number_label}</p></div>')


def mig_body(calm):
    if calm:
        top = top_status("Nothing needs you. Next change: Escrow statements reaches the end of its parity window on Monday 14 December.", "0", "need you")
        extra = f'<div{L("Nothing needs you: says so in words and names the next change with its date.")} class="mx-block"><p class="mx-plain" style="margin:0">Nothing needs the lead today. Collections notices is blocked by Core operations, not by a decision.</p></div>'
        rows = cap_table(False)
    else:
        top = top_status("Moving: 3 of 7 capabilities on the new system. One needs you today.", "1", "needs you")
        extra = item_needs() + STAGE_LINE
        rows = cap_table(True)
    cap_block = f'<div{L("Capabilities in plan order: each row shows stage, next step, what it waits on, and evidence age.")} class="mx-block"><p class="mx-h">Capabilities, in plan order</p>{rows}</div>'
    progress = (f'<div{L("Progress by stage: a count of capabilities in each stage. No overall percentage is shown.")} class="mx-block"><p class="mx-h">Progress by stage</p>'
                f'<p style="margin:0 0 6px;font-size:14px">{PROGRESS_LINE}</p><p class="mx-plain" style="margin:0">{PROGRESS_SRC}</p></div>')
    burn = (f'<div{L("Burn-up: capabilities at New system over time, with the plan line beside the actual line.")} class="mx-block"><p class="mx-h">Burn-up</p>{burnup()}'
            '<p class="mx-plain" style="margin:6px 0 0">Dashed line: the plan. Solid line: capabilities at New system, counting Retired. How it is known: stage records.</p></div>')
    finish = f'<div{L("Finish: a range with its reason, or not estimable yet.")} class="mx-block"><p style="margin:0"><b>Finish:</b> {FINISH}</p></div>'
    return ship_tabs("migration") + top + extra + cap_block + traffic_block() + progress + burn + finish


def p2_01():
    return f'<div class="mx">{mig_body(False)}</div>'


def p2_02():
    return f'<div class="mx">{mig_body(True)}</div>'


def p2_03():
    tray = (
        f'<div class="ix-card mx-tray"{L("Capability: the name, the stage, any state word, and the routes count.")}>'
        '<h4>Payment posting</h4><p class="mx-line" style="margin:0 0 10px">Canary, 5% planned · 5 routes · '
        + pill("Needs you", "needs") + ' · Attested · Migration lead · 1 Dec 2026</p></div>'
        f'<div{L("Next step and safety: the next step, whether it is safe to take, and the checks it rests on.")} class="ix-card mx-block" style="border-top:0"><p style="margin:0 0 6px"><b>Next:</b> move to 25% of callers. <b>Safe to take:</b> not yet. Reconciliation shows 14 records that differ, and the parity window is at day 9 of 14.</p><p class="mx-plain" style="margin:0">Checks it rests on: parity (Measured · parity replay · 12 min ago); reconciliation (Measured · Specify reconciliation · 9 Dec 06:00); error rate (Measured · Akka platform metric · 12 min ago, against a baseline of 0.11%).</p></div>'
        f'<div{L("Stages, planned and actual: each stage with its planned and actual dates, and who recorded each change.")} class="ix-card mx-block"><p class="mx-h">Stages, planned and actual</p>'
        '<table><thead><tr><th>Stage</th><th>Planned</th><th>Actual, and who recorded it</th></tr></thead><tbody>'
        '<tr><td>Shadow</td><td class="mx-n">16 Nov to 30 Nov</td><td>16 Nov to 30 Nov · Attested · Migration lead · 30 Nov 2026 17:40</td></tr>'
        '<tr><td>Canary 5%</td><td class="mx-n">1 Dec to 15 Dec</td><td>1 Dec, running · Attested · Migration lead · 1 Dec 2026 09:12</td></tr>'
        '<tr><td>Canary 25%</td><td class="mx-n">15 Dec to 29 Dec</td><td>Not started</td></tr>'
        '<tr><td>Canary 50%</td><td class="mx-n">29 Dec to 12 Jan</td><td>Not started</td></tr>'
        '<tr><td>New system</td><td class="mx-n">12 Jan 2027</td><td>Not started</td></tr>'
        '</tbody></table></div>'
        '<div class="ix-card mx-block mx-grid">'
        f'<div{L("Parity: matched, mismatched and ignored counts, the window, and the top mismatches with both values.")}>'
        '<p class="mx-h">Parity, 9 of 14 days</p><p style="margin:0 0 4px">Matched 1,198,402 · Mismatched 311 · Ignored 2,087</p>'
        '<p class="mx-plain" style="margin:0 0 8px">Window: 14 days, the default, editable for this capability. Read 12 min ago from the replay of live traffic.</p>'
        '<table><thead><tr><th>Top mismatch</th><th>Old system</th><th>New system</th><th>Count</th></tr></thead><tbody>'
        '<tr><td>Payoff rounding</td><td class="mx-n">1,204.10</td><td class="mx-n">1,204.11</td><td class="mx-n">212</td></tr></tbody></table></div>'
        f'<div{L("Ignored mismatches: each with its reason, owner and expiry. An ignored mismatch with no owner is not accepted.")}>'
        '<p class="mx-h">Ignored mismatches</p><table><thead><tr><th>Reason</th><th>Owner</th><th>Expires</th></tr></thead><tbody>'
        '<tr><td>Timestamp differs by clock skew, 2,087 records</td><td>Core operations</td><td class="mx-n">31 Dec 2026</td></tr></tbody></table></div></div>'
        f'<div{L("Data drift: the latest reconciliation result, its date, and any dataset that blocks the next wave.")} class="ix-card mx-block"><p class="mx-h">Data drift</p>'
        '<p style="margin:0">Latest reconciliation, 9 Dec 2026 06:00: 14 records differ in the payments ledger, out of 1,204,512 compared. This dataset blocks the 25% wave until it reads zero. Source: Specify reconciliation, measured.</p></div>'
        f'<div{L("Rollback: what a rollback costs and how long it takes. The tray has no control to start one.")} class="ix-card mx-block"><p class="mx-h">Rollback</p>'
        '<p style="margin:0">A rollback returns callers to the old system. Estimate, not measured: 1,204 writes made on the new system replay to the old core first, about 4 minutes. Rollback rehearsed in staging on 4 Dec took 3 min 40 s, measured in the rehearsal, 6 days ago; maximum age 30 days. A rollback is not started from Specify.</p></div>'
        f'<div{L("History: each stage change with who recorded it, when, and the evidence at that moment.")} class="ix-card mx-block"><p class="mx-h">History</p><ul class="mx-list">'
        '<li class="mx-n">1 Dec 2026 09:12 · Moved to Canary 5% · Attested · Migration lead · parity 99.96% over 2 of 14 days</li>'
        '<li class="mx-n">30 Nov 2026 17:40 · Shadow window closed · Attested · Migration lead · parity 99.97% over 14 of 14 days</li>'
        '<li class="mx-n">16 Nov 2026 08:05 · Moved to Shadow · Attested · Migration lead · readiness checks passed, 16 Nov</li></ul></div>')
    return f'<div class="mx">{ship_tabs("migration")}{tray}</div>'


def p2_04():
    body = (
        '<div class="ix-card mx-tray"><h4>Customer statements</h4><p class="mx-line" style="margin:0 0 10px">New system · 3 routes · Attested · Migration lead · 5 Dec 2026</p></div>'
        f'<div{L("Retirement: what retiring the old side makes read-only, and that Specify cannot undo it.")} class="ix-card mx-block" style="border-top:0"><p class="mx-h">Retirement</p>'
        '<p style="margin:0 0 6px">Retiring the old side makes the old core\'s statement tables read-only. Specify cannot undo it. Retiring is not started from Specify: the lead retires the side outside Specify, and Specify shows Retired once a command records it.</p></div>'
        f'<div{L("No-traffic window: days with no calls to the old routes, with the source of the count.")} class="ix-card mx-block"><p class="mx-h">No-traffic window</p>'
        '<p style="margin:0 0 6px"><b>Not measured.</b> No source yet counts calls to the old statement routes. The router\'s request log per old route is proposed for phase 3. Until it is read, the window shows no progress.</p>'
        '<p class="mx-plain" style="margin:0">Window needed: 7 days with no calls to the old routes.</p></div>'
        '<div class="ix-card mx-block"><p class="mx-h">Rollback</p><p style="margin:0">A rollback returns callers to the old system. Estimate, not measured: 418 writes made on the new system replay to the old core first, about 2 minutes.</p></div>')
    return f'<div class="mx">{ship_tabs("migration")}{body}</div>'


def p2_05():
    board = [
        ("Move loan servicing off the legacy core", pill("Blocked: change capture not reachable, Core operations", "block"), "Staging", "3 of 7 capabilities on the new system"),
        ("Co-signer consent capture", pill("Blocked: consent text review, Compliance", "block"), "Test", "None"),
        ("Rate change alerts for borrowers", pill("Ready", "done"), "Staging", "None"),
        ("Document checklist reminders", pill("Ready", "done"), "Staging", "None"),
        ("Rate lock extensions for approved loans", pill("Ready", "done"), "Staging", "None"),
        ("Payment plans for borrowers in hardship", pill("Ready", "done"), "Staging", "None"),
    ]
    brows = "".join(f'<tr><td class="mx-ttl">{i}</td><td>{v}</td><td>{e}</td><td class="mx-plain">{m}</td></tr>' for i, v, e, m in board)
    checks = [
        ("Change freeze approved", "pass", "Operations", "Freeze calendar, 14 to 22 January", "Attested · Operations · 2 Dec · expires 2 Jan", "8 days"),
        ("Operations sign-off", "block", "Operations", "Not given yet", "No source · ask Operations to attest", "No reading"),
        ("Rollback rehearsed in staging", "pass", "Migration lead", "Rehearsal log, 5 Dec, 4 min 10 s measured", "Measured · release log · 5 days ago", "5 days"),
        ("Freeze window clear", "pass", "Release management", "No change freeze overlaps 18 to 22 January", "Measured · Specify release calendar · 1 day ago", "1 day"),
    ]
    crows = "".join(
        f'<tr><td>{c}</td><td>{pill("Passed" if t == "pass" else "Waiting", t)}</td><td>{o}</td><td>{e}</td><td class="mx-plain">{h}</td><td class="mx-n">{a}</td></tr>'
        for c, t, o, e, h, a in checks)
    envs = ('<div class="mx-grid" style="grid-template-columns:repeat(3,1fr)">'
            '<div class="ix-card mx-block"><p class="mx-ttl" style="margin:0">Test</p><p class="mx-plain" style="margin:0">1 idea: Co-signer consent capture</p></div>'
            '<div class="ix-card mx-block"><p class="mx-ttl" style="margin:0">Staging</p><p class="mx-plain" style="margin:0">5 ideas, all in the batch for Production</p></div>'
            '<div class="ix-card mx-block"><p class="mx-ttl" style="margin:0">Production</p><p class="mx-plain" style="margin:0">0 ideas. The window opens 18 January 2027</p></div></div>')
    body = (
        f'<div{L("Status sentence: whether the release can go, and how many ideas wait on checks.")}><p class="mx-status" style="margin:0">Not ready to go: 2 of 6 ideas wait on checks. The window opens 18 January 2027.</p><p class="mx-line" style="margin:4px 0 0"><span class="mx-num">2</span>blocking</p></div>'
        + f'<div{L("Go or no-go board: each idea with its verdict, last shipped environment, and migration summary.")} class="mx-block"><p class="mx-h">Go or no-go board</p><table><thead><tr><th>Idea</th><th>Verdict</th><th>Last shipped</th><th>Migration summary</th></tr></thead><tbody>{brows}</tbody></table></div>'
        + f'<div{L("Environment path: where each idea last shipped, and how many ideas are in each environment.")} class="mx-block"><p class="mx-h">Environment path</p>{envs}</div>'
        + f'<div{L("Release checks: each check with its owner, its evidence, its state, and its age.")} class="mx-block"><p class="mx-h">Release checks</p><table><thead><tr><th>Check</th><th>State</th><th>Owner</th><th>Evidence</th><th>How it is known</th><th>Age</th></tr></thead><tbody>{crows}</tbody></table></div>'
        + f'<div{L("Can it go: whether every check passes and when the window opens. There is no go button.")} class="mx-block"><p class="mx-status" style="margin:0;font-size:14px">No. Two ideas and one release check block it.</p><p style="margin:4px 0 0">Loan servicing waits on change capture; co-signer consent waits on compliance review; operations sign-off has no evidence yet. The window opens 18 January 2027. There is no go button.</p></div>')
    return f'<div class="mx">{body}</div>'


def p2_06_now():
    rows = [
        ("Migration", "Moving: 3 of 7 capabilities on the new system. One needs you today.", "Payment posting · Needs you · Decide whether to move from 5% to 25% of callers.", "Migration →",
         "Migration row: the same text as the first screen, linking to the migration."),
        ("Releases", "Not ready to go: 2 of 6 ideas wait on checks. The window opens 18 January 2027.", "January go-live · Production", "Release →",
         "Release row: the same text as the release page, linking to the release."),
    ]
    out = []
    for grp, title, sub, link, lab in rows:
        out.append(f'<p class="mx-h" style="margin-top:14px">{grp}</p>')
        out.append(f'<div class="ix-card mx-block"{L(lab)}><p class="mx-ttl" style="margin:0">{title}</p><p class="mx-plain" style="margin:4px 0 0">{sub}</p><p style="margin:6px 0 0"><b>{link}</b></p></div>')
    return '<div class="mx">' + "".join(out) + '</div>'


def p2_07():
    body = (ship_tabs("migration")
            + f'<div{L("Recorded stage: the stage the command wrote, with the person and time.")} class="ix-card mx-block"><p class="mx-h">Recorded stage</p>'
            + f'<pre {CODE_PRE}>$ akka specify stage record payment-posting canary-5 --by "Migration lead"</pre>'
            + '<p style="margin:0">Recorded: Payment posting moved to Canary 5%. <span class="mx-plain">Attested · Migration lead · 1 Dec 2026 09:12. Shown on the Migration tab and in the capability\'s history.</span></p></div>'
            + f'<div{L("Refused stage change: the stage that was not the next one on the path, and why it was refused.")} class="ix-card mx-block"><p class="mx-h">Refused stage change</p>'
            + f'<pre {CODE_PRE}>$ akka specify stage record payment-posting canary-50 --by "Migration lead"</pre>'
            + '<p style="margin:0">Refused: Canary 50% is not the next stage after Canary 5%. The next stage is Canary 25%. <span class="mx-plain">Refusal recorded 10 Dec 2026 14:02, attempted by Migration lead. The stage stays Canary 5%.</span></p></div>')
    return f'<div class="mx">{body}</div>'


def p2_05_wrap():
    return p2_05()


FRAGS = {
    "p1-01-ship-plan": p1_01,
    "p1-02-ship-strategy-readonly": p1_02,
    "p1-03-ship-strategy-none": p1_03,
    "p1-04-plan-strategy": p1_04,
    "p1-05-plan-strategy-data": p1_05,
    "p1-06-releases": p1_06,
    "p1-07-release-strategy": p1_07,
    "p1-08-design-user-journeys": p1_08,
    "p2-01-ship-migration": p2_01,
    "p2-02-ship-migration-calm": p2_02,
    "p2-03-capability-tray": p2_03,
    "p2-04-capability-retire": p2_04,
    "p2-05-release": p2_05,
    "p2-06-now": p2_06_now,
    "p2-07-stage-command": p2_07,
}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for k, fn in FRAGS.items():
        with open(os.path.join(OUT, k + ".html"), "w", encoding="utf-8") as f:
            f.write(fn())
        print("wrote", k)
