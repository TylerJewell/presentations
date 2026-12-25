#!/usr/bin/env python3
"""Write akka-platform-overview-draft.html: overview.html as one file, with every stylesheet and script in assets/ inlined.

    py -3 build_single.py

The copy opens on a phone from a message or a file manager, where a folder of assets does not travel with the page.
Web fonts and the favicon stay as links. The phone app renders HTML under about 0.5 MB, so a larger result is an error.
"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
LIMIT = 500_000


def inline(match, tag):
    text = (HERE / match.group(1)).read_text(encoding="utf-8").strip()
    # a closing tag inside the inlined text would end the element early
    assert f"</{tag}" not in text.lower(), f"{match.group(1)} contains </{tag}"
    return f"<{tag}>\n{text}\n</{tag}>"


page = (HERE / "overview.html").read_text(encoding="utf-8")
page = re.sub(r'<link rel="stylesheet" href="(assets/[^"]+\.css)">', lambda m: inline(m, "style"), page)
page = re.sub(r'<script src="(assets/[^"]+\.js)"></script>', lambda m: inline(m, "script"), page)
assert not re.search(r'(?:href|src)="assets/', page), "an assets/ file is still linked"

out = HERE / "akka-platform-overview-draft.html"
out.write_bytes(page.encode("utf-8"))
size = out.stat().st_size
assert size < LIMIT, f"{size:,} bytes is over the {LIMIT:,} byte limit"
print(f"{out.name}: {size:,} bytes")
