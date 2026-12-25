# My Work mocks, part A: the home, Needs me, opening an idea, Run lanes,
# and the additions to an open idea on its system's Ideas page.
from mxlib import E, L, chip, qual, icon, grid, cmd, sec, kv, tray
from midata import *

# ---------- shared pieces ----------

def home_cards(labels=True, systems="4 systems", n=None):
    n = n or dict(items=N_ITEMS, urgent=N_URGENT, running=N_RUNNING, code=N_CODE, ideas=len(IDEAS), prs=len(PRS))
    lab = (lambda t: t) if labels else (lambda t: None)
    return cards([
        ("Needs me", n["items"], f'{chip("Needs you", sm=True, text=str(n["urgent"]) + " urgent")} {s("run gates and records", "1 min ago")}',
         lab("Needs me count: the items waiting on you across every system on this machine. Urgent counts the items where an agent has stopped and waits.")),
        ("Running without me", n["running"], s("run store", "1 min ago"),
         lab("Running without me: the ideas whose agents are working now and have not stopped for you.")),
        ("Code work", n["code"], f'<span>of {n["prs"]} linked pull requests</span> {s("robert-mcp", "6 min ago")}',
         lab("Code work: linked pull requests that wait on you. A pull request is linked when its description names an idea's id, or when you link it by hand.")),
        ("Ideas", n["ideas"], f'<span>{systems}</span> {s("idea records", "4 min ago")}',
         lab("Ideas: every idea you own on this machine. Ideas that other people own in the same systems are not counted.")),
    ])


def idea_row(i):
    t = f'<span class="lead wrap">{E(i["title"])}</span><span class="sub">{sysname(i["sys"])}</span>'
    return [t, station(i), E(i["now"]), tier(i["tier"], i["frm"], i.get("stn")), meter(i["cost"], i["limit"]), runmeter(i),
            chip(i["word"], sm=True), f'<span>{cmd("arrow", "Open the idea on its system&#39;s Ideas page")}</span>']


def ideas_table(ideas, labels=True, extra_rows=None):
    lab = (lambda t: t) if labels else (lambda t: None)
    cols = [("Idea", ""), ("Station", ""), ("Now", "w"), ("Autonomy", "", lab("Autonomy: the tier this idea runs at. A grey mark shows a tier you set on the idea, or one station with its own tier.")),
            ("Cost against the limit", ""), ("Run time against the limit", ""), ("Status", ""), ("", "c")]
    rows = []
    first = True
    for st, name in GROUPS:
        g = [i for i in ideas if i["state"] == st]
        if not g:
            continue
        src = s("idea records, run records · gateway", "2 min ago")
        rows.append(dict(group=f'{name}<span>{len(g)}</span><span style="float:right">{src}</span>',
                         label=lab("Grouping: each idea sits in one state, so the ideas that need you come first. The right of each group row gives the source and age of its figures; a figure with no source reads Not measured.") if first else None))
        first = False
        rows += [idea_row(i) for i in g]
    rows += extra_rows or []
    return grid(cols, rows, label=lab("Ideas: every idea you own on this machine, with its system, station and state. A row opens the idea on its system's Ideas page, and the System selector switches to that system."))


def home_band(system="All systems", labels=True):
    a = L("System: limits the table to one system on this machine.") if labels else ""
    b = L("Search: finds an idea by its title across every system.") if labels else ""
    return (f'<span{a}>{sel(system, 140)}</span>'
            f'<span class="mx-input" style="width:140px;color:var(--muted)"{b}>Search ideas</span>')


def code_strip(labels=True):
    w = [p for p in PRS if p.get("waits")]
    rows = [[chip(p["review"], sm=True), f'{pr_ref(p)} · {E(p["title"])}', E(IDEA[p["idea"]]["title"]), how(p), s("robert-mcp", "6 min ago"), f'<span>{cmd("arrow", "Open")}</span>'] for p in w]
    g = grid([("Review", ""), ("Pull request", "w"), ("Idea", "w"), ("Link", ""), ("Source", ""), ("", "c")], rows,
             label="Code work: pull requests and review requests that are linked to one of your ideas and wait on you. The count matches the Code work view." if labels else None)
    return sec("Code work", g, right='<a class="lk xs">Code work →</a>')


# ---------- 1. My Work ----------

def home():
    return f'<div class="mx">{home_cards()}{ideas_table(IDEAS)}{code_strip()}</div>'


def home_not_read():
    ideas = [i for i in IDEAS if i["sys"] != "fraud"]
    items = [x for x in ITEMS if IDEA[x["idea"]]["sys"] != "fraud"]
    n = dict(items=len(items), urgent=sum(1 for x in items if x.get("urgent")), running=N_RUNNING - 1, code=N_CODE, ideas=len(ideas), prs=len(PRS))
    note = (f'<div class="mx-note"{L("Not read: a system whose records could not be read is named here. Its ideas are missing from the counts and the table, and are not shown as none.")}>'
            f'{chip("Not read", sm=True)}<span class="grow"><b>Fraud Screening</b> could not be read: the companion did not answer for this system. Its ideas are not in the counts or the table.</span>'
            f'{s("companion", "tried 1 min ago")}{b2("Try again")}{b2("Systems")}</div>')
    c = home_cards(labels=False, systems="3 of 4 systems read", n=n)
    return f'<div class="mx">{note}{c}{ideas_table(ideas, labels=False)}</div>'


def home_empty():
    return empty("No ideas yet", "My Work lists every idea you own, in every system on this machine.",
                 pbtn("Start with an idea", "primary") + pbtn("Systems on this machine"),
                 "Empty state: shown before any idea on this machine has you as its owner. It holds one sentence and two commands, and no counts.")


def stack_ideas():
    out = []
    for st, name in GROUPS:
        g = [i for i in IDEAS if i["state"] == st]
        out.append(f'<div class="g" style="padding:6px 12px">{name}<span>{len(g)}</span></div>')
        for i in g:
            out.append(f'<div><div class="row sp" style="flex-wrap:nowrap;align-items:flex-start"><span><span class="t">{E(i["title"])}</span><br><span class="xs muted">{sysname(i["sys"])}</span></span>{chip(i["word"], sm=True)}</div>'
                       f'<div class="row sp">{station(i)}<span class="xs">{tier(i["tier"])}</span></div>'
                       f'<div class="row sp"><span class="xs">{E(i["now"])}</span>{meter(i["cost"], i["limit"])}</div></div>')
    return f'<div class="mx-stack"{L("Ideas on a phone: each idea becomes a block with the same facts as the table row: title, system, status, station, tier, what it is doing and cost against the limit.")}>{"".join(out)}</div>'


def home_phone():
    c = home_cards(labels=False)
    c = c.replace('<div class="mx-c4">', f'<div class="mx-c4"{L("Counts: the four cards keep their order and sit two to a row. Needs me stays first.")}>', 1)
    return f'<div class="mx">{c}{stack_ideas()}</div>'


# ---------- 2. Needs me ----------

def kinds_bar(active="All", labels=True):
    counts = {}
    for x in ITEMS:
        counts[x["kind"]] = counts.get(x["kind"], 0) + 1
    names = [("All", N_ITEMS), ("Urgent", N_URGENT)] + [(k, counts[k]) for k in ["Waiting", "Stuck", "At risk", "Damaged", "Code", "Informing"]]
    b = "".join(f'<span class="mx-select" style="border-radius:14px;min-height:24px;{"background:var(--surface-secondary);font-weight:600" if n == active else ""}"><b>{c}</b>&nbsp;{n}</span>' for n, c in names)
    lab = L("Type: limits the list to one kind of item. Urgent holds the items where an agent has stopped and waits for you.") if labels else ""
    return f'<div class="row"{lab}>{b}</div>'


def item_cells(x, narrow=False):
    i = IDEA[x["idea"]]
    k = f'<span class="{"" if narrow else "nw"}">' + chip(x["kind"], sm=True) + (" " + qual("Urgent") if x.get("urgent") else "") + "</span>"
    return [k, f'<span class="lead">{E(i["title"])}</span><span class="sub">{sysname(i["sys"])}</span>', E(x["what"]),
            f'<b>{E(x["rule"])}</b><span class="sub">{E(x["detail"])}</span>', nw(x["age"]), s(x["src"], x["srcage"]),
            f'<span>{b2(x["act"], pri=bool(x.get("urgent")))}{cmd("open", "Open the rule")}</span>']


ITEM_LABELS = {
    0: "A stop at the end of a station: at tier 3 the agent stops when a station ends. The rule column names the tier and where it was set.",
    1: "A stop for every decision: this idea is at tier 4, set on the idea, so the agent stops at each question it would otherwise answer.",
    2: "A step only a person can do: a credential stops the agent at every tier, tier 1 included, and the rule column says so.",
    3: "A stop for a named risk rule: shipping stops the agent at tier 2 and above.",
    4: "Stuck by a limit: the run passed its run-time limit of 5 hours. The measured value and the limit are both shown.",
    5: "Damaged: a record that cannot be read, with the file that does not parse. The action marks it for repair.",
    6: "Code item: a linked pull request that waits on you, with how it was linked. Pull requests linked to no idea do not appear.",
    8: "Stuck by a threshold: no event in the record for longer than the threshold you set in My defaults, shown beside the measured age.",
    9: "Informing: the tier does not stop for this rule, so the agent kept running. The row is here because the rule matched.",
    10: "At risk: cost reached the share of the spending limit you set. The threshold and the measured share are both shown.",
}


def items_table(items, labels=True, narrow=False, sel_i=None):
    lab = (lambda t: t) if labels else (lambda t: None)
    cols = [("Kind", ""), ("Idea", ""), ("What it needs", "w", lab("Reason: what the item needs from you, in the agent's or the record's own terms.")),
            ("Rule", "wo", lab("Rule: for a stop, the kind of stop, the tier in force and where it was set. For at risk or stuck, the threshold and the measured value.")),
            ("Age", "o", lab("Order: urgent items first, then the oldest first.")), ("Source", "o", lab("Source: where the row came from and how old that reading is.")),
            ("", "c", lab("Action: names the one step that clears the item and opens the idea at that step, on its system's Ideas page. The second command opens the rule behind the row. A row leaves the list only when its condition clears."))]
    rows = []
    for n, x in enumerate(items):
        r = dict(cells=item_cells(x, narrow), cls="sel" if sel_i == n else "")
        if labels and ITEMS.index(x) in ITEM_LABELS:
            r["label"] = ITEM_LABELS[ITEMS.index(x)]
        rows.append(r)
    return grid(cols, rows, cls="narrow" if narrow else "")


def needs_me():
    return f'<div class="mx">{kinds_bar()}{items_table(ITEMS)}</div>'


def needs_me_rule():
    body = (sec("Why the agent stopped", kv([("Rule", "<b>Risk rule: shipping</b>"), ("Kind of stop", "A step that matches a named risk rule"),
                                             ("Tier in force", tier(3)), ("Tier set in", "My defaults"),
                                             ("Stops from tier", "2, Stop for risk, and every tier above it"), ("Station", "Ship"),
                                             ("Stopped", "12 Dec, 10:41 · 35 min ago"), ("Source", s("run gate", "1 min ago"))]),
                label="Rule: the rule behind this stop, the tier in force and where the tier was set, so you can judge the rule and not only the result. The request itself is read and answered on the idea's page.")
            + f'<div class="row"{L("Where to go: the idea opens on its system's Ideas page at the Ship station, where the request is approved or declined and where this idea's tier, or the tier for Ship, is set. Defaults sets the tier for new ideas.")}>{b2("Open the idea", pri=True)}{b2("Open Defaults")}</div>')
    t = tray("loan-origination/025-underwriting-queue-order", "Approve shipping to production", "Underwriting queue ordered by deadline · Loan Origination Assistant", body, chips=chip("Waiting") + " " + qual("Urgent"),
             label="Tray: selecting a row's rule opens it beside the list. The list stays in place, with the row marked. The tray holds the rule and nothing else about the idea.")
    return dict(frag=f'<div class="mx">{kinds_bar(labels=False)}{items_table(ITEMS, labels=False, narrow=True, sel_i=3)}</div>', tray=t)


def needs_me_empty():
    return empty("Nothing needs you", "4 ideas are running, and none has stopped for you.", pbtn("Ideas", "primary") + pbtn("Run lanes"),
                 "Empty state: says in words that nothing needs you, and how many ideas are running, so an empty list is not read as a failed read.")


def needs_me_phone():
    out = []
    for n, x in enumerate(ITEMS):
        i = IDEA[x["idea"]]
        lab = {0: "Item on a phone: kind, idea and system, what it needs, the rule behind it with its threshold, age, and the one action.",
               4: "Stuck item: the measured run time and the limit stay on the block.",
               9: "Informing item: says that the agent did not stop."}.get(n)
        out.append(f'<div{L(lab) if lab else ""}><div class="row sp" style="flex-wrap:nowrap"><span class="row">{chip(x["kind"], sm=True)}{qual("Urgent") if x.get("urgent") else ""}</span><span class="xs muted">{x["age"]}</span></div>'
                   f'<div><span class="t">{E(i["title"])}</span> <span class="xs muted">· {sysname(i["sys"])}</span></div><div>{E(x["what"])}</div>'
                   f'<div class="xs"><b>{E(x["rule"])}</b><br><span class="muted">{E(x["detail"])}</span></div>'
                   f'<div class="row sp">{s(x["src"], x["srcage"])}{b2(x["act"], pri=bool(x.get("urgent")))}</div></div>')
    bar = kinds_bar(labels=False).replace('<div class="row"', f'<div class="row"{L("Type: the same filter as on a wide screen; the chips wrap.")}', 1)
    return f'<div class="mx">{bar}<div class="mx-stack">{"".join(out)}</div></div>'


# ---------- 3. Opening an idea from My Work ----------

BEFORE_SYSTEM = "Claims Intake"
IDEA_ADDRESS = "/ideas?system=loan-origination&open=011-loan-servicing-migration&station=implement"


def stuck_items():
    return [x for x in ITEMS if x["kind"] == "Stuck"]


def drill_row():
    rows_label = ("Click: the row, or its action, opens this idea on the Ideas page of Loan Origination Assistant, at the station that waits. "
                  "The address carries the system and the idea: " + IDEA_ADDRESS)
    t = items_table(stuck_items(), labels=False)
    t = t.replace('<tr class=""', f'<tr class="sel"{L(rows_label)}', 1)
    bar = kinds_bar(active="Stuck", labels=False).replace('<div class="row"', f'<div class="row"{L("State of the view: Needs me, the Stuck filter and All systems. The address keeps the view, the filters and the scope, and the browser keeps the scroll position.")}', 1)
    return f'<div class="mx">{bar}{t}</div>'


def drill_back():
    t = items_table(stuck_items(), labels=False)
    t = t.replace('<tr class=""', f'<tr class="sel"{L("Return: the row you opened is marked, and the list is at the scroll position you left it at.")}', 1)
    bar = kinds_bar(active="Stuck", labels=False).replace('<div class="row"', f'<div class="row"{L("As you left it: the same view, filter and scope. The browser back arrow and Back to My Work give the same result.")}', 1)
    return f'<div class="mx">{bar}{t}</div>'


def drill_gone():
    note = (f'<div class="mx-note"{L("System not registered: the address names a system that is no longer in the console's list. The idea is not opened, the System selector does not change, and My Work says which system and idea the address named.")}>'
            f'{chip("Not read", sm=True, text="Not registered")}<span class="grow"><b>Fraud Screening</b> is not in this console&#39;s list of systems, so <span class="mono">010-sanctions-list-refresh</span> cannot be opened.</span>'
            f'<span class="mono muted">~/projects/fraud-screening</span>{b2("Add the system", pri=True)}{b2("Systems")}</div>')
    ideas = [i for i in IDEAS if i["sys"] != "fraud"]
    items = [x for x in ITEMS if IDEA[x["idea"]]["sys"] != "fraud"]
    n = dict(items=len(items), urgent=sum(1 for x in items if x.get("urgent")), running=N_RUNNING - 1, code=N_CODE, ideas=len(ideas), prs=len(PRS))
    return f'<div class="mx">{note}{home_cards(labels=False, systems="3 systems", n=n)}{ideas_table(ideas, labels=False)}</div>'


# ---------- 4. Run lanes ----------

def run_lanes():
    lanes = []
    openi = [i for i in IDEAS if i["state"] != "shipped"]
    for t in range(1, 5):
        its = [i for i in openi if i["tier"] == t]
        body = []
        for i in its:
            marks = (qual("Set on idea") if i["frm"] == "idea" else '<span>My defaults</span>') + (f' {qual(i["stn"])}' if i.get("stn") else "")
            body.append(f'<div class="it"><span class="t"><span>{E(i["title"])}</span>{chip(i["word"], sm=True)}</span><span class="m" style="flex-wrap:nowrap"><span>{sysname(i["sys"])} · {STATIONS[i["st"] - 1]}</span><span class="grow" style="flex:1"></span>{cmd("arrow", "Open the idea on its system&#39;s Ideas page")}</span>'
                        f'<span class="m">{marks}</span></div>')
        lab = {1: "Lanes: each column is one autonomy tier and holds the open ideas at that tier. The count in the head is the number of rows below it. The arrow opens the idea on its system's Ideas page, where its tier is set.",
               2: "Override and station marks: an idea whose tier you set on the idea is marked, and so is an idea where one station has its own tier.",
               3: "My defaults: ideas that took their tier from My defaults. New ideas start here, at Stop at each station, until you move the slider in Defaults."}.get(t)
        lanes.append(f'<div class="mx-lane"{L(lab) if lab else ""}><header>{pips(t)}<b>{t} · {TIERS[t]}</b><span class="ct">{len(its)}</span></header>{"".join(body)}</div>')
    rules = grid([("Named risk rule", "w"), ("Threshold", ""), ("Stops from tier", ""), ("Stops, last 30 days", "n"), ("Informed, last 30 days", "n"), ("Source", ""), ("", "c")],
                 [["A write to production data", '<span class="muted">None</span>', tier(2), "2", "0", s("run gates", "1 min ago"), "<span></span>"],
                  ["An irreversible step", '<span class="muted">None</span>', tier(2), "3", "1", s("run gates", "1 min ago"), "<span></span>"],
                  ["Spend past a threshold in one step", "$5.00", tier(2), "1", "4", s("run records · gateway", "2 min ago"), f'<span>{b2("Change")}</span>'],
                  ["Shipping", '<span class="muted">None</span>', tier(2), "3", "0", s("run gates", "1 min ago"), "<span></span>"]],
                 label="Rules: the four named risk rules, the threshold where a rule has one, and how often each stopped an agent or only informed. A new threshold applies to steps that start after the change.")
    person = grid([("Step only a person can do", "w"), ("Stops at", ""), ("Stops, last 30 days", "n"), ("Source", "")],
                  [["A signature", "Every tier", "1", s("run gates", "1 min ago")], ["A credential", "Every tier", "2", s("run gates", "1 min ago")], ["An approval the law requires", "Every tier", "0", s("run gates", "1 min ago")]],
                  label="Person-only steps: these stop the agent at every tier, Full autonomy included, and cannot be turned off.")
    return f'<div class="mx"><div class="mx-lanes">{"".join(lanes)}</div>{sec("Named risk rules", rules)}{sec("Steps only a person can do", person)}</div>'


# ---------- The autonomy slider and its table (My defaults) ----------

EFFECTS = [
    ("A step only a person can do", "A signature, a credential, or an approval the law requires", ["Stops", "Stops", "Stops", "Stops"]),
    ("A step that matches a named risk rule", "A write to production data, an irreversible step, spend past $5.00 in one step, shipping", ["Informs", "Stops", "Stops", "Stops"]),
    ("The end of a station", "Review of what the station produced", ["Informs", "Informs", "Stops", "Stops"]),
    ("A decision or question the agent can answer", "The agent records its answer in the run", ["Agent answers", "Agent answers", "Agent answers", "Stops"]),
    ("A spending or run-time limit is reached", "A limit, kept apart from the tier", ["Stops", "Stops", "Stops", "Stops"]),
]
REPLAY_STOPS = [3, 12, 50, 262]


def slider(at, was=None, head="", label=None):
    pos = lambda t: (t - 1) / 3 * 100
    stops = "".join(f'<span class="stop{" in" if t <= at else ""}" style="left:{pos(t):.2f}%"></span>' for t in range(1, 5))
    w = f'<span class="was" style="left:{pos(was):.2f}%" title="Was here"></span>' if was and was != at else ""
    track = f'<div class="mx-track"><span class="fill" style="width:{pos(at):.2f}%"></span>{stops}{w}<span class="thumb" style="left:{pos(at):.2f}%"></span></div>'
    names = "".join(f'<div class="{"on" if t == at else ""}"><span class="n">{t} · {TIERS[t]}</span><span class="k">{k}</span></div>'
                    for t, k in [(1, "Stops only for a step only a person can do"), (2, "Also stops for a named risk rule"), (3, "Also stops at the end of every station"), (4, "Also stops at every decision and question")])
    return f'<div class="mx-slider"{L(label) if label else ""}><div class="mx-sl-head">{head}</div>{track}<div class="mx-stops">{names}</div></div>'


def matrix(at, label=None, replay=True):
    cols = [("What the agent meets", "w")] + [(f"{t} · {TIERS[t]}", "") for t in range(1, 5)]
    rows = []
    for name, sub, eff in EFFECTS:
        rows.append([f'<b>{name}</b><span class="sub">{sub}</span>'] + [chip(e, sm=True) for e in eff])
    if replay:
        rows.append(['<b>Stops in your recorded runs, last 30 days</b><span class="sub">' + s("run records, 41 runs", "replayed 12 Dec") + " " + qual("No model call") + "</span>"] + [f"<b>{n}</b>" for n in REPLAY_STOPS])
    g = grid(cols, rows, label=label)
    # Shade the chosen tier's column and centre the four tier columns.
    import re
    def shade(m):
        row = m.group(0)
        cells = re.findall(r"<t[dh] class=\"[^\"]*\">.*?</t[dh]>", row, flags=re.S)
        if len(cells) != 5:
            return row
        head = row[:row.index(cells[0])]
        out = [cells[0]] + [c.replace('class="', 'class="tc on ' if n == at else 'class="tc ', 1) for n, c in enumerate(cells) if n > 0]
        return head + "".join(out) + "</tr>"
    return re.sub(r"<tr[^>]*>.*?</tr>", shade, g, flags=re.S)


# ---------- 12. An open idea on its system's Ideas page ----------
# These fragments are added to the real page of an open idea. Each one is
# wrapped in .mx so the mock styles reach it.

I11 = IDEA["servicing"]
SERV_PRS = [p for p in PRS if p["idea"] == "servicing"]
ID_TEXT = "Akka-Idea: loan-origination/011-loan-servicing-migration"


def tier_seg(at):
    b = "".join(f'<button type="button" class="ix-cmd" aria-pressed="{"true" if t == at else "false"}">{t} · {TIERS[t]}</button>' for t in range(1, 5))
    return f'<span class="ix-seg2" role="group" aria-label="Autonomy">{b}</span>'


def idea_facts(labels=True, prs=True):
    """The facts added to the open idea: Autonomy, in place of Decisions and
    After each station, and Pull requests."""
    a = (f'<div class="ix-fact ix-wide"{L("Autonomy: the tier this idea runs at, on the same four tiers as My defaults. It takes the place of Decisions and After each station, which the tiers cover: tier 3 is Step, tier 4 is Decisions: Yours. Set on idea marks an override of My defaults; Use My defaults removes it.") if labels else ""}>'
         f'<div class="ix-k">Autonomy</div><div class="ix-fv flex-wrap gap-2"><span class="mx" style="display:contents">{tier_seg(2)}{qual("Set on idea")}{b2("Use My defaults")}</span></div></div>')
    p = ""
    if prs:
        p = (f'<div class="ix-fact ix-wide"{L("Pull requests: how many pull requests are linked to this idea and how many wait on you. It opens the list at the foot of the idea.") if labels else ""}>'
             f'<div class="ix-k">Pull requests</div><div class="ix-fv flex-wrap gap-2"><span class="mx" style="display:contents"><a class="lk">4 linked</a>{chip("Changes requested", sm=True, text="1 waits on you")}</span></div></div>')
    return a + p


def station_tier(open_pop=False, labels=True):
    """The tier in force at the chosen station, under the station's head."""
    pop = ""
    if open_pop:
        opts = "".join(f'<div class="row sp" style="flex-wrap:nowrap;padding:5px 6px;border-radius:7px;{"background:color-mix(in oklab,var(--foreground) 8%,transparent)" if k == 4 else ""}"><span class="mx-tier">{pips(k)}{TIERS[k]}</span>'
                       f'<span class="xs muted">{"This idea&#39;s tier" if k == 2 else ("In force at Ship" if k == 4 else "")}</span></div>' for k in range(1, 5))
        pop = (f'<span class="mx-pop" style="left:auto;right:0;width:300px" data-mark-only="">'
               f'<span class="h">Tier for Ship</span>{opts}<span class="row" style="justify-content:flex-end;padding-top:4px">{b2("Cancel")}{b2("Set for Ship", pri=True)}</span></span>')
    lab = ("Set tier: the outlined menu offers any of the four tiers, higher or lower than the idea's. The choice applies to this station only and is saved in your ~/.akka/ file." if open_pop else
           "Tier at this station: Ship has its own tier, Every decision, marked as an override with the tier it replaces. Clear returns Ship to the idea's tier. A station with no tier of its own reads This idea's tier, with Set tier only.")
    return (f'<div class="mx"><div class="mx-note" style="overflow:visible;flex-wrap:wrap;row-gap:6px"{L(lab) if labels else ""}><span class="muted">Autonomy at Ship</span>{tier(4)}{qual("Override")}<span class="xs muted">replaces {TIERS[2]}</span>'
            f'<span class="grow"></span>{b2("Clear")}<span class="mx-popwrap">{b2("Set tier")}{pop}</span></div></div>')


def stops_and_reads():
    stops = grid([("Stop", "w"), ("Run", ""), ("Rule", "w"), ("Tier in force", ""), ("Outcome", "w"), ("Source", "")],
                 [dict(cells=["The run stopped at its run-time limit", "Run 14", '<b>Run past its run-time limit</b><span class="sub">A limit stops at every tier</span>', tier(2), chip("Waiting", sm=True), s("run store", "1 min ago")],
                       label="A stop by a limit: limits are kept apart from the tier and stop the agent at every tier."),
                  ["Drop the legacy posting table in staging", "Run 12", "<b>Risk rule: an irreversible step</b>", tier(2), "Approved by you after 14 min", s("run gate", "2 d ago")],
                  ["Write 40 test loans to the production ledger", "Run 12", "<b>Risk rule: a write to production data</b>", tier(2), "Declined by you after 6 min", s("run gate", "2 d ago")],
                  dict(cells=["End of Implement, visit 44", "Run 13", '<b>End of a station</b><span class="sub">Informs at tier 2</span>', tier(2), chip("Informs", sm=True, text="Informed"), s("run gate", "1 d ago")],
                       label="An item that informed: at tier 2 the end of a station does not stop the agent, and the row says so.")],
                 label="Stops at this station: each time a run stopped or informed here, with the rule behind it, the tier in force and what you did. It is part of the station's panel, beside the station's own content.")
    from mi_b import PREC, src_idea, status, scope
    read = [("F-012", "05:33"), ("C-031", "05:33"), ("F-019", "05:34"), ("S-004", "05:31")]
    rows = []
    for n, (pid, at) in enumerate(read):
        p = PREC[pid]
        r = dict(cells=[f'<span class="mono nw">{pid}</span>', qual(p["kind"]), E(p["text"]), src_idea(p), scope(p), status(p), at,
                        f'<span>{b2("Exclude: next run")}{b2("Exclude: all runs")}{cmd("arrow", "Open the source idea on its system&#39;s Ideas page")}</span>'])
        if n == 1:
            r["label"] = "Source idea in another system: Claim status page belongs to Claims Intake. The arrow opens it on that system's Ideas page, and the System selector switches."
        if n == 2:
            r["label"] = "Failed later: the agent read a fix that stopped working. The status and its date are on the row, so you can exclude it before the next run."
        rows.append(r)
    g = grid([("Id", ""), ("Kind", ""), ("Precedent", "w"), ("Source idea", "w"), ("Scope", "", "Scope: the agent judged it when it recorded the precedent. This idea is in Loan Origination Assistant, so it reads precedents for all systems and those kept to Loan Origination Assistant. You can change a scope under Precedents."), ("Status", ""), ("Read at", ""), ("", "c")], rows,
             label="Read from your other ideas: each precedent run 14 read, as structured text from the record, with its source idea and status. No transcript is read. Exclude removes one from the next run of this idea, or from all runs of every idea.")
    exc = grid([("Id", ""), ("Kind", ""), ("Precedent", "w"), ("Source idea", "w"), ("Excluded", ""), ("", "c")],
               [[f'<span class="mono nw">F-023</span>', qual("Fix"), E(PREC["F-023"]["text"]), src_idea(PREC["F-023"]), "For this idea · 12 Dec, by you", f'<span>{b2("Restore")}</span>']],
               label="Excluded for the next run: an exclusion applies to the next run that starts. Run 14 had already read its precedents.")
    return (f'<div class="mx" style="margin-top:16px">{sec("Stops at Implement", stops)}'
            f'{sec("Read from your other ideas by run 14", g, right=s("read log", "written 12 Dec, 05:34") + " " + b2("Precedents"))}{sec("Excluded for the next run", exc)}</div>')


def pr_rows(prs, with_idea=False, unlink=True):
    rows = []
    for p in prs:
        rv = chip(p["review"], sm=True) if p["review"] else '<span class="muted">—</span>'
        cells = [f'<span class="lead wrap">{E(p["title"])}</span><span class="sub">{pr_ref(p)}</span>', chip(p["state"], sm=True), rv]
        if with_idea:
            i = IDEA[p["idea"]]
            cells.append(f'{E(i["title"])}<span class="sub">{sysname(i["sys"])}</span>')
        cells += [how(p), nw(p["on"])]
        if not with_idea:
            cells.append(s("robert-mcp", "6 min ago"))
        cells.append(f'<span>{b2("Unlink")}{b2("Open ↗")}</span>' if unlink else f'<span>{cmd("arrow", "Open the idea on its system&#39;s Ideas page")}{b2("Open ↗")}</span>')
        rows.append(dict(cells=cells))
    return rows


def pull_requests(labels=True, prs=None):
    """The list of linked pull requests at the foot of the open idea."""
    lab = (lambda t: t) if labels else (lambda t: None)
    rows = pr_rows(prs or SERV_PRS)
    if labels:
        rows[0]["label"] = "Found: this pull request's description names the idea's id, so it was linked without you. It waits on you: changes were requested."
        rows[1]["label"] = "Merged in another repository: one merged pull request does not mark the idea shipped. The idea is still in Implement."
        rows[2]["label"] = "Linked by hand: you linked this draft by its address, because its description does not name the idea."
    g = grid([("Pull request", "w"), ("State", ""), ("Review", ""), ("Link", "", lab("Link: Found when the description names the idea's id, Linked by hand when you added it here.")), ("Linked", ""), ("Source", ""),
              ("", "c", lab("Unlink: removes a pull request from this idea. An unlinked pull request is not found again."))], rows)
    un = grid([("Pull request", "w"), ("State", ""), ("Unlinked", ""), ("", "c")],
              [['<span class="lead wrap">Servicing spike: event replay</span><span class="sub"><span class="mono nw">example-bank/loan-origination #398</span></span>', chip("Closed", sm=True), "2 Dec, by you", f'<span>{b2("Link again")}</span>']],
              label=lab("Unlinked: pull requests you removed stay listed here, so the search does not link them again and you can restore one."))
    right = (f'<span{L("Idea id: the text a pull request's description must name for the pull request to be found. Specify's ship step writes it; you can add it to a description by hand. Link a pull request adds one by its address.") if labels else ""}>'
             f'<span class="mx-code">{ID_TEXT}</span> {b2("Copy")} {b2("Link a pull request", pri=True)}</span>')
    head = L("Pull requests: every pull request linked to this idea, across repositories, in the idea's own page. My Work lists them across ideas in Code work and links and unlinks none.") if labels else ""
    return f'<div class="mx mx-wsadd"{head}>{sec("Pull requests", g, right=right)}{sec("Unlinked", un)}</div>'


def link_dialog():
    return (f'<div class="mx mx-modal"><div class="mx-dialog"{L("Link a pull request: takes an address in any repository. The console reads the pull request through robert-mcp, shows what it found, and writes the link to your ~/.akka/ file only.")}>'
            f'<h4>Link a pull request</h4><div class="mx-input mono">https://github.com/example-bank/platform-config/pull/231</div>'
            + kv([("Repository", '<span class="mono">example-bank/platform-config</span>'), ("Pull request", "#231 · Change capture endpoint for servicing"), ("State", chip("Draft", sm=True)),
                  ("Description", "Does not name this idea"), ("Link", qual("Linked by hand")), ("Written to", '<span class="mono">~/.akka/</span> The idea&#39;s record does not change.')])
            + f'<div class="row" style="justify-content:flex-end">{b2("Cancel")}{b2("Link to this idea", pri=True)}</div></div></div>')


def unlink_dialog():
    return (f'<div class="mx mx-modal"><div class="mx-dialog"{L("Unlink: removes one pull request from this idea. Its description still names the idea, so the dialog states that it will not be found again unless you link it.")}>'
            f'<h4>Unlink this pull request?</h4>'
            + kv([("Pull request", '<span class="mono">example-bank/legacy-core-adapters #19</span>'), ("Title", "Read-only adapter for payoff quotes"), ("State", chip("Open", sm=True)), ("Link", qual("Found")),
                  ("After unlinking", "It leaves this idea&#39;s list and Code work. It is not found again, and it stays under Unlinked."), ("Written to", '<span class="mono">~/.akka/</span> The pull request itself does not change.')])
            + f'<div class="row" style="justify-content:flex-end">{b2("Cancel")}{b2("Unlink", pri=True)}</div></div></div>')


def idea_autonomy():
    return dict(facts=idea_facts(), ptop=station_tier())


def idea_station_tier():
    return dict(facts=idea_facts(labels=False), ptop=station_tier(open_pop=True))


def idea_stops_reads():
    return dict(facts=idea_facts(labels=False), pend=stops_and_reads())


def idea_prs():
    return dict(facts=idea_facts(labels=False), ptop=station_tier(labels=False), ws=pull_requests())


def idea_link():
    return dict(facts=idea_facts(labels=False), ptop=station_tier(labels=False), ws=pull_requests(labels=False, prs=[p for p in SERV_PRS if p["n"] != 231]), dialog=link_dialog())


def idea_unlink():
    return dict(facts=idea_facts(labels=False), ptop=station_tier(labels=False), ws=pull_requests(labels=False), dialog=unlink_dialog())


def idea_arrived():
    return dict(facts=idea_facts(labels=False))


def idea_phone():
    return dict(facts=idea_facts(), ptop=station_tier(labels=False))
