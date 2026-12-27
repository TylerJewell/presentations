#!/usr/bin/env python3
"""Write assets/overview-deck.js and assets/overview-deck.css: the slides of the sales deck that the platform overview
plays, with the deck's own drawing code and the styles that code relies on.

    py -3 build_deck.py

The source is ../slide-drafts/integrated/deck.html, which holds the deck's libraries and one script for each slide.
This takes the libraries a slide needs to draw (not the deck's player), the slides in SLIDES, and the few logos they
show, and changes what the page may not carry:

  - a slide's beats keep their times and lose the talk track;
  - slide 2 shows the page's customers, which are named only where the page may name them;
  - the customer figures on slides `less` and `shared` are left out.

The slides in CURRENT come from the deck's own folder, ../../2026-12-what-akka-enables/deck.

The script is minified with bun, which also drops every comment. The stylesheet is the deck's tokens and shared
classes with every selector placed under .dk, the class of a slide's root on the page, so no rule of the deck reaches
the page around it. assets/overview-stage.js plays the slides.
"""
import json
import re
import subprocess
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
DECK = HERE.parent / "slide-drafts" / "integrated" / "deck.html"
# the deck as it stands: a slide in CURRENT is read from its own file there, with the lanes it shares
NOW = HERE.parent.parent / "2026-12-what-akka-enables" / "deck"
CURRENT = ("change", "platform", "factories", "factory", "phases", "runtime", "cost")
OUT = HERE / "assets" / "overview-deck.js"
CSS_OUT = HERE / "assets" / "overview-deck.css"

# a library is found by the opening words of its comment, a slide by its id
LIBS = ["Shared helpers for scenes", "The camera and live time", "Deck helpers on top of window.Mock",
        "Customer and partner logos", "Hairline icons the slides share", "The plain: the house dot grid",
        "Shared by the impact drafts"]
SLIDES = ["change", "collapse", "p2", "platform", "factories", "factory", "phases", "less", "runtime", "verify", "cost",
          "answered2", "shared", "limits"]
LOGOS = {"Coupang": ("coupang", 0.85), "Dojo": ("dojo", 0.68), "AWS": ("aws", 1.15), "Microsoft Azure": ("azure", 0.8),
         "Google Cloud": ("googlecloud", 0.92), "Alibaba Cloud": ("alibabacloud", 0.68)}
# the deck's rules the slides rely on, by the start of the selector; the deck's player and its fonts are left out
CSS_KEEP = (":root", ".scene", ".mk-world", ".mk-dotgrid", ".mk-eyebrow", ".mk-h2", ".mk-sub", ".ln-mask", ".mk-rail",
            ".mk-chip", ".mk-pcard", ".tk-", ".dk-")

# Slide 2 on the page. A customer is a logo file or one of the unnamed marks in PSEUDO.
ROWS = """ROWS: [
    ['Years', 104, 376, [['Fortune 500 telecom', '2 yrs', 'Commerce platform'], ['Food delivery company', '1.5 yrs', 'AI routing system']]],
    ['Months', 84, 491, [['coupang', '9 mos', '1M TPS .NET replatform'], ['dojo', '3 mos', 'Merchant onboarding']]],
    ['Weeks', 64, 598, [['Top-5 North American bank', '12 wks', 'Payments system rewrite']]],
    ['Days', 50, 703, [['Fortune Global 500 insurer', '4 days', 'Underwriting calculator'], ['Fortune Global 500 insurer', '3 days', 'Licensing and comp mainframe rewrite']]],
    ['Hours', 40, 810, [['Global airline', '36 hrs', 'RAG chat app with 100K+ rules'], ['Fortune Global 500 insurer', '12 hrs', 'Illustration system rebuild']]],
  ],"""
# The glyph inside the round mark of each customer the page shows unnamed, beside the deck's airline and bank.
PSEUDO = """
    'Fortune 500 telecom': '<path transform="translate(5.2 5.2) scale(.9)" d="M17 4h3v16h-3zM5 14h3v6H5zM11 9h3v11h-3z"/>',
    'Food delivery company': '<path transform="translate(5.2 5.2) scale(.9)" d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>',
    'Fortune Global 500 insurer': '<path transform="translate(6.4 6.6) scale(.8)" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>',"""


def sub1(pattern, repl, text, flags=0):
    """Replace exactly one match, so a change in the deck's source stops the build instead of passing unnoticed."""
    out, n = re.subn(pattern, lambda m: repl, text, flags=flags)
    assert n == 1, f"{n} matches for {pattern!r}"
    return out


deck = DECK.read_text(encoding="utf-8")
blocks = re.findall(r"<script>\n(.*?)</script>", deck, flags=re.S)


def block(mark):
    found = [b for b in blocks if mark in b]
    assert len(found) == 1, f"{len(found)} scripts contain {mark!r}"
    return found[0]


files = json.loads(re.search(r"^window\.DECK_FILES = (\{.*\});?\s*$", deck, flags=re.M).group(1))
parts = ["window.DECK_FILES = " + json.dumps({f"logos/{f}.svg": files[f"logos/{f}.svg"] for f, _ in LOGOS.values()}) + ";"]

for mark in LIBS:
    src = block(mark)
    if mark.startswith("Customer and partner logos"):
        src = sub1(r"L\.MAP = \{.*?\};", "L.MAP = " + json.dumps({k: list(v) for k, v in LOGOS.items()}) + ";", src, re.S)
        src = sub1(r"L\.PSEUDO = \{", "L.PSEUDO = {" + PSEUDO, src)
    if mark.startswith("Shared by the impact drafts"):
        # road() draws two slides the page does not play
        src = sub1(r"\n    /\* The road\. Seven lanes lie on the plain.*?(?=\n    /\* The road with its stages held by cables)", "", src, re.S)
    if mark.startswith(("Shared by the impact drafts", "The plain: the house dot grid")):
        # the page shows the stage below full size, so a canvas at 1.5 device pixels a stage pixel is as sharp as one at 2
        src = sub1(r"dpr = window\.devicePixelRatio \|\| 1;", "dpr = Math.min(window.devicePixelRatio || 1, 1.5);", src)
    parts.append(src)

# The page's player collects the slides; the deck's own player and its Akka mark are not here.
parts.append("window.Mock.stageInfo = { width: 1920, height: 1080, capture: false, caption: null, speed: 1, scene: null };\n"
             "window.DeckSlides = {};\nwindow.registerSlide = function (def) { const at = def.at; def.at = function (t) { this.clock = window.Mock.abs(t); at.call(this, t); }; window.DeckSlides[def.id] = def; };")

parts.append((NOW / "lib" / "lanes.js").read_text(encoding="utf-8"))
# slide `change` draws its year line in the classes of slide `collapse`, which is built after it
line = re.findall(r"\.sl-col \.(?:yl|mo|yr)[^\n]*", block("\n  id: 'collapse',\n"))
assert len(line) > 8, "the year line's rules are not in slide `collapse`"
parts.append("window.Mock.style('sl-col-line', " + json.dumps(" ".join(line)) + ");")

for sid in SLIDES:
    if sid in CURRENT:
        src = (NOW / "slides" / f"{sid}.js").read_text(encoding="utf-8")
    elif sid == "p2":
        # the deck no longer shows this slide; the page does
        src = (DECK.parent.parent / "impact" / "p2.js").read_text(encoding="utf-8")
    else:
        src = block(f"id: '{sid}', act:") if sid == "answered2" else block(f"\n  id: '{sid}',\n")
    if sid == "collapse":
        src = sub1(r"ROWS: \[\n.*?\n  \],", ROWS, src, re.S)
        src = sub1(r"\n  K: \{[^}]*\},", "\n  K: { coupang: .86, dojo: .64 },", src)
        src = sub1(r"const logo = \(f\) => .*?;\n", "const logo = (f) => (Logos.PSEUDO[f] ? Logos.pseudo(f, 34)"
                   " : `<img src=\"${window.DECK_FILES['logos/' + f + '.svg']}\" alt=\"${f}\" style=\"height:${Math.round(44 * this.K[f])}px\">`);\n", src, re.S)
    if sid == "less":
        src = sub1(r"this\.fg = M\.mount\(root, `<div class=\"fg\".*?</div></div>`\)\.root;",
                   "this.fg = M.mount(root, '<div class=\"fg\" style=\"display:none\"></div>').root;", src, re.S)
    if sid == "shared":
        src = sub1(r"this\.pf = M\.mount\(root, `<div class=\"pf\">.*?</div></div>`\);",
                   "this.pf = M.mount(root, '<div class=\"pf\" style=\"display:none\"><i data-k=\"a\"></i><i data-k=\"b\"></i><i data-k=\"c\"></i></div>');", src, re.S)
    parts.append(src)

source = "\n".join(parts)
# the talk track: every beat's say is one double-quoted string
source, said = re.subn(r',\s*say:\s*"(?:[^"\\]|\\.)*"', "", source)
assert said and "say:" not in source, "a talk track is left in the source"

with tempfile.TemporaryDirectory() as tmp:
    raw = Path(tmp) / "deck-src.js"
    raw.write_text(source, encoding="utf-8")
    subprocess.run(["bun", "build", str(raw), "--minify", "--target=browser", f"--outfile={OUT}"], check=True, capture_output=True)

built = OUT.read_text(encoding="utf-8")
for word in ("CCS", "ccsmedical", "Manulife", "Swiggy", "Verizon", "Hancock", "eighth-largest", "Akka's", "say:"):
    assert word not in built, f"{word!r} is in {OUT.name}"
print(f"{OUT.name}: {len(source):,} bytes of source, {OUT.stat().st_size:,} bytes minified, {said} talk tracks removed")


def rules(css):
    """The top-level rules of a stylesheet as (selector, body) pairs."""
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    out, depth, start, sel = [], 0, 0, None
    for i, ch in enumerate(css):
        if ch == "{":
            if depth == 0:
                sel, body_at = css[start:i].strip(), i + 1
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                out.append((sel, css[body_at:i].strip()))
                start = i + 1
    return out


def scoped(selector):
    parts = []
    for one in selector.split(","):
        one = one.strip()
        parts.append(".dk" if one == ":root" else ".dk" + one if one.startswith(".scene") else ".dk " + one)
    return ",".join(parts)


style = re.search(r"<style>(.*?)</style>", deck, flags=re.S).group(1)
kept = [(sel, body) for sel, body in rules(style) if sel.startswith(CSS_KEEP) and not sel.startswith(".mk-console")]
# The page's stylesheets style these class names wherever they stand, and the slides use the same names for other
# things. Inside a slide every property the page sets on them is rolled back; a slide's own rules come later and
# still apply. Only .sw is rolled back with `all: revert`: the page sets `all` on it, and in a slide it is a div. On an
# SVG shape `all: revert` would also roll back the geometry attributes.
PAGE_NAMES = (".cap", ".envs", ".envs span", ".glow", ".lb", ".lb.on", ".lb img", ".lab", ".rg", ".sg", ".sp", ".sw", ".tl")
css = []
for name in PAGE_NAMES:
    props = []
    for sheet in ("site.css", "overview-v3.css"):
        for sel, body in rules((HERE / "assets" / sheet).read_text(encoding="utf-8")):
            if name in [one.strip() for one in sel.split(",")]:
                props += [d.split(":")[0].strip() for d in body.split(";") if ":" in d]
    assert props, f"the page no longer styles {name}"
    css.append(f".dk {name}{{" + ";".join(f"{prop}:revert" for prop in dict.fromkeys(props)) + "}")
css += [".dk .glow::before{content:none}",
        ".dk .sw::after{content:none}",
        ".dk img{max-width:none}",
        ".dk{color:var(--white);font:400 var(--t-body)/1.5 var(--sans)}"]
css += [scoped(sel) + "{" + re.sub(r"\s+", " ", body) + "}" for sel, body in kept]
CSS_OUT.write_text("/* Generated by build_deck.py from the sales deck's stylesheet. */\n" + "\n".join(css) + "\n", encoding="utf-8")
print(f"{CSS_OUT.name}: {len(kept)} rules, {CSS_OUT.stat().st_size:,} bytes")
