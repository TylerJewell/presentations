#!/usr/bin/env python3
"""Publish the blog band at the foot of the akka.io home page.

website/home-blog/band.html holds the band between band:start and band:end: the lead post of the blog index,
with its art, tag line, summary and a Read link. Change the band there and re-run --push.

    python tools/hubspot/port_home_blog.py --push   # PUT the module, set the home layout, publish home

--push places the band and orders the home page by port_tour.HOME_ORDER, backing up the home page draft first
(scratchpad/hs-out/home-page-<id>-<time>.json). The token comes from the gitignored scratchpad/.hs_env.
"""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from port_tour import HOME_MODULES, put_source, home_layout  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "website" / "home-blog"
OUT = ROOT / "scratchpad" / "hs-out"
MODULE, LABEL = HOME_MODULES["widget_home_blog_band"]

MODULE_HEADER = """<!-- Home blog band: the lead post of the blog index. Built by tools/hubspot/port_home_blog.py from
     website/home-blog/band.html; edit that and re-run the port rather than editing this module.
     Every class is scoped under .hbb. -->
"""


def build():
    text = (SRC / "band.html").read_text(encoding="utf-8")
    block = text[text.index("<!-- band:start"):text.index("<!-- band:end -->")]
    block = block[block.index("-->") + 3:].strip() + "\n"
    for d in ("{{", "{%", "{#"):
        if d in block:
            sys.exit(f"band.html: HubL delimiter {d!r} in the band")
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "home-blog-band.module.html"
    path.write_text(MODULE_HEADER + block, encoding="utf-8")
    return path


def put_module(module_html):
    meta = {"global": False, "content_types": ["LANDING_PAGE", "SITE_PAGE"], "host_template_types": ["PAGE"],
            "label": LABEL, "is_available_for_new_content": True}
    files = {"meta.json": json.dumps(meta, indent=2), "fields.json": "[]", "module.css": "", "module.js": ""}
    for name, text in files.items():
        p = OUT / ("home-blog-band." + name)
        p.write_text(text, encoding="utf-8")
        put_source(f"{MODULE}/{name}", p)
    put_source(f"{MODULE}/module.html", module_html)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--push", action="store_true")
    a = ap.parse_args()
    if a.push:
        put_module(build())
        home_layout()
