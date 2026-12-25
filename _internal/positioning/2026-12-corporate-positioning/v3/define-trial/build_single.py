#!/usr/bin/env python3
"""Write akka-platform-overview-draft.html: overview.html as one file, with every stylesheet and script in assets/ inlined.

    py -3 build_single.py

The copy opens on a phone from a message or a file manager, where a folder of assets does not travel with the page.
Web fonts and the favicon stay as links. The phone app renders HTML under about 0.5 MB, so a larger result is an error.

The copy leaves out what a browser does not render: comments in the page and the stylesheets, comments that fill
whole lines of a script, indentation and blank lines. Indentation stays in the scripts, where a line can be part of
a template string.
"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
LIMIT = 500_000


def lines(text, strip):
    return "\n".join(strip(line) for line in text.splitlines() if line.strip())


def css(text):
    return lines(re.sub(r"/\*.*?\*/", "", text, flags=re.S), str.strip)


def js(text):
    return lines(re.sub(r"(?m)^[ \t]*/\*(?:[^*]|\*(?!/))*\*/[ \t]*\n", "", text), str.rstrip)


def html(text):
    return lines(re.sub(r"<!--.*?-->", "", text, flags=re.S), str.strip)


def inline(match, tag, small):
    text = small((HERE / match.group(1)).read_text(encoding="utf-8"))
    # a closing tag inside the inlined text would end the element early
    assert f"</{tag}" not in text.lower(), f"{match.group(1)} contains </{tag}"
    return f"<{tag}>\n{text}\n</{tag}>"


page = html((HERE / "overview.html").read_text(encoding="utf-8"))
page = re.sub(r'<link rel="stylesheet" href="(assets/[^"]+\.css)">', lambda m: inline(m, "style", css), page)
page = re.sub(r'<script src="(assets/[^"]+\.js)"></script>', lambda m: inline(m, "script", js), page)
assert not re.search(r'(?:href|src)="assets/', page), "an assets/ file is still linked"

out = HERE / "akka-platform-overview-draft.html"
out.write_bytes(page.encode("utf-8"))
size = out.stat().st_size
assert size < LIMIT, f"{size:,} bytes is over the {LIMIT:,} byte limit"
print(f"{out.name}: {size:,} bytes")
