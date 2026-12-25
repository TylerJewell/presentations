# Writes the mock fragments and screens.json for the Playwright spec, and, with
# --index, the manifest and the gallery from the PNGs the spec produced.
#   py -3 gen.py          fragments + screens.json
#   py -3 gen.py --index  manifest.json + index.html
import json, os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import midata as D
import mi_a as A
import mi_b as B

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
FRAG = os.path.join(HERE, "frag")

GROUPS = {1: "My Work (My IdeAItion)", 2: "Needs me", 3: "Opening an idea from My Work", 4: "Run lanes", 5: "Precedents", 6: "Cost and limits",
          7: "My defaults", 8: "Test a default", 9: "Systems on this machine", 10: "Code work", 11: "Status line", 12: "Ideas page of one system"}

TITLE_LABEL = ("My Work: a page for the whole machine, opened from My Work in the left nav, the second item, between Now and Services. "
               "It summarises every idea you own in every system, so My Work is the only item marked. It holds no page for one idea: an idea opens on its system's Ideas page.")
VIEW_LABEL = "View switch: the page's views sit in the title band. Each is a summary across ideas and systems."
IDEA_URL = "/ideas?open=011-loan-servicing-migration&station={}&demo=on"
LINK_LABEL = ("My Work: opens My Work, which covers every system on this machine. This page keeps to one system. "
              "My Work in the left nav, outlined, opens it from every page.")
BACK_LABEL = ("Back to My Work: shown when the idea was opened from My Work. It returns to the view, filters, scope and scroll position you left, "
              "and the System selector goes back to the system it showed before. The browser back arrow does the same.")


def mi(view, band=None, labels=False, **kw):
    p = dict(title="My Work", control=D.MI_VIEWS, active=D.MI_VIEWS.index(view), **kw)
    if band:
        p["band"] = band
    if labels:
        p["titleLabel"] = TITLE_LABEL
        p["controlLabel"] = VIEW_LABEL
    return p


def test_page():
    return dict(title="Test a default", control=[], active=0, band=D.pbtn("← Defaults", "ghost"))


def screens():
    S = []

    def add(name, screen, title, stories, what, fn, page=None, kind="page", url=None, **kw):
        n = len(S) + 1
        S.append(dict(id=f"mi-{n:02d}-{name}", screen=screen, title=title, story_ids=stories, what_it_shows=what, kind=kind, url=url, page=page, fn=fn, **kw))

    def idea(name, title, stories, what, fn, station="ship", back=False, screen=12, **kw):
        page = dict(back=back, bandLabel=BACK_LABEL if back else None, **kw.pop("page", {}))
        add(name, screen, title, stories, what, fn, page, kind="sysidea", url=IDEA_URL.format(station), **kw)

    sysband = D.sel("All systems", 170)
    add("my-ideaition", 1, "My Work", ["S1-01", "S1-04", "S1-05", "S2-04", "S5-01"],
        "The home: four counts with source and age, every idea the person owns on the machine grouped by state with station, tier, cost and run time against the limit, and the linked pull requests that wait on the person. A row opens the idea on its system's Ideas page.",
        A.home, mi("Ideas", A.home_band(), labels=True), markTop=True)
    add("my-ideaition-system-not-read", 1, "My Work: one system could not be read", ["S1-01", "S1-04"],
        "A system whose companion call failed is named as not read, and its ideas are missing from the counts and the table, not shown as none.",
        A.home_not_read, mi("Ideas", A.home_band(labels=False)))
    add("my-ideaition-empty", 1, "My Work: first run, no ideas yet", ["S1-01"],
        "The first-run state before the person owns any idea on the machine: a title, one sentence and two commands.", A.home_empty, mi("Ideas"))
    add("my-ideaition-phone", 1, "My Work on a phone (390 px)", ["S1-01", "S1-04"],
        "The home at 390 px: the counts two to a row and each idea as a block with the same facts as the table row.", A.home_phone, mi("Ideas"), phone=True)

    add("needs-me", 2, "Needs me", ["S1-01", "S1-02", "S1-03", "S1-04", "S1-05", "S2-03", "S2-05"],
        "Every kind of item in one list: waiting (a station end, every decision, a person-only step, a risk rule), stuck by a limit and by a threshold, at risk, informing, damaged and code items, each with its rule, threshold, source and the one action, which opens the idea at that step.",
        A.needs_me, mi("Needs me", sysband))
    add("needs-me-rule", 2, "Needs me: the rule behind a stop", ["S2-03", "S1-02", "S2-02"],
        "A waiting item's rule opened in the tray: the named risk rule, the tier in force and where it was set, and the two places to go: the idea, and Defaults.",
        A.needs_me_rule, mi("Needs me", sysband))
    add("needs-me-empty", 2, "Needs me: nothing needs you", ["S1-01"],
        "The empty state of Needs me, which says in words that nothing waits and how many ideas are running.", A.needs_me_empty, mi("Needs me"))
    add("needs-me-phone", 2, "Needs me on a phone (390 px)", ["S1-01", "S1-02", "S2-03"],
        "Needs me at 390 px: each item as a block with its kind, idea, reason, rule and threshold, source and action.", A.needs_me_phone, mi("Needs me"), phone=True)

    before = dict(system=A.BEFORE_SYSTEM)
    add("open-idea-1-row", 3, "Opening an idea, step 1: a row in My Work", ["S5-01", "S5-02"],
        "Needs me with the Stuck filter on, while the System selector shows Claims Intake. The marked row belongs to an idea in Loan Origination Assistant.",
        A.drill_row, mi("Needs me", sysband, systemLabel="System selector, before: Claims Intake is the selected system. My Work covers every system, so the selector does not limit this page.", **before))
    idea("open-idea-2-idea-page", "Opening an idea, step 2: the system's Ideas page with the idea open", ["S5-01", "S5-02", "S5-03"],
         "The Ideas page of Loan Origination Assistant with the idea open at the station that waits. The System selector has switched to that system, and the title band carries Back to My Work.",
         A.idea_arrived, station="implement", back=True, screen=3,
         page=dict(cut=3, systemLabel="System selector, after: it switched to Loan Origination Assistant, the idea's system, for every page of the console. The address carries the system and the idea: " + A.IDEA_ADDRESS))
    add("open-idea-3-back", 3, "Opening an idea, step 3: back in My Work as it was", ["S5-02"],
        "After Back to My Work or the browser back arrow: Needs me with the Stuck filter still on, the opened row marked, and the System selector back on Claims Intake.",
        A.drill_back, mi("Needs me", sysband, systemLabel="System selector, restored: back on Claims Intake, the system selected before the idea was opened. If you picked a system yourself while away, that choice is kept instead.", **before))
    add("open-idea-system-not-registered", 3, "Opening an idea: its system is no longer registered", ["S5-03"],
        "An address that names a system the console no longer lists: My Work opens with a notice naming the system and the idea, the System selector is unchanged, and the commands add the system again or open Systems.",
        A.drill_gone, mi("Ideas", A.home_band(labels=False)))

    add("run-lanes", 4, "Run lanes", ["S2-02", "S2-04", "S2-01"],
        "The open ideas in four columns, one for each autonomy tier, with where each tier was set and station overrides marked, then the named risk rules and the steps only a person can do with their stops. An idea opens on its system's Ideas page, where its tier is set.",
        A.run_lanes, mi("Run lanes", sysband))

    add("precedents", 5, "Precedents", ["S3-02", "S3-03", "S3-06", "S3-01"],
        "The precedent set: two precedents a run wrote that wait for review, then every precedent with kind, source idea, status and date, and Correct and Exclude on each row.", B.precedents, mi("Precedents"))
    add("precedent-correct", 5, "Precedents: correcting a precedent", ["S3-05", "S3-02"],
        "A fix that failed later, opened in the tray: the original wording and date kept beside the correction, and the status history with the Conform verdict that set each status.", B.precedent_correct, mi("Precedents"))
    add("precedents-empty", 5, "Precedents: first run, none yet", ["S3-01"],
        "The first-run state of Precedents: one sentence saying what creates a precedent.", B.precedents_empty, mi("Precedents"))

    add("cost", 6, "Cost and limits", ["S1-04", "S3-03", "S2-05"],
        "Spend against limits across ideas: the total with its source, the cost that has no price shown as not measured, and each idea against its limit. A row opens the idea, which holds its cost by station and model.", B.cost, mi("Cost", sysband))

    add("defaults", 7, "My defaults: tier 3, Stop at each station", ["S4-01", "S4-05", "S2-01"],
        "The autonomy slider at the starting tier, what each tier stops for with the stops each would have made in recorded runs, and the other defaults with applies-to counts, overrides and a trial.",
        B.defaults_3, mi("Defaults"))
    add("defaults-tier-1", 7, "My defaults: the slider at tier 1, Full autonomy", ["S2-01", "S4-01"],
        "The slider moved to Full autonomy: only person-only steps stop the agent, risk rules and station ends inform, and the change waits to be tested.", B.defaults_1, mi("Defaults"))
    add("defaults-tier-2", 7, "My defaults: the slider at tier 2, Stop for risk", ["S2-01", "S4-01"],
        "The slider moved to Stop for risk: named risk rules also stop the agent, station ends inform, and the change waits to be tested.", B.defaults_2, mi("Defaults"))
    add("defaults-tier-4", 7, "My defaults: the slider at tier 4, Every decision", ["S2-01", "S4-01"],
        "The slider moved to Every decision: every decision and question also stops the agent, and the change waits to be tested.", B.defaults_4, mi("Defaults"))

    add("test-default", 8, "Test a default: a spending limit replayed", ["S4-02", "S4-03", "S4-04"],
        "A lower spending limit replayed over recorded runs: runs replayed and changed, each changed run before and after with its outcome, the No model call qualifier, and Enforce, Keep as a trial and Discard.",
        B.test_limit, test_page())
    add("test-tier", 8, "Test a default: an autonomy tier replayed", ["S4-02", "S4-03", "S2-01"],
        "A move from tier 3 to tier 2 replayed over recorded runs: stops removed and added by rule, the runs that change with how long each removed stop waited, and the definition of No model call open as on hover.",
        B.test_tier, test_page())
    add("test-enforced", 8, "Test a default: enforced, with rollback", ["S4-04", "S4-05", "S4-01"],
        "After Enforce: the value in force and the prior value with Roll back, the default history, and the existing ideas that keep the value they started with.", B.test_enforced, test_page())

    add("systems", 9, "Systems on this machine", ["S1-01", "S1-04"],
        "Each system the console lists: path, project key, policy version and fetch age, record state, the person's ideas, open runs and last record event, with a stale policy and a damaged record.", B.systems, mi("Systems"))

    add("code-work", 10, "Code work", ["S1-05"],
        "Every pull request linked to one of the person's ideas across six repositories, with state, review state, idea, and found or linked by hand; one idea has four rows. A row opens its idea, where pull requests are linked and unlinked.",
        B.code_work, mi("Code work", D.s("robert-mcp", "6 min ago") + D.pbtn("robert-mcp status")))
    add("code-work-empty", 10, "Code work: no linked pull requests", ["S1-05"],
        "The empty state of Code work, which states the one rule that links a pull request to an idea.", B.code_work_empty, mi("Code work"))

    add("status-line", 11, "Status line in Claude Code", ["S1-06"],
        "The Claude Code status line drawn in a terminal below the console: the Needs me count, the urgent count, the linked pull requests that wait, and robert-mcp's own counts, with counts and names only.",
        B.status_line, mi("Needs me", sysband))

    add("system-ideas-link", 12, "Ideas page of one system: the link to My Work", ["S1-01"],
        "The existing Ideas page of one system, unchanged except for a link in its title band that opens My Work, and My Work in the left nav, which opens My Work.",
        None, dict(back=False, bandLabel=LINK_LABEL), kind="sysideas", url="/ideas?demo=on", markTop=True)
    idea("idea-autonomy", "An open idea: its autonomy tier, and a station with its own tier", ["S2-01", "S2-06"],
         "The existing page of an open idea with two additions: an Autonomy fact with the four tiers, set on this idea, in place of Decisions and After each station; and, in the chosen station's panel, the tier in force at Ship, an override.",
         A.idea_autonomy)
    idea("idea-station-tier", "An open idea: setting the tier for one station", ["S2-06"],
         "The Set tier command open in the Ship station's panel, with the four tiers, the idea's tier and the tier in force marked.", A.idea_station_tier)
    idea("idea-stops-and-reads", "An open idea: the stops at a station and what its run read", ["S2-03", "S3-01", "S3-04"],
         "The Implement station's panel with two additions below the station's own content: each stop or informing item at the station with the rule behind it, and the precedents run 14 read from the person's other ideas, with the exclude commands.",
         A.idea_stops_reads, station="implement", page=dict(cut=3))
    idea("idea-pull-requests", "An open idea: its linked pull requests", ["S1-05", "S1-07"],
         "The open idea with a Pull requests fact and, at its foot, four pull requests in four repositories: open, merged and draft, three found by the id in their description and one linked by hand, with the id text, Unlink on each row and the unlinked list.",
         A.idea_prs)
    idea("idea-link-pr", "An open idea: link a pull request", ["S1-07"],
         "The Link a pull request dialog: an address, what the console read about it, and that the link is written to ~/.akka/ only.", A.idea_link)
    idea("idea-unlink-pr", "An open idea: unlink a pull request", ["S1-07"],
         "The Unlink confirmation for a found pull request, stating that it will not be found again.", A.idea_unlink)
    idea("idea-phone", "An open idea on a phone (390 px)", ["S5-02", "S2-01", "S2-06"],
         "The open idea at 390 px, opened from My Work: Back to My Work in the title band, the Autonomy fact, and the tier at the chosen station.", A.idea_phone, back=True, phone=True)
    return S


PARTS = (("frag", ".html"), ("tray", ".tray.html"), ("term", ".term.html"), ("dialog", ".dialog.html"),
         ("facts", ".facts.html"), ("ptop", ".ptop.html"), ("pend", ".pend.html"), ("ws", ".ws.html"))


def build():
    os.makedirs(FRAG, exist_ok=True)
    for f in os.listdir(FRAG):
        os.remove(os.path.join(FRAG, f))
    out = []
    for s in screens():
        fn = s.pop("fn")
        if fn is not None:
            res = fn()
            if not isinstance(res, dict):
                res = dict(frag=res)
            for part, ext in PARTS:
                if part in res:
                    open(os.path.join(FRAG, s["id"] + ext), "w", encoding="utf8").write(res[part])
        out.append(s)
    json.dump(out, open(os.path.join(HERE, "screens.json"), "w", encoding="utf8"), indent=1)
    print(len(out), "screens")


def index():
    screens_ = json.load(open(os.path.join(HERE, "screens.json"), encoding="utf8"))
    manifest = [dict(id=s["id"], screen=GROUPS[s["screen"]], title=s["title"], story_ids=s["story_ids"], what_it_shows=s["what_it_shows"], width=390 if s.get("phone") else 1440,
                     labelled_png=f"{s['id']}.png", clean_png=f"{s['id']}-clean.png", html=f"{s['id']}.html", clean_html=f"{s['id']}-clean.html") for s in screens_]
    json.dump(manifest, open(os.path.join(OUT, "manifest.json"), "w", encoding="utf8"), indent=1)
    E = html.escape
    body = []
    for n, name in GROUPS.items():
        items = [m for m in manifest if m["screen"] == name]
        cards = "".join(
            f'<article><a href="{E(m["labelled_png"])}"><img src="{E(m["clean_png"])}" alt="{E(m["title"])}" loading="lazy"></a>'
            f'<h3>{E(m["id"].split("-")[1])} · {E(m["title"])}</h3><p>{E(m["what_it_shows"])}</p>'
            f'<p class="links"><a href="{E(m["labelled_png"])}">Labelled</a> · <a href="{E(m["clean_png"])}">Clean</a> · '
            f'<a href="{E(m["html"])}">Labelled HTML</a> · <a href="{E(m["clean_html"])}">Clean HTML</a></p>'
            f'<p class="st">Stories: {E(", ".join(m["story_ids"]))}</p></article>' for m in items)
        body.append(f'<section><h2>{n}. {E(name)} <span>{len(items)} {"mock" if len(items) == 1 else "mocks"}</span></h2><div class="grid">{cards}</div></section>')
    doc = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>My Work: mocks</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:light;--fg:#1d1d22;--mu:#6b6b76;--rule:#e4e4ea;--bg:#f6f6f8}}
*{{box-sizing:border-box}}
body{{margin:0;font:15px/1.5 "Instrument Sans",system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--fg);background:var(--bg)}}
main{{max-width:1280px;margin:0 auto;padding:28px 20px 60px}}
h1{{font-size:26px;font-weight:600;margin:0 0 8px}}
h2{{font-size:19px;font-weight:600;margin:30px 0 14px;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}}
h2 span{{font-size:13px;color:var(--mu);font-weight:400}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:18px}}
article{{background:#fff;border-radius:12px;box-shadow:inset 0 0 0 1px var(--rule);overflow:hidden;display:flex;flex-direction:column;min-width:0}}
article img{{display:block;width:100%;height:210px;object-fit:cover;object-position:top left;border-bottom:1px solid var(--rule)}}
article h3{{font-size:15px;font-weight:600;margin:12px 14px 4px;overflow-wrap:anywhere}}
article p{{margin:0 14px 8px;font-size:14px;overflow-wrap:anywhere}}
article .links{{font-size:13px}}
article .st{{color:var(--mu);font-size:12px;margin-bottom:14px}}
a{{color:#0e7490}}
@media (max-width:520px){{main{{padding:20px 14px 40px}}h1{{font-size:22px}}.grid{{grid-template-columns:minmax(0,1fr)}}}}
</style></head><body><main>
<h1>My Work (My IdeAItion): mocks</h1>
{"".join(body)}
</main></body></html>"""
    open(os.path.join(OUT, "index.html"), "w", encoding="utf8").write(doc)
    print(len(manifest), "in manifest")


if __name__ == "__main__":
    index() if "--index" in sys.argv else build()
