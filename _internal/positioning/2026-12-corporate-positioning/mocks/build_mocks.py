"""Build the five product page mocks for the 2026-12 positioning.

Sections kept from today's pages are read from website/product-pages by section id. New sections take their
words from the slides of "Your roadmap, accelerated" (commit 3468aee) and their pictures from img/deck, which
deck_pictures.py renders from the deck. Every text block carries data-src for the review layer.

Run from this folder: py -3 build_mocks.py
"""
import pathlib, re

HERE = pathlib.Path(__file__).resolve().parent
SRC = HERE.parents[3] / "website" / "product-pages"


def sections(page):
    """Map section id (or 'title' for the first full-screen section) to its HTML, comment line included."""
    html = (SRC / f"{page}.html").read_text(encoding="utf-8")
    out = {}
    for m in re.finditer(r"(<!-- [^>]*-->\s*)?<section([^>]*)>.*?</section>", html, re.S):
        attrs = m.group(2)
        sid = re.search(r'id="([^"]+)"', attrs)
        key = sid.group(1) if sid else ("title" if "title" not in out else f"anon{len(out)}")
        out[key] = m.group(0)
    return out


def head(title, page):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=optional" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
</head>
<body data-page="{page}">
<main>
"""


TAIL = """
</main>
<script src="assets/site.js"></script>
</body>
</html>
"""


def acc(text):
    """Headline with its second half in the accent: 'first | accent'."""
    a, _, b = text.partition("|")
    return f'{a.strip()} <span class="accent">{b.strip()}</span>' if b else a.strip()


def h2(text, ref, src="deck", cls="h2 wide"):
    return f'<h2 class="{cls} rv d1" data-src="{src}" data-ref="{ref}">{acc(text)}</h2>'


def sub(text, ref, src="deck"):
    return f'<p class="sub rv d2" data-src="{src}" data-ref="{ref}">{text}</p>'


def pic(name, alt, ref):
    return (f'<figure class="deckpic rv" data-src="new" data-ref="{ref} · picture from the deck">'
            f'<img src="img/deck/{name}.webp" alt="{alt}" loading="lazy"></figure>')


def section(sid, comment, *parts, cls="slide"):
    body = "\n    ".join(p for p in parts if p)
    return f"""
<!-- {comment} -->
<section class="{cls}" id="{sid}">
  <div class="inner">
    {body}
  </div>
</section>
"""


def install(src="live"):
    return (f'<button class="ia chip" type="button" data-copy="install Akka from akka.ai" data-src="{src}" '
            'data-ref="install line"><span class="lead-in">In your AI harness:</span> <span>install Akka from akka.ai</span>'
            '<span class="cp">Copy</span></button>')


# ---------- shared content, all from the slides ----------

# slide 3 and slide 14 rows: group, challenge, what slows it, answered by, answer
ROWS = [
    ("People", "Scarce experts", "Only a few people know how each core system works.", "Akka Specify", "Discovery captures how each system works."),
    ("People", "Limited capacity", "IT staffs a few projects a year, so most ideas are backlogged.", "Akka Specify", "Every idea gets its own software factory."),
    ("Process", "Policy reviews", "Risk, identity, security, architecture and privacy reviews slow rollout.", "Akka Specify", "Every system is built to your policies."),
    ("Process", "Integration", "Access to existing systems and data is granted slowly.", "Akka Specify", "Akka duplicates integration dependencies so that testing starts early."),
    ("Process", "Production readiness", "Parity, conformance, migration planning, and HA/DR testing lengthen rollouts.", "Akka platform", "Parity, a migration plan and HA/DR come built in."),
    ("Culture", "Oversight of AI", "Every AI decision must be observed, understood and controlled.", "Akka Verify", "Apply any control to any AI system."),
    ("Technology", "Where it runs", "Residency and sovereignty rules limit where a system can run.", "Akka infrastructure", "Run on any hyperscaler or Kubernetes, sovereign or air-gapped."),
    ("Technology", "Token cost", "Token spend must be visible and managed against budgets.", "Akka Optimize", "Token spend is visible, and it comes down."),
]
ROW = {r[1]: r for r in ROWS}


def challenge_table():
    trs = []
    prev = None
    for g, k, slows, _, _ in ROWS:
        trs.append(f'<tr><td class="grp">{g if g != prev else ""}</td><td class="k">{k}</td><td class="def">{slows}</td></tr>')
        prev = g
    return f'<table class="thin answers rv d2" data-src="deck" data-ref="slide 3 rows">{"".join(trs)}</table>'


def answers_table(links):
    trs = []
    prev = None
    for g, k, _, by, ans in ROWS:
        href = links.get(k, "#")
        trs.append(f'<tr class="row-link"><td class="grp">{g if g != prev else ""}</td><td class="k">{k}</td>'
                   f'<td class="by">{by}</td><td class="def">{ans}</td><td class="go"><a href="{href}" aria-label="{k}">→</a></td></tr>')
        prev = g
    return f'<table class="thin answers rv d2" data-src="deck" data-ref="slide 14 rows">{"".join(trs)}</table>'


def hero_rows(items):
    """The challenges a solution page answers, each with its slide 14 answer and a link to the section."""
    trs = "".join(
        f'<tr class="row-link"><td class="k">{k}</td><td class="def">{ROW[k][4]}</td><td class="go"><a href="#{sid}" aria-label="{k}">→</a></td></tr>'
        for k, sid in items)
    return f'<table class="thin answers hero-rows rv d3" data-src="deck" data-ref="slide 3 row names, slide 14 answers">{trs}</table>'


SOLUTIONS = [
    ("sdk", "Akka SDK", "Agents, workflows, entities, views, consumers, timed actions and endpoints."),
    ("specify", "Akka Specify", "Builds production systems with AI."),
    ("verify", "Akka Verify", "Applies any control to any AI system."),
    ("optimize", "Akka Optimize", "Oversees and lowers token spend."),
]


def platform_section(skip):
    trs = "".join(
        f'<tr class="row-link"><td class="k">{name}</td><td class="def">{line}</td><td class="go"><a href="{p}.html" aria-label="{name}">→</a></td></tr>'
        for p, name, line in SOLUTIONS if p != skip)
    trs += '<tr><td class="k">Akka runtime</td><td class="def">Durable at 5M+ transactions a second.</td><td class="go"></td></tr>'
    return f"""
<!-- The rest of the platform -->
<section class="slide short" id="platform">
  <div class="inner split even">
    <div class="copy">
      <h2 class="h2 rv d1" data-src="live" data-ref="shared section headline">An <span class="accent">integrated platform.</span></h2>
      <p class="sub rv d2" data-src="deck" data-ref="slide 4 · the layer the four solutions share">One definition of AI. One record of evidence. One governance model.</p>
    </div>
    <table class="thin rv d2" data-src="deck" data-ref="slide 4 · solution cards and the runtime band">{trs}</table>
  </div>
</section>
"""


def close_section(extra=""):
    return f"""
<!-- Close: slide 18 -->
<section class="slide center" id="close">
  <div class="inner">
    <h2 class="h2 rv d1" style="max-width:22ch;margin-left:auto;margin-right:auto" data-src="deck" data-ref="slide 18 · one offer on every page (decision 7)">We can help you modernize <span class="accent">any legacy system in under a week.</span></h2>
    <div class="ctas rv d2">
      {install()}
      <a class="textlink" href="https://akka.io/contact-us" data-src="live" data-ref="overview · #contact">Talk to Akka →</a>
    </div>
    {extra}
  </div>
</section>
"""


TILES = [
    ("Film", "Akka ROI", "https://akka.io/roi"),
    ("Film", "Modernizing with Akka Specify", "https://akka.io/modernize"),
    ("Blog", "We ported 65 OSS projects with AI", "https://akka.io/blog/we-ported-65-oss-projects"),
    ("Blog", "15 techniques to lower the cost of AI", "#"),
    ("Blog", "14 human-in-the-loop patterns for AI agents", "#"),
    ("Guides", "What it takes to run agents in production", "#"),
    ("Video", "Go slow to go fast", "#"),
    ("Video", "Fast, cheap agent decisions", "#"),
]


def research_tiles():
    a = "".join(f'<a href="{u}"><em>{k}</em>{t}</a>' for k, t, u in TILES)
    return (f'<p class="sub rv d2" style="margin:72px auto 0;text-align:center" data-src="deck" data-ref="slide 18 · tile heading">Our research, on akka.io</p>'
            f'<div class="tiles rv d3" data-src="deck" data-ref="slide 18 tiles · five URLs to confirm">{a}</div>')


def drop_div(html, start_marker):
    """Remove the div that opens at start_marker, with everything nested in it."""
    i = html.find(start_marker)
    if i < 0:
        return html
    depth, j = 0, i
    for m in re.finditer(r"<div[\s>]|</div>", html[i:]):
        depth += 1 if m.group(0) != "</div>" else -1
        if depth == 0:
            j = i + m.end()
            break
    return html[:i].rstrip() + html[j:]


def write(name, title, parts):
    (HERE / f"{name}.html").write_text(head(title, name) + "".join(parts) + TAIL, encoding="utf-8")
    print(name, sum(len(p) for p in parts))


# ---------- Overview ----------

ov = sections("overview")
reliability = re.search(r'<div class="appframe.*?</div>', ov["architecture"], re.S).group(0)

write("overview", "Akka — Your roadmap, accelerated", [
    f"""
<!-- 1 · Title: slide 1, with the home line under it -->
<section class="slide center full">
  <div class="inner">
    <div class="eyebrow c rv" data-src="live" data-ref="overview · title">Akka</div>
    <h1 class="display rv d1" style="font-size:clamp(56px,9vw,128px)" data-src="deck" data-ref="slide 1 · the public promise (decision 1)">Your roadmap, <span class="accent">accelerated.</span></h1>
    <p class="tag rv d2" style="margin-left:auto;margin-right:auto" data-src="deck" data-ref="slide 4 headline · the home line, unchanged">We provide a platform for scaling AI, efficiently.</p>
    <div class="ctas rv d3">{install()}</div>
  </div>
  <div class="scrollhint">Scroll</div>
</section>
""",
    section("collapse", "2 · Time to production: slide 2",
            h2("AI (with Akka) is accelerating | time to production.", "slide 2"),
            pic("collapse", "Ten customer projects from 2018 to 2026, from two years to twelve hours", "slide 2 · CCS Medical shown as a major healthcare provider")),
    section("challenges", "3 · What slows every rollout: slide 3",
            h2("People, process, culture and technology | slow every rollout.", "slide 3"),
            challenge_table()),
    section("platform-stack", "4 · The platform: slide 4",
            h2("An | integrated platform.", "shared section headline", src="live", cls="h2"),
            sub("One definition of AI. One record of evidence. One governance model.", "slide 4 · the shared layer"),
            pic("platform", "The Akka platform inside your environment: four solutions over a shared layer and the Akka runtime", "slide 4")),
    section("specify", "5 · Akka Specify: slide 5",
            h2("Akka Specify builds | production systems with AI.", "slide 5"),
            pic("factory", "An idea and an existing system move through nine stations to a production system", "slide 5"),
            '<p class="rv" style="margin-top:28px"><a class="textlink" href="specify.html" data-src="live" data-ref="solution name">Akka Specify →</a></p>'),
    section("less", "6 · AI writes less: slide 8",
            h2("AI writes less, | and reviewers review less.", "slide 8"),
            pic("less", "AI writes business logic from Akka components; the runtime provides the rest", "slide 8")),
    section("runtime", "7 · The runtime: slide 10, and the live reliability tester",
            h2("Every system Akka builds is durable, | resilient and kept current.", "slide 10"),
            pic("runtime", "Two regions on two clouds with the active-active option, and the runtime's properties", "slide 10"),
            reliability.replace('class="appframe rv"', 'class="appframe rv" style="margin-top:56px"')),
    section("verify", "8 · Akka Verify: slide 11",
            h2("Apply any control | to any AI system.", "slide 11 · approved 2026-10-26"),
            sub("AI reaches production only when every decision it makes can be observed, understood and controlled.", "slide 11 subtitle"),
            pic("verify", "Your controls reach every AI system through Akka Verify", "slide 11"),
            '<p class="rv" style="margin-top:28px"><a class="textlink" href="verify.html" data-src="live" data-ref="solution name">Akka Verify →</a></p>'),
    section("spend", "9 · Akka Optimize: slides 12 and 13",
            h2("Akka Optimize shows what every idea | and every system costs.", "slide 12"),
            sub("Akka Optimize then lowers the token spend. It removes avoidable cost and moves routine work to small models.", "slide 13 headline and subtitle"),
            pic("spend", "Ideas and systems with their tokens and cost to date, and cost by station", "slide 12 · sample figures"),
            '<p class="rv" style="margin-top:28px"><a class="textlink" href="optimize.html" data-src="live" data-ref="solution name">Akka Optimize →</a></p>'),
    section("answered", "10 · Every challenge answered: slide 14",
            h2("Akka removes what slows | every rollout.", "slide 14"),
            answers_table({"Scarce experts": "specify.html#phases", "Limited capacity": "specify.html#factory",
                           "Policy reviews": "specify.html#factory", "Integration": "specify.html#integrate",
                           "Production readiness": "specify.html#correctness", "Oversight of AI": "verify.html",
                           "Where it runs": "sdk.html#environment", "Token cost": "optimize.html"})),
    section("economics", "11 · The economics: slide 15",
            h2("Rebuilding costs | less than patching.", "slide 15"),
            pic("exposure", "Keeping a legacy system against rebuilding it", "slide 15")),
    section("ideas", "12 · Every idea: slides 16 and 17",
            h2("Anyone, anywhere can start an idea. | Every idea gets its own software factory.", "slide 17"),
            sub("Your limits become the ideas you capture and your token budget. Every idea gets its own factory, and each factory gets faster and cheaper every year.", "slide 16 headline and subtitle"),
            pic("ideation", "A plain of ideas, each with its own factory, on the Akka runtime", "slide 17")),
    close_section(research_tiles()),
])


# ---------- Akka Specify ----------

sp = sections("specify")
test_body = re.search(r'(<div class="band-tabs three.*)</div>\s*</section>', sp["test"], re.S).group(1)
test_body = drop_div(test_body, '<div class="tv rv"')  # its diagram ends at "Release candidate", which slide 9 replaces

PHASES = [
    ("phases-1", "Research · Probes", "Research looks for inspiration. Probes study existing systems."),
    ("phases-2", "Your style guide", "Mocks follow your style and experience guidelines."),
    ("phases-3", "Token allowance", "Tasks run in parallel, each on the cheapest suitable model."),
    ("phases-4", "Migration plan", "An optional migration plan details how traffic and data move from an old system to a new one."),
]
phase_tabs = ('<div class="band-tabs exp-tabs rv d2" role="tablist" data-tabs="phase-stage" data-autoplay data-src="deck" data-ref="slide 6 · panel labels and captions">'
              + "".join(f'<button role="tab" aria-selected="{"true" if i == 0 else "false"}"><span class="n">{n}</span><span class="p">{c}</span></button>' for i, (_, n, c) in enumerate(PHASES))
              + '</div><div class="band-stage" id="phase-stage">'
              + "".join(f'<figure{" class=\"on\"" if i == 0 else ""}><img src="img/deck/{f}.webp" alt="{c}" style="display:block;width:100%;height:auto"></figure>' for i, (f, _, c) in enumerate(PHASES))
              + '</div>'
              + '<p class="sub rv d2" style="margin-top:28px" data-src="deck" data-ref="slide 6 · Ready to ship">Exit conditions ensure conformance to risk, security, architecture, privacy, and functional requirements.</p>')

write("specify", "Akka Specify — A software factory for every idea", [
    f"""
<!-- 1 · Title -->
<section class="slide center full">
  <div class="inner">
    <div class="eyebrow c rv" data-src="live" data-ref="specify · title">Akka Specify</div>
    <h1 class="rv d1" style="font-size:clamp(46px,6.4vw,92px);max-width:16ch;margin:0 auto" data-src="live" data-ref="specify · title, approved 2026-11-15">A software factory <span class="accent">for every idea.</span></h1>
    <p class="sub rv d2" style="max-width:52ch;margin:30px auto 0;text-align:center" data-src="dec" data-ref="decision 5 · definition reworded to slide 5 · 'every enterprise review already passed' removed">Akka Specify runs a software factory that turns any idea or existing system into a production system, built to your risk, identity, security, architecture and privacy policies.</p>
    {hero_rows([("Scarce experts", "phases"), ("Limited capacity", "factory"), ("Policy reviews", "factory"), ("Integration", "integrate"), ("Production readiness", "correctness")])}
  </div>
</section>
""",
    section("factory", "2 · The factory: slide 5",
            h2("Akka Specify builds | production systems with AI.", "slide 5"),
            pic("factory", "An idea and an existing system move through nine stations to a production system", "slide 5")),
    section("phases", "3 · Phase by phase: slide 6",
            h2("Akka Specify discovers, plans, tests | and ships every system.", "slide 6"),
            phase_tabs),
    section("integrate", "4 · Before access is granted: slide 7",
            h2("Akka Specify can start a modernization | without full access to the legacy system.", "slide 7"),
            pic("integrate", "Mocks stand in for the original system, its code base, dependencies and integrations until access is granted", "slide 7")),
    section("less", "5 · AI writes less: slide 8",
            h2("AI writes less, | and reviewers review less.", "slide 8"),
            pic("less", "AI writes business logic from Akka components; the runtime provides the rest", "slide 8"),
            '<p class="rv" style="margin-top:28px"><a class="textlink" href="sdk.html" data-src="live" data-ref="solution name">Akka SDK →</a></p>'),
    section("correctness", "6 · Conformance testing: slide 9, with the console's Test views",
            h2("Every system passes conformance testing | before it reaches production.", "slide 9"),
            sub("We use the original system to ensure conformity and to guarantee correctness.", "slide 9 subtitle, Tyler's wording"),
            pic("correctness", "The same test cases run through the original system and the replacement", "slide 9 · the bank shown as Top-5 North American bank"),
            test_body.replace('class="band-tabs three rv d2"', 'class="band-tabs three rv d2" style="margin-top:56px"')),
    sp["toolchain"],
    section("economics", "8 · The economics: slide 15",
            h2("Rebuilding costs | less than patching.", "slide 15"),
            pic("exposure", "Keeping a legacy system against rebuilding it", "slide 15")),
    sp["walkthrough"],
    platform_section("specify"),
    close_section(),
])


# ---------- Akka SDK ----------

sd = sections("sdk")

write("sdk", "Akka SDK", [
    f"""
<!-- 1 · Title -->
<section class="slide center full">
  <div class="inner">
    <div class="eyebrow c rv" data-src="live" data-ref="sdk · title">Behavior · State · Endpoints</div>
    <h1 class="display rv d1" data-src="live" data-ref="sdk · title">Akka <span class="accent">SDK</span></h1>
    <p class="tag rv d2" style="max-width:34ch;margin-left:auto;margin-right:auto" data-src="dec" data-ref="decision 5 · definition widened from 'agentic systems'">Akka SDK is the component model for building any enterprise system, including agentic systems.</p>
    {hero_rows([("Production readiness", "runtime"), ("Where it runs", "environment")])}
  </div>
</section>
""",
    section("less", "2 · AI writes less: slide 8, replacing 'An SDK that models entire AI systems.'",
            h2("AI writes less, | and reviewers review less.", "slide 8"),
            pic("less", "AI writes business logic from Akka components; the runtime provides the rest", "slide 8")),
    sd["components"],
    sd["binary"],
    section("runtime", "5 · The runtime: slide 10",
            h2("Every system Akka builds is durable, | resilient and kept current.", "slide 10"),
            pic("runtime", "Two regions on two clouds with the active-active option, and the runtime's properties", "slide 10")),
    section("environment", "6 · Where it runs: slide 14's answer and slide 4's environments",
            h2("Run on any hyperscaler or Kubernetes, | sovereign or air-gapped.", "slide 14 · Where it runs"),
            pic("environments", "AWS, Microsoft Azure, Google Cloud, Alibaba Cloud, your Kubernetes, a sovereign cloud and air-gapped", "slide 4 · Your environment band")),
    sd["architecture"],
    platform_section("sdk"),
    close_section(),
])


# ---------- Akka Verify ----------

vf = sections("verify")
vtitle = vf["title"].replace('<div class="scrollhint">Scroll</div>', "").replace(
    "</div>\n  \n</section>", "</div>\n</section>")
vtitle = vtitle.replace('<span>Evidence</span></div>\n',
                        '<span>Evidence</span></div>\n    ' + hero_rows([("Oversight of AI", "decisions")]) + "\n", 1)

write("verify", "Akka Verify — Apply any control to any AI system", [
    "\n" + vtitle + "\n",
    section("decisions", "2 · Every decision: slide 11, replacing 'A working agent is a long way from a production-ready one.'",
            f'<h2 class="h2 rv d1" style="max-width:30ch;font-size:clamp(30px,3.4vw,48px)" data-src="deck" data-ref="slide 11 subtitle">AI reaches production only when every decision it makes can be <span class="accent">observed, understood and controlled.</span></h2>',
            pic("verify", "Your controls reach every AI system, built with Akka or from a vendor, and every decision is recorded", "slide 11")),
    vf["why"],
    vf["controls"],
    vf["human"],
    vf["evidence"],
    platform_section("verify"),
    close_section(),
])


# ---------- Akka Optimize ----------

op = sections("optimize")
cost_fig = re.search(r"<figure.*?</figure>", op["cost"], re.S).group(0)
cost_chips = re.search(r'<div class="chips.*?</div>', op["cost"], re.S).group(0)
exp = op["experiments"]
exp = re.sub(r'<div class="slot h.*?</div>',
             '<h2 class="h2 wide rv d1" data-src="live" data-ref="optimize · experiments headline, approved 2026-10-27">Prove every model change on <span class="accent">live traffic.</span></h2>', exp, flags=re.S)
exp = re.sub(r'\s*<p class="sub rv d2"[^>]*>Quality stays protected.*?</p>', "", exp, flags=re.S)
tr = op["training"]
tr = drop_div(tr, '<div class="gate rv"')
tr = re.sub(r'\s*<p class="ev-bench.*?</p>', "", tr, flags=re.S)

write("optimize", "Akka Optimize — Oversees and lowers token spend", [
    f"""
<!-- 1 · Title: slide 4's card replaces 'Own Your Intelligence.' (decision 6) -->
<section class="slide center full">
  <div class="inner">
    <div class="eyebrow c rv" data-src="live" data-ref="optimize · title">Akka Optimize</div>
    <h1 class="rv d1" style="font-size:clamp(46px,6.4vw,92px);max-width:16ch;margin:0 auto" data-src="deck" data-ref="slide 4 · Akka Optimize card">Oversees and lowers <span class="accent">token spend.</span></h1>
    <p class="sub rv d2" style="max-width:50ch;margin:30px auto 0;text-align:center" data-src="dec" data-ref="decision 5 · definition reworded to slides 12 and 13">Akka Optimize shows what every idea and every system costs in tokens, and lowers that spend by moving routine requests to smaller models trained on your data.</p>
    {hero_rows([("Token cost", "spend")])}
  </div>
</section>
""",
    section("spend", "2 · What every idea and system costs: slide 12, above the console's Cost screens",
            h2("Akka Optimize shows what every idea | and every system costs.", "slide 12"),
            pic("spend", "Ideas and systems with their tokens and cost to date, and cost by station", "slide 12 · sample figures"),
            '<div style="margin-top:56px">' + cost_chips + '</div>',
            cost_fig.replace('class="glow rv d2"', 'class="glow rv d2" style="margin-top:24px"')),
    section("lower", "3 · Lowering the spend: slide 13",
            h2("Akka Optimize then lowers | the token spend.", "slide 13"),
            sub("It removes avoidable cost and moves routine work to small models.", "slide 13 subtitle"),
            pic("optimize", "Hard requests go to a large model and routine requests to a small model trained on your data", "slide 13 · CCS Medical shown as a major healthcare provider")),
    op["inference"],
    exp,
    tr,
    platform_section("optimize"),
    close_section(),
])
