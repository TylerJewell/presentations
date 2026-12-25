# One set of systems, ideas, pull requests, Needs me items and precedents for
# every My Work mock, and the small drawing helpers the screens share.
from mxlib import E, L, chip, qual, icon, grid, cmd

STATIONS = ["Discover", "Specify", "Clarify", "Plan", "Tasks", "Implement", "Review", "Conform", "Ship"]
TIERS = {1: "Full autonomy", 2: "Stop for risk", 3: "Stop at each station", 4: "Every decision"}

SYSTEMS = {
    "loan": dict(name="Loan Origination Assistant", key="loan-origination", path="~/projects/loan-origination"),
    "claims": dict(name="Claims Intake", key="claims-intake", path="~/projects/claims-intake"),
    "fraud": dict(name="Fraud Screening", key="fraud-screening", path="~/projects/fraud-screening"),
    "notices": dict(name="Customer Notices", key="customer-notices", path="~/projects/customer-notices"),
}

# state: needs, running, others, shipped. word: the status chip the row shows.
IDEAS = [
    dict(k="uw", id="025-underwriting-queue-order", sys="loan", title="Underwriting queue ordered by deadline", st=9, now="Service to confirm", tier=3, frm="defaults", cost=239.65, limit=300, run="No limit", state="needs", word="Needs you"),
    dict(k="broker", id="020-broker-submissions", sys="loan", title="Brokers submit applications for their customers", st=3, now="3 questions", tier=4, frm="idea", cost=18.40, limit=100, run="No limit", state="needs", word="Needs you"),
    dict(k="explain", id="022-explain-decision", sys="loan", title="Explain a decision to the applicant in a conversation", st=1, now="understanding.md to confirm", tier=3, frm="defaults", cost=4.12, limit=50, run="No limit", state="needs", word="Needs you"),
    dict(k="sanctions", id="010-sanctions-list-refresh", sys="fraud", title="Sanctions list refresh", st=5, now="A credential to provide", tier=1, frm="idea", cost=9.85, limit=50, run="20 min of 1 h", state="needs", word="Needs you"),
    dict(k="servicing", id="011-loan-servicing-migration", sys="loan", title="Move loan servicing off the legacy core", st=6, now="Run past its run-time limit", tier=2, frm="idea", cost=2826.03, limit=4000, run="5 h 10 min of 5 h", over=True, state="needs", word="Stuck", stn="Ship at Every decision"),
    dict(k="dup", id="006-duplicate-claim-detection", sys="claims", title="Duplicate claim detection", st=4, now="No record event for 26 h", tier=3, frm="defaults", cost=33.20, limit=100, run="No limit", state="needs", word="Stuck"),
    dict(k="photo", id="004-photo-evidence-triage", sys="claims", title="Photo evidence triage", st=6, now="T38, 38 of 61 tasks", tier=1, frm="idea", cost=42.10, limit=50, run="1 h 5 min of 2 h", state="needs", word="At risk"),
    dict(k="templates", id="002-notice-template-versions", sys="notices", title="Notice template versions", st=5, now="Record cannot be read", tier=3, frm="defaults", cost=None, limit=100, run="Not measured", state="needs", word="Damaged"),
    dict(k="hardship", id="023-hardship-payment-plans", sys="loan", title="Payment plans for borrowers in hardship", st=6, now="T141, 137 of 320 tasks", tier=3, frm="defaults", cost=128.55, limit=250, run="30 min of 2 h", state="running", word="Running", stn="Implement at Full autonomy"),
    dict(k="adjuster", id="007-adjuster-handoff-notes", sys="claims", title="Adjuster handoff notes", st=5, now="Writing tasks", tier=3, frm="defaults", cost=12.40, limit=100, run="12 min of 1 h", state="running", word="Running"),
    dict(k="chargeback", id="008-chargeback-evidence-packets", sys="fraud", title="Chargeback evidence packets", st=7, now="Review, visit 2 of 3", tier=2, frm="idea", cost=64.30, limit=200, run="40 min of 2 h", state="running", word="Running"),
    dict(k="income", id="019-income-verification", sys="loan", title="Verify income from the applicant's bank account", st=4, now="1 question with credit risk", tier=3, frm="defaults", cost=41.06, limit=100, run="No limit", state="others", word="With credit risk"),
    dict(k="alerts", id="016-rate-change-alerts", sys="loan", title="Rate change alerts for borrowers", st=9, now="Looking in production, 47 min", tier=3, frm="defaults", cost=239.65, limit=300, run="No limit", state="shipped", word="Handed over"),
    dict(k="status", id="003-claim-status-page", sys="claims", title="Claim status page", st=9, now="Handed over 2 Dec", tier=3, frm="defaults", cost=88.20, limit=150, run="No limit", state="shipped", word="Handed over"),
    dict(k="outage", id="001-outage-notices", sys="notices", title="Outage notices", st=9, now="Handed over 18 Nov", tier=3, frm="defaults", cost=27.90, limit=50, run="No limit", state="shipped", word="Handed over"),
]
IDEA = {i["k"]: i for i in IDEAS}
GROUPS = [("needs", "Needs me"), ("running", "Running"), ("others", "With others"), ("shipped", "Shipped")]

# Linked pull requests. how: found (the description names the idea's id) or hand.
PRS = [
    dict(idea="servicing", repo="example-bank/loan-origination", n=412, title="Servicing: move payment posting to the new service", state="Open", review="Changes requested", how="found", on="3 Dec", upd="3 h ago", mine=True, waits=True),
    dict(idea="servicing", repo="example-bank/servicing-gateway", n=88, title="Route payment posting by caller share", state="Merged", review="Approved", how="found", on="28 Nov", upd="6 d ago", mine=True),
    dict(idea="servicing", repo="example-bank/platform-config", n=231, title="Change capture endpoint for servicing", state="Draft", review=None, how="hand", on="9 Dec", upd="1 d ago", mine=True),
    dict(idea="servicing", repo="example-bank/legacy-core-adapters", n=19, title="Read-only adapter for payoff quotes", state="Open", review="Approved", how="found", on="5 Dec", upd="2 d ago", mine=True),
    dict(idea="uw", repo="example-bank/loan-origination", n=421, title="Order the underwriting queue by deadline", state="Open", review="Approved", how="found", on="10 Dec", upd="5 h ago", mine=True),
    dict(idea="income", repo="example-bank/loan-origination", n=419, title="Income verification: bank account link", state="Open", review="Review requested", how="found", on="8 Dec", upd="1 d ago", mine=True),
    dict(idea="alerts", repo="example-bank/loan-origination", n=371, title="Rate change alerts for borrowers", state="Merged", review="Approved", how="found", on="12 Nov", upd="24 d ago", mine=True),
    dict(idea="photo", repo="example-bank/claims-intake", n=57, title="Photo triage: store evidence by claim", state="Open", review="Review requested", how="found", on="11 Dec", upd="5 h ago", mine=False, waits=True, asked=True),
    dict(idea="status", repo="example-bank/claims-intake", n=41, title="Claim status page", state="Merged", review="Approved", how="found", on="27 Nov", upd="10 d ago", mine=True),
    dict(idea="status", repo="example-bank/claims-web", n=19, title="Status page: link from the claims portal", state="Merged", review="Approved", how="hand", on="1 Dec", upd="10 d ago", mine=True),
    dict(idea="outage", repo="example-bank/customer-notices", n=12, title="Outage notices", state="Merged", review="Approved", how="found", on="14 Nov", upd="24 d ago", mine=True),
]

# Needs me items, in list order: urgent first, then the oldest first.
ITEMS = [
    dict(kind="Waiting", idea="explain", what="Review the end of Discover: understanding.md", rule="End of a station", detail="Tier 3, Stop at each station · My defaults", age="4 h", src="run gate", srcage="1 min ago", act="Review", urgent=True),
    dict(kind="Waiting", idea="broker", what="Answer 3 questions from the agent", rule="Every decision", detail="Tier 4, Every decision · set on this idea", age="2 h", src="run questions", srcage="1 min ago", act="Answer", urgent=True),
    dict(kind="Waiting", idea="sanctions", what="Provide the credential for the sanctions list feed", rule="Only a person can do this: a credential", detail="Stops at every tier · this idea is at tier 1", age="50 min", src="run gate", srcage="1 min ago", act="Provide", urgent=True),
    dict(kind="Waiting", idea="uw", what="Approve shipping to production", rule="Risk rule: shipping", detail="Tier 3, Stop at each station · My defaults", age="35 min", src="run gate", srcage="1 min ago", act="Approve", urgent=True),
    dict(kind="Stuck", idea="servicing", what="The run stopped at its run-time limit", rule="Run past its run-time limit", detail="5 h 10 min · limit 5 h a run, set on this idea", age="10 min", src="run store", srcage="1 min ago", act="Raise limit", urgent=True),
    dict(kind="Damaged", idea="templates", what="Run 3's record cannot be read", rule="Damaged record", detail="runs/003/run.json does not parse", age="1 d", src="idea record", srcage="4 min ago", act="Mark for repair"),
    dict(kind="Code", idea="photo", what="Review requested from you on claims-intake #57", rule="A linked pull request waits on you", detail="Found: its description names this idea", age="5 h", src="robert-mcp", srcage="6 min ago", act="Open ↗"),
    dict(kind="Code", idea="servicing", what="Changes requested on loan-origination #412", rule="A linked pull request waits on you", detail="Found: its description names this idea", age="3 h", src="robert-mcp", srcage="6 min ago", act="Open ↗"),
    dict(kind="Stuck", idea="dup", what="No event in the record", rule="No record event for 24 h", detail="26 h · threshold 24 h, My defaults", age="2 h", src="idea record", srcage="4 min ago", act="Open run"),
    dict(kind="Informing", idea="photo", what="One step spent $6.20. The agent did not stop.", rule="Risk rule: spend past $5.00 in one step", detail="Tier 1, Full autonomy, informs · set on this idea", age="1 h", src="run record · gateway", srcage="2 min ago", act="Open"),
    dict(kind="At risk", idea="photo", what="Cost is near the spending limit. The agent is still running.", rule="Cost at 80% of the spending limit", detail="84% · $42.10 of $50.00 · threshold from My defaults", age="25 min", src="run record · gateway", srcage="2 min ago", act="Raise limit"),
]
N_ITEMS = len(ITEMS)
N_URGENT = sum(1 for i in ITEMS if i.get("urgent"))
N_RUNNING = sum(1 for i in IDEAS if i["state"] == "running") + 1  # Photo evidence triage runs while its items inform
N_CODE = sum(1 for p in PRS if p.get("waits"))
TOTAL_COST = sum(i["cost"] for i in IDEAS if i["cost"])

MI_VIEWS = ["Ideas", "Needs me", "Run lanes", "Precedents", "Cost", "Defaults", "Systems", "Code work"]
IDEA_TABS = ["Stations", "Runs", "Autonomy", "Agent reads", "Cost", "Code"]


def money(v):
    return f"${v:,.2f}"


def sysname(k):
    return SYSTEMS[k]["name"]


def s(source, age):
    """A figure's source and age, as 'source · age'."""
    return f'<span class="src"><b>{source}</b> · {age}</span>'


def nm():
    return chip("Not measured", sm=True)


def segs(st, state):
    cur = "d" if state == "shipped" else ("r" if state == "running" else "n")
    return '<span class="mx-segs">' + "".join(f'<i class="{"d" if n < st else (cur if n == st else "")}"></i>' for n in range(1, 10)) + "</span>"


def station(i):
    return f'<span class="mx-st"><span class="t"><b>{STATIONS[i["st"] - 1]}</b><span>{i["st"]} of 9</span></span>{segs(i["st"], i["state"])}</span>'


def meter(v, limit):
    if v is None:
        return nm()
    pct = min(100, v / limit * 100)
    return f'<span class="mx-meter"><span class="v"><b>{money(v)}</b><span> of {money(limit)}</span></span><span class="b"><i style="width:{pct:.1f}%"></i></span></span>'


def runmeter(i):
    r = i["run"]
    if r == "Not measured":
        return nm()
    if " of " not in r:
        return f'<span class="muted">{r}</span>'
    a, b = r.split(" of ")
    over = i.get("over")
    return f'<span class="mx-meter{" over" if over else ""}" style="min-width:104px"><span class="v"><b>{a}</b><span> of {b}</span></span><span class="b"><i style="width:{100 if over else 45}%"></i></span></span>'


def pips(t):
    return '<span class="mx-pips">' + "".join(f'<i class="{"on" if n <= t else ""}"></i>' for n in range(1, 5)) + "</span>"


def tier(t, frm=None, stn=None):
    q = (" " + qual("Set on idea")) if frm == "idea" else ""
    q += (" " + qual("1 station")) if stn else ""
    return f'<span class="mx-tier">{pips(t)}{TIERS[t]}</span>{q}'


def b2(text, pri=False, disabled=False, extra=""):
    return f'<button type="button" class="mx-btn2{" pri" if pri else ""}"{" disabled" if disabled else ""}{extra}>{text}</button>'


def sel(text, width=None):
    w = f' style="min-width:{width}px"' if width else ""
    return f'<span class="mx-select"{w}>{text}{icon("down", 12)}</span>'


def cards(items):
    """At most four cards. items: (label, value, detail html, pink label or None)."""
    out = []
    for lab, val, det, pink in items:
        out.append(f'<div class="mx-card"{L(pink) if pink else ""}><span class="l">{lab}</span><span class="v">{val}</span><span class="d">{det}</span></div>')
    return f'<div class="mx-c4">{"".join(out)}</div>'


def empty(title, sentence, buttons, label):
    return (f'<div class="mx"><div class="mx-empty"{L(label)}><h3>{title}</h3><p class="muted">{sentence}</p>'
            f'<div class="row">{buttons}</div></div></div>')


def pbtn(text, kind="outline", extra=""):
    return f'<button type="button" class="button button--sm button--{kind}"{extra}>{text}</button>'


def seg2(items, active, label=None):
    b = "".join(f'<span class="{"on" if n == active else ""}">{t}</span>' for n, t in enumerate(items))
    return f'<div class="mx-seg"{L(label) if label else ""}>{b}</div>'


def nw(t):
    return f'<span class="nw">{t}</span>'


def chev(open_=False):
    return icon("down" if open_ else "right", 12)


def pr_ref(p):
    return f'<span class="mono nw">{p["repo"]} #{p["n"]}</span>'


def how(p):
    return qual("Found") if p["how"] == "found" else qual("Linked by hand")
