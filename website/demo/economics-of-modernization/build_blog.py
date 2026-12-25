"""Writes blog-technical/economics-of-modernization-with-ai.html, the source tools/blog-technical/port.py publishes, from
the local review page economics-of-modernization.html.

The blog source follows the structure of the other akka.io blog posts: it links the shared theme
(blog-technical/theme/base.css) and uses its hero, byline, TL;DR note, sections list, Section I to N headings, wide
figures, scrolling tables and a notes footer. Figure paths point at figures/out in this folder; port.py hosts them.

    py -3 build_page.py && py -3 build_blog.py
"""
import re
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parents[2]
SRC = HERE / "economics-of-modernization.html"
OUT = ROOT / "blog-technical" / "economics-of-modernization-with-ai.html"
FIGS = "../website/demo/economics-of-modernization/figures/out/"
WORDS_PER_MINUTE = 230

page = SRC.read_text(encoding="utf-8")
title = re.search(r"<h1>(.*?)</h1>", page, re.S).group(1)
lede = re.search(r'<p class="lede">(.*?)</p>', page, re.S).group(1)
author = re.search(r'<p class="byline">(.*?)</p>', page, re.S).group(1)
body = re.search(r'<p class="byline">.*?</p>(.*)</article>', page, re.S).group(1).strip()

# Notes leave the body first, so the sections that follow see only the article itself.
notes = re.search(r'<section class="notes"><h2 id="notes">Notes</h2>\s*(<ol>.*?</ol>)</section>', body, re.S)
body = body.replace(notes.group(0), "")
minutes = round(len(re.sub(r"<[^>]+>", " ", body).split()) / WORDS_PER_MINUTE)

body = re.sub(r'<section class="tldr"><p class="label">TL;DR</p>\s*<ul>(.*?)</ul>\s*</section>',
              r'<div class="enote">\n<b>TL;DR</b>\n<ul>\1</ul>\n</div>', body, flags=re.S)
body = re.sub(r'<nav class="toc"><p class="label">Sections</p><ol>(.*?)</ol></nav>',
              lambda m: '<nav class="toc">\n<p class="toc-label">Sections</p>\n<ul>\n' + re.sub(
                  r'<li><span>(.*?)</span><a href="(.*?)">(.*?)</a></li>',
                  r'<li><a href="\2"><span class="num">\1</span><span class="ttl">\3</span></a></li>\n',
                  m.group(1)) + '</ul>\n</nav>', body, flags=re.S)
NUMERIC = re.compile(r"^(none|about )?[$£]?[\d.,]+( ?(%|million|billion|hours?))?( to [$£]?[\d.,]+( ?(%|million|billion|hours?))?)?$")


def table(m):
    """A table of up to three columns stays in the reading column; a wider one takes the wide measure. A column whose
    body cells are all figures is right-aligned, and a Total row is marked."""
    t = m.group(1)
    rows = re.findall(r"<tr>(.*?)</tr>", t, re.S)
    cells = [re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", r, re.S) for r in rows]
    ncol = max(len(c) for c in cells)
    numeric = [c > 0 and all(NUMERIC.match(re.sub(r"<[^>]+>", "", row[c]).strip()) for row in cells[1:] if c < len(row))
               for c in range(ncol)]
    # Value columns align together: one column of text beside a column of figures keeps the whole table left-aligned.
    if not all(numeric[1:]):
        numeric = [False] * ncol

    def mark(row_html):
        i = iter(range(ncol))
        return re.sub(r"<(t[hd])>", lambda c: f'<{c.group(1)} class="num">' if numeric[next(i)] else f"<{c.group(1)}>", row_html)

    t = re.sub(r"<tr>(.*?)</tr>", lambda r: "<tr>" + mark(r.group(1)) + "</tr>", t, flags=re.S)
    t = re.sub(r"<tr>(\s*<td>Total)", r'<tr class="total">\1', t)
    return f'<div class="table-scroll{" tight" if ncol <= 3 else ""}">{t}</div>'


body = re.sub(r'<div class="scroller">(<table>.*?</table>)</div>', table, body, flags=re.S)
# Adjacent note markers share one superscript with a comma, so [1][16] reads "1, 16" and not "116".
while "</a></sup><sup><a" in body:
    body = body.replace("</a></sup><sup><a", "</a>, <a")


def figure(m):
    n, media, head, src = m.group(1), m.group(2), m.group(3), m.group(4) or ""
    media = media.replace('"figures/out/', f'"{FIGS}').replace("<video ", '<video style="display:block;width:100%;height:auto" ')
    cap = f"\n  <figcaption>{src}</figcaption>" if src else ""
    return (f'<div class="wide">\n<figure class="viz" id="figure-{n}">\n  <p class="viz-title">Figure {n}</p>\n'
            f'  <h4>{head}</h4>\n  <div class="plot-wrap"><div class="plate plate--flush">{media}</div></div>{cap}\n'
            f'</figure>\n</div>')


body = re.sub(r'<figure id="figure-(\d+)"><div class="frame">(.*?)</div><figcaption><span class="fn">Figure \d+</span>'
              r'<b>(.*?)</b>(?:<p class="src">(.*?)</p>)?</figcaption></figure>', figure, body, flags=re.S)

STYLE = """.plate video{cursor:pointer}
nav.toc{margin:0 0 34px}
nav.toc .toc-label{font-family:var(--display);font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.18em;color:var(--accent);margin:0 0 10px}
nav.toc ul{list-style:none;margin:0;padding:0}
nav.toc li{margin:0}
nav.toc a{display:flex;align-items:baseline;gap:10px;padding:7px 0;border-bottom:1px solid var(--rule);color:var(--ink);text-decoration:none}
nav.toc li:last-child a{border-bottom:0}
nav.toc a:hover{color:var(--link)}
nav.toc .num{flex:0 0 44px;font-family:var(--mono);font-size:11.5px;font-weight:600;color:var(--mute);font-variant-numeric:tabular-nums}
nav.toc .ttl{font-family:var(--display);font-size:14px;font-weight:600;letter-spacing:-0.004em}
.body h2{scroll-margin-top:96px}
.body sup{font-size:11px;line-height:0;margin-left:1px}
.body sup a{color:var(--accent);text-decoration:none}
.table-scroll thead th{color:var(--accent);border-bottom:1px solid var(--accent)}
.table-scroll tbody td:first-child{color:var(--ink)}
.table-scroll tbody tr:nth-child(even) td{background:var(--paper-2)}
.table-scroll th.num,.table-scroll td.num{text-align:right;font-variant-numeric:tabular-nums}
.table-scroll tbody tr.total td{font-weight:600;color:var(--accent);background:rgba(255,206,74,0.07);border-top:1px solid var(--accent);border-bottom:1px solid var(--accent)}
.body ol.notes{margin:0;padding-left:24px}
.body ol.notes li{margin:0 0 10px;font-size:14px;line-height:1.55;color:var(--mute);scroll-margin-top:96px}
.body ol.notes li::marker{color:var(--mute)}
.body ol.notes li:target{color:var(--ink)}"""

doc = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} — Akka</title>
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Roboto:wght@300;400;500;700&family=Roboto+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="theme/base.css">
<style>
{STYLE}
</style>
</head>
<body>

<article>

<header class="hero col">
  <h1 class="title">{title}</h1>
  <p class="standfirst">{lede}</p>
  <div class="byline">
    <div><span class='au'>{author}</span></div>
    <div class="r">{minutes} min read</div>
  </div>
</header>

<div class="body col">

{body}

<div class="postfoot">
<p class="postfoot__h">Notes</p>
{notes.group(1).replace('<ol>', '<ol class="notes">', 1)}
</div>

</div>

</article>

</body>
</html>
"""
OUT.write_text(doc, encoding="utf-8", newline="\n")
print(OUT, f"{minutes} min read, {doc.count('<h2')} sections, {doc.count('figure class=\"viz\"')} figures")
