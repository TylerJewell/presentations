#!/usr/bin/env python3
"""Write the generated assets of the Akka Specify page: the slides it plays at 900px and wider, and the figures it plays
on a phone.

    py -3 build_deck.py

assets/specify-deck.js and assets/specify-deck.css
    The sales deck's drawing libraries and its slides `integrate`, `less` and `answered2`, from
    ../2026-12-corporate-positioning/slide-drafts/integrated/deck.html, and its slides `factory` and `factories`, from
    ../2026-12-what-akka-enables/deck, followed by the eight slides drawn for this
    page in src/specify-slides.js. A slide's beats lose the talk track, and slide `less` loses its customer figure.
    The stylesheet is the deck's tokens and shared classes with every selector placed under .dk, the class of a
    slide's root on the page. assets/overview-stage.js plays the slides.

assets/specify-phone.js and assets/specify-phone.css
    The helpers, the figures `specify`, `less` and `automates` and the player of
    ../2026-12-corporate-positioning/v3/assets/overview-phone.js, with this page's nine figures from
    src/specify-phone.js between them, and the matching rules of overview-phone.css.

Both scripts are minified with bun, which also drops every comment. Nothing under ../2026-12-corporate-positioning
is written.
"""
import re
import subprocess
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
V3 = HERE.parent / "2026-12-corporate-positioning" / "v3"
DECK = V3.parent / "slide-drafts" / "integrated" / "deck.html"
# the deck as it stands: a slide in CURRENT is read from its own file there, with the lanes it shares
NOW = HERE.parent / "2026-12-what-akka-enables" / "deck"
CURRENT = ("factory", "factories")
ASSETS = HERE / "assets"

# a library is found by the opening words of its comment, a slide by its id
LIBS = ["Shared helpers for scenes", "The camera and live time", "Deck helpers on top of window.Mock",
        "Hairline icons the slides share", "Shared by the impact drafts"]
SLIDES = ["factory", "factories", "integrate", "less", "answered2"]
# the deck's rules the slides rely on, by the start of the selector; the deck's player and its fonts are left out
CSS_KEEP = (":root", ".scene", ".mk-world", ".mk-dotgrid", ".ln-mask", ".tk-top", ".tk-h", ".tk-y", ".tk-m")
# Class names the page's stylesheets style wherever they stand, and the deck's slides use for something else.
PAGE_NAMES = (".lab", ".lb", ".sp", ".sw")
PAGE_SHEETS = ("site.css", "specify.css")
# Words the page may not carry.
BANNED = ("Akka's", "say:", "Manulife", "CCS", "airline", "Global airline", "eighth-largest", "answer key")


def sub1(pattern, repl, text, flags=0):
    """Replace exactly one match, so a change in a source stops the build instead of passing unnoticed."""
    out, n = re.subn(pattern, lambda m: repl, text, flags=flags)
    assert n == 1, f"{n} matches for {pattern!r}"
    return out


def minify(source, out):
    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "src.js"
        raw.write_text(source, encoding="utf-8")
        subprocess.run(["bun", "build", str(raw), "--minify", "--target=browser", f"--outfile={out}"], check=True, capture_output=True)
    return out.stat().st_size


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


# ---------------------------------------------------------------------------------------------------- the slides
deck = DECK.read_text(encoding="utf-8")
blocks = re.findall(r"<script>\n(.*?)</script>", deck, flags=re.S)


def block(mark):
    found = [b for b in blocks if mark in b]
    assert len(found) == 1, f"{len(found)} scripts contain {mark!r}"
    return found[0]


parts = []
for mark in LIBS:
    src = block(mark)
    if mark.startswith("Shared by the impact drafts"):
        # road() draws two slides the page does not play
        src = sub1(r"\n    /\* The road\. Seven lanes lie on the plain.*?(?=\n    /\* The road with its stages held by cables)", "", src, re.S)
        # the page shows the stage below full size, so a canvas at 1.5 device pixels a stage pixel is as sharp as one at 2
        src = sub1(r"dpr = window\.devicePixelRatio \|\| 1;", "dpr = Math.min(window.devicePixelRatio || 1, 1.5);", src)
    parts.append(src)

# The page's player collects the slides; the deck's own player is not here.
parts.append("window.Mock.stageInfo = { width: 1920, height: 1080, capture: false, caption: null, speed: 1, scene: null };\n"
             "window.DeckSlides = {};\nwindow.registerSlide = function (def) { const at = def.at; def.at = function (t) { this.clock = window.Mock.abs(t); at.call(this, t); }; window.DeckSlides[def.id] = def; };")
parts.append((NOW / "lib" / "lanes.js").read_text(encoding="utf-8"))
for sid in SLIDES:
    src = (NOW / "slides" / f"{sid}.js").read_text(encoding="utf-8") if sid in CURRENT else block(f"id: '{sid}', act:") if sid == "answered2" else block(f"\n  id: '{sid}',\n")
    if sid == "less":
        # the slide's customer figure
        src = sub1(r"this\.fg = M\.mount\(root, `<div class=\"fg\".*?</div></div>`\)\.root;",
                   "this.fg = M.mount(root, '<div class=\"fg\" style=\"display:none\"></div>').root;", src, re.S)
    parts.append(src)
parts.append((HERE / "src" / "specify-slides.js").read_text(encoding="utf-8"))

source = "\n".join(parts)
# the talk track: every beat's say is one double-quoted string
source, said = re.subn(r',\s*say:\s*"(?:[^"\\]|\\.)*"', "", source)
assert said and "say:" not in source, "a talk track is left in the source"
size = minify(source, ASSETS / "specify-deck.js")
built = (ASSETS / "specify-deck.js").read_text(encoding="utf-8")
for word in BANNED:
    assert word not in built, f"{word!r} is in specify-deck.js"
print(f"specify-deck.js: {len(source):,} bytes of source, {size:,} bytes minified, {said} talk tracks removed")


def scoped(selector):
    out = []
    for one in selector.split(","):
        one = one.strip()
        out.append(".dk" if one == ":root" else ".dk" + one if one.startswith(".scene") else ".dk " + one)
    return ",".join(out)


style = re.search(r"<style>(.*?)</style>", deck, flags=re.S).group(1)
kept = [(sel, body) for sel, body in rules(style) if sel.startswith(CSS_KEEP)]
# Inside a slide every property the page sets on a shared class name is rolled back; a slide's own rules come later
# and still apply.
css = []
for name in PAGE_NAMES:
    props = []
    for sheet in PAGE_SHEETS:
        for sel, body in rules((ASSETS / sheet).read_text(encoding="utf-8")):
            if name in [one.strip() for one in sel.split(",")]:
                props += [d.split(":")[0].strip() for d in body.split(";") if ":" in d]
    if props:
        css.append(f".dk {name}{{" + ";".join(f"{prop}:revert" for prop in dict.fromkeys(props)) + "}")
css += [".dk img{max-width:none}", ".dk{color:var(--white);font:400 var(--t-body)/1.5 var(--sans)}"]
css += [scoped(sel) + "{" + re.sub(r"\s+", " ", body) + "}" for sel, body in kept]
out = ASSETS / "specify-deck.css"
out.write_text("/* Generated by build_deck.py from the sales deck's stylesheet. */\n" + "\n".join(css) + "\n", encoding="utf-8")
print(f"specify-deck.css: {len(kept)} rules, {out.stat().st_size:,} bytes")

# ------------------------------------------------------------------------------------------- the phone figures
phone = (V3 / "assets" / "overview-phone.js").read_text(encoding="utf-8")
head, rest = phone.split("  const FIG = {};\n", 1)


def piece(pattern):
    found = re.search(pattern, rest, flags=re.S)
    assert found, f"no match for {pattern!r}"
    return found.group(0)


# the road of the figure `automates`, the helpers it shares with the overview's other road, and the three figures
road = piece(r"\n  function road\(root, W, FORCES, bracket\) \{\n.*?\n  \}\n(?=\n)")
shared = piece(r"\n  const slid = .*?\n  const production = [^\n]*\n")
figures = "".join(piece(rf"\n  FIG\.{name} = \{{\n.*?\n  \}};\n") for name in ("automates", "specify", "factories", "less"))
player = rest[rest.index("  /* =========="):]
assert player.rstrip().endswith("})();"), "the player does not close the script"
own = (HERE / "src" / "specify-phone.js").read_text(encoding="utf-8")
source = head + "  const FIG = {};\n" + road + shared + figures + own + "\n" + player
size = minify(source, ASSETS / "specify-phone.js")
built = (ASSETS / "specify-phone.js").read_text(encoding="utf-8")
for word in BANNED:
    assert word not in built, f"{word!r} is in specify-phone.js"
print(f"specify-phone.js: {len(source):,} bytes of source, {size:,} bytes minified")

sheet = (V3 / "assets" / "overview-phone.css").read_text(encoding="utf-8")
FIG_RULES = (".ph-fa", ".ph-fc", ".ph-ls", ".ph-rd")
keep = [(sel, body) for sel, body in rules(sheet)
        if "#limits" not in sel and (sel.startswith((".ph-fig", ".ph-in", "html.ph-on")) or any(k in sel for k in FIG_RULES))]
assert len(keep) > 30, "the phone stylesheet has changed shape"
out = ASSETS / "specify-phone.css"
out.write_text("/* Generated by build_deck.py from overview-phone.css: the player's rules and the figures `specify`, `less` and `automates`. */\n"
               + "\n".join(f"{sel}{{{body}}}" for sel, body in keep) + "\n", encoding="utf-8")
print(f"specify-phone.css: {len(keep)} rules, {out.stat().st_size:,} bytes")
