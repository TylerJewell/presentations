# Phase 2 mocks: migration observability, state only. No control here moves,
# advances, rolls back or retires anything. Dated Saturday 12 December 2026, 10:40.
from mxlib import *
from p1 import ship_tabs, SHIP

PATH = ["Shadow", "Canary", "New system", "Retired"]

# name, current mark index (-1 not started), stage text, state, next step, waits on,
# recorded, share, data, evidence
CAPS = [
    ("Payment schedule lookups", 3, "Retired · read-only", "", "Archive on 7 Jan, after 30 read-only days", "", "P. Raman · 1 Dec", "—", "—", src("router", "old routes · 20 min ago")),
    ("Balance and payoff quotes", 2, "New system", "", "No calls to the old routes: 5 of 7 days", "", "P. Raman · 3 Dec", "—", "In sync", src("router", "old routes · 20 min ago")),
    ("Customer statements", 2, "New system", "", "No calls to the old routes: 3 of 7 days", "", "P. Raman · 5 Dec", "—", "In sync", src("spec", "parity replay · 40 min ago")),
    ("Payment posting", 1, "Canary 5%", "Needs you", "Decide whether to move from 5% to 25% of callers", "", "P. Raman · 4 Dec", "Not measured", "In sync", src("spec", "parity replay · 12 min ago")),
    ("Escrow statements", 0, "Shadow · day 12 of 14", "", "Parity window ends Monday 14 Dec", "", "P. Raman · 30 Nov", "—", "Catching up", src("spec", "parity replay · 1 h ago")),
    ("Collections notices", 0, "Shadow", "Blocked", "Parity cannot be read until change capture is reachable", "change capture, owned by Core operations", "P. Raman · 1 Dec", "Not measured", "No reading", '<span class="src">No reading since 09:40</span>'),
    ("Rate changes", -1, "Not started", "", "Starts when its readiness checks pass", "", "No stage recorded", "—", "Not started", src("spec", "readiness check · 2 days ago")),
]


def data_cell(d):
    if d == "In sync":
        return chip("In sync", sm=True)
    if d == "No reading":
        return chip("No reading", sm=True)
    return f'<span class="muted">{d}</span>'


def stage_cell(cur, text):
    if cur < 0:
        return f'<span class="nw">{marks(PATH, -1, -1)}<span class="muted">{text}</span></span>'
    return f'<span class="nw">{marks(PATH, cur, cur - 1)}<span>{text}</span></span>'


def cap_rows(caps=CAPS, sel=None, labels=True, stale=None):
    stale = stale or {}
    rows = []
    for i, (n, cur, st, state, nxt, waits, rec, share, data, ev) in enumerate(caps):
        share_c = chip("Not measured", sm=True) if share == "Not measured" else f'<span class="muted">{share}</span>'
        ev_c = stale.get(i, ev)
        r = {"cells": [f'<span class="lead">{n}</span>', stage_cell(cur, st), chip(state, sm=True) if state else "",
                       (f'Waits on {waits}. <span class="muted">{nxt}</span>' if waits else nxt), share_c, data_cell(data), ev_c,
                       f'<span>{cmd("open", "Open the capability")}</span>'],
             "cls": "sel" if sel == i else ""}
        if labels and i == 3:
            r["label"] = "A capability that needs you: its stage, the canary share, the state word and the decision, on one row."
        if labels and i == 5:
            r["label"] = "A blocked row says what it waits on, the check and its owner, in words. No arrows."
        rows.append(r)
    return rows


def cap_grid(sel=None, narrow=False, labels=True, caps=CAPS, stale=None, label=None):
    cols = [("Capability", ""), ("Stage", "", "Stage: marks for Shadow, Canary, New system and Retired, with the current stage named. The stage is attested by whoever recorded it; the tray shows who and when." if labels and not narrow else None),
            ("State", ""), ("Next step", "w" + ("o" if narrow else "")),
            ("Share", "o", "Share of callers: measured by the migration router where it carries the traffic, otherwise Not measured." if labels else None),
            ("Data", "o", "Data state: Not started, Backfilling, Catching up, In sync or Fenced; a second value beside the stage." if labels else None),
            ("Evidence", "o", "Evidence age: the newest reading behind the row, with its source." if labels else None), ("", "c")]
    cols = [(c[0], c[1], c[2]) if len(c) > 2 and c[2] else (c[0], c[1]) for c in cols]
    lab = label if label is not None else ("Capabilities in plan order: the order never changes on its own. A row opens its capability in the tray." if labels else None)
    return grid(cols, cap_rows(caps, sel, labels and not narrow, stale), cls="narrow" if narrow else "", label=lab)


def views(active, label=True):
    return seg(["Capabilities", "Progress", "Signals"], active, "Migration views: capabilities, progress by stage, and every signal with its source." if label else None)


ITEMS_MAIN = [
    ("Payment posting", "Needs you", "Decide whether to move from 5% to 25% of callers.", "Decided by the change board outside Specify. Specify shows the new stage when akka specify records it."),
    ("Collections notices", "Blocked", "Core operations to open the change capture endpoint to the migration network.", "Ask sent to Tomás Ortega on 9 Dec. The check clears when Specify reads the endpoint."),
]


def items(lst, label=True, more=None):
    rows = "".join(f'<div class="mx-item"><span class="t">{c}</span><span>{chip(s)}</span><span class="d"><span>{d}</span><span class="xs muted">{w}</span></span>'
                   f'<span>{cmd("open", "Open the capability")}</span></div>' for c, s, d, w in lst)
    if more:
        rows += f'<div class="mx-item"><span class="muted">{more}</span><span></span><span></span><span></span></div>'
    lab = L("Items that need you, at most three: the capability, its state word and the decision in words, and where it is made. No item has a button that acts.") if label else ""
    return f'<div class="mx-items"{lab}>{rows}</div>'


def top(lead, num, unit, label=True):
    l1 = L("Status sentence: whether the migration is moving and whether a person is needed. An executive reads this line alone.") if label else ""
    l2 = L("One number with its unit.") if label else ""
    return f'<div class="mx-top"><p class="mx-lead"{l1}>{lead}</p><div class="mx-num"{l2}><b>{num}</b><span>{unit}</span></div></div>'


def migration(view_html, lead="Moving: 3 of 7 capabilities on the new system. 2 need you today.", num="2", unit="need you", itm=None, label=True):
    itm = items(ITEMS_MAIN, label) if itm is None else itm
    return f'<div class="mx">{ship_tabs(2, label)}{top(lead, num, unit, label)}{itm}{view_html}</div>'


def p2_01():
    v = views(0) + cap_grid()
    return migration(v)


def p2_02():
    calm_caps = list(CAPS)
    calm_caps[3] = ("Payment posting", 1, "Canary 25%", "", "Holds 25% for 3 days; next step 17 Dec", "", "P. Raman · 13 Dec", "Not measured", "In sync", src("spec", "parity replay · 9 min ago"))
    calm_caps[5] = ("Collections notices", 0, "Shadow · day 2 of 14", "", "Parity window ends 25 Dec", "", "P. Raman · 1 Dec", "Not measured", "Catching up", src("spec", "parity replay · 30 min ago"))
    calm = (f'<div class="mx-calm"{L("Nothing needs you: said in words, with the next change, its capability and the date the stage record states.")}>'
            f'<p><b>Nothing needs you.</b></p><p>Next change: Escrow statements reaches the end of its parity window on Monday 14 December.</p></div>')
    v = views(0) + cap_grid(caps=calm_caps)
    return migration(v, lead="Moving: 3 of 7 capabilities on the new system. Nothing needs you.", num="0", unit="need you", itm=calm)


def burnup():
    # x: weeks from 23 Nov to 25 Jan (10 weeks), y: 0..7 capabilities on the new system.
    W, H, x0, y0 = 700, 225, 36, 195
    def X(w): return x0 + w * 62
    def Y(v): return y0 - v * 22
    grid_l = "".join(f'<line x1="{x0}" x2="{X(10)}" y1="{Y(v)}" y2="{Y(v)}" stroke="currentColor" stroke-opacity=".08"/>'
                     f'<text x="{x0 - 10}" y="{Y(v) + 4}" text-anchor="end">{v}</text>' for v in range(0, 8))
    labels = ["23 Nov", "30 Nov", "7 Dec", "14 Dec", "21 Dec", "28 Dec", "4 Jan", "11 Jan", "18 Jan", "25 Jan"]
    xl = "".join(f'<text x="{X(i)}" y="{y0 + 18}" text-anchor="middle">{t}</text>' for i, t in enumerate(labels))
    plan = [(0, 0), (1, 1), (2, 2), (3, 3), (4, 3), (5, 3), (6, 4), (7, 5), (8, 6), (9, 7)]
    act = [(0, 0), (1, 1), (2, 3), (2.7, 3)]
    pl = " ".join(f"{X(a)},{Y(b)}" for a, b in plan)
    al = " ".join(f"{X(a)},{Y(b)}" for a, b in act)
    freeze = f'<rect x="{X(4)}" y="{Y(7) - 6}" width="{X(6) - X(4)}" height="{y0 - Y(7) + 6}" fill="currentColor" fill-opacity=".05"/><text x="{X(5)}" y="{Y(7) - 10}" text-anchor="middle">Change freeze</text>'
    today = f'<line x1="{X(2.7)}" x2="{X(2.7)}" y1="{Y(7)}" y2="{y0}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="2 3"/><text x="{X(2.7)}" y="{Y(7) - 10}" text-anchor="middle">Today</text>'
    svg = (f'<svg viewBox="0 0 {W} {H + 16}" style="width:100%;max-width:{W}px;color:var(--foreground)">{freeze}{grid_l}{xl}{today}'
           f'<polyline points="{pl}" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.6" stroke-dasharray="5 4"/>'
           f'<polyline points="{al}" fill="none" stroke="currentColor" stroke-width="2.2"/>'
           f'<circle cx="{X(2.7)}" cy="{Y(3)}" r="3.5" fill="currentColor"/></svg>')
    return svg


def p2_03():
    counts = (f'<div class="mx-counts"{L("Progress by stage: a count of capabilities in each stage. The counts sum to seven. No overall percentage is shown.")}>'
              + "".join(f'<div><b>{n}</b><span>{s}</span></div>' for s, n in [("Not started", 1), ("Shadow", 2), ("Canary", 1), ("New system", 2), ("Retired", 1)]) + "</div>")
    chart = (f'<div class="mx-chart"{L("Burn-up: capabilities on the new system over time, the plan line beside the actual line, with the change freeze shaded.")}>'
             f'<div class="row sp"><b>Capabilities on the new system</b><span class="mx-legend"><span><i></i>Actual</span><span><i class="d"></i>Plan, version 7</span></span></div>{burnup()}'
             f'<p class="xs muted">{src("att", "stage records, each attested by the person who recorded the change")}</p></div>')
    fin = (f'<div class="panel"{L("Finish: a range with its reason, never a single date.")}><div class="sec-h">Finish</div><div class="mx-num"><b>12 to 26</b><span>January 2027</span></div>'
           f'<p class="xs muted" style="margin-top:4px">Four capabilities remain, each with a 14-day parity window, three in parallel; the change freeze adds two weeks. An estimate, not a commitment.</p></div>')
    v = views(1) + counts + chart + fin
    return migration(v, label=False)


def p2_04():
    nm = chip("Not measured", sm=True)
    early = [
        ("Payment schedule lookups", 0, "Shadow · day 11 of 14", "", "Parity window ends Friday 27 Nov", "", "P. Raman · 13 Nov", "—", "In sync", src("spec", "parity replay · 25 min ago")),
        ("Balance and payoff quotes", 0, "Shadow · day 4 of 14", "", "Parity window ends 4 Dec", "", "P. Raman · 20 Nov", "—", "Catching up", src("spec", "parity replay · 25 min ago")),
    ] + [(n, -1, "Not started", "", "Starts when its readiness checks pass", "", "No stage recorded", "—", "Not started", src("spec", "readiness check · 1 day ago"))
         for n in ["Customer statements", "Payment posting", "Escrow statements", "Collections notices", "Rate changes"]]
    calm = (f'<div class="mx-calm"><p><b>Nothing needs you.</b></p><p>Next change: Payment schedule lookups reaches the end of its parity window on Friday 27 November.</p></div>')
    fin = (f'<div class="panel"{L("Finish before any capability has finished Canary: Not estimable yet, with the reason. No figure is guessed.")}>'
           f'<div class="sec-h">Finish</div><p><b>Not estimable yet:</b> no capability has finished Canary.</p></div>')
    gaps = grid([("Reading", ""), ("Shown as", ""), ("What would measure it", "w")],
                [["Share of callers per capability", nm, "The migration router in the request path for the capability"],
                 ["Calls to the old routes", nm, "The router's read of the old core's access log, under a read the customer grants"],
                 ["Reverse-sync backlog", nm, "The router reading the customer-run executor"],
                 ["Drill on a copy", nm, "A drill record from the rollback owner"]],
                label="Gaps: phase 2 ships with its gaps and shows each as Not measured, with what would measure it. Unknown never shows as zero or as healthy.")
    v = views(0, False) + cap_grid(caps=early, labels=False, label="") + fin + sec("Not measured yet", gaps)
    return migration(v, lead="Moving: 0 of 7 capabilities on the new system. Nothing needs you.", num="0", unit="need you", itm=calm, label=False)


# ---------------------------------------------------------------- trays
def narrow_list(sel, caps=CAPS):
    return migration(views(0, False) + cap_grid(sel=sel, narrow=True, labels=False, caps=caps, label=""), label=False)


def checks_list(rows):
    return grid([("Check", "w"), ("Value", ""), ("How it is known", "w"), ("State", "")], rows)


def t_payment_posting():
    stage = (f'<section class="sec"{L("Stage: the recorded stage, attested by the person who ran the command; the share of callers beside it, measured or Not measured.")}>'
             + kv([("Stage", f'Canary 5% of callers · {src("att", "Priya Raman · 4 Dec 09:12 · akka specify")}'),
                   ("Share of callers", f'{chip("Not measured", sm=True)} <span class="xs muted">The migration router does not carry this capability\'s traffic yet.</span>')]) + "</section>")
    nxt = (f'<section class="sec"{L("Next step and whether it is safe to take by the plan\'s limits, with each check it rests on and its age. A stale check makes it Not safe to take.")}>'
           f'<div class="sec-h">Next step</div><p><b>Move to 25% of callers.</b> Safe to take: every limit the plan set holds.</p>'
           + checks_list([["Parity, 99.9% for the window", "99.97% · 9 of 14 days", src("spec", "parity replay · 12 min ago"), chip("Met", sm=True)],
                          ["Error rate at baseline", "0.10% (baseline 0.11%)", src("plat", "Akka service · 2 min ago"), chip("Met", sm=True)],
                          ["p95 latency within 250 ms", "188 ms", src("plat", "Akka service · 2 min ago"), chip("Met", sm=True)],
                          ["Data in sync, lag within 30 s", "2 s", src("cust", "replication slot (read granted) · 4 min ago"), chip("In sync", sm=True)]])
           + '<p class="xs muted">The decision is made by the change board outside Specify.</p></section>')
    stages = (f'<section class="sec"{L("Stages, planned and actual: each stage with its dates and who recorded each change.")}><div class="sec-h">Stages</div>'
              + grid([("Stage", ""), ("Planned", ""), ("Actual", ""), ("Recorded by", "")],
                     [["Shadow", "16 Nov", "16 Nov", "Priya Raman"], ["Canary 5%", "1 Dec", "4 Dec", "Priya Raman"], ["Canary 25%", "14 Dec", "—", ""],
                      ["Canary 50%", "21 Dec", "—", ""], ["New system", "8 Jan", "—", ""]]) + "</section>")
    par = (f'<section class="sec"{L("Parity in brief: matched, mismatched and ignored counts over the window. The parity view opens it in full.")}><div class="sec-h">Parity<span class="r">{cmdtext("Open parity")}</span></div>'
           + kv([("Window", "4 to 18 Dec · day 9 of 14"), ("Requests compared", "412,806 matched · 124 mismatched · 18 ignored"), ("Last replay", src("spec", "parity replay · 12 min ago"))]) + "</section>")
    rb = (f'<section class="sec"{L("Rollback: what a rollback costs, from the plan. The tray has no control to start one.")}><div class="sec-h">Rollback</div>'
          f'<p>A fenced drain returns callers to the old core. 1,204 writes made on the new system replay to the old core first. Rollback time and replay rate: not yet measured.</p>'
          f'<p class="xs muted">{src("plat", "new-system ledger · 5 min ago")} for the write count.</p></section>')
    body = stage + nxt + stages + par + rb
    return tray("CAP-04", "Payment posting", "Canary 5% · 5 routes · 4 of 7 in the plan", body, chip("Needs you"),
                label="Capability tray, opened from its row beside the list: name, stage, state word and routes count.")


def p2_05():
    return narrow_list(3), t_payment_posting()


def t_parity():
    counts = (f'<div class="mx-counts"{L("Parity: matched, mismatched and ignored counts with the window and the time of the last replay.")}>'
              f'<div><b>412,806</b><span>Matched</span></div><div><b>124</b><span>Mismatched</span></div><div><b>18</b><span>Ignored</span></div></div>')
    meta = kv([("Window", "4 to 18 Dec · day 9 of 14"), ("Rate", "99.97% · limit 99.9%"), ("Last replay", src("spec", "parity replay · 12 min ago"))])
    mism = grid([("Field", ""), ("Old core", ""), ("New system", ""), ("Count", "n"), ("", "c")],
                [{"cells": ['<span class="mono">allocation.interest</span>', "41.27", "41.26", "96", f'<span>{cmd("inline", "Show an example")}</span>'], "cls": "sel",
                  "after": '<p class="xs muted">Example · POST /payments/post · loan 7781-22 · 11 Dec 16:04</p><p class="mono">old 41.27 · new 41.26 · rounding: half-up vs half-even</p>'},
                 ['<span class="mono">ledger_entries.memo</span>', '"PMT ONLINE"', '"Payment online"', "22", f'<span>{cmd("inline", "Show an example")}</span>'],
                 ['<span class="mono">allocation.order</span>', "fees, interest, principal", "interest, fees, principal", "6", f'<span>{cmd("inline", "Show an example")}</span>']],
                label="Top mismatches: the old core's value and the new system's value side by side, with the count. A row expands in place to an example request.")
    ign = grid([("Ignored difference", "w"), ("Reason and owner", "w"), ("State", "")],
               [['<span class="mono">response.timestamp</span>', '<span>Clock source differs</span><div class="xs muted">Lee Chen · expires 31 Jan</div>', chip("Accepted", sm=True)],
                ['<span class="mono">ledger_entries.memo</span> case', '<span>Display only</span><div class="xs muted">No owner</div>', chip("Not accepted", sm=True)],
                ['<span class="mono">allocation.order</span>', '<span>Same totals</span><div class="xs muted">Priya Raman · expired 10 Dec</div>', chip("Expired", sm=True)]],
               label="Ignored mismatches: each with reason, owner and expiry. One with no owner is Not accepted; an expired one counts as a mismatch again.")
    body = counts + meta + sec("Top mismatches", mism) + sec("Ignored", ign)
    return tray("CAP-04 · Parity", "Payment posting", "Parity over the window", body, chip("Needs you"),
                label="Parity in the capability tray.")


def p2_06():
    return narrow_list(3), t_parity()


def t_rollback():
    text = (f'<section class="sec"{L("Rollback text as the plan stated it. Times read Not yet measured until a drill on a copy records them.")}><div class="sec-h">Rollback</div>'
            f'<p>A fenced drain returns callers to the old core. Writes made on the new system replay to the old core before the return.</p>'
            + kv([("Rollback time", chip("Not measured", sm=True)), ("Replay rate", chip("Not measured", sm=True)),
                  ("Writes to replay", f'1,204 · {src("plat", "new-system ledger · 5 min ago")}')]) + "</section>")
    ready = grid([("Precondition", "w"), ("Evidence", "w"), ("How it is known", "w"), ("State", "")],
                 [["Drill on a copy, within 90 days", "Last drill 2 Sep", src("att", "Ana Silva, rollback owner · 2 Sep"), chip("Stale", sm=True)],
                  ["Old core accepts replayed writes", "Executor role granted", src("att", "Tomás Ortega · 1 Dec · expires 1 Mar"), chip("In date", sm=True)],
                  ["Write path to the old core open", "—", '<span class="src">Not measured until the router is in the request path</span>', chip("Not measured", sm=True)],
                  ["Reverse-sync backlog", "—", '<span class="src">Not measured until the router reads the executor</span>', chip("Not measured", sm=True)]],
                 label="Rollback readiness: each precondition with the age of its evidence. A drill older than its interval reads Stale.")
    note = f'<p class="xs muted"{L("The section starts no rollback. A rollback is started outside Specify in phases 1 and 2.")}>This section starts no rollback. A rollback is decided and started outside Specify.</p>'
    return tray("CAP-04 · Rollback", "Payment posting", "Canary 5% · what a rollback costs", text + sec("Readiness", ready) + note, chip("Needs you"),
                label="Rollback in the capability tray.")


def p2_07():
    return narrow_list(3), t_rollback()


def t_collections():
    waits = (f'<section class="sec"{L("Waits on: the check, its owner, what clears it, and the ask already sent.")}><div class="sec-h">Waits on</div>'
             + kv([("Check", "Change capture endpoint reachable"), ("Owner", "Tomás Ortega, Core operations"), ("Clears when", "Specify reads the endpoint from the migration network"),
                   ("Ask", "Sent 9 Dec by Priya Raman")]) + "</section>")
    reading = (f'<section class="sec"{L("No reading: the newest reading is past its maximum age. It shows in words with the time and where the reading comes from, and counts as not ready.")}>'
               f'<div class="sec-h">Readings</div>'
               + grid([("Reading", "w"), ("How it is known", "w"), ("State", "")],
                      [["Replication slot lag", src("cust", "replication slot (read granted) · last 09:40, maximum age 15 min"), chip("No reading", sm=True)],
                       ["Parity", src("spec", "parity replay · last 1 Dec · needs change capture"), chip("No reading", sm=True)],
                       ["Share of callers", '<span class="src">IBM MQ traffic: the router has no adapter for it</span>', chip("Not measured", sm=True)]]) + "</section>")
    data = (f'<section class="sec"{L("Data track: the data state beside the traffic stage, and the latest reconciliation runs with their drift. A dataset with drift is named and blocks the next step.")}>'
            f'<div class="sec-h">Data</div>'
            + kv([("Approach", "Bulk copy with a freeze window (exception)"), ("Data state", chip("No reading", sm=True))])
            + grid([("Run", ""), ("Dataset", ""), ("Drift", "w"), ("State", "")],
                   [["11 Dec 02:00", '<span class="mono">notice_queue</span>', "14 of 84,210 rows", chip("Blocked", sm=True)],
                    ["11 Dec 02:00", '<span class="mono">collection_cases</span>', "0 of 12,904 rows", chip("Matched", sm=True)],
                    ["10 Dec 02:00", '<span class="mono">notice_queue</span>', "14 of 84,002 rows, re-checked", chip("Blocked", sm=True)]])
            + '<p class="xs muted">notice_queue blocks the move to Canary. A mismatch counts after one re-check.</p></section>')
    return tray("CAP-06", "Collections notices", "Shadow · 3 routes over IBM MQ · 6 of 7 in the plan", waits + reading + data, chip("Blocked"),
                label="A blocked capability in the tray.")


def p2_08():
    return narrow_list(5), t_collections()


def t_retire():
    win = (f'<section class="sec"{L("No-traffic window: days with no calls to the old routes, with the source of the count.")}><div class="sec-h">No calls to the old routes</div>'
           f'<p><b>5 of 7 days</b> so far. {src("router", "direct read of the old core access log · 20 min ago")}</p>'
           + grid([("Old route", ""), ("Last call", ""), ("Calls in 7 days", "n")],
                  [['<span class="mono">GET /quotes/payoff</span>', "7 Dec 11:02", "0 since 7 Dec"], ['<span class="mono">GET /quotes/balance</span>', "6 Dec 17:40", "0 since 6 Dec"],
                   ['<span class="mono">POST /quotes/payoff/letter</span>', "7 Dec 09:15", "0 since 7 Dec"]]) + "</section>")
    ret = (f'<section class="sec"{L("Retirement: what retiring the old side makes read-only, and that it cannot be undone. Retirement is not started from Specify.")}><div class="sec-h">Retirement</div>'
           f'<p>Retiring the old side makes the old core\'s quote tables read-only, then archives them under the retention schedule. It cannot be undone.</p>'
           f'<p class="xs muted">Retirement is not started from Specify in the first release.</p></section>')
    steps = (f'<section class="sec"{L("Retired has two steps, each attested by Core operations: Old side read-only, then Old side archived.")}><div class="sec-h">Retirement steps</div>'
             + grid([("Step", ""), ("Planned", ""), ("Recorded", ""), ("State", "")],
                    [["Old side read-only", "After the window, about 14 Dec", "—", chip("Waiting", sm=True)], ["Old side archived", "30 days after read-only", "—", chip("Not started", sm=True)]]) + "</section>")
    return tray("CAP-02", "Balance and payoff quotes", "New system · 6 routes · 2 of 7 in the plan", win + ret + steps, "",
                label="A capability at New system in the tray, with its retirement.")


def p2_09():
    return narrow_list(1), t_retire()


def t_history():
    h = grid([("When", ""), ("Change", "w"), ("By", ""), ("Evidence at that moment", "w")],
             [{"cells": ["12 Dec 10:38", "Canary 5% → Canary 25%", "Priya Raman", "Parity 99.97% · errors 0.10% · data in sync"], "cls": "sel",
               "label": "The stage the command wrote, with the person, the time and the evidence at that moment."},
              {"cells": ["12 Dec 10:36", f'{chip("Refused", sm=True)} Canary 5% → New system', "Priya Raman", "Refused: New system is not the next stage on the path"],
               "label": "A refused stage change stays in the history with the refusal's reason."},
              ["4 Dec 09:12", "Shadow → Canary 5%", "Priya Raman", "Parity 99.96% over 14 days · errors 0.11%"],
              ["16 Nov 08:30", "Not started → Shadow", "Priya Raman", "Readiness 8 of 8 checks passed"]],
             label="History: every stage change, newest first, with who recorded it, when, and the evidence at that moment.")
    stage = kv([("Stage", f'Canary 25% of callers · {src("att", "Priya Raman · 12 Dec 10:38 · akka specify")}')])
    return tray("CAP-04 · History", "Payment posting", "Canary 25% · 5 routes", stage + h, "", label="History in the capability tray.")


def p2_10():
    caps = list(CAPS)
    caps[3] = ("Payment posting", 1, "Canary 25%", "", "Holds 25% for 3 days; next step 17 Dec", "", "P. Raman · 12 Dec", "Not measured", "In sync", src("spec", "parity replay · 2 min ago"))
    t = term([
        "<i>$</i> akka specify migration stage 011-loan-servicing-migration payment-posting --to new-system",
        "<em>Refused:</em> Payment posting is at Canary 5%. The next stage on its path is Canary 25%.",
        "<i>The refusal is recorded in the capability's history.</i>",
        "",
        "<i>$</i> akka specify migration stage 011-loan-servicing-migration payment-posting --to canary-25",
        "<u>Recorded:</u> Payment posting · Canary 5% → Canary 25%",
        "  by      priya.raman@bank.example (attested)",
        "  at      2026-12-12 10:38",
        "  evidence parity 99.97% · errors 0.10% · data in sync",
    ])
    termwin = (f'<div class="mx mx-termwin"{L("The stage command, run by a person in a terminal: it records the next stage on the path and refuses any other. Specify shows the recorded stage as attested.")}>'
               f'<div class="mx-termbar">Terminal</div>{t}</div>')
    body = migration(views(0, False) + cap_grid(sel=3, narrow=True, labels=False, caps=caps, label=""),
                     lead="Moving: 3 of 7 capabilities on the new system. 1 needs you today.", num="1", unit="needs you",
                     itm=items([ITEMS_MAIN[1]], label=False), label=False)
    return body, t_history(), termwin


def p2_11():
    caps = list(CAPS)
    caps[2] = ("Customer statements", 2, "New system", "Not ready", "Edge route attestation expired 10 Dec", "a new attestation from Tomás Ortega", "P. Raman · 5 Dec", "—", "In sync", src("att", "Tomás Ortega · expired 10 Dec"))
    caps[3] = ("Payment posting", 1, "Canary 5%", "Not ready", "Planned move to 25% on 22 Dec falls in the change freeze", "the freeze set by Hana Ito", "P. Raman · 4 Dec", "Not measured", "In sync", src("spec", "parity replay · 12 min ago"))
    caps[4] = ("Escrow statements", 0, "Shadow · day 12 of 14", "No reading", "No parity reading since 06:10", "the parity replay, run by Platform engineering", "P. Raman · 30 Nov", "—", "Catching up", '<span class="src">No reading since 06:10</span>')
    stale = {4: src("spec", "parity replay · 4 h 30 min ago, maximum age 2 h", stale=True)}
    lst = [("Escrow statements", "No reading", "No parity reading since 06:10. The parity replay has a maximum age of 2 hours.", "Reading comes from the parity replay that Platform engineering runs."),
           ("Customer statements", "Not ready", "Not ready · attestation expired 10 Dec: the edge route to the router.", "Ask Tomás Ortega, Core operations, to attest again. Only a new attestation renews it."),
           ("Payment posting", "Not ready", "Not ready · freeze window 21 Dec to 4 Jan covers the planned move to 25% on 22 Dec.", "The freeze was set by Hana Ito, release management. An emergency rollback is not held by the freeze.")]
    it = items(lst, label=False)
    it = f'<div{L("Stale, expired and frozen: each item names the reading or attestation, its age or expiry, and what renews it. Each counts as not ready.")}>{it}</div>'
    v = views(0, False) + cap_grid(caps=caps, labels=False, stale=stale, label="Rows with a stale reading show the word Stale and its age; an expired attestation reads Not ready.")
    return migration(v, lead="Moving: 3 of 7 capabilities on the new system. 3 need you: a stale reading, an expired attestation and a freeze.", num="3", unit="need you", itm=it, label=False)


def p2_12():
    rows = [
        ("Parity holds for the window", "Payment posting", src("spec", "parity replay · 12 min ago"), "2 h", chip("Met", sm=True)),
        ("Parity holds for the window", "Escrow statements", src("spec", "parity replay · 1 h ago"), "2 h", chip("Met", sm=True)),
        ("Error rate at baseline", "Payment posting", src("plat", "Akka service · 2 min ago"), "15 min", chip("Met", sm=True)),
        ("Calls to the old routes", "Balance and payoff quotes", src("router", "migration router, from the old core access log · 20 min ago"), "1 h", chip("Met", sm=True)),
        ("Calls to the old routes", "Customer statements", src("router", "migration router, from the old core access log · 20 min ago"), "1 h", chip("Met", sm=True)),
        ("Replication slot lag within 30 s", "Payment posting", src("cust", "replication slot (read granted) · 4 min ago"), "15 min", chip("Met", sm=True)),
        ("Replication slot lag within 30 s", "Collections notices", src("cust", "replication slot (read granted) · last 09:40"), "15 min", chip("No reading", sm=True)),
        ("Log retention covers the agreed outage", "All", src("att", "Tomás Ortega · 13 Nov · expires 13 Dec"), "30 days", chip("Expiring", sm=True)),
        ("Rollback drill on a copy", "Payment posting", src("att", "Ana Silva · 2 Sep"), "90 days", chip("Stale", sm=True)),
        ("Share of callers", "Payment posting, Collections notices", '<span class="src">Not measured · the router does not carry their traffic yet</span>', "—", chip("Not measured", sm=True)),
        ("Capture endpoint reachable", "Collections notices", src("none", "grant a read, or ask Core operations to attest"), "—", chip("Not ready", sm=True)),
        ("Network route to the new subnet", "Rate changes", src("none", "declare a probe, or ask Core operations to attest"), "—", chip("Not ready", sm=True)),
    ]
    g = grid([("Signal", "w"), ("Capability", ""), ("How it is known", "w"), ("Maximum age", ""), ("State", ""), ("", "c")],
             [[a, b, c, d, e, f'<span>{cmd("open", "Open the signal")}</span>'] for a, b, c, d, e in rows],
             label="Signals: every signal with one source (measured by Specify, the platform, the customer's system, or the migration router; attested; or no source), its age or expiry and its maximum age.")
    cov = (f'<p{L("Coverage: the signals counted by source. The counts sum to the total.")}>23 signals: 9 measured by Specify or the platform, 2 measured by the migration router, '
           f'5 measured through reads the customer granted, 4 attested, 1 not measured, 2 with no source.</p>')
    v = views(2) + cov + g
    return migration(v, label=False)


# ---------------------------------------------------------------- release, Now, menu
def p2_13():
    t = (f'<div class="mx-top"><p class="mx-lead"{L("Status sentence: whether the release can go, and how many ideas wait on checks.")}>Not ready to go: 2 of 6 ideas wait on checks. The window opens in 37 days.</p>'
         f'<div class="mx-num"{L("One number: the ideas blocking the release.")}><b>2</b><span>blocking</span></div></div>')
    board = grid([("Idea", ""), ("Verdict", ""), ("Blocking check", "w"), ("Owner", ""), ("Last shipped", ""), ("Migration", "w"), ("", "c")],
                 [[f'<span class="lead">Move loan servicing off the legacy core</span>', chip("Blocked", sm=True), "Change capture endpoint reachable", "Core operations", "Staging · 9 Dec", "3 of 7 capabilities on the new system", f'<span>{cmd()}</span>'],
                  [f'<span class="lead">Early repayment quotes</span>', chip("Needs you", sm=True), "Operations sign-off", "Ana Silva", "Staging · 9 Dec", '<span class="muted">None</span>', f'<span>{cmd()}</span>'],
                  [f'<span class="lead">Branch referral tracking</span>', chip("Ready", sm=True), "", "", "Staging · 9 Dec", '<span class="muted">None</span>', f'<span>{cmd()}</span>'],
                  [f'<span class="lead">Underwriting queue ordered by deadline</span>', chip("Ready", sm=True), "", "", "Staging · 8 Dec", '<span class="muted">None</span>', f'<span>{cmd()}</span>'],
                  [f'<span class="lead">Rate change alerts for borrowers</span>', chip("Ready", sm=True), "", "", "Test · 3 Dec", '<span class="muted">None</span>', f'<span>{cmd()}</span>'],
                  [f'<span class="lead">Rate lock extensions</span>', chip("Ready", sm=True), "", "", "Test · 3 Dec", '<span class="muted">None</span>', f'<span>{cmd()}</span>']],
                 label="Go or no-go board: each idea with its verdict, the blocking check and owner, the environment it last shipped to, and its migration summary.")
    envs = (f'<div class="mx-counts"{L("Environment path: how many ideas are in each environment, in order.")}>'
            f'<div><b>2</b><span>Test</span></div><div><b>4</b><span>Staging</span></div><div><b>0</b><span>Production</span></div></div>')
    checks = grid([("Release check", "w"), ("Owner", ""), ("Evidence", "w"), ("How it is known", "w"), ("State", "")],
                  [["Change freeze approved", "Hana Ito", "Freeze 21 Dec to 4 Jan", src("att", "Hana Ito · 15 Nov · expires 15 Jan"), chip("Passed", sm=True)],
                   ["Rollback rehearsed in staging", "Ana Silva", "Rehearsal log, 9 Dec", src("att", "Ana Silva · 9 Dec · expires 9 Jan"), chip("Passed", sm=True)],
                   ["Operations sign-off", "Ana Silva", "—", src("none", "ask Operations to attest"), chip("Not ready", sm=True)],
                   ["Change board approval", "Change board", "Meets 14 Jan", src("none", "the change board attests after it meets"), chip("Waiting", sm=True)]],
                  label="Release checks: each with owner, evidence, source and state.")
    can = f'<p{L("Can it go: whether every check passes and when the window opens. There is no go button.")}>Can it go: <b>no</b>. Two ideas and two release checks must clear before the window opens on 18 January.</p>'
    return f'<div class="mx">{t}{board}{sec("Environment path", envs)}{sec("Release checks", checks)}{can}</div>'


def p2_16():
    err = (f'<div class="mx-err"{L("Error: the stage records could not be read. The screen keeps the last values it read, dated, and never shows unknown as zero.")}>'
           f'{chip("Cannot be read")}<div class="grow"><p>The stage records could not be read: the companion did not answer.</p>'
           f'<p class="xs muted">Showing what was read at 10:12, 28 minutes ago.</p></div>{btn("Try again")}</div>')
    body = (f'<div class="mx">{ship_tabs(2, False)}{err}'
            f'<div class="mx-top" style="opacity:.62"><p class="mx-lead">As at 10:12: moving, 3 of 7 capabilities on the new system. 2 needed you.</p>'
            f'<div class="mx-num"><b>2</b><span>needed you at 10:12</span></div></div>'
            f'<div style="opacity:.62">{views(0, False)}{cap_grid(labels=False, label="")}</div></div>')
    return body


def p2_17():
    caps = "".join(
        f'<li style="padding:10px 0"><div class="row sp"><b>{n}</b>{chip(state, sm=True) if state else ""}</div>'
        f'<div class="row" style="margin-top:3px">{stage_cell(cur, st)}</div><p class="xs muted" style="margin-top:2px">{nxt}</p></li>'
        for n, cur, st, state, nxt, *_ in CAPS)
    lst = (f'<div class="panel"{L("On a phone, each capability is one stacked row: name, state word, stage marks and the next step. The tray opens full width.")}>'
           f'<ul class="mx-list">{caps}</ul></div>')
    return f'<div class="mx">{ship_tabs(2)}{top("Moving: 3 of 7 capabilities on the new system. 2 need you today.", "2", "need you")}{items(ITEMS_MAIN)}{lst}</div>'


def screens():
    S = []

    def add(i, name, title, stories, what, kind, url, fn, **kw):
        S.append(dict(id=f"p2-{i:02d}-{name}", phase=2, title=title, story_ids=stories, what_it_shows=what, kind=kind, url=url, fn=fn, **kw))

    add(1, "migration", "Ship › Migration: the first screen", ["P2-01", "P2-02", "P2-04", "P2-05", "P2-06", "P2-22", "P2-31", "P2-32"],
        "The first screen while the migration runs: one status sentence, one number, two items that need the lead with their decisions, and every capability in plan order with stage, state, next step, data and evidence age.",
        "station", SHIP, p2_01, migrating=True)
    add(2, "migration-calm", "Ship › Migration: nothing needs you", ["P2-03", "P2-01", "P2-04"],
        "The calm state of the first screen, which says in words that nothing needs the lead and names the next change with the date the stage record states.", "station", SHIP, p2_02, migrating=True)
    add(3, "migration-progress", "Ship › Migration › Progress", ["P2-07", "P2-08", "P2-09"],
        "Progress as counts by stage with no overall percentage, a burn-up of capabilities on the new system with the plan line beside the actual line, and the finish as a range with its reason.", "station", SHIP, p2_03, migrating=True)
    add(4, "migration-early", "Ship › Migration: early, not estimable, gaps shown", ["P2-09", "P2-06", "P2-17", "P2-03"],
        "The first week of the migration: two capabilities in Shadow, the finish shown as Not estimable yet, and each reading phase 2 cannot take shown as Not measured with what would measure it.", "station", SHIP, p2_04, migrating=True)
    add(5, "capability-tray", "Capability tray: Payment posting", ["P2-16", "P2-05", "P2-06", "P2-10", "P2-11", "P2-13", "P2-14", "P2-32"],
        "Payment posting opened beside the list: its attested stage, the share Not measured, the next step and the checks it rests on with their ages, planned and actual stages, parity in brief and the rollback text with no button.",
        "station", SHIP, p2_05, migrating=True, tray=True)
    add(6, "capability-parity", "Capability tray: parity and ignored mismatches", ["P2-11", "P2-12"],
        "Parity for Payment posting: matched, mismatched and ignored counts with the window, the top mismatches with both values and one expanded in place, and ignored differences with owner and expiry.",
        "station", SHIP, p2_06, migrating=True, tray=True)
    add(7, "capability-rollback", "Capability tray: rollback and its readiness", ["P2-13", "P2-24"],
        "The rollback as the plan stated it with its times not yet measured, and each rollback precondition with the age of its evidence, including a stale drill.",
        "station", SHIP, p2_07, migrating=True, tray=True)
    add(8, "capability-blocked", "Capability tray: a blocked capability with no reading", ["P2-18", "P2-20", "P2-22", "P2-23", "P2-04"],
        "Collections notices, blocked: what it waits on and who clears it, readings past their maximum age shown as No reading, and reconciliation runs with the drifting dataset named.",
        "station", SHIP, p2_08, migrating=True, tray=True)
    add(9, "capability-retirement", "Capability tray: retirement at New system", ["P2-15"],
        "Balance and payoff quotes at New system: the no-traffic window's progress per old route with its source, what retiring cannot undo, and the two retirement steps.",
        "station", SHIP, p2_09, migrating=True, tray=True)
    add(10, "stage-command", "Recording a stage with akka specify", ["P2-05", "P2-14"],
        "The stage command run in a terminal, one refusal and one recorded change, with the row and the tray's history showing the recorded stage as attested and the refusal with its reason.",
        "station", SHIP, p2_10, migrating=True, tray=True, terminal=True)
    add(11, "migration-stale", "Ship › Migration: stale, expired and frozen", ["P2-18", "P2-19", "P2-25", "P2-02"],
        "The first screen when a reading is stale, an attestation has expired and a planned step falls in a freeze, each named with what renews it and counted as not ready.", "station", SHIP, p2_11, migrating=True)
    add(12, "migration-signals", "Ship › Migration › Signals", ["P2-17", "P2-20", "P2-21", "P2-18", "P2-19"],
        "Every signal the migration rests on with its one source, age or expiry and maximum age, and the coverage line counting signals by source.", "station", SHIP, p2_12, migrating=True)
    add(13, "release", "A release: go or no-go", ["P2-26", "P2-27", "P2-28", "P2-32"],
        "January go-live's board: whether it can go, each idea's verdict, blocking check and migration summary, ideas per environment, and the release checks with their sources, with no go button.",
        "page", None, p2_13, page=dict(title="January go-live", control=["Board", "Strategy"], active=0, nav="Releases", band='<span class="text-sm text-muted">Production · 18 to 22 Jan 2027</span>'))
    add(14, "now", "Now: migration and release rows", ["P2-30"],
        "The Now page's Needs attention list with one row for the migration and one for the release, each carrying the same words as the first screen and linking to it.", "now", "/now?demo=on", None)
    add(15, "needs-you-menu", "Needs you menu", ["P2-30"],
        "The top bar's Needs you menu with the migration and the release, in the same words as the first screen.", "menu", "/now?demo=on", None)
    add(16, "migration-error", "Ship › Migration: records cannot be read", ["P2-18", "P2-01"],
        "The error state when the stage records cannot be read: the error in words with a retry, and the last values read shown dimmed with their time.", "station", SHIP, p2_16, migrating=True)
    add(17, "migration-phone", "Ship › Migration on a phone", ["P2-01", "P2-02", "P2-31", "P2-04"],
        "The first screen at 390 pixels wide: the status sentence, the number, the two items and each capability as one stacked row.", "station", SHIP, p2_17, migrating=True, phone=True)
    return S
