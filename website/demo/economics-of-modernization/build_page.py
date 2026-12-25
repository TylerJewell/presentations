"""Renders draft.md as a local review page, economics-of-modernization.html, in the Akka blog's look.

Each figure block in the draft (a blockquote opening "**Figure N** **headline**") becomes a looping, muted video from
figures/out/figNN.mp4 with its poster figNN.png. A figure whose files are not rendered yet shows its description.
Note markers such as [3] link to the notes at the end.

    py -3 build_page.py
"""
import html
import re
from pathlib import Path

import markdown

HERE = Path(__file__).parent
SRC = HERE / "draft.md"
OUT = HERE / "economics-of-modernization.html"
FIGS = HERE / "figures" / "out"

FIGURE = re.compile(r"(?m)^> \*\*Figure (\d+)\*\* \*\*(.+?)\*\*\n((?:^>.*\n?)*)")


# A figure plays once when half of it is on screen and holds its last frame. A click pauses it while it plays and
# replays it once it has ended. The handlers are inline attributes because the blog port strips script elements.
PLAY_ONCE = ('title="Click to pause or replay" '
             'onloadedmetadata="var v=this;new IntersectionObserver(function(es,o){es.forEach(function(x){if(x.isIntersecting){v.play();o.disconnect()}})},'
             '{threshold:.5}).observe(v)" '
             'onclick="var v=this;if(v.ended){v.currentTime=0;v.play()}else if(v.paused){v.play()}else{v.pause()}"')


def figure_html(m):
    n, head, rest = int(m.group(1)), m.group(2).strip(), m.group(3)
    lines = [re.sub(r"^> ?", "", l) for l in rest.strip().splitlines()]
    source = next((l.strip("* ") for l in lines if l.startswith("*")), "")
    body = " ".join(l for l in lines if not l.startswith("*")).strip()
    mp4, png = FIGS / f"fig{n:02d}.mp4", FIGS / f"fig{n:02d}.png"
    if mp4.exists():
        media = (f'<video muted playsinline preload="metadata" poster="figures/out/{png.name}" '
                 f'aria-label="{html.escape(head)}" {PLAY_ONCE}><source src="figures/out/{mp4.name}" type="video/mp4"></video>')
    else:
        media = f'<div class="pending"><span>Figure {n} is not rendered yet.</span><p>{html.escape(body)}</p></div>'
    src = f'<p class="src">{html.escape(source)}</p>' if source else ""
    return (f'\n<figure id="figure-{n}"><div class="frame">{media}</div><figcaption><span class="fn">Figure {n}</span>'
            f'<b>{html.escape(head)}</b>{src}</figcaption></figure>\n')


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def build():
    md = SRC.read_text(encoding="utf-8")
    title = md.splitlines()[0].lstrip("# ").strip()
    body_md = "\n".join(md.splitlines()[1:])
    # Lede and byline: the first two paragraphs after the title.
    paras = body_md.strip().split("\n\n")
    lede, byline, rest = paras[0].replace("\n", " "), paras[1].strip(), "\n\n".join(paras[2:])
    rest = FIGURE.sub(figure_html, rest + "\n")
    # The plain "Sections" list becomes a linked contents list.
    sec = re.search(r"(?ms)^## Sections\n\n(.+?)\n\n## ", rest)
    if sec:
        items = [l.split(". ", 1) for l in sec.group(1).splitlines() if ". " in l]
        toc = "".join(f'<li><span>{html.escape(r)}</span><a href="#{slug(t)}">{html.escape(t)}</a></li>' for r, t in items)
        rest = rest.replace(sec.group(0), f'<nav class="toc"><p class="label">Sections</p><ol>{toc}</ol></nav>\n\n## ')
    out = markdown.markdown(rest, extensions=["tables", "sane_lists"])
    out = re.sub(r"<h2>(.+?)</h2>", lambda m: f'<h2 id="{slug(html.unescape(m.group(1)))}">{m.group(1)}</h2>', out)
    out = out.replace('<h2 id="tl-dr">TL;DR</h2>', '<p class="label">TL;DR</p>')
    out = re.sub(r"<p class=\"label\">TL;DR</p>\s*<ul>(.+?)</ul>", r'<section class="tldr"><p class="label">TL;DR</p><ul>\1</ul></section>', out, flags=re.S)
    out = re.sub(r"(?<=[\w.)%\]])\[(\d+)\]", r'<sup><a href="#note-\1">\1</a></sup>', out)
    notes = re.search(r'(<h2 id="notes">Notes</h2>\s*<ol>)(.+?)(</ol>)', out, re.S)
    if notes:
        n = iter(range(1, 999))
        items = re.sub(r"<li>", lambda m: f'<li id="note-{next(n)}">', notes.group(2))
        out = out.replace(notes.group(0), f'<section class="notes">{notes.group(1)}{items}{notes.group(3)}</section>')
    out = re.sub(r"<table>", '<div class="scroller"><table>', out).replace("</table>", "</table></div>")
    OUT.write_text(PAGE.format(title=html.escape(title), lede=html.escape(lede), byline=html.escape(byline), body=out),
                   encoding="utf-8", newline="\n")
    print(OUT, f"{len(md.split())} words")


PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{lede}">
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=optional" rel="stylesheet">
<style>
:root{{
  --black:#000000; --medium-black:#141414; --white:#F1F1F1; --yellow:#FFCE4A; --blue:#00DBDD;
  --soft-grey:#A6A6A6; --medium-grey:#4E4E4E; --line:#262626;
  --sans:"Instrument Sans",system-ui,sans-serif; --mono:"JetBrains Mono",ui-monospace,monospace;
}}
*{{box-sizing:border-box}}
html{{background:var(--black)}}
body{{margin:0;background:var(--black);color:var(--white);font:400 18px/1.65 var(--sans)}}
main{{max-width:760px;margin:0 auto;padding:72px 16px 120px}}
h1{{font:700 clamp(36px,6vw,58px)/1.05 var(--sans);letter-spacing:-.03em;margin:0 0 22px}}
.lede{{font-size:22px;line-height:1.45;color:var(--white);margin:0 0 18px}}
.byline{{font:500 13px/1 var(--mono);color:var(--soft-grey);text-transform:uppercase;letter-spacing:.12em;margin:0 0 44px}}
.label{{font:600 12px/1 var(--mono);text-transform:uppercase;letter-spacing:.16em;color:var(--yellow);margin:0 0 14px}}
.tldr{{background:var(--medium-black);padding:26px 28px 10px;margin:0 0 40px}}
.tldr ul{{margin:0;padding-left:20px}} .tldr li{{margin:0 0 14px}}
.toc{{margin:0 0 56px}} .toc ol{{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}}
.toc li{{display:flex;gap:16px;padding:9px 0;border-bottom:1px solid var(--line);font-size:16px;line-height:1.35}}
.toc li span{{flex:0 0 44px;font:500 13px/1.6 var(--mono);color:var(--soft-grey)}}
a{{color:var(--blue);text-decoration:none}} a:hover{{text-decoration:underline}}
.toc a{{color:var(--white)}} .toc a:hover{{color:var(--blue)}}
h2{{font:700 30px/1.15 var(--sans);letter-spacing:-.02em;margin:72px 0 20px;scroll-margin-top:24px}}
p{{margin:0 0 20px}} strong{{font-weight:600}}
ul,ol{{margin:0 0 22px;padding-left:24px}} li{{margin:0 0 10px}}
sup{{font:600 11px/0 var(--mono);margin-left:1px}} sup a{{color:var(--yellow)}}
figure{{margin:40px -120px 44px}}
.frame{{background:var(--black);border:1px solid var(--line);aspect-ratio:16/9;overflow:hidden}}
.frame video{{display:block;width:100%;height:100%;object-fit:contain;cursor:pointer}}
.pending{{height:100%;display:flex;flex-direction:column;justify-content:center;padding:32px 40px;color:var(--soft-grey)}}
.pending span{{font:600 12px/1 var(--mono);text-transform:uppercase;letter-spacing:.14em;color:var(--yellow);margin-bottom:14px}}
.pending p{{margin:0;font-size:17px}}
figcaption{{padding:14px 120px 0;font-size:16px;line-height:1.45}}
figcaption .fn{{display:block;font:600 11px/1 var(--mono);text-transform:uppercase;letter-spacing:.14em;color:var(--soft-grey);margin-bottom:8px}}
figcaption b{{font-weight:600}} figcaption .src{{margin:6px 0 0;font-size:13px;color:var(--soft-grey)}}
.scroller{{overflow-x:auto;margin:0 0 26px;scrollbar-width:thin;scrollbar-color:var(--medium-grey) var(--medium-black)}}
.scroller::-webkit-scrollbar{{height:10px}} .scroller::-webkit-scrollbar-track{{background:var(--medium-black)}}
.scroller::-webkit-scrollbar-thumb{{background:var(--medium-grey);border-radius:0}} .scroller::-webkit-scrollbar-thumb:hover{{background:var(--blue)}}
table{{width:100%;border-collapse:collapse;font-size:15px;line-height:1.4;font-variant-numeric:tabular-nums;min-width:560px}}
th{{text-align:left;font:600 11px/1.3 var(--mono);text-transform:uppercase;letter-spacing:.1em;color:var(--soft-grey);padding:10px 12px 10px 0;border-bottom:1px solid var(--medium-grey)}}
td{{padding:10px 12px 10px 0;border-bottom:1px solid var(--line);vertical-align:top}}
tr:last-child td{{font-weight:600}}
.notes{{margin-top:56px;font-size:14px;line-height:1.5;color:var(--soft-grey)}}
.notes h2{{font-size:22px;color:var(--white)}} .notes li{{margin:0 0 10px;scroll-margin-top:24px}}
.notes li:target{{color:var(--white)}}
@media (max-width:1040px){{figure{{margin:36px 0 40px}} figcaption{{padding:12px 0 0}}}}
@media (max-width:560px){{body{{font-size:17px}} main{{padding-top:44px}} h2{{font-size:25px;margin-top:56px}} .lede{{font-size:19px}}}}
</style>
</head>
<body>
<main>
<article>
<h1>{title}</h1>
<p class="lede">{lede}</p>
<p class="byline">{byline}</p>
{body}
</article>
</main>
</body>
</html>
"""

if __name__ == "__main__":
    build()
