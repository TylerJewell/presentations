# Phase 1 mocks: migration planning. The Plan station's guided migration plan
# (eight questions, one per screen), Ship's read-only strategy and plan,
# Releases, and the Design page's User journeys. Phase 1 screens are dated
# 16 November 2026, while the plan is being written.
from mxlib import *

PLAN = "/ideas?demo=on&open=011-loan-servicing-migration&station=plan"
SHIP = "/ideas?demo=on&open=011-loan-servicing-migration&station=ship"

STEPS = ["What are you moving?", "Which pieces can move on their own?", "In what order?", "How should each piece move?",
         "If something goes wrong, what should happen?", "How will you know it is working?", "What could go wrong?", "Review and approve"]

# One fixed set of pieces (capabilities), in the plan's order, used by every screen.
# name, what users do, data, routes, order reason, how, how reason, topology, failure rule, downtime
PIECES = [
    ("Payment schedule lookups", "Look up a payment schedule", "reads <span class=\"mono\">schedules</span>, <span class=\"mono\">loans</span>", 4,
     "Reads only.", "quiet", "Reads only, so a wrong answer during the trial changes no data.", "Router first", "stage", "45"),
    ("Balance and payoff quotes", "Get a balance or a payoff quote", "reads <span class=\"mono\">loans</span>, <span class=\"mono\">balances</span>, <span class=\"mono\">rates</span>", 6,
     "Reads only.", "quiet", "Reads only, and each quote can be compared with the old system's figure.", "Router first", "stage", "45"),
    ("Customer statements", "View a customer statement", "reads <span class=\"mono\">statements</span>, <span class=\"mono\">statement_lines</span>", 3,
     "Reads only.", "time", "The statements portal gateway cannot send part of its traffic elsewhere, so the switch is made at once, overnight.", "Edge first", "old", "240"),
    ("Payment posting", "Post a payment", "writes <span class=\"mono\">payment</span>, <span class=\"mono\">payment_line</span>, <span class=\"mono\">ledger_entries</span>", 5,
     "The first piece that writes, and the writer with the most calls.", "quiet", "It writes payments, so it moves in small steps with a way back at each one.", "Router first", "error", "20"),
    ("Escrow statements", "View an escrow statement", "reads <span class=\"mono\">escrow_accounts</span>, <span class=\"mono\">escrow_items</span>", 2,
     "Moved from 6 to 5 by Priya Raman: escrow statements are due in January.", "quiet", "Reads only; the trial runs over the January escrow run.", "Router first", "stage", "45"),
    ("Collections notices", "Send a collections notice", "writes <span class=\"mono\">notices</span>, reads <span class=\"mono\">payment</span>", 3,
     "Reads the payments that Payment posting writes, so it moves after it.", "quiet", "Its messages can be copied to the new system and compared before the new system sends any notice.", "Edge first", "error", "240"),
    ("Rate changes", "Change a loan's rate", "writes <span class=\"mono\">rates</span>, <span class=\"mono\">rate_history</span>", 4,
     "Rate history has no way back yet, so it moves last.", "side", "Rate history has no way back yet, so both systems apply each change and are compared before the old one stops.", "Router first", "stage", "45"),
]
HOW = {"quiet": "Try it quietly, then some users, then everyone", "time": "Switch at a quiet time", "side": "Run both side by side"}
HOW_DEF = {
    "quiet": ("The new system first answers a copy of real requests, and its answers are compared with the old system's but not used (shadow). "
              "Then a small share of users is moved, then a larger one (canary), and finally everyone (cutover).",
              "Payment posting: copies for 14 days, then 5%, 25% and 50% of callers, then all of them."),
    "time": ("Every user moves at the same moment, at an hour when few people use the system. Going back is the same switch in reverse.",
             "Customer statements: switched overnight on a Sunday, when the portal is quiet."),
    "side": ("Both systems handle every request and their results are compared; the old system's result is used until the two agree for long enough.",
             "Rate changes: both systems apply each rate change until 30 days pass without a difference."),
}
FAIL = {"stage": "Decide by stage", "old": "Callers go back to the old system", "error": "Callers get an error"}
FAIL_WHY = {
    "stage": "The old system while it still holds the newest data, and an error after that.",
    "old": "Statements are read-only, and the old side is refreshed every night.",
    "error": "A wrong balance is worse than a retry.",
}
DOWN = {"20": ("Up to 20 minutes", "99.95%"), "45": ("Up to 45 minutes", "99.9%"), "240": ("Up to 4 hours", "99.5%")}

# Signals: name, measured automatically or a person confirms, source, who.
SIGNALS = [
    ("The new system gives the same answers as the old one", "auto", "Specify's parity replay · 99.9% over 14 days", "Platform engineering"),
    ("Errors stay at or below the old system's rate of 0.11%", "auto", "old core access log (read granted)", "Platform engineering"),
    ("Copied data keeps up within 30 seconds", "auto", "replication slot on the old core (read granted)", "Core operations"),
    ("Callers move in the planned steps", "auto", "migration router, reading back its route weights", "Platform engineering"),
    ("The old core's change capture can be reached from the migration network", "person", "Tomás Ortega, Core operations", "Tomás Ortega"),
    ("Going back has been rehearsed on a copy", "person", "Ana Silva, Operations", "Ana Silva"),
]
# Risks: risk, piece, how it would be noticed, final decision (owner or accepted, reason).
RISKS = [
    ("Some callers see a different payoff figure during the trial", "Balance and payoff quotes", "Parity drops below 99.9% over an hour", ("owner", "Priya Raman")),
    ("Copied data falls behind during the month-end batch", "Payment posting", "Copied data more than 30 seconds behind", ("owner", "Tomás Ortega")),
    ("Payments made on the new system are lost when callers go back", "Payment posting", "Payments not yet copied back when the switch starts", ("owner", "Ana Silva")),
    ("The comparison misses a rare loan type", "All pieces", "Comparison coverage by loan type", ("accepted", "Priya Raman", "The trial runs over month-end, when every loan type appears.")),
    ("A batch job still calls the old system after the switch", "All pieces", "Calls to old routes in the 7 days after a switch", ("owner", "Tomás Ortega")),
    ("Payment posting reads rate history through a stored procedure", "Payment posting, Rate changes", "Reads of rate_history from the new system", ("accepted", "Priya Raman", "Rate changes moves last, after Payment posting is on the new system.")),
]


def term(text, defn=None, example=None, heading=None, left=0):
    """A glossary term: a dotted underline. With defn, its entry is drawn open."""
    if defn is None:
        return f'<span class="mx-term-u">{text}</span>'
    ex = f'<span class="muted" style="display:block">{example}</span>' if example else ""
    return (f'<span class="mx-popwrap"><span class="mx-term-u">{text}</span>'
            f'<span class="mx-pop" style="left:{left}px;top:calc(100% + 28px)">'
            f'<span class="h">{heading or text}</span><span style="display:block">{defn}</span>{ex}</span></span>')


# Step states in the main authoring state (16 Nov): steps 1 to 4 accepted.
ST_MAIN = [("Accepted", "Priya Raman · 14 Nov"), ("Accepted", "Priya Raman · 14 Nov"), ("Accepted", "Priya Raman · 15 Nov"),
           ("Accepted", "Priya Raman · 15 Nov"), ("Proposed", ""), ("Proposed", ""), ("Proposed", ""), ("Not started", "")]
ST_DONE = [("Accepted", "Priya Raman · 14 Nov"), ("Accepted", "Priya Raman · 14 Nov"), ("Accepted", "Priya Raman · 15 Nov"),
           ("Accepted", "Priya Raman · 15 Nov"), ("Accepted", "Priya Raman · 16 Nov"), ("Accepted", "Priya Raman · 16 Nov"),
           ("Accepted", "Priya Raman · 16 Nov"), ("Proposed", "")]


def wrail(states, active, stop=None, label=True):
    items = []
    for i, (st, meta) in enumerate(states):
        on = "on" if i == active else ""
        m = f'<span class="xs muted">{meta}</span>' if meta else ""
        sp = '<span class="mx-stop">You stopped here</span>' if i == stop else ""
        items.append(f'<a class="{on}"><span class="k">{i + 1}</span><span class="q">{STEPS[i]}</span>'
                     f'<span class="s">{chip(st, sm=True)}{m}{sp}</span></a>')
    lab = L("Progress rail: the eight questions in order, each with its state (Not started, Drafting, Proposed, Accepted, Left for later). Any step can be opened from here.") if label else ""
    return f'<nav class="mx-wrail"{lab}>{"".join(items)}</nav>'


def wcmds(accept="Accept", extra="", back=True, accept_disabled=False, label=None):
    lab = label or "Step commands: accept the agent's proposal as it stands or with your changes, change it, or leave it for later and go on. Nothing is lost on leaving."
    bk = btn("Back") if back else ""
    return (f'<div class="mx-wcmds"{L(lab)}>{btn(accept, "primary", disabled=accept_disabled)}{extra}{btn("Leave for later")}'
            f'<span class="grow"></span>{bk}</div>')


def why(text, label=None):
    lab = L(label or "Why: the agent's reason for its proposal, in one line, with what it read.")
    return f'<div class="mx-why"{lab}><b>Why</b><span>{text}</span></div>'


def wiz(active, body, states=ST_MAIN, stop=None, seglabel=True):
    top = seg(["Plan", "Migration plan"], 1, "Plan station view: the station's plan, or the migration plan, written one question at a time with the agent." if seglabel else None)
    return f'<div class="mx">{top}<div class="mx-step">{wrail(states, active, stop)}<div class="mx-wiz">{body}</div></div></div>'


def qtitle(i, label=True):
    lab = L("The question is the screen's title. Nothing is written under it.") if label else ""
    return f'<h2 class="mx-q"{lab}>{STEPS[i]}</h2>'


# ---------------------------------------------------------------- step 1
SCOPE = ("Move loan servicing from the legacy loan core to <span class=\"mono\">loan-servicing</span>; "
         "loan origination and the general ledger export stay.")


def spec_src(text):
    return f'<span class="src"><b>Specified</b> · {text}</span>'


def att_src(text):
    return f'<span class="src"><b>Attested by</b> {text}</span>'


def fact_lines(lines):
    """Label, value and the value's source, one line each."""
    return '<dl class="mx-kv">' + "".join(f'<dt>{k}</dt><dd><span style="display:block">{v}</span>{s}</dd>' for k, v, s in lines) + "</dl>"


FROM_MEASURED = [
    ("Routes", "27: 24 over HTTP, 3 over IBM MQ", src("spec", "route probe · 2 days ago")),
    ("Data", "One PostgreSQL 13 database, 41 tables", src("spec", "code analysis · 2 days ago")),
    ("Peak load", "480 requests a second, Monday 09:00", src("cust", "old core access log (read granted) · 3 days ago")),
]
FROM_ATTESTED = [
    ("Routes", "27: 24 over HTTP, 3 over IBM MQ", att_src("Tomás Ortega, Core operations · 15 Nov")),
    ("Data", "One PostgreSQL 13 database, 41 tables", att_src("Tomás Ortega, Core operations · 15 Nov")),
    ("Peak load", '<span class="muted">Not known</span>', src("none", "run Discover's access log probe, or grant a read of the old core access log")),
]


FROM_LABEL = "From: only facts Discover measured, each line with its source and age. A missing fact reads No source and names what would give one."
FROM_LABEL_ATTESTED = "From, before Discover's migration probes have run: each fact is attested by a named person, marked Attested by with the name and date. A fact nobody has attested reads No source and names the probe or read that would give one."


def systems(loading=False, facts=None, name_src=None, from_label=FROM_LABEL):
    if loading:
        old = (f'<div class="panel"><p class="xs muted">From</p><h4>Reading…</h4>'
               f'<ul class="mx-list xs"><li class="row sp"><span>The name the old system goes by</span>{chip("Recorded", sm=True)}</li>'
               f'<li class="row sp"><span>Routes, counted by protocol</span>{chip("Recorded", sm=True)}</li>'
               f'<li class="row sp"><span>Data stores and tables</span>{chip("Running", sm=True)}</li>'
               f'<li class="row sp"><span>Peak load</span>{chip("Waiting", sm=True)}</li></ul></div>')
        new = (f'<div class="panel"><p class="xs muted">To</p><h4>Reading…</h4>'
               f'<ul class="mx-list xs"><li class="row sp"><span>The idea\'s specification</span>{chip("Recorded", sm=True)}</li>'
               f'<li class="row sp"><span>Services the idea builds</span>{chip("Running", sm=True)}</li></ul></div>')
        lab = "The old system and the new one, filled in as the agent reads them."
    else:
        ns = name_src or src("spec", "Discover · 2 days ago")
        old = (f'<div class="panel"{L(from_label)}>'
               f'<p class="xs muted">From</p><h4>Legacy loan core</h4>{ns}' + fact_lines(facts or FROM_MEASURED) + '</div>')
        new = (f'<div class="panel"{L("To: the target as specified, labelled with the specification and its date, never Measured.")}>'
               f'<p class="xs muted">To</p><h4><span class="mono" style="font-size:15px">loan-servicing</span></h4>'
               + fact_lines([("Is", "The Akka service this idea builds", ""), ("Reached", "Implement station", "")])
               + f'{spec_src("idea specification · 13 Nov")}</div>')
        lab = None
    arrow = f'<div class="arrow">{icon("arrow", 18)}</div>'
    return f'<div class="mx-sys"{L(lab) if lab else ""}>{old}{arrow}{new}</div>'


def stays(label=True):
    lab = L("What stays is a decision, not a measured fact: the agent proposes it from Discover's findings and the idea's scope, and the person confirms it; the confirmation records the name and date.") if label else ""
    return (f'<div class="panel row"{lab}><div class="grow" style="display:flex;flex-direction:column;gap:4px">'
            f'<div class="row"><span class="xs muted">Stays where it is</span>{chip("Proposed", sm=True)}<span class="xs muted">Proposed by the agent</span></div>'
            f'<span>Loan origination and the general ledger export stay on the legacy loan core.</span></div>{btn("Confirm")}{btn("Change")}</div>')


def scope(label=True):
    lab = L("The scope sentence the person accepts. The review step and Ship repeat it word for word.") if label else ""
    return f'<div class="panel"{lab}><p class="xs muted">Scope</p><p style="font-size:15px;margin-top:2px">{SCOPE}</p></div>'


def p1_01():
    loading = (f'<div class="mx-loading"{L("First visit: nothing is decided yet. The agent is drafting its proposal and says what it is reading; the answer fills in as it arrives.")}>'
               f'<div class="row">{chip("Drafting")}<span>The agent is reading Discover\'s findings: 3 of 6 read.</span></div>'
               f'<div class="mx-bar" style="max-width:420px"><i style="width:50%"></i></div></div>')
    body = qtitle(0) + loading + systems(loading=True) + wcmds(accept_disabled=True, back=False,
                                                                label="Accept waits for the agent's proposal. Leave for later is available at once; the idea goes on to Tasks and Build without a migration plan.")
    states = [("Drafting", "Started 2 min ago")] + [("Not started", "")] * 7
    return wiz(0, body, states)


def p1_02():
    body = (qtitle(0) + systems() + stays() + scope()
            + why("Discover measured the old core's routes, tables and access log, and this idea's specification names <span class=\"mono\">loan-servicing</span> as the system that replaces loan servicing.")
            + wcmds(back=False, extra=btn("Change")))
    states = [("Proposed", "")] + [("Not started", "")] * 7
    return wiz(0, body, states)


def p1_02b():
    offer = (f'<div class="panel row"{L("Discover has not run on the old system, so step 1 does not guess. The person runs Discover's probes, or attests each fact, recorded as Attested by with the name and date.")}>'
             f'<span class="grow">Discover has not run its migration probes on the legacy loan core.</span>{btn("Run Discover\'s probes", "primary")}{btn("Attest a fact")}</div>')
    body = (qtitle(0) + offer + systems(facts=FROM_ATTESTED, name_src=att_src("Priya Raman · 15 Nov"), from_label=FROM_LABEL_ATTESTED) + stays(label=False) + scope(label=False)
            + why("Discover has not run its migration probes, so the facts on the left are the ones people attested; the peak load has no source yet.")
            + wcmds(back=False, extra=btn("Change")))
    states = [("Proposed", "")] + [("Not started", "")] * 7
    return wiz(0, body, states)


# ---------------------------------------------------------------- step 2
def piece_rows(cmds=True):
    rows = []
    for i, p in enumerate(PIECES):
        c = [f'<span class="lead">{p[0]}</span>', p[1], p[2], str(p[3])]
        if cmds:
            c.append(f'<span>{cmdtext("Merge")}{cmdtext("Split")}</span>')
        rows.append(c)
    return rows


def p1_03():
    cap = term("capabilities", "A part of the old system that can move to the new one on its own: something users do, and the data it uses.",
               "Payment posting: users post a payment; it writes the payment, payment_line and ledger_entries tables.", heading="Capability")
    g = grid([(term("Capability"), ""), ("What users do", "w"), ("Data it uses", "w"), ("Routes", "n"), ("", "c")], piece_rows(),
             label="Pieces the agent proposes: each named by what users do and the data it uses. Merge and split are on every row.")
    body = (qtitle(1) + f'<div style="padding-bottom:4px">{g}</div>'
            + f'<div style="padding-bottom:150px">' + why(f"The agent grouped the 27 routes into seven {cap} by the tables they write. No two pieces write the same table; Collections notices only reads <span class=\"mono\">payment</span>, which Payment posting writes.",
                  label="Why: the agent's reason in one line. Terms in it carry a dotted underline; the glossary entry for capability is shown open, as a hover or a tap opens it.") + "</div>"
            + wcmds("Accept all seven", btn("Add a piece")))
    states = ST_MAIN[:1] + [("Proposed", "")] + [("Not started", "")] * 6
    return wiz(1, body, states)


# ---------------------------------------------------------------- step 3
def orow(n, piece, reason, cls="", muted=True):
    return (f'<div class="mx-orow {cls}"><span class="mx-grip" title="Drag to move">{icon("grip", 16)}</span><span class="muted">{n}</span>'
            f'<span class="lead">{piece}</span><span class="{"muted" if muted else ""}">{reason}</span>'
            f'<span>{cmd("more", "More: Move to position…")}</span></div>')


OHEAD = '<div class="mx-orow mx-ohead"><span></span><span>#</span><span>Piece</span><span>Why here</span><span></span></div>'
OLIST_LABEL = "Suggested order: pieces that only read data first, then writers, each with the reason for its position. Every row has a grab handle at its left; a row is dragged to its new place. The More menu holds Move to position for the keyboard."


def p1_04():
    rows = []
    for i, p in enumerate(PIECES):
        r = orow(i + 1, p[0], p[4], muted=i != 4)
        if i == 4:
            r = r.replace('<div class="mx-orow ', f'<div{L("A piece the person moved: the reason they gave on dropping it replaces the agent's.")} class="mx-orow ', 1)
        rows.append(r)
    lst = f'<div class="mx-olist"{L(OLIST_LABEL)}>{OHEAD}{"".join(rows)}</div>'
    body = qtitle(2) + lst + why("Pieces that only read data move first, because a mistake there changes nothing. Writers follow, each after the pieces it depends on.") + wcmds()
    states = ST_MAIN[:2] + [("Proposed", "")] + [("Not started", "")] * 5
    return wiz(2, body, states)


def p1_04b():
    # The agent's order before the move: Escrow statements sixth, being dragged above Collections notices.
    agent = [(1, PIECES[0][0], PIECES[0][4]), (2, PIECES[1][0], PIECES[1][4]), (3, PIECES[2][0], PIECES[2][4]), (4, PIECES[3][0], PIECES[3][4])]
    rows = "".join(orow(n, a, r) for n, a, r in agent)
    lifted = orow(6, PIECES[4][0], "Reads only; nothing depends on it, so it can move late.", "lift")
    slot = f'<div class="mx-oslot">{lifted}</div>'
    rest = orow(5, PIECES[5][0], PIECES[5][4]) + orow(7, PIECES[6][0], PIECES[6][4])
    lst = f'<div class="mx-olist"{L("Mid-drag: Escrow statements is lifted with a shadow and keeps the list's width; the drop position opens between Payment posting and Collections notices, where it will land.")}>{OHEAD}{rows}{slot}{rest}</div>'
    body = qtitle(2) + lst + why("Pieces that only read data move first, because a mistake there changes nothing. Writers follow, each after the pieces it depends on.") + wcmds()
    states = ST_MAIN[:2] + [("Proposed", "")] + [("Not started", "")] * 5
    return wiz(2, body, states)


# ---------------------------------------------------------------- step 4
def how_rows(decided=None, popover=False):
    rows = []
    for i, p in enumerate(PIECES):
        label = HOW[p[5]]
        label = term(label)
        pending = decided is not None and i >= decided
        st = chip("Proposed", sm=True) if pending else chip("Accepted", sm=True)
        cells = [f'<span class="muted">{i + 1}</span>', f'<span class="lead">{p[0]}</span>',
                 f'<span class="mx-select">{label}{icon("down", 12)}</span>', f'<span class="muted">{p[6]}</span>']
        if decided is not None:
            cells.append(st)
        rows.append({"cells": cells,
                     "cls": "dim" if False else ""})
    return rows


def p1_05():
    g = grid([("#", ""), ("Piece", ""), ("How it moves", "", "One choice per piece from three plain patterns. Each pattern is a glossary term; its entry says what happens in technical terms."),
              ("Why", "w")], how_rows(),
             label="One choice per piece, proposed by the agent with its reason. The person changes a choice from the list.")
    d, ex = HOW_DEF["quiet"]
    t = term("tried quietly first", d, ex, heading=HOW["quiet"])
    body = (qtitle(3) + g
            + f'<div style="padding-bottom:170px">' + why(f"Five pieces can be {t}. Customer statements sits behind a gateway that cannot split traffic, and Rate changes has no way back yet.",
                  label="Why, with the glossary entry for the first pattern open: it says in technical terms what happens (shadow, canary, cutover), with this plan's example.") + "</div>"
            + wcmds("Accept all seven"))
    states = ST_MAIN[:3] + [("Proposed", "")] + [("Not started", "")] * 4
    return wiz(3, body, states)


# ---------------------------------------------------------------- step 5
def fail_rows(override=False):
    rows = []
    for i, p in enumerate(PIECES):
        f = p[8]
        if f == "error" and i == 3:
            whyc = '<span class="muted">The agent proposed Decide by stage.</span>' if override else f'<span class="muted">Changed by Priya Raman from Decide by stage: "{FAIL_WHY["error"]}"</span>'
            cur = FAIL["error"]
        elif f == "error":
            whyc, cur = f'<span class="muted">Its notices go through the MQ gateway, which has no path around the router.</span>', FAIL[f]
        else:
            whyc, cur = f'<span class="muted">{FAIL_WHY[f]}</span>', FAIL[f]
        r = {"cells": [f'<span class="lead">{p[0]}</span>', f'<span class="mx-select">{cur}{icon("down", 12)}</span>', whyc], "cls": ""}
        if override and i == 3:
            r["cls"] = "sel"
            r["label"] = "Changing one piece's rule opens it in place: the three rules, the one the piece cannot use with its reason, and the reason for the change, which is recorded with the name and time."
            opts = [("Callers go back to the old system", "Not possible for Payment posting: it has no path to the old system around the router.", "out"),
                    ("Callers get an error", "No caller sees data that may be out of date.", "on"),
                    ("Decide by stage", FAIL_WHY["stage"] + " Proposed by the agent.", "")]
            cards = "".join(f'<div class="mx-opt {c}"><div class="row sp"><h4>{t}</h4>{chip("Ruled out", sm=True) if c == "out" else ""}</div><p class="xs">{d}</p></div>' for t, d, c in opts)
            r["after"] = (f'<div style="display:flex;flex-direction:column;gap:10px"><div class="mx-opts" style="grid-template-columns:repeat(3,minmax(0,1fr))">{cards}</div>'
                          f'<label class="xs muted">Why you changed it</label><div class="mx-input" style="max-width:520px">A wrong balance is worse than a retry.</div>'
                          f'<div class="row">{btn("Save the change", "primary")}{btn("Keep the agent\'s choice")}</div></div>')
        rows.append(r)
    return rows


def downtime(label=True):
    rows = [[f'<span class="lead">{p[0]}</span>', f'<span class="mx-select">{DOWN[p[9]][0]}{icon("down", 12)}</span>', f'<span class="muted">{DOWN[p[9]][1]} a month</span>'] for p in PIECES]
    g = grid([("Piece", ""), ("Downtime each month", ""), ("Becomes the availability target", "")], rows,
             label="Downtime as plain options per piece: up to 20 minutes, up to 45 minutes or up to 4 hours. The option becomes the piece's availability target." if label else None)
    return f'<h3 class="mx-q2">How much downtime is acceptable each month?</h3>{g}'


def p1_06():
    g = grid([("Piece", ""), ("If something goes wrong", ""), ("Why", "w")], fail_rows(),
             label="The rule for each piece in plain words. The agent proposes Decide by stage where the piece allows it; the planner chooses per piece.")
    body = (qtitle(4) + g + downtime()
            + why("Decide by stage keeps callers served by the old system while it still holds the newest data. Pieces with no path around the router cannot send callers back.")
            + wcmds())
    states = ST_MAIN[:4] + [("Proposed", "")] + [("Not started", "")] * 3
    return wiz(4, body, states)


def p1_07():
    g = grid([("Piece", ""), ("If something goes wrong", ""), ("Why", "w")], fail_rows(override=True))
    body = qtitle(4) + g + downtime(label=False) + wcmds()
    states = ST_MAIN[:4] + [("Proposed", "")] + [("Not started", "")] * 3
    return wiz(4, body, states)


# ---------------------------------------------------------------- step 6
def signal_rows(cmds=True):
    rows = []
    for i, (s, kind, source, who) in enumerate(SIGNALS):
        how = (f'<span class="src"><b>Measured automatically</b> · {source}</span>' if kind == "auto"
               else f'<span class="src"><b>A person confirms</b> · {source}</span>')
        c = [s, how]
        if cmds:
            c.append(f'<span>{cmdtext("Change")}{cmdtext("Remove")}</span>')
        rows.append({"cells": c, "label": "A signal no tool can read: it names the person who confirms it, and the confirmation carries an expiry." if i == 4 and cmds else None})
    return rows


def p1_08():
    g = grid([("Signal", "w"), ("How it is known", "w"), ("", "c")], signal_rows(),
             label="Signals the agent proposes: each says whether it is measured automatically, and from where, or needs a named person to confirm it.")
    body = (qtitle(5) + g
            + why("These are the signals the chosen ways of moving rest on. Four can be read through the reads Core operations granted on 14 Nov; two only a person can confirm.")
            + wcmds(extra=btn("Add a signal")))
    states = ST_MAIN[:5] + [("Proposed", "")] + [("Not started", "")] * 2
    states[4] = ("Accepted", "Priya Raman · 16 Nov")
    return wiz(5, body, states)


# ---------------------------------------------------------------- step 7
def risk_rows(final=True, cmds=True):
    rows = []
    for i, (r, piece, det, dec) in enumerate(RISKS):
        undecided = not final and i in (4, 5)
        if undecided:
            d = f'<span class="muted">No owner yet</span>'
        elif dec[0] == "owner":
            d = f'Owner: {dec[1]}'
        else:
            d = f'<div class="mx-dec">{chip("Accepted", sm=True)}<span class="xs muted">{dec[1]}: "{dec[2]}"</span></div>'
        c = [r, f'<span class="muted">{piece}</span>', f'<span class="muted">{det}</span>', d]
        if cmds:
            c.append(f'<span>{cmdtext("Give an owner")}{cmdtext("Accept")}</span>' if undecided else f'<span>{cmdtext("Change")}</span>')
        rows.append({"cells": c, "label": "A risk not yet decided: give it an owner, who watches for it, or accept it with a reason." if undecided and i == 4 else None})
    return rows


def p1_09():
    g = grid([("Risk", "w"), ("Piece", "w"), ("How it would be noticed", "w"), ("Decision", "w"), ("", "c")], risk_rows(final=False),
             label="Risks the agent lists, each with how it would be noticed. The person gives each an owner or accepts it; the decision is recorded with the name.")
    body = (qtitle(6) + f'<div{L("Proposed risks, not evidence: the qualifier stays until each risk has a decision.")} class="row">{qual("Proposed risks, not evidence")}</div>' + g
            + why("Drawn from failures in similar migrations and from this plan's choices, such as the way back for Payment posting.")
            + wcmds())
    states = ST_MAIN[:6] + [("Proposed", "")] + [("Not started", "")]
    states[4] = ("Accepted", "Priya Raman · 16 Nov")
    states[5] = ("Accepted", "Priya Raman · 16 Nov")
    return wiz(6, body, states)


# ---------------------------------------------------------------- leaving and resuming
def p1_10():
    g = grid([("#", ""), ("Piece", ""), ("How it moves", ""), ("Why", "w"), ("", "")], how_rows(decided=3),
             label="Where the person stopped: three pieces decided, four still at the agent's proposal. Nothing was lost on leaving.")
    body = (qtitle(3) + g + why("Five pieces can be tried on a copy of real traffic first. Customer statements sits behind a gateway that cannot split traffic, and Rate changes has no way back yet.", label="The agent's reason stays as it was when the person left.")
            + wcmds("Accept all seven"))
    states = ST_MAIN[:3] + [("Proposed", "3 of 7 accepted")] + [("Not started", "")] * 4
    return wiz(3, body, states, stop=3)


# ---------------------------------------------------------------- step 8
def sentences(edit=True):
    s = [
        ("Scope", SCOPE),
        ("Pieces", "It moves in seven pieces, each something users do with the data it uses."),
        ("Order", "The three pieces that only read data move first, then Payment posting, Escrow statements and Collections notices; Rate changes moves last."),
        ("How each moves", "Five pieces are tried quietly, then with some users, then with everyone. Customer statements switches at a quiet time, and Rate changes runs side by side with the old system."),
        ("If something goes wrong", "Customer statements callers go back to the old system. Payment posting and Collections notices callers get an error. The other four decide by stage."),
        ("Downtime", "Up to 45 minutes a month is acceptable for four pieces, up to 20 minutes for Payment posting, and up to 4 hours for Customer statements and Collections notices."),
        ("Knowing it works", "Six signals show it is working: four are measured automatically and two are confirmed by named people."),
        ("Risks", "Six risks are known: four have owners and two are accepted with a reason."),
        ("Time", "The agent estimates 5 to 8 weeks, with three pieces moving at a time."),
    ]
    ch = f'<span>{cmdtext("Change")}</span>' if edit else "<span></span>"
    items = "".join(f'<li><span class="h">{h}</span><p>{t}</p>{ch}</li>' for h, t in s)
    lab = L("The plan in sentences, one per step, each with Change, which opens its step." if edit else "The approved plan in sentences, read-only.")
    return f'<ul class="mx-sent"{lab}>{items}</ul>'


def detail_tables(label=True):
    topo = term("Topology")
    caps = grid([("Piece", ""), ("Data it uses", ""), ("How it moves", "w"), (topo, "", "Topology, worked out by the agent (ruling D-01): router first, or edge first where a gateway the customer cannot change sits in front of the old system." if label else None),
                 ("If something goes wrong", ""), ("Availability target", "n")],
                [[f'<span class="lead">{p[0]}</span>', p[2], HOW[p[5]], f'<span class="nw">{p[7]}</span>', FAIL[p[8]], f'<span class="nw">{DOWN[p[9]][1]} a month</span>'] for i, p in enumerate(PIECES)],
                label="Pieces in plan order with their data, way of moving, topology, failure rule and availability target." if label else None)
    sig = grid([("Signal", "w"), ("How it is known", "w")], signal_rows(cmds=False),
               label="Signals with their sources." if label else None)
    risks = grid([("Risk", "w"), ("Piece", "w"), ("How it would be noticed", "w"), ("Decision", "w")], risk_rows(cmds=False),
                 label="Risks with their decisions." if label else None)
    est = kv([("Estimate", "5 to 8 weeks"), ("Rests on", "A 14-day trial per piece and three pieces at a time (assumed by Priya Raman, not measured)")])
    return sec("Pieces", caps) + sec("Signals", sig) + sec("Risks", risks) + sec("Estimate", f'<div class="panel">{est}</div>')


def p1_11():
    body = (qtitle(7) + sentences()
            + f'<div class="row"{L("Show details opens the full tables under the sentences: each piece with its topology, failure rule and availability target, the signals with their sources, the risks and the estimate.")}>{btn("Show details " + icon("down", 12))}</div>'
            + wcmds("Approve the plan", btn("Export", disabled=True),
                    label="Approve writes the plan, with its version, the approver and the time, through the cutover-plan gate. It moves no traffic and no data. Export is available once the plan is approved."))
    return wiz(7, body, ST_DONE)


def p1_12():
    body = (qtitle(7) + sentences()
            + f'<div class="row">{btn("Hide details " + icon("down", 12).replace("<svg", "<svg style=\"transform:rotate(180deg)\"", 1))}</div>'
            + detail_tables() + wcmds("Approve the plan", btn("Export", disabled=True)))
    return wiz(7, body, ST_DONE)


# ---------------------------------------------------------------- phone
def p1_13():
    marksbar = (f'<div class="mx-pcompact"{L("On a phone the rail becomes one line: the step number and a mark per step. Tapping it lists the eight questions.")}>'
                f'{marks(STEPS, 1, 0)}<span>Step 2 of 8</span></div>')
    cards = "".join(f'<div><div class="row sp"><b>{p[0]}</b><span>{cmdtext("Merge")} &nbsp;{cmdtext("Split")}</span></div><span>{p[1]}</span><span class="xs muted">{p[2]} · {p[3]} routes</span></div>' for p in PIECES)
    lst = f'<div class="mx-cards"{L("On a phone each piece is one stacked card: name, what users do, data and routes, with Merge and Split always shown.")}>{cards}</div>'
    body = (marksbar + qtitle(1) + lst
            + why("The agent grouped the 27 routes by the tables they write. No two pieces write the same table.")
            + wcmds("Accept all seven", back=False))
    return f'<div class="mx">{seg(["Plan", "Migration plan"], 1)}<div class="mx-wiz">{body}</div></div>'


# ---------------------------------------------------------------- Ship (read-only)
def ship_tabs(active, label=True):
    text = label if isinstance(label, str) else "Ship tabs: Strategy (read-only), Plan before the start, Migration while it runs."
    return seg(["Strategy", "Plan", "Migration"], active, text if label else None)


def p1_15():
    ver = (f'<div class="row sp"{L("Version line: when and by whom the plan was approved, and that it changes only in the Plan station.")}>'
           f'<p class="muted">Version 7, approved by Marcus Hale through the cutover-plan gate on 16 Nov. It changes in the Plan station.</p>'
           f'<div class="mx-actions">{btn(icon("download") + " Markdown")}{btn(icon("download") + " CSV")}{btn("Open in the Plan station")}</div></div>')
    return f'<div class="mx">{ship_tabs(0)}{ver}{sentences(edit=False)}{detail_tables(label=False)}</div>'


def p1_16():
    e = (f'<div class="mx-empty"{L("No strategy: says the migration has none yet and names where it is written. Left for later by a named person; no migration router is deployed.")}>'
         f'<h3>No migration strategy yet</h3><p class="muted">It is written in the Plan station, one question at a time. Left for later by Priya Raman on 2 Nov; no migration router is deployed.</p>'
         f'<div class="row">{btn("Open the Plan station")}</div></div>')
    return f'<div class="mx">{ship_tabs(0, "Without a strategy, Plan and Migration show the services the build produced, without capabilities or stages.")}{e}</div>'


PATH = {"Customer statements": "Overnight switch, new system", "Rate changes": "Side by side, new system"}


def p1_17():
    checks = [
        ("Baseline measured", "Platform engineering", "14 days of old-core traffic", src("spec", "baseline replay · 2 days ago"), "Passed"),
        ("Fixtures frozen", "Migration lead", "1,840 recorded requests", src("spec", "fixture hash · 3 days ago"), "Passed"),
        ("Rollback rehearsed on a copy", "Operations", "Rehearsal log; time not yet measured", src("att", "Ana Silva, Operations · 4 Nov · expires 4 Dec"), "Passed"),
        ("Owners named for seven capabilities", "Migration lead", "7 of 7 named", src("spec", "plan record · 1 day ago"), "Passed"),
        ("Parity replay tooling in place", "Platform engineering", "Replay run, 12 Nov", src("plat", "Akka service · 4 days ago"), "Passed"),
        ("Freeze clear for the first canary step", "Release management", "Freeze window 21 Dec to 4 Jan overlaps Payment posting at 25%", src("att", "Hana Ito · 15 Nov · expires 15 Jan"), "Not ready"),
        ("Change capture endpoint reachable", "Core operations", "Clears when the endpoint opens to the migration network", src("none", "ask Core operations to attest the endpoint"), "Blocked"),
        ("Network route in place", "Core operations", "Clears when the route to the new subnet is approved", src("cust", "network probe (read granted) · 19 days ago", stale=True), "Stale"),
    ]
    rows = []
    for i, (n, o, ev, s, st) in enumerate(checks):
        r = {"cells": [n, chip(st, sm=True), o, f'<span class="{"" if st == "Passed" else ""}">{ev}</span>', s, f'<span>{cmd("open", "Open the check")}</span>']}
        if st == "Not ready":
            r["label"] = "Freeze check: a planned step inside a freeze window reads Not ready, with the window's dates and source."
        if st == "Stale":
            r["label"] = "A check older than its maximum age (14 days for measured checks) shows Stale and counts as not ready."
        rows.append(r)
    readiness = grid([("Check", "w"), ("State", ""), ("Owner", ""), ("Evidence", "w"), ("How it is known", ""), ("", "c")], rows,
                     label="Readiness checks: each with its owner, evidence, source and age. A failing check names what clears it.")
    caps = grid([("Capability", ""), ("Routes", "n"), ("Stage path", ""), ("Parity window", "n"), ("Rollback", "w"), ("Retiring cannot undo", "w"), ("Gate", "")],
                [[f'<span class="lead">{n}</span>', r, PATH.get(n, "Shadow, canary 5 · 25 · 50%, new system"), "30 days" if n == "Rate changes" else "14 days", rb, rt, g] for n, r, rb, rt, g in [
                    ("Payment schedule lookups", "4", "Route flip; reads only. Time not yet measured.", "Old schedule tables become read-only", "—"),
                    ("Balance and payoff quotes", "6", "Route flip; reads only. Time not yet measured.", "Old quote cache is dropped", "—"),
                    ("Customer statements", "3", "Edge returns the route; reads only. Time not yet measured.", "Old statement archive becomes read-only", "—"),
                    ("Payment posting", "5", "Fenced drain; new writes replay to the old core first. Time not yet measured.", "Old payments tables become read-only", '<span class="mono">G-3</span> waiting'),
                    ("Escrow statements", "2", "Route flip; reads only. Time not yet measured.", "Old escrow views are dropped", "—"),
                    ("Collections notices", "3", "MQ gateway returns the queue; bulk copy back. Time not yet measured.", "Old notice queue is closed", "—"),
                    ("Rate changes", "4", "None stated", "Old rate history becomes read-only", "—")]],
                label="Capabilities in order: routes, stage path, parity window, rollback text and what retiring cannot undo. Rollback time reads 'not yet measured' until a drill records it; a capability with no rollback text is incomplete.")
    base = (f'<div class="panel"{L("Baseline of the old system: each value with its method, source and measurement date. A value with no date says so.")}>'
            f'<div class="sec-h">Baseline, old core</div>'
            + kv([("p95 latency", f'212 ms · {src("cust", "access log (read granted) · measured 2 Nov")}'),
                  ("Error rate", f'0.11% · {src("cust", "access log (read granted) · measured 2 Nov")}'),
                  ("Throughput", f'480 requests per second · <span class="src">measured once, date not recorded</span>')])
            + '<p class="xs muted" style="margin-top:6px">Method: 14-day replay of recorded traffic.</p></div>')
    est = (f'<div class="panel"{L("Estimate as a range with the data it rests on.")}><div class="sec-h">Estimate</div><div class="mx-num"><b>5 to 8</b><span>weeks</span></div>'
           f'<p class="xs muted" style="margin-top:4px">Seven capabilities, 14-day parity window each, three in parallel (assumed, not measured).</p></div>')
    top = (f'<p class="mx-lead"{L("Status sentence: how many checks pass and which owners the blocking checks wait on.")}>Not ready to start: 5 of 8 checks pass. Two wait on Core operations; one on release management.</p>'
           f'<p{L("Can it start: says whether the start is possible and names each blocking check. There is no start button.")}>Can it start: <b>no</b>. Change capture endpoint, network route and freeze must clear first.</p>')
    return f'<div class="mx">{ship_tabs(1)}{top}{sec("Readiness checks", readiness)}{sec("Capabilities in order", caps)}<div class="cols2">{base}{est}</div></div>'


# ---------------------------------------------------------------- Releases
RELEASES = [
    ("January go-live", "Production", "18 to 22 Jan 2027", "6", "Needs you", "2 of 6 ideas wait on checks"),
    ("December patch", "Staging", "14 to 15 Dec 2026", "2", "", "Moves to production on 15 Dec, before the freeze"),
    ("Test drop 15", "Test", "17 Dec 2026", "3", "", "Cut-off 15 Dec"),
    ("Test drop 14", "Test", "Shipped 3 Dec 2026", "4", "Shipped", ""),
    ("November go-live", "Production", "Shipped 20 Nov 2026", "5", "Shipped", ""),
]


def p1_18():
    top = f'<p class="mx-lead"{L("Summary: how many releases need you, and the release that needs you most.")}>1 release needs you: January go-live is not ready. 2 of 6 ideas wait on checks.</p>'
    rows = []
    for i, (n, env, w, ideas, st, note) in enumerate(RELEASES):
        if st == "Shipped":
            continue
        rows.append({"cells": [f'<span class="lead">{n}</span>', env, w, ideas, chip(st, sm=True) if st else "", f'<span class="muted">{note}</span>', f'<span>{cmd("open", "Open the release")}{cmdtext("Open →")}</span>']})
    g = grid([("Release", ""), ("Environment", ""), ("Window", ""), ("Ideas", "n"), ("State", "", "State word only when the release needs attention; a release with none shows its next date only."), ("", "w"), ("", "c")], rows,
             label="Releases list: each release with its environment, window, idea count and state word.")
    return f'<div class="mx">{top}{g}</div>'


def p1_19():
    e = (f'<div class="mx-empty"{L("Empty state: no releases yet. One sentence and one button. Ideas still ship on their own from their Ship station.")}>'
         f'<h3>No releases yet</h3><p class="muted">A release batches ideas into one go-live across environments.</p>'
         f'<div class="row">{pbtn("New release", "primary")}</div></div>')
    return f'<div class="mx">{e}</div>'


def p1_20():
    envs = [
        ("Test", "Passed", [("Ideas pass Conform", src("spec", "conform run · 1 day ago"), "Passed"), ("Integration tests pass", src("plat", "Akka service · 1 day ago"), "Passed")], "2 ideas"),
        ("Staging", "Waiting", [("Rollback rehearsed in staging", src("att", "Ana Silva · 9 Dec · expires 9 Jan"), "Passed"), ("Load at 1.5× peak", src("spec", "load replay · 2 days ago"), "Passed"),
                                ("Migration parity holds", src("router", "migration router · 12 min ago"), "Not ready")], "4 ideas"),
        ("Production", "Not started", [("Change board approval", src("none", "the change board attests after it meets on 14 Jan"), "Waiting"), ("Operations sign-off", src("none", "ask Operations to attest"), "Not ready"),
                                       ("Freeze window clear", src("att", "Hana Ito · expires 15 Jan"), "Passed")], "0 ideas"),
    ]
    cards = []
    for n, st, checks, ideas in envs:
        cl = "".join(f'<li><div class="row sp"><span>{c}</span>{chip(s, sm=True)}</div><div>{sr}</div></li>' for c, sr, s in checks)
        cards.append(f'<div class="mx-env"><h4>{n}{chip(st, sm=True)}<span class="grow"></span><span class="xs muted" style="font-weight:400">{ideas}</span></h4><ul class="mx-list xs">{cl}</ul></div>')
    path = sec("Environment path", f'<div class="mx-envs">{"".join(cards)}</div>',
               label="Environment path: each environment in order with the checks it requires before the release moves on, how each is known, and its state.")
    batch = (f'<div class="panel"{L("Batching rule: the ideas the release takes and the cut-off for joining it.")}><div class="sec-h">Batching</div>'
             + kv([("Takes", "Ideas that reach Conform by 11 January 2027"), ("Cut-off", "11 Jan 2027, 18:00"), ("In the release", "6 ideas, including Move loan servicing off the legacy core")]) + "</div>")
    win = (f'<div class="panel"{L("Window and freeze: the go-live window and the change freeze around it.")}><div class="sec-h">Window and freeze</div>'
           + kv([("Go-live window", "18 to 22 Jan 2027"), ("Change freeze", "21 Dec 2026 to 4 Jan 2027"), ("Set by", "Hana Ito, release management")]) + "</div>")
    rb = grid([("Order", "n"), ("Idea", ""), ("Rollback", "w")],
              [["1", "Move loan servicing off the legacy core", "Each capability's own rollback, last moved first. Time not yet measured."],
               ["2", "Early repayment quotes", "Route flip to the previous version."],
               ["3", "Branch referral tracking", "Route flip to the previous version."],
               ["4", "Underwriting queue ordered by deadline", "Route flip; queue order rebuilt from events."]],
              label="Release rollback: what returns, idea by idea, in reverse dependency order, from each idea's own rollback text.")
    return f'<div class="mx">{path}<div class="cols2">{batch}{win}</div>{sec("Release rollback", rb)}</div>'


def screens():
    S = []

    def add(i, name, title, stories, what, kind, url, fn, **kw):
        S.append(dict(id=f"p1-{i:02d}-{name}", phase=1, title=title, story_ids=stories, what_it_shows=what, kind=kind, url=url, fn=fn, **kw))

    add(1, "plan-first-visit", "Migration plan, first visit: the agent drafts step 1", ["P1-01", "P1-01a", "P1-11", "P1-12"],
        "A first-time user's start: nothing is decided, the rail shows eight steps not started, and the agent says what it is reading while it drafts the answer to What are you moving?", "station", PLAN, p1_01)
    add(2, "plan-what-moves", "Step 1: What are you moving?", ["P1-01", "P1-01a"],
        "The migration's boundary: the old system with each measured fact's source and age, the new one as specified, what stays proposed by the agent for the person to confirm, and the scope sentence above Accept.", "station", PLAN, p1_02)
    add(3, "plan-what-moves-no-discover", "Step 1 when Discover has not run", ["P1-01", "P1-01a"],
        "Step 1 without Discover's findings: the offer to run Discover's probes or attest a fact, facts attested by named people, and a peak load with no source that names the probe or read that would give one.", "station", PLAN, p1_02b)
    add(4, "plan-pieces", "Step 2: Which pieces can move on their own?", ["P1-03", "P1-04"],
        "Seven pieces, each named by what users do and the data it uses, with Merge and Split on every row, and the glossary entry for capability open.", "station", PLAN, p1_03)
    add(5, "plan-order", "Step 3: In what order?", ["P1-03", "P1-04"],
        "The suggested order with pieces that only read data first, the reason for each position, one piece moved by the person with their reason, and drag handles.", "station", PLAN, p1_04)
    add(6, "plan-order-drag", "Step 3: dragging a piece to a new place", ["P1-04"],
        "Escrow statements lifted mid-drag with a shadow, at the list's width, and the drop position open between Payment posting and Collections notices.", "station", PLAN, p1_04b)
    add(7, "plan-how", "Step 4: How should each piece move?", ["P1-05", "P1-06"],
        "One choice per piece from three plain patterns, each with the agent's reason, and the glossary entry for Try it quietly, then some users, then everyone open.", "station", PLAN, p1_05)
    add(8, "plan-if-wrong", "Step 5: If something goes wrong, what should happen?", ["P1-05", "P1-07", "P1-15"],
        "The rule for each piece in plain words with its reason, and the monthly downtime as three plain options that become the availability targets.", "station", PLAN, p1_06)
    add(9, "plan-if-wrong-changed", "Step 5: changing the agent's proposal", ["P1-04", "P1-07"],
        "Payment posting's rule changed from the agent's Decide by stage to Callers get an error, opened in place with the rule it cannot use and the reason recorded.", "station", PLAN, p1_07)
    add(10, "plan-signals", "Step 6: How will you know it is working?", ["P1-06", "P1-08"],
        "Six proposed signals, each measured automatically with its source or confirmed by a named person.", "station", PLAN, p1_08)
    add(11, "plan-risks", "Step 7: What could go wrong?", ["P1-09"],
        "Six proposed risks with how each would be noticed: four decided, with an owner or accepted with a reason, and two waiting for a decision.", "station", PLAN, p1_09)
    add(12, "plan-resume", "Coming back: the rail shows where you stopped", ["P1-10", "P1-11"],
        "The person returns to step 4 where they left it: three pieces accepted, four still at the agent's proposal, and the rail marking where they stopped.", "station", PLAN, p1_10)
    add(13, "plan-review", "Step 8: Review and approve", ["P1-01a", "P1-13", "P1-17", "P1-18"],
        "The plan stated in nine sentences, starting with the scope sentence from step 1, each with Change to open its step, Show details, and Approve the plan, which writes the plan and moves nothing.", "station", PLAN, p1_11)
    add(14, "plan-review-details", "Step 8: Review with Show details open", ["P1-03", "P1-05", "P1-07", "P1-08", "P1-13"],
        "The review with its detailed tables open: each piece with topology, way of moving, failure rule and availability target, the signals with their sources, the risks and the estimate.", "station", PLAN, p1_12)
    add(15, "plan-phone", "Step 2 on a phone", ["P1-03", "P1-04"],
        "Which pieces can move on their own? at 390 pixels wide: the rail as one line of step marks, each piece as one stacked card, and the step commands.", "station", PLAN, p1_13, phone=True, station="plan")
    add(16, "ship-strategy", "Ship › Strategy, read-only", ["P1-01a", "P1-05", "P1-12", "P1-18", "P2-21"],
        "The approved plan as Ship shows it: the version line with export, the plan in sentences starting with the scope sentence, and the pieces, signals, risks and estimate, read-only.", "station", SHIP, p1_15)
    add(17, "ship-strategy-none", "Ship › Strategy, none yet", ["P1-12"],
        "Ship's Strategy tab when the migration plan was left for later: no strategy yet, who left it, and what the other tabs show.", "station", SHIP, p1_16)
    add(18, "ship-plan", "Ship › Plan, before the start", ["P1-13", "P1-14", "P1-15", "P1-16", "P2-18", "P2-19", "P2-25", "P2-32"],
        "Whether the migration can start, its readiness checks with sources and ages including a freeze, a stale check and a check with no source, the pieces with rollback and retirement text, the baseline and the estimate.", "station", SHIP, p1_17)
    add(19, "releases", "Releases", ["P1-20", "P2-29"],
        "The Releases page under Specify: a summary sentence and the current releases with environment, window, idea count and state word.", "page", None, p1_18,
        page=dict(title="Releases", control=["Current", "Shipped"], active=0, nav="Releases", band=pbtn("New release")))
    add(20, "releases-empty", "Releases, none yet", ["P1-20"],
        "The Releases page before any release exists: one sentence and one button.", "page", None, p1_19,
        page=dict(title="Releases", control=["Current", "Shipped"], active=0, nav="Releases"))
    add(21, "release-strategy", "A release's strategy", ["P1-19", "P2-28", "P1-15"],
        "January go-live's strategy: the environment path with each environment's checks and sources, batching and cut-off, window and freeze, and the release rollback in reverse order.", "page", None, p1_20,
        page=dict(title="January go-live", control=["Board", "Strategy"], active=1, nav="Releases", band='<span class="text-sm text-muted">Production · 18 to 22 Jan 2027</span>'))
    add(22, "design-user-journeys", "Design › User journeys (renamed)", ["P1-03"],
        "The Design page's Capabilities tab renamed User journeys and its Capability column renamed Journey, so that capability means only the part of the old system that moves.", "design", "/design/overview?demo=on", None)
    return S
