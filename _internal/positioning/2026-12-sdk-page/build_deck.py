#!/usr/bin/env python3
"""Write the generated assets of the Akka SDK page: the slides it plays at 900px and wider, and the figures it plays
on a phone.

    py -3 build_deck.py

assets/sdk-deck.js and assets/sdk-deck.css
    The sales deck's drawing libraries and its slides `less` and `runtime`, from ../2026-12-corporate-positioning/
    slide-drafts/integrated/deck.html, followed by the eleven slides drawn for this page in src/sdk-slides.js. A slide's
    beats lose the talk track. Slide `less` loses the airline's line count, and slide `runtime` loses its table of
    five rows. The stylesheet is the deck's tokens and shared classes with every selector placed under .dk, the class
    of a slide's root on the page. assets/overview-stage.js plays the slides.

assets/sdk-phone.js and assets/sdk-phone.css
    The helpers, the figures `less` and `runtime` and the player of ../2026-12-corporate-positioning/v3/assets/
    overview-phone.js, with this page's eleven figures from src/sdk-phone.js between them, and the matching rules of
    overview-phone.css. On this page the two figures play by themselves, as the other eleven do.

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
ASSETS = HERE / "assets"

# a library is found by the opening words of its comment
LIBS = ["Shared helpers for scenes", "The camera and live time", "Deck helpers on top of window.Mock"]
# the deck's rules the slides rely on, by the start of the selector; the deck's player and its fonts are left out
CSS_KEEP = (":root", ".scene", ".mk-world", ".mk-dotgrid", ".ln-mask", ".tk-top", ".tk-h", ".tk-y")
# Class names the page's stylesheets style wherever they stand, and a slide may use for something else.
PAGE_NAMES = (".lab",)
PAGE_SHEETS = ("site.css", "sdk.css")
# Words the page may not carry: a possessive of the company's name, the talk track, a figure without a public source
# and a cost claim.
BANNED = ("Akka's", "say:", "210K", "Global airline", "5M+", "transactions a second", "lowering the cost")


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


parts = [block(mark) for mark in LIBS]
# The page's player collects the slides; the deck's own player is not here.
parts.append("window.Mock.stageInfo = { width: 1920, height: 1080, capture: false, caption: null, speed: 1, scene: null };\n"
             "window.DeckSlides = {};\nwindow.registerSlide = function (def) { window.DeckSlides[def.id] = def; };")

less = block("\n  id: 'less',\n")
less = sub1(r"this\.fg = M\.mount\(root, `<div class=\"fg\".*?</div></div>`\)\.root;",
            "this.fg = M.mount(root, '<div class=\"fg\" style=\"display:none\"></div>').root;", less, re.S)
parts.append(less)

runtime = block("\n  id: 'runtime',\n")
runtime = sub1(r"\n  ROWS: \[\n.*?\n  \],\n", "\n  ROWS: [],\n", runtime, re.S)
runtime = sub1(r'<div class="end" style="', '<div class="end" style="display:none;', runtime)
parts.append(runtime)

parts.append((HERE / "src" / "sdk-slides.js").read_text(encoding="utf-8"))

source = "\n".join(parts)
# the talk track: every beat's say is one double-quoted string
source, said = re.subn(r',\s*say:\s*"(?:[^"\\]|\\.)*"', "", source)
assert said == 5, f"{said} talk-track lines were removed; slides `less` and `runtime` have five"
size = minify(source, ASSETS / "sdk-deck.js")
built = (ASSETS / "sdk-deck.js").read_text(encoding="utf-8")
for word in BANNED:
    assert word not in built, f"{word!r} is in sdk-deck.js"
print(f"sdk-deck.js: {len(source):,} bytes of source, {size:,} bytes minified")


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
    assert props, f"the page no longer styles {name}"
    css.append(f".dk {name}{{" + ";".join(f"{prop}:revert" for prop in dict.fromkeys(props)) + "}")
css += [".dk img{max-width:none}", ".dk{color:var(--white);font:400 var(--t-body)/1.5 var(--sans)}"]
css += [scoped(sel) + "{" + re.sub(r"\s+", " ", body) + "}" for sel, body in kept]
out = ASSETS / "sdk-deck.css"
out.write_text("/* Generated by build_deck.py from the sales deck's stylesheet. */\n" + "\n".join(css) + "\n", encoding="utf-8")
print(f"sdk-deck.css: {len(kept)} rules, {out.stat().st_size:,} bytes")

# ------------------------------------------------------------------------------------------- the phone figures
phone = (V3 / "assets" / "overview-phone.js").read_text(encoding="utf-8")
head, rest = phone.split("  const FIG = {};\n", 1)


def figure(name):
    return re.search(rf"\n  FIG\.{name} = \{{\n.*?\n  \}};\n", rest, flags=re.S).group(0)


# A figure with `from` is scrubbed by the scroll position in a pinned section; without it the figure plays by itself.
fig_less = sub1(r"from: 2\.5, to: 12\.5, scrub: 1\.4, live: true", "to: 12.5, live: true", figure("less"))
fig_runtime = sub1(r"from: 2\.6, to: 10\.5, scrub: 0\.8, live: true", "to: 4, live: true", figure("runtime"))
player = rest[rest.index("  /* =========="):]
assert player.rstrip().endswith("})();"), "the player does not close the script"
own = (HERE / "src" / "sdk-phone.js").read_text(encoding="utf-8")
source = head + "  const FIG = {};\n" + fig_less + fig_runtime + own + "\n" + player
size = minify(source, ASSETS / "sdk-phone.js")
built = (ASSETS / "sdk-phone.js").read_text(encoding="utf-8")
for word in BANNED:
    assert word not in built, f"{word!r} is in sdk-phone.js"
print(f"sdk-phone.js: {len(source):,} bytes of source, {size:,} bytes minified")

sheet = (V3 / "assets" / "overview-phone.css").read_text(encoding="utf-8")
keep = [(sel, body) for sel, body in rules(sheet)
        if "#limits" not in sel and (sel.startswith((".ph-fig", ".ph-in", "html.ph-on")) or ".ph-ls" in sel or ".ph-rt" in sel)]
assert len(keep) > 25, "the phone stylesheet has changed shape"
out = ASSETS / "sdk-phone.css"
out.write_text("/* Generated by build_deck.py from overview-phone.css: the player's rules and the figures `less` and `runtime`. */\n"
               + "\n".join(f"{sel}{{{body}}}" for sel, body in keep) + "\n", encoding="utf-8")
print(f"sdk-phone.css: {len(keep)} rules, {out.stat().st_size:,} bytes")
