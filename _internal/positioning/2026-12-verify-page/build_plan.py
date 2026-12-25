#!/usr/bin/env python3
"""Render plan.md into plan.html, one page in the dark Akka styling.

    py -3 build_plan.py

Needs the `markdown` package. The page is read from disk; nothing is published.
"""
from pathlib import Path

import markdown

HERE = Path(__file__).resolve().parent
TITLE = "Akka Verify page: plan"

CSS = """
:root{--black:#000000;--medium-black:#141414;--white:#F1F1F1;--yellow:#FFCE4A;--blue:#00DBDD;--soft-grey:#A6A6A6;--medium-grey:#4E4E4E;--rule:#262626}
*{box-sizing:border-box}
html{scroll-padding-top:72px}
html,body{margin:0;background:var(--black);color:var(--white)}
body{font-family:'Instrument Sans',system-ui,-apple-system,'Segoe UI',sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
nav{position:sticky;top:0;z-index:2;background:var(--black);border-bottom:1px solid var(--rule)}
nav div{max-width:1040px;margin:0 auto;padding:14px 28px;display:flex;flex-wrap:wrap;gap:6px 26px;align-items:baseline}
nav b{font-weight:600;margin-right:auto}
nav a{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;text-decoration:none}
a{color:var(--blue)}
a:hover{text-decoration:underline}
main{max-width:1040px;margin:0 auto;padding:24px 28px 96px}
h1{font-size:46px;line-height:1.08;letter-spacing:-.025em;font-weight:700;margin:40px 0 24px;text-wrap:balance}
h2{font-size:29px;line-height:1.15;letter-spacing:-.015em;font-weight:700;margin:80px 0 18px;color:var(--yellow)}
h3{font-size:23px;line-height:1.25;letter-spacing:-.01em;font-weight:600;margin:64px 0 16px;padding-top:28px;border-top:1px solid var(--rule);text-wrap:balance}
p{margin:14px 0;max-width:820px}
ul,ol{padding-left:22px;max-width:820px}
li{margin:9px 0}
h1+ul{list-style:none;padding:0;color:var(--soft-grey);font-size:15.5px}
h1+ul strong{color:var(--white)}
strong{font-weight:600}
code{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:.84em;color:var(--soft-grey);overflow-wrap:anywhere}
/* the copy box of a section: its title, its paragraph and its outlined button, with the button's target beside it */
blockquote{margin:18px 0 22px;max-width:560px;padding:22px 24px 20px;background:var(--medium-black);border:1px solid var(--rule)}
blockquote p{margin:0 0 14px;color:var(--soft-grey)}
blockquote p:first-child{font-size:21px;line-height:1.3;color:var(--white)}
blockquote p:last-child{margin:18px 0 0;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}
blockquote a{display:inline-block;padding:9px 16px;border:1px solid var(--blue);color:var(--white);font-size:15px;line-height:1.2;text-decoration:none}
blockquote a:hover{background:var(--blue);color:#041016;text-decoration:none}
blockquote code{font-size:12px}
.scroller{overflow-x:auto;margin:20px 0 30px;scrollbar-width:thin;scrollbar-color:var(--medium-grey) var(--medium-black)}
.scroller::-webkit-scrollbar{height:10px}
.scroller::-webkit-scrollbar-track{background:var(--medium-black)}
.scroller::-webkit-scrollbar-thumb{background:var(--medium-grey);border-radius:0}
.scroller::-webkit-scrollbar-thumb:hover{background:var(--blue)}
table{border-collapse:collapse;width:100%;min-width:640px;font-size:15px;line-height:1.5;background:var(--medium-black)}
th{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--soft-grey);text-align:left;padding:12px 14px;border-bottom:1px solid var(--medium-grey)}
td{padding:12px 14px;border-top:1px solid var(--rule);vertical-align:top}
td:first-child{color:var(--soft-grey);font-variant-numeric:tabular-nums}
@media (max-width:640px){
  body{font-size:16px}
  nav div{padding:12px 18px}
  main{padding:8px 18px 72px}
  h1{font-size:33px}
  h2{font-size:24px;margin-top:60px}
  h3{font-size:20px;margin-top:48px}
  blockquote{padding:18px 18px 16px}
  blockquote p:first-child{font-size:19px}
}
"""

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(title)s</title>
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=optional" rel="stylesheet">
<style>%(css)s</style>
</head>
<body>
<nav><div><b>%(title)s</b>%(links)s</div></nav>
<main>
"""

# the nav's label for each second-level heading of plan.md, by the heading's opening words
NAV = [("1. Page narrative", "Narrative"), ("2. Sections", "Sections"), ("3. Open questions", "Questions"),
       ("Checks before", "Checks"), ("Sources", "Sources")]


def main():
    md = markdown.Markdown(extensions=["tables", "sane_lists", "toc"])
    body = md.convert((HERE / "plan.md").read_text(encoding="utf-8"))
    # A table scrolls inside its own container, so the page body never scrolls sideways.
    body = body.replace("<table>", '<div class="scroller"><table>').replace("</table>", "</table></div>")
    heads = {t["name"]: t["id"] for top in md.toc_tokens for t in top["children"]}
    links = ""
    for start, label in NAV:
        found = [i for name, i in heads.items() if name.startswith(start)]
        assert len(found) == 1, f"{len(found)} headings start with {start!r}"
        links += f'<a href="#{found[0]}">{label}</a>'
    page = HEAD % {"title": TITLE, "css": CSS, "links": links} + body + "\n</main>\n</body>\n</html>\n"
    (HERE / "plan.html").write_text(page, encoding="utf-8", newline="\n")
    print("wrote", HERE / "plan.html", len(page), "bytes")


if __name__ == "__main__":
    main()
