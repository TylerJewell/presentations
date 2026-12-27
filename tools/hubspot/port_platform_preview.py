#!/usr/bin/env python3
"""Stage the draft platform pages at akka.io/platform-preview/<page>, beside the live /platform/<page>.

Each draft is one self-contained file that its folder's build_single.py writes in _internal/positioning/. The staged
copy leaves out the review button and the source notes on each line, carries a noindex tag, and links to the other
staged pages where the draft links to a /platform/<page>. The site header and footer are part of each draft.

    python tools/hubspot/port_platform_preview.py          # build into scratchpad/hs-out/platform-preview/
    python tools/hubspot/port_platform_preview.py --push   # PUT the templates and publish the five staged pages

The live pages and their templates are not touched. The token comes from the gitignored scratchpad/.hs_env.
"""
import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from port_tour import _json_call, _curl, API, no_hubl, put_source, push_live  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
DRAFTS = ROOT / "_internal" / "positioning"
OUT = ROOT / "scratchpad" / "hs-out" / "platform-preview"
PAGES = {"overview": DRAFTS / "2026-12-corporate-positioning" / "v3" / "akka-platform-overview-draft.html",
         **{p: DRAFTS / f"2026-12-{p}-page" / f"akka-{p}-draft.html" for p in ("specify", "sdk", "verify", "optimize")}}
SLUG = "platform-preview/"
REVIEW_ATTR = re.compile(r'\s(?:data-src|data-ref|data-badge)="[^"]*"')
REVIEW_JS = r"  var labels = \{ deck: .*?(?=  document\.addEventListener\('click', function \(e\) \{\n    var b = e\.target\.closest\('\[data-copy\]'\))"
ANNOTATION = "<!--\n    templateType: page\n    isAvailableForNewContent: false\n    label: Platform page draft - {}\n-->\n"


def one(pattern, repl, s, what):
    s, n = re.subn(pattern, lambda m: repl, s, flags=re.S)
    if n != 1:
        sys.exit(f"{what}: {n} matches, not 1")
    return s


def render(name, path):
    s = path.read_text(encoding="utf-8")
    s = one(REVIEW_JS, "", s, f"{name}: review script")
    s = REVIEW_ATTR.sub("", s)
    a, b = s.index("<main"), s.index("</main>")
    s = s[:a] + re.sub(r'https://akka\.io/platform/(%s)(?=["#])' % "|".join(PAGES), r"/" + SLUG + r"\1", s[a:b]) + s[b:]
    for bad in ("Tyler", "DRAFT", "CCS Medical", "rv-dock\"", "data-ref"):
        if bad in s:
            sys.exit(f"{name}: {bad!r} is left in the staged page")
    no_hubl(name, s)
    s = one("</head>", '<meta name="robots" content="noindex, nofollow">\n{{ standard_header_includes }}\n</head>', s, f"{name}: head")
    s = one("</body>", "{{ standard_footer_includes }}\n</body>", s, f"{name}: body")
    return ANNOTATION.format(name) + s, re.search(r"<title>(.*?)</title>", s).group(1)


def publish(name, path, title):
    template, slug = "custom-templates/platform-preview-" + name + ".html", SLUG + name
    put_source(template, path)
    found = json.loads(_curl([API + "/cms/v3/pages/site-pages?limit=5&slug=" + slug]))
    pid = next((p["id"] for p in found.get("results", []) if p["slug"] == slug), None)
    body = {"name": "Platform page draft - " + name, "slug": slug, "templatePath": template, "htmlTitle": title,
            "state": "PUBLISHED", "publishImmediately": True, "language": "en", "subcategory": "site_page"}
    r = json.loads(_json_call("PATCH", "/cms/v3/pages/site-pages/" + pid, body) if pid
                   else _json_call("POST", "/cms/v3/pages/site-pages", body))
    pid = pid or r.get("id") or sys.exit(f"{name}: page publish failed: {str(r)[:300]}")
    push_live(pid, "https://akka.io/" + slug)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--push", action="store_true")
    a = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    built = {}
    for name, path in PAGES.items():
        text, title = render(name, path)
        built[name] = (OUT / f"platform-preview-{name}.html", title)
        built[name][0].write_text(text, encoding="utf-8")
        print("built", name, f"{len(text.encode()):,} bytes")
    if a.push:
        for name, (path, title) in built.items():
            publish(name, path, title)
