"""Writes delivery.html, the copy box of option D on one section of the platform overview.

    py -3 build.py

The page is ../overview.html as it stands when this runs: its head, akka.io header and footer around three of its
sections. #delivery carries the new design. #time before it and #platform after it are unchanged, so the way into
and out of #delivery can be judged. ../assets is copied to assets/ on every run.

#delivery differs from the overview in four ways. The section takes the class "cbd". Its track plays the story
over SCRUB of scrolling. The text link under its figure moves into the copy box. The copy box follows the track
as the last child of .inner, which is where it shows without scripts and below 900px; copy-box-d.js moves it
beside the figure when the window has room.

The page loads overview-stage-d.js in place of assets/overview-stage.js. It is that file with the hold distance at
the end of a track, which copy-box-d.css sets and copy-box-d.js reads.
"""
import html
import pathlib
import re
import shutil

HERE = pathlib.Path(__file__).parent
V3 = HERE.parent
SRC = (V3 / "overview.html").read_text(encoding="utf-8")

SCRUB = "66vh"

# Placeholder copy, marked data-src="draft" so the page's review layer shows it. The lead states the value, and the
# three points run feature, benefit, value. {y} wraps the one phrase set in Spark Yellow.
LEAD = "More of your roadmap can reach {y}production{/y} each year."
POINTS = [
    ("feature", "Akka automates every stage of IT solutions delivery, from plan to release."),
    ("benefit", "Your teams finish the stages sooner and can run them side by side."),
    ("value", "A shorter delivery lowers the cost of each system and the risk that the business need changes before release."),
]


def box(link):
    lead = html.escape(LEAD).replace("{y}", '<span class="accent">').replace("{/y}", "</span>")
    points = "\n".join(
        f'        <li data-src="draft" data-ref="copy box · {role}">{html.escape(text)}</li>' for role, text in POINTS
    )
    return f"""    <!-- DRAFT: the copy box. Every line in it is placeholder wording: a value statement, then a feature, a
         benefit and a value. -->
    <div class="cbd-box">
      <p class="cbd-lead" data-src="draft" data-ref="copy box · value statement">{lead}</p>
      <ul class="cbd-pts">
{points}
      </ul>
      {link}
    </div>
"""


def section(sid):
    m = re.search(rf'<section class="slide play" id="{sid}">.*?</section>', SRC, re.S)
    assert m, sid
    return m.group(0)


def delivery():
    s = section("delivery")
    s = s.replace('<section class="slide play" id="delivery">', '<section class="slide play cbd" id="delivery">', 1)
    s, n = re.subn(r'(<div class="track" style="--scrub:)[^"]+(")', rf"\g<1>{SCRUB}\2", s, count=1)
    assert n == 1, "track"
    # the link under the figure, and the DRAFT note that belongs to it
    link = re.search(r'<div class="ctas rv">(<a class="textlink".*?</a>)</div>', s, re.S)
    assert link, "link"
    s = re.sub(r'\n[ \t]*<!-- DRAFT: the link label[^\n]*-->(?=\n[ \t]*<div class="ctas rv">)', "", s)
    s = s.replace("\n    " + link.group(0), "", 1)
    end = "  </div>\n</section>"
    assert s.endswith(end), "end"
    # the arrow stays on the line of the word before it in a narrow box
    return s[: -len(end)] + box(link.group(1).replace(" →", "\u00a0→")) + end


def between(start, stop):
    a = SRC.index(start)
    return SRC[a : SRC.index(stop, a) + len(stop)]


def page():
    head = between("<head>", "</head>")
    head = re.sub(r"<!-- DRAFT: page title\..*?-->\n", "", head)
    head = re.sub(r"<title>.*?</title>", "<title>Copy box D on IT solutions delivery | Platform overview draft</title>", head)
    head = head.replace("</head>", '<link rel="stylesheet" href="copy-box-d.css">\n</head>')
    scripts = re.findall(r'<script src="assets/[^"]+"></script>', SRC)
    assert '<script src="assets/overview-stage.js"></script>' in scripts
    scripts = "\n".join(scripts).replace("assets/overview-stage.js", "overview-stage-d.js")
    return f"""<!DOCTYPE html>
<html lang="en">
{head}
<body data-page="overview">
<!--
  Copy box, option D, on one section of the platform overview draft. A design study, not a page.
  build.py writes this file from ../overview.html. #delivery carries the design: its slide plays at full width,
  then moves aside, and the copy box (.cbd-box) shows in the room it leaves. copy-box-d.css and copy-box-d.js hold
  the design. #time and #platform are the overview's own sections, unchanged.
-->
{between('<header class="header">', "</header>")}
<main>

{section("time")}

{delivery()}

{section("platform")}

</main>
{between("<footer>", "</footer>")}
{scripts}
<script src="copy-box-d.js"></script>
</body>
</html>
"""


shutil.copytree(V3 / "assets", HERE / "assets", dirs_exist_ok=True, ignore=shutil.ignore_patterns("overview-stage.js"))
(HERE / "delivery.html").write_text(page(), encoding="utf-8", newline="\n")
print("wrote delivery.html")
