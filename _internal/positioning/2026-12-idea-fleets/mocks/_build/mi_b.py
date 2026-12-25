# My Work mocks, part B: precedents, cost, defaults and their replay,
# systems, code work and the status line.
from mxlib import E, L, chip, qual, icon, grid, cmd, sec, kv, tray
from midata import *
from mi_a import slider, matrix, items_table, kinds_bar, pr_rows, REPLAY_STOPS

# Precedents: id, kind, text, source idea, station, date, status, status date, and the scope
# the agent judged when it recorded the precedent. "This system only" is read only by ideas in
# the source idea's system.
PRECS = [
    dict(id="F-012", kind="Fix", text="Mask account numbers before logging. The check “No PII in logs” passed on the next Conform.", idea="alerts", st="Conform", date="14 Nov", status="Holds", sd="14 Nov", scope="All systems"),
    dict(id="C-031", kind="Failed check", text="“Idempotent retries” failed at Implement: the payment command carried no request id.", idea="status", st="Implement", date="28 Nov", status="Holds", sd="28 Nov", scope="All systems"),
    dict(id="F-019", kind="Fix", text="Add a request id to every payment command.", idea="status", st="Implement", date="29 Nov", status="Failed later", sd="6 Dec", scope="All systems"),
    dict(id="S-004", kind="Station cost", text="Implement typically costs $96.40 in Loan Origination Assistant: the median of 7 runs, priced by the gateway.", idea="alerts", st="Implement", date="12 Nov", status="Holds", sd="12 Dec", scope="This system only"),
    dict(id="F-023", kind="Fix", text="Run the schema migration before the view starts.", idea="outage", st="Ship", date="18 Nov", status="Stale", sd="18 Nov", scope="All systems"),
    dict(id="C-027", kind="Failed check", text="“Rollback rehearsed” failed at Conform: the rehearsal log was older than 30 days.", idea="outage", st="Conform", date="17 Nov", status="Holds", sd="17 Nov", scope="This system only"),
    dict(id="F-008", kind="Fix", text="Retry the bureau call three times before failing the step.", idea="alerts", st="Implement", date="9 Nov", status="Excluded", sd="2 Dec", scope="This system only"),
]
QUEUE = [
    dict(id="F-031", kind="Fix", text="Store each photo under its claim id, so a retry does not write it twice.", idea="photo", st="Implement", date="11 Dec", status="Not reviewed", sd="11 Dec", run="Run 9", scope="This system only"),
    dict(id="C-040", kind="Failed check", text="“Parity holds” failed at Implement: 14 payments posted with a different rounding.", idea="servicing", st="Implement", date="11 Dec", status="Not reviewed", sd="11 Dec", run="Run 13", scope="All systems"),
]
PREC = {p["id"]: p for p in PRECS + QUEUE}


def src_idea(p):
    i = IDEA[p["idea"]]
    return f'{E(i["title"])}<span class="sub">{sysname(i["sys"])} · {p["st"]} · {p["date"]}</span>'


def scope(p):
    if p["scope"] == "All systems":
        return qual("All systems")
    return f'{qual("This system only")}<span class="sub">{sysname(IDEA[p["idea"]]["sys"])}</span>'


SCOPE_LABEL = ("Scope: the agent judged it when it recorded the precedent, as all systems or this system only. "
               "A precedent for its own system is read only by ideas in that system. You can change it with Correct.")


def status(p):
    return f'<span class="nw">{chip(p["status"], sm=True)} <span class="xs muted">{p["sd"]}</span></span>'


# ---------- 6. Precedents ----------

def prec_filters(label=True):
    lab = L("Filter: limits precedents by system, system scope, check, station or status.") if label else ""
    return f'<div class="row"{lab}>{sel("All systems", 150)}{sel("Any scope", 120)}{sel("All checks", 130)}{sel("All stations", 130)}{sel("Any status", 120)}{seg2(["All", "Failed checks", "Fixes", "Station costs"], 0)}</div>'


def prec_table(sel_id=None, label=True, narrow=False):
    rows = []
    for p in PRECS:
        c = f'<span>{b2("Restore")}</span>' if p["status"] == "Excluded" else f'<span>{b2("Correct")}{b2("Exclude")}</span>'
        cells = [f'<span class="mono nw">{p["id"]}</span>', qual(p["kind"]), E(p["text"]), src_idea(p), scope(p), status(p), s("Conform verdicts" if p["kind"] != "Station cost" else "run records · gateway", "4 min ago"), c]
        if narrow:
            del cells[6], cells[3]
        rows.append(dict(cells=cells,
                         cls=("sel" if p["id"] == sel_id else "") + (" dim" if p["status"] == "Excluded" else "")))
    lab = (lambda t: t) if label else (lambda t: None)
    if narrow:
        return grid([("Id", ""), ("Kind", ""), ("Precedent", "w"), ("Scope", ""), ("Status", ""), ("", "c")], rows)
    return grid([("Id", ""), ("Kind", ""), ("Precedent", "w"), ("Source idea", "w", lab("Source idea: the idea the precedent came from. Its name opens that idea on its system's Ideas page; what each run read is shown there.")), ("Scope", "", lab(SCOPE_LABEL)), ("Status", "", lab("Status: a fix holds when the next Conform on its check passed, failed later when it did not, and is stale when no Conform has run since its date.")),
                 ("Source", "o"), ("", "c")], rows, cls="narrow" if narrow else "",
                label=lab("Precedents: each lesson an agent may read from your other ideas, with its kind and source idea. Every precedent has a recorded source; one without a source is not read."))


def precedents():
    q = grid([("Id", ""), ("Kind", ""), ("Precedent", "w"), ("Written by", "w"), ("Scope", "", "Scope: the agent that wrote the precedent judged it. Review it with the wording; Correct changes it."), ("Status", ""), ("", "c")],
             [[f'<span class="mono nw">{p["id"]}</span>', qual(p["kind"]), E(p["text"]), f'{p["run"]} of {E(IDEA[p["idea"]]["title"])}<span class="sub">{sysname(IDEA[p["idea"]]["sys"])} · {p["date"]}</span>', scope(p), status(p),
               f'<span>{b2("Mark reviewed", pri=True)}{b2("Correct")}{b2("Exclude")}</span>'] for p in QUEUE],
             label="Review: precedents a run wrote. No run reads one until you mark it reviewed, so a lesson an agent wrote does not reach other runs unchecked.")
    return f'<div class="mx">{sec("To review", q)}{prec_filters()}{prec_table()}</div>'


def precedent_correct():
    p = PREC["F-019"]
    body = (sec("Wording", f'<div class="panel" style="display:flex;flex-direction:column;gap:10px"><div><span class="xs muted">Original · 29 Nov · written by run 6 of Claim status page</span><p>{E(p["text"])}</p></div>'
                           f'<div><span class="xs muted">Correction · 12 Dec · by you</span><div class="mx-input" style="height:auto;padding:8px 10px;white-space:normal">Add a request id to every payment command, and reject a command that repeats an id. The id alone did not pass “Idempotent retries”.</div></div></div>',
                label="Correction: edits the wording an agent reads. The original text and its date stay on file, and the correction carries its own date.")
            + sec("Scope", f'<div class="row">{seg2(["All systems", "This system only"], 0)}<span class="xs muted">Judged by run 6 when it recorded the precedent</span></div>',
                  label="Scope: the agent judged when it recorded the precedent that it applies to all systems. Choose This system only to keep it to Claims Intake: a precedent for its own system is read only by ideas in that system. Saving the correction saves the scope.")
            + sec("Status", grid([("Date", ""), ("Set by", "w"), ("Status", "")],
                                 [[nw("29 Nov"), "Written by run 6", chip("Not reviewed", sm=True)], [nw("29 Nov"), "Conform passed “Idempotent retries”", chip("Holds", sm=True)],
                                  [nw("6 Dec"), "Conform did not pass “Idempotent retries” on Claim status page", chip("Failed later", sm=True)]]),
                  label="Status history: each status with the date and the Conform verdict that set it.")
            + sec("Read by", kv([("Runs", "3 runs of 1 idea"), ("Last read", "12 Dec, 05:34")]))
            + f'<div class="row"{L("Commands: save the correction, or exclude the precedent from all reads. Both write your review-state file under ~/.akka/.")}>{b2("Save correction", pri=True)}{b2("Exclude from all reads")}</div>')
    t = tray("F-019 · Fix", "Add a request id to every payment command", "Claim status page · Claims Intake · Implement · 29 Nov", body, chips=chip("Failed later"))
    return dict(frag=f'<div class="mx">{prec_filters(label=False)}{prec_table(sel_id="F-019", label=False, narrow=True)}</div>', tray=t)


def precedents_empty():
    return empty("No precedents yet", "A precedent is recorded when a Conform check fails, when a fix later passes it, or when a station has cost figures from your runs.",
                 pbtn("Ideas", "primary"),
                 "First run: before any Conform has run on your ideas there is nothing for an agent to read. The page says what creates a precedent.")


# ---------- 7. Cost ----------

def cost():
    c = cards([
        ("Cost", money(TOTAL_COST), f'<span>15 ideas</span> {s("run records · gateway", "2 min ago")}', "Cost: what your ideas have spent, from the usage on their run records. The source says who priced it."),
        ("Cost with no price", "Not measured", f'<span>1 model: local-llama</span> {s("run records", "2 min ago")}', "Unknown: usage from a model with no price cannot be turned into cost. It is shown as not measured and is not estimated."),
        ("At or past the at-risk threshold", "1", f'<span>threshold 80%, My defaults</span>', "At risk: ideas whose cost reached the share of the limit you set. The threshold is yours, from Defaults."),
        ("Records that cannot be read", "1", f'<span>Notice template versions</span> {s("idea record", "4 min ago")}', "Not read: an idea whose cost is missing because its record is damaged, shown apart from zero."),
    ])
    rows = []
    for i in sorted(IDEAS, key=lambda x: -(x["cost"] or 0)):
        pct = f'{i["cost"] / i["limit"] * 100:.1f}%' if i["cost"] else '<span class="muted">—</span>'
        note = ""
        if i["k"] == "hardship":
            note = '<span class="sub">Part of the cost is unknown: local-llama is not priced.</span>'
        r = dict(cells=[f'<span class="lead wrap">{E(i["title"])}</span><span class="sub">{sysname(i["sys"])}</span>', STATIONS[i["st"] - 1], meter(i["cost"], i["limit"]) + note, pct,
                        chip("At risk", sm=True) if i["k"] == "photo" else "", s("idea record", "4 min ago") if i["cost"] is None else s("run records · gateway", "2 min ago"),
                        f'<span>{cmd("arrow", "Open the idea on its system&#39;s Ideas page")}</span>'])
        rows.append(r)
    g = grid([("Idea", ""), ("Station", ""), ("Cost against the limit", ""), ("Of limit", "n"), ("", ""), ("Source", ""), ("", "c")], rows,
             label="Ideas: spend against each idea's spending limit, highest first, with the source of each figure. A row opens the idea on its system's Ideas page, which holds its cost by station and model and its limits.")
    return f'<div class="mx">{c}{g}</div>'


# ---------- 8. My defaults ----------

DEFAULTS = [
    ("Spending limit", "$100.00 an idea", "9 ideas", "4", "Enforced", "1 Nov"),
    ("Run-time limit", "2 h a run", "9 ideas", "3", "Enforced", "1 Nov"),
    ("At risk threshold", "Cost at 80% of the spending limit", "Every open idea", "—", "Enforced", "1 Nov"),
    ("Stuck threshold", "No record event for 24 h", "Every open idea", "—", "Enforced", "1 Nov"),
    ("Risk rule: spend in one step", "$5.00", "Steps that start from now", "—", "Enforced", "20 Nov"),
    ("Exit conditions", "14 of 22 chosen", "9 ideas", "1", "Enforced", "1 Nov"),
    ("Model", '<span class="mono">claude-sonnet-4-5</span>', "9 ideas", "2", "Enforced", "1 Nov"),
    ("Skills", "6 skills", "9 ideas", "0", "Enforced", "1 Nov"),
]


def defaults_list(label=True, trial=True):
    lab = (lambda t: t) if label else (lambda t: None)
    rows = []
    for n, d in enumerate(DEFAULTS):
        r = dict(cells=[f"<b>{d[0]}</b>", d[1], d[2], d[3], f'{chip(d[4], sm=True)} <span class="xs muted">{d[5]}</span>', f'<span>{b2("Change")}</span>'])
        rows.append(r)
        if n == 0 and trial:
            rows.append(dict(cells=['<span class="muted">Spending limit, changed</span>', "$40.00 an idea", '<span class="muted">No idea yet</span>', "—", f'{chip("Trial", sm=True)} <span class="xs muted">tested 12 Dec</span>',
                                    f'<span>{b2("Open the test")}</span>'], label=lab("Trial: a changed default that has been tested and is kept on file. It applies to no idea until you enforce it.")))
    return grid([("Default", ""), ("Value new ideas start with", "w"), ("Applies to", "", lab("Applies to: the ideas started after the default was set, and on how many of them you set a different value.")), ("Overridden on", "n"), ("State", ""),
                 ("", "c", lab("Change: sets a new value. The change goes to a replay over your recorded runs before it can be enforced."))], rows,
                label=lab("Defaults: each setting you control and the value new ideas start with. An existing idea keeps the values it has."))


TIER_LABELS = {
    1: ("Full autonomy: the agent stops only for a step only a person can do: a signature, a credential, or an approval the law requires. Named risk rules and station ends only inform.",
        "What changes at tier 1: against your tier of 3, the agent no longer stops for named risk rules or at the end of a station. In your recorded runs that is 3 stops in place of 50."),
    2: ("Stop for risk: the agent also stops for a step that matches a named risk rule: a write to production data, an irreversible step, spend past your threshold, or shipping.",
        "What changes at tier 2: against your tier of 3, the end of a station no longer stops the agent and only informs. In your recorded runs that is 12 stops in place of 50."),
    3: ("Stop at each station: the agent also stops at the end of every station for your review. New ideas start here until you move the slider.",
        "What changes at tier 3: the agent stops for person-only steps, named risk rules and every station end. Decisions and questions it can answer, it answers and records."),
    4: ("Every decision: the agent also stops at every decision and question it would otherwise answer itself.",
        "What changes at tier 4: against your tier of 3, every decision and question becomes a stop. In your recorded runs that is 262 stops in place of 50."),
}


def defaults_page(at):
    a, b = TIER_LABELS[at]
    if at == 3:
        head = f'<h4>Autonomy for new ideas</h4>{chip("Enforced", sm=True)}'
        pend = ""
    else:
        head = f'<h4>Autonomy for new ideas</h4>{chip("Not tested", sm=True)}'
        pend = (f'<div class="mx-note"{L("Pending change: a moved slider binds nothing yet. Test this change replays the new tier over your recorded runs; Discard returns the slider to its tier.")}>'
                f'<span class="muted">Pending change</span><span class="grow"><b>{at} · {TIERS[at]}</b> <span class="muted">in place of</span> 3 · {TIERS[3]}</span>{b2("Test this change", pri=True)}{b2("Discard")}</div>')
    sl = slider(at, was=3, head=head, label="Autonomy slider: " + a + (" The ring marks the tier in force." if at != 3 else ""))
    mx = matrix(at, label=b + " The last row counts the stops each tier would have made in your recorded runs; No model call marks a figure replayed from the record, and its definition opens on hover.")
    return f'<div class="mx">{sl}{pend}{mx}{sec("Other defaults", defaults_list(label=(at == 3)))}</div>'


def defaults_3():
    return defaults_page(3)


def defaults_1():
    return defaults_page(1)


def defaults_2():
    return defaults_page(2)


def defaults_4():
    return defaults_page(4)


# ---------- 9. Test a default ----------

NO_MODEL = ("The replay read your recorded runs and called no model. It reports what the record says would change, "
            "and cannot show what an agent would have done after a stop that did not happen.")


def no_model(open_=False):
    """The replay's limit as a qualifier whose definition opens on hover."""
    pop = f'<span class="mx-pop" style="width:330px;left:auto;right:0" data-mark-only=""><span class="h">No model call</span>{NO_MODEL}</span>' if open_ else ""
    lab = ("Replay limit: the qualifier's definition, open here as it is on hover or focus. The page carries no sentence for it." if open_ else
           "Replay limit: No model call is a qualifier with a definition on hover: the replay reads recorded runs only, and cannot show what an agent would have done.")
    return f'<span class="mx-popwrap mx-def"{L(lab)}>{qual("No model call")}{pop}</span>'


def test_cmds(state="tested"):
    if state == "enforced":
        return ""
    return (f'<div class="row mx-cmdrow"><span{L("Enforce: applies the new value to ideas you start from now on, and keeps the prior value for rollback.")}>{b2("Enforce for new ideas", pri=True)}</span>'
            f'<span{L("Trial: keeps the tested value on file without applying it.")}>{b2("Keep as a trial")}</span>'
            f'<span{L("Discard: removes the change and keeps the prior value.")}>{b2("Discard")}</span></div>')


def test_limit():
    ch = (f'<div class="mx-facts"{L("The change: the default being tested, its value in force and the value proposed.")}><div><span class="k">Default</span><span class="v">Spending limit</span></div>'
          f'<div><span class="k">In force</span><span class="v">$100.00 an idea</span></div><div><span class="k">Proposed</span><span class="v">$40.00 an idea</span></div>'
          f'<div><span class="k">Replayed over</span><span class="v">41 runs of 15 ideas {s("run records", "12 Dec, 11:02")} {no_model()}</span></div></div>')
    c = cards([("Runs replayed", "40 of 41", f'<span>1 run cannot be read</span> {s("run records", "12 Dec, 11:02")}', "Replay: how many recorded runs the new value was applied to. A run whose record cannot be read is counted apart and is not guessed."),
               ("Runs that change", "2", "<span>in 2 ideas</span>", "Changed runs: runs whose outcome would differ under the new value. Ideas with a limit set on the idea are not touched by a default."),
               ("Would stop at the limit", "1", "<span>paused for you at $40.00</span>", "Outcome count: runs that would have paused at the lower limit and waited for you."),
               ("Would become at risk", "1", "<span>cost at 80% of $40.00</span>", "Outcome count: runs that would have reached your at-risk threshold and informed you.")])
    rows = [
        ["Run 4", 'Verify income from the applicant&#39;s bank account<span class="sub">Loan Origination Assistant</span>', "Plan", "$41.06 of $100.00", chip("Passed", sm=True), "Paused at $40.00", chip("Would stop", sm=True), s("run record · gateway", "3 d ago")],
        ["Run 7", 'Duplicate claim detection<span class="sub">Claims Intake</span>', "Plan", "$33.20 of $100.00 · 33%", chip("Passed", sm=True), "$33.20 of $40.00 · 83%", chip("Would inform", sm=True), s("run record · gateway", "1 d ago")],
    ]
    g = grid([("Run", ""), ("Idea", "w"), ("Station", ""), ("Before: $100.00", "w", "Before and after: what the run did under the value in force, and what the replay says it would do under the proposed value."), ("Outcome", ""), ("After: $40.00", "w"),
              ("Outcome", "", "Outcome: what happens to this run under the new value: stopped at the limit, or informed at your at-risk threshold."), ("Source", "")], rows,
             label="Changed runs: each recorded run whose outcome the new value would change. Runs with no change are not listed.")
    return f'<div class="mx">{ch}{c}{sec("Runs that change", g)}{test_cmds()}</div>'


def test_tier():
    ch = (f'<div class="mx-facts" style="margin-bottom:104px"{L("The change: the autonomy tier for new ideas, in force and proposed.")}><div><span class="k">Default</span><span class="v">Autonomy for new ideas</span></div>'
          f'<div><span class="k">In force</span><span class="v">{tier(3)}</span></div><div><span class="k">Proposed</span><span class="v">{tier(2)}</span></div>'
          f'<div><span class="k">Replayed over</span><span class="v">41 runs of 15 ideas {s("run records and run gates", "12 Dec, 11:06")} {no_model(True)}</span></div></div>')
    c = cards([("Runs replayed", "41", "<span>1 Nov to 12 Dec</span>", None), ("Runs that change", "23", "<span>each ended a station</span>", "Changed runs: runs that would have made a different number of stops at the proposed tier."),
               ("Stops removed", "38", "<span>50 at tier 3, 12 at tier 2</span>", "Stops removed: the stops the new tier would not have made. Each would have informed in Needs me in place of stopping."),
               ("Stops added", "0", "<span>tier 2 adds no stop to tier 3</span>", None)])
    by = grid([("Rule", "w"), ("Stops at tier 3", "n"), ("Stops at tier 2", "n"), ("Increase (decrease)", "n"), ("At tier 2", "")],
              [["A step only a person can do", "3", "3", "—", chip("Stops", sm=True)], ["A named risk rule", "9", "9", "—", chip("Stops", sm=True)],
               ["The end of a station", "38", "0", "(38)", chip("Informs", sm=True)], ["A decision or question the agent can answer", "0", "0", "—", chip("Agent answers", sm=True)],
               ["<b>All stops</b>", "<b>50</b>", "<b>12</b>", "<b>(38)</b>", ""]],
              label="Stops by rule: for a tier change the replay counts, rule by rule, the stops each tier makes in your recorded runs. A decrease is shown in parentheses.")
    waits = grid([("Run", ""), ("Idea", "w"), ("Station", ""), ("Stops at tier 3", "n"), ("Stops at tier 2", "n"), ("You answered after", "n"), ("Source", "")],
                 [["Run 13", f'Move loan servicing off the legacy core<span class="sub">Loan Origination Assistant</span>', "Implement", "3", "2", "1 h 40 min", s("run gates", "1 d ago")],
                  ["Run 10", f'Move loan servicing off the legacy core<span class="sub">Loan Origination Assistant</span>', "Tasks", "1", "0", "9 h 12 min", s("run gates", "4 d ago")],
                  ["Run 6", f'Claim status page<span class="sub">Claims Intake</span>', "Implement", "2", "1", "22 min", s("run gates", "13 d ago")],
                  ["Run 5", f'Chargeback evidence packets<span class="sub">Fraud Screening</span>', "Plan", "1", "0", "3 h 05 min", s("run gates", "9 d ago")],
                  ["Run 2", f'Explain a decision to the applicant in a conversation<span class="sub">Loan Origination Assistant</span>', "Discover", "1", "0", "Not answered yet", s("run gates", "1 min ago")]],
                 label="Changed runs: each run with its stops at both tiers and how long the removed stop waited for you. 5 of the 23 changed runs are shown; the list scrolls.")
    return f'<div class="mx">{ch}{c}{sec("Stops by rule", by)}{sec("Runs that change", waits)}{test_cmds()}</div>'


def test_enforced():
    ch = (f'<div class="mx-facts"{L("Enforced: the new value is in force for ideas you start from now on. The prior value is kept, and one command returns to it.")}><div><span class="k">Default</span><span class="v">Spending limit</span></div>'
          f'<div><span class="k">In force</span><span class="v">$40.00 an idea {chip("Enforced", sm=True)}</span></div><div><span class="k">Prior value</span><span class="v">$100.00 an idea</span></div>'
          f'<div><span class="k">Applies to</span><span class="v">Ideas started after 12 Dec, 11:20</span></div><div><span class="k">&nbsp;</span><span class="v">{b2("Roll back to $100.00")}</span></div></div>')
    h = grid([("Date", ""), ("Default", ""), ("Prior value", ""), ("New value", ""), ("Action", ""), ("Replay", "w"), ("", "c")],
             [["12 Dec, 11:20", "Spending limit", "$100.00 an idea", "$40.00 an idea", chip("Enforced", sm=True), "40 runs replayed, 2 change", f'<span>{b2("Roll back")}</span>'],
              ["12 Dec, 11:02", "Spending limit", "$100.00 an idea", "$40.00 an idea", chip("Trial", sm=True), "40 runs replayed, 2 change", "<span></span>"],
              ["20 Nov, 09:14", "Risk rule: spend in one step", "$10.00", "$5.00", chip("Enforced", sm=True), "28 runs replayed, 3 change", f'<span>{b2("Roll back")}</span>'],
              ["1 Nov, 08:30", "Autonomy for new ideas", "—", "3 · Stop at each station", chip("Enforced", sm=True), "The starting value", "<span></span>"]],
             label="Default history: every change with its prior and new values, the date, the action and the replay it rested on. It is kept in your ~/.akka/ file.")
    ap = grid([("Idea", "w"), ("Started", ""), ("Spending limit", ""), ("From", "")],
              [[f'Notice template versions<span class="sub">Customer Notices</span>', "3 Dec", "$100.00", "My defaults on 3 Dec"], [f'Adjuster handoff notes<span class="sub">Claims Intake</span>', "9 Dec", "$100.00", "My defaults on 9 Dec"],
               [f'Photo evidence triage<span class="sub">Claims Intake</span>', "4 Dec", "$50.00", qual("Set on idea")]],
              label="Existing ideas: an idea keeps the value it started with. The new default reaches only ideas started after it was enforced.")
    return f'<div class="mx">{ch}{sec("Default history", h)}{sec("Ideas that keep their value", ap)}</div>'


# ---------- 10. Systems ----------

def systems():
    def n(k, st=None):
        return sum(1 for i in IDEAS if i["sys"] == k and (st is None or i["state"] != "shipped"))
    R = [("loan", "v9", "fetched 2 h ago", "In date", "Read", "2", "2 min ago"), ("claims", "v9", "fetched 2 h ago", "In date", "Read", "2", "1 min ago"),
         ("fraud", "v8", "fetched 9 d ago", "Stale", "Read", "1", "40 min ago"), ("notices", "v9", "fetched 2 h ago", "In date", "Damaged", "0", "1 d ago")]
    rows = []
    for k, ver, f, pol, rec, runs, last in R:
        sy = SYSTEMS[k]
        recc = chip(rec, sm=True) + ('<span class="sub">1 of 2 ideas: runs/003/run.json</span>' if rec == "Damaged" else "")
        r = dict(cells=[f'<span class="lead">{sy["name"]}</span><span class="sub mono nw">{sy["path"]}</span>', f'<span class="mono nw">{sy["key"]}</span>', f'<span class="nw">{ver} {chip(pol, sm=True)}</span><span class="sub nw">{f}</span>', recc,
                        nw(f'{n(k)} <span class="muted">· {n(k, 1)} open</span>'), runs, f'{nw(last)}<span class="sub nw">{s("record folder", "4 min ago")}</span>', f'<span>{b2("Ideas →")}{b2("Refresh policy")}{b2("Open folder")}</span>'])
        if k == "fraud":
            r["label"] = "Stale policy: this system's organization policy was fetched 9 days ago and is one version behind. Refresh policy fetches it again."
        if k == "notices":
            r["label"] = "Damaged records: the system is listed and its readable idea is counted. The idea with the damaged record is named, and appears in Needs me."
        rows.append(r)
    g = grid([("System", ""), ("Project key", ""), ("Policy", "", "Policy: the organization policy version this system holds, and when it was fetched."), ("Records", "", "Records: whether this system's records can be read, or are damaged."),
              ("Ideas I own", "", "Ideas: how many of your ideas this system holds, and how many are open."), ("Open runs", "n", "Runs: how many agent runs are open in this system."), ("Last record event", ""), ("", "c")], rows,
             label="Systems: each system the console lists on this machine, with its path. Ideas opens that system's Ideas page, and the System selector switches to it.")
    return f'<div class="mx">{g}</div>'


# ---------- 11. Code work ----------

def code_work():
    tabs = seg2([f"All linked · {len(PRS)}", f'Assigned to me · {sum(1 for p in PRS if p["mine"] and p["state"] in ("Open", "Draft"))}', f'Review requested · {sum(1 for p in PRS if p["review"] == "Review requested")}'], 0,
               label="Groups: every linked pull request, those assigned to you, or those with a review requested.")
    order = sorted(PRS, key=lambda p: (0 if p.get("waits") else 1, {"Open": 0, "Draft": 1, "Merged": 2}[p["state"]]))
    rows = pr_rows(order, with_idea=True, unlink=False)
    rows[0]["label"] = "Waits on you: linked pull requests that need you come first. These two are the Code items in Needs me."
    k = next(n for n, p in enumerate(order) if p["idea"] == "servicing" and p["state"] == "Merged")
    rows[k]["label"] = "One idea, several rows: Move loan servicing off the legacy core has four pull requests in four repositories. This one is merged, and the idea is still in Implement."
    g = grid([("Pull request", "w"), ("State", ""), ("Review", "", "Review: the state of the review as robert-mcp reports it."), ("Idea", "w", "Idea: the idea a pull request is linked to. One idea can have several rows."),
              ("Link", "", "Link: Found when the description names the idea's id, Linked by hand when you added it on the idea's page. No commit is read."), ("Linked", ""),
              ("", "c", "Commands: the arrow opens the linked idea on its system's Ideas page, where a pull request is linked or unlinked. Open opens the pull request in the browser.")], rows)
    return f'<div class="mx">{tabs}{g}</div>'


def code_work_empty():
    return empty("No linked pull requests", "A pull request is linked when its description names an idea’s id, or when you link it on the idea’s page.",
                 pbtn("Ideas", "primary") + pbtn("robert-mcp status"),
                 "Empty state: before any pull request names one of your ideas. It states the one rule that links a pull request, and no commit is used.")


# ---------- 12. Status line ----------

def status_line():
    line = (f'<div class="mx-sline"><span{L("Needs me: the items waiting on you in My Work, from the local summary file the console writes. The line holds counts and names only, and no idea text.")}>My Work: {N_ITEMS} need you</span>'
            f'<span{L("Urgent: how many of those items have an agent stopped and waiting.")}> · {N_URGENT} urgent</span>'
            f'<span{L("Code: linked pull requests that wait on you, across every repository, then the counts robert-mcp keeps for you.")}> · {N_CODE} pull requests &nbsp;│&nbsp; HQ: 2 reviews · Assigned to you: 5 PRs · Review requested: 1 PR</span>'
            f'<span{L("Open: the address of My Work at the Needs me list. The line carries no action button.")}> &nbsp;│&nbsp; localhost:9889/my-ideaition?view=needs-me</span></div>')
    t = (f'<div class="mx mx-termwin"><div class="mx-termbar">Claude Code · ~/projects/loan-origination</div>'
         f'<pre class="mx-term"><i>●</i> The payment posting handler now rejects a command that repeats a request id.\n\n<i>────────────────────────────────────────────────────────────────────────────────────────</i>\n<u>&gt;</u> <i>Try "run the tests for the posting handler"</i>\n<i>────────────────────────────────────────────────────────────────────────────────────────</i></pre>{line}</div>')
    return dict(frag=f'<div class="mx">{kinds_bar(labels=False)}{items_table(ITEMS, labels=False)}<div style="height:170px"></div></div>', term=t)
