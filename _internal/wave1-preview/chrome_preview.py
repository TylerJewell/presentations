#!/usr/bin/env python3
"""Put the edited akka.io header and footer into a downloaded akka.io page, for a local preview.

    py -3 _internal/wave1-preview/chrome_preview.py IN.html OUT.html

Reads the build output of tools/hubspot/port_chrome.py (run first) and replaces, in the page:
the header's menu overlay, the footer module's markup, the two modules' stylesheets and the
footer module's script. Root-relative links in the swapped blocks point at https://akka.io/.
apply() takes and returns a page's HTML, for use from other preview scripts.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BUILT = ROOT / "scratchpad" / "hs-out" / "chrome" / "AKKA-2024" / "modules"
HEADER = BUILT / "Header 2026 Mega.module"
FOOTER = BUILT / "Footer 2026 Mega.module"
FONT = ('<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600'
        '&display=optional" rel="stylesheet">')


def div_block(s, opener):
    """Start and end of the <div> that begins with `opener`, matched by nesting depth."""
    start = s.index(opener)
    depth = 0
    for m in re.finditer(r"<div\b|</div>", s[start:]):
        depth += 1 if m.group(0) == "<div" else -1
        if depth == 0:
            return start, start + m.end()
    raise ValueError("unclosed " + opener)


def absolute(html):
    return re.sub(r'((?:src|href)=")/(?!/)', r"\1https://akka.io/", html)


def replace_tag(s, pattern, new):
    s2, n = re.subn(pattern, lambda m: new, s)
    if n != 1:
        raise ValueError(f"expected one match for {pattern}, found {n}")
    return s2


def css(module):
    return "<style>\n" + (module / "module.css").read_text(encoding="utf-8") + "\n</style>"


def apply(page):
    src = (HEADER / "module.html").read_text(encoding="utf-8")
    a, b = div_block(src, '<div class="header-2026__overlay"')
    overlay = absolute(src[a:b])
    a, b = div_block(page, '<div class="header-2026__overlay"')
    page = page[:a] + overlay + page[b:]

    src = (FOOTER / "module.html").read_text(encoding="utf-8")
    a, b = div_block(src, '<div class="footer-2026-mega">')
    footer = absolute(src[a:b])
    a, b = div_block(page, '<div class="footer-2026-mega">')
    page = page[:a] + footer + page[b:]

    page = replace_tag(page, r'<link[^>]+module_Header_2026_Mega\.min\.css">', css(HEADER))
    page = replace_tag(page, r'<link[^>]+module_Footer_2026_Mega\.min\.css">', css(FOOTER))
    js = (FOOTER / "module.js").read_text(encoding="utf-8")
    page = replace_tag(page, r'<script src="[^"]+module_Footer_2026_Mega\.min\.js"></script>',
                       "<script>\n" + js + "\n</script>")
    return page.replace("</head>", FONT + "\n</head>", 1)


if __name__ == "__main__":
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.write_text(apply(src.read_text(encoding="utf-8")), encoding="utf-8")
    print("wrote", out)
