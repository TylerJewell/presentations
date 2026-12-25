"""Writes the four copy-box option pages from src/overview-snapshot.html.

    py -3 build.py

Each page is the platform overview's header and footer around three of its sections (#delivery, #specify and
#runtime), with a copy box added as the last child of each section's .inner. The pages differ only in the
data-cb attribute of <body>, which copy-box.css and copy-box.js read to place the box. The text link a section
had under its figure moves into the box, so a section carries one link.
"""
import html
import pathlib
import re

HERE = pathlib.Path(__file__).parent
SRC = (HERE / "src" / "overview-snapshot.html").read_text(encoding="utf-8")

OPTIONS = [
    ("a-below.html", "below", "A", "Below the figure"),
    ("b-side.html", "side", "B", "Beside the figure"),
    ("c-end-card.html", "card", "C", "Over the figure"),
    ("d-split.html", "split", "D", "Figure moves aside"),
]

# Placeholder copy. Every box is marked data-src="draft", which the page's review layer shows.
BOXES = {
    "delivery": {
        "lead": "AI with Akka can shorten every stage of IT solutions delivery and run the stages side by side.",
        "rows": [
            ("Today", "Plan, budget, allocate, build, test, review and release run one after another before production."),
            ("Constraints", "Funding cycles, scarce experts, hand-offs and gated reviews keep the seven stages in series."),
            ("Result", "A system reaches production sooner because the stages no longer run in series."),
        ],
        "link": ("https://akka.io/blog/the-transformation-of-it-solutions-delivery-with-ai",
                 "The transformation of IT solutions delivery with AI"),
    },
    "specify": {
        "lead": "Akka Specify takes an idea or an existing system through every step from Discover to Ship.",
        "rows": [
            ("Starts from", "A build starts from a new idea or from an existing system."),
            ("Steps", "Discover, Specify, Clarify, Plan, Tasks, Implement, Review, Conform and Ship run in that order."),
            ("Result", "The result is a production system built to your policies."),
        ],
        "link": ("https://akka.io/platform/specify", "Akka Specify"),
    },
    "runtime": {
        "lead": "A system on the Akka runtime can run in two regions on different clouds, with both regions active.",
        "rows": [
            ("Regions", "Region A and Region B run the same systems on different clouds."),
            ("Active-active", "Both regions serve requests and replicate data to each other."),
            ("Shared runtime", "Many systems share the runtime, so an update or a security patch reaches all of them."),
        ],
        "link": None,
    },
}


def box(sid):
    b = BOXES[sid]
    rows = "\n".join(f"        <div><dt>{html.escape(k)}</dt><dd>{html.escape(v)}</dd></div>" for k, v in b["rows"])
    link = ""
    if b["link"]:
        href, label = b["link"]
        link = f'\n      <a class="textlink cb-link" href="{href}">{html.escape(label)} →</a>'
    return f"""    <!-- DRAFT: the copy box. Every line in it is placeholder wording. -->
    <div class="cb">
      <div class="cb-in" data-src="draft" data-ref="copy box · placeholder wording">
      <p class="cb-lead">{html.escape(b["lead"])}</p>
      <dl class="cb-rows">
{rows}
      </dl>{link}
      </div>
    </div>
"""


def section(sid):
    m = re.search(rf'<section class="slide play" id="{sid}">.*?</section>', SRC, re.S)
    assert m, sid
    s = m.group(0)
    # the link under the figure, and the DRAFT note that belongs to it
    s = re.sub(r'\n[ \t]*<!-- DRAFT: the link label[^\n]*-->(?=\n[ \t]*<div class="ctas rv">)', "", s)
    s = re.sub(r'\n[ \t]*<div class="ctas rv">.*?</div>', "", s)
    end = "  </div>\n</section>"
    assert s.endswith(end), sid
    return s[: -len(end)] + box(sid) + end


def between(start, stop):
    a = SRC.index(start)
    return SRC[a : SRC.index(stop, a) + len(stop)]


HEAD = between("<head>", "</head>")
HEADER = between('<header class="header">', "</header>")
FOOTER = between("<footer>", "</footer>")
SCRIPTS = "\n".join(re.findall(r'<script src="assets/[^"]+"></script>', SRC))


def page(name, mode, letter, label):
    head = re.sub(r"<!-- DRAFT: page title\..*?-->\n", "", HEAD)
    head = re.sub(r"<title>.*?</title>", f"<title>Copy box {letter}: {label.lower()} | Platform overview draft</title>", head)
    head = head.replace("</head>", '<link rel="stylesheet" href="copy-box.css">\n</head>')
    switch = "".join(
        f'<a href="{n}"{" aria-current=" + chr(34) + "page" + chr(34) if n == name else ""} title="{lab}">{let}</a>'
        for n, _, let, lab in OPTIONS
    )
    sections = "\n\n".join(section(s) for s in ("delivery", "specify", "runtime"))
    return f"""<!DOCTYPE html>
<html lang="en">
{head}
<body data-page="overview" data-cb="{mode}">
<!--
  Copy box placement, option {letter}: {label.lower()}. A design exploration for the platform overview draft, not a page.
  build.py writes this file from src/overview-snapshot.html. The three sections are the overview's own; the .cb
  element at the end of each is the copy box, and data-cb on <body> names where copy-box.css and copy-box.js put it.
-->
{HEADER}
<main>

{sections}

</main>
{FOOTER}
<nav class="cb-switch" aria-label="Copy box placement options"><a href="index.html" title="All options">Options</a>{switch}</nav>
{SCRIPTS}
<script src="copy-box.js"></script>
</body>
</html>
"""


for opt in OPTIONS:
    (HERE / opt[0]).write_text(page(*opt), encoding="utf-8", newline="\n")
    print("wrote", opt[0])
