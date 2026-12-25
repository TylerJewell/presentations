#!/usr/bin/env python3
"""Render plan.md and changes-from-v1.md into review.html, one page in the dark Akka styling.

    py -3 build_review.py

Needs the `markdown` package. The page is read from disk; nothing is published.
"""
import re
from pathlib import Path

import markdown

HERE = Path(__file__).resolve().parent

CSS = """
:root{--black:#000000;--medium-black:#141414;--white:#F1F1F1;--yellow:#FFCE4A;--blue:#00DBDD;--soft-grey:#A6A6A6;--medium-grey:#4E4E4E;--rule:#262626}
*{box-sizing:border-box}
html{scroll-padding-top:72px}
html,body{margin:0;background:var(--black);color:var(--white)}
body{font-family:'Instrument Sans',system-ui,-apple-system,'Segoe UI',sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
nav{position:sticky;top:0;z-index:2;background:var(--black);border-bottom:1px solid var(--rule)}
nav div{max-width:1120px;margin:0 auto;padding:14px 28px;display:flex;flex-wrap:wrap;gap:6px 26px;align-items:baseline}
nav b{font-weight:600;margin-right:auto}
nav a{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;text-decoration:none}
a{color:var(--blue)}
a:hover{text-decoration:underline}
main{max-width:1120px;margin:0 auto;padding:24px 28px 96px}
article+article{margin-top:96px;padding-top:40px;border-top:1px solid var(--medium-grey)}
h1{font-size:46px;line-height:1.08;letter-spacing:-.025em;font-weight:700;margin:40px 0 24px;text-wrap:balance}
h2{font-size:29px;line-height:1.15;letter-spacing:-.015em;font-weight:700;margin:72px 0 18px;color:var(--yellow)}
h3{font-size:21px;line-height:1.25;font-weight:600;margin:48px 0 12px}
p{margin:14px 0;max-width:860px}
ul,ol{padding-left:24px;max-width:860px}
li{margin:8px 0}
h1+ul{list-style:none;padding:0;color:var(--soft-grey);font-size:15.5px}
h1+ul strong{color:var(--white)}
strong{font-weight:600}
code{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:.84em;color:var(--soft-grey);overflow-wrap:anywhere}
blockquote{margin:22px 0 30px;padding:0;max-width:940px}
blockquote p{max-width:none;font-size:25px;line-height:1.35;letter-spacing:-.01em;font-weight:500}
.mk{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:.72em;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--soft-grey);white-space:nowrap}
.mk.d{color:var(--yellow)}
.scroller{overflow-x:auto;margin:20px 0 30px;scrollbar-width:thin;scrollbar-color:var(--medium-grey) var(--medium-black)}
.scroller::-webkit-scrollbar{height:10px}
.scroller::-webkit-scrollbar-track{background:var(--medium-black)}
.scroller::-webkit-scrollbar-thumb{background:var(--medium-grey);border-radius:0}
.scroller::-webkit-scrollbar-thumb:hover{background:var(--blue)}
table{border-collapse:collapse;width:100%;min-width:720px;font-size:15px;line-height:1.5;background:var(--medium-black)}
th{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--soft-grey);text-align:left;padding:12px 14px;border-bottom:1px solid var(--medium-grey)}
td{padding:12px 14px;border-top:1px solid var(--rule);vertical-align:top}
table.num td:first-child,table.num th:first-child{width:1%;white-space:nowrap;color:var(--soft-grey);font-variant-numeric:tabular-nums}
#decisions+ol>li{margin:16px 0;padding-left:6px}
#decisions+ol>li::marker{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:.8em;font-weight:600;color:var(--yellow)}
@media (max-width:640px){
  body{font-size:16px}
  nav div{padding:12px 18px}
  main{padding:8px 18px 72px}
  h1{font-size:33px}
  h2{font-size:24px;margin-top:56px}
  blockquote p{font-size:20px}
}
"""

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Akka positioning and site plan, version 2</title>
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=optional" rel="stylesheet">
<style>%s</style>
</head>
<body>
<nav><div><b>Akka positioning and site plan, version 2</b><a href="#plan">Plan</a><a href="#decisions">Open decisions</a><a href="#changes">Changes from v1</a></div></nav>
<main>
"""


def marks(html):
    """Set the status marks of the plan in small capitals: (deck N), (live) and the word draft."""
    parts = re.split(r"(<code>.*?</code>)", html, flags=re.S)
    for i in range(0, len(parts), 2):
        t = parts[i]
        t = re.sub(r"\((deck [0-9][0-9, to]*)\)", r'<span class="mk">\1</span>', t)
        t = t.replace("(live)", '<span class="mk">live</span>')
        t = t.replace("(draft)", '<span class="mk d">draft</span>')
        t = re.sub(r"\(draft(?=[ ,])", '(<span class="mk d">draft</span>', t)
        parts[i] = t
    return "".join(parts)


def render(name):
    html = markdown.markdown((HERE / name).read_text(encoding="utf-8"), extensions=["tables", "sane_lists"])
    # A table scrolls inside its own container, so the page body never scrolls sideways.
    html = html.replace("<table>", '<div class="scroller"><table>').replace("</table>", "</table></div>")
    # A table whose first column is a row number keeps that column narrow.
    html = re.sub(r'<table>(?=\s*<thead>\s*<tr>\s*<th>(?:#|Order)</th>)', '<table class="num">', html)
    return marks(html)


def main():
    plan = render("plan.md").replace("<h2>8. Open decisions for Tyler</h2>", '<h2 id="decisions">8. Open decisions for Tyler</h2>')
    assert 'id="decisions"' in plan, "the open decisions heading was renamed"
    page = (HEAD % CSS) + f'<article id="plan">\n{plan}\n</article>\n<article id="changes">\n{render("changes-from-v1.md")}\n</article>\n</main>\n</body>\n</html>\n'
    (HERE / "review.html").write_text(page, encoding="utf-8", newline="\n")
    print("wrote", HERE / "review.html", len(page), "bytes")


if __name__ == "__main__":
    main()
