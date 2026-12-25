#!/usr/bin/env python3
"""Render positioning.md and decisions.md into review.html, one page in the dark Akka styling.

    py -3 build_review.py

Needs the `markdown` package. The page is read from disk; nothing is published.
"""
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
p{margin:14px 0;max-width:860px}
ul,ol{padding-left:24px;max-width:860px}
li{margin:8px 0}
h1+ul{list-style:none;padding:0;color:var(--soft-grey);font-size:15.5px}
h1+ul strong{color:var(--white)}
strong{font-weight:600}
code{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:.84em;color:var(--soft-grey);overflow-wrap:anywhere}
.scroller{overflow-x:auto;margin:20px 0 30px;scrollbar-width:thin;scrollbar-color:var(--medium-grey) var(--medium-black)}
.scroller::-webkit-scrollbar{height:10px}
.scroller::-webkit-scrollbar-track{background:var(--medium-black)}
.scroller::-webkit-scrollbar-thumb{background:var(--medium-grey);border-radius:0}
.scroller::-webkit-scrollbar-thumb:hover{background:var(--blue)}
table{border-collapse:collapse;width:100%;min-width:720px;font-size:15px;line-height:1.5;background:var(--medium-black)}
th{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--soft-grey);text-align:left;padding:12px 14px;border-bottom:1px solid var(--medium-grey)}
td{padding:12px 14px;border-top:1px solid var(--rule);vertical-align:top}
#positioning td:first-child{white-space:nowrap;color:var(--soft-grey)}
#map+.scroller td:first-child{width:1%;color:var(--soft-grey);font-variant-numeric:tabular-nums}
@media (max-width:640px){
  body{font-size:16px}
  nav div{padding:12px 18px}
  main{padding:8px 18px 72px}
  h1{font-size:33px}
  h2{font-size:24px;margin-top:56px}
}
"""

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Akka corporate positioning, version 3</title>
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=optional" rel="stylesheet">
<style>%s</style>
</head>
<body>
<nav><div><b>Akka corporate positioning, version 3</b><a href="#positioning">Positioning</a><a href="#decisions">Decisions</a><a href="#map">The 17 from v2</a><a href="overview.html">Overview draft</a></div></nav>
<main>
"""

MAP_HEADING = "<h2>Where each v2 decision is settled</h2>"


def render(name):
    html = markdown.markdown((HERE / name).read_text(encoding="utf-8"), extensions=["tables", "sane_lists"])
    # A table scrolls inside its own container, so the page body never scrolls sideways.
    return html.replace("<table>", '<div class="scroller"><table>').replace("</table>", "</table></div>")


def main():
    decisions = render("decisions.md")
    assert MAP_HEADING in decisions, "the heading of the closing table was renamed"
    decisions = decisions.replace(MAP_HEADING, MAP_HEADING.replace("<h2>", '<h2 id="map">'))
    page = (HEAD % CSS) + f'<article id="positioning">\n{render("positioning.md")}\n</article>\n<article id="decisions">\n{decisions}\n</article>\n</main>\n</body>\n</html>\n'
    (HERE / "review.html").write_text(page, encoding="utf-8", newline="\n")
    print("wrote", HERE / "review.html", len(page), "bytes")


if __name__ == "__main__":
    main()
