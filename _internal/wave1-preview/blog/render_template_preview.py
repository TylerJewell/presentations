"""Render a live blog post through the repo's blog post template, locally.

Fills the HubL in blog-technical/hubspot/blog-post-technical.html from a post's saved
API record (live/<slug>.meta.json) and a body (patched/ or live/), and links the
stylesheet deploy_template.py builds into scratchpad/hs-out/. The site header and footer
partials are left out; the preview covers the article and what follows it.

    py -3 _internal/wave1-preview/blog/render_template_preview.py <slug> [<slug> ...]
"""
import datetime
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
TEMPLATE = ROOT / "blog-technical" / "hubspot" / "blog-post-technical.html"
CSS = (ROOT / "scratchpad" / "hs-out" / "blog-technical.css").as_uri()

# Blog tag ids on the live blog, from GET /cms/v3/blogs/tags.
TAGS = {
    182648349237: "AI", 185575457098: "Multi-region", 185575457158: "Architect / CTO",
    186180851800: "Operations", 186180852042: "Security", 186180852064: "Edge / IoT",
    186180852252: "Resources", 186181358772: "Developer", 186181358859: "DevEx",
    186181358912: "Libraries", 186181359137: "News", 193596204105: "Demo",
    194011021621: "Orchestration", 194011021660: "Streaming", 194011021666: "Agents",
    194011021694: "Memory", 194011022260: "Distributed Systems", 212960094748: "Governance",
    218085193992: "Retired", 219530652736: "CAIO / CIO",
}


def widget(meta, name):
    return ((meta.get("widgets") or {}).get(name) or {}).get("body", {}).get("value") or ""


def render(slug):
    meta = json.loads((HERE / "live" / f"{slug}.meta.json").read_text(encoding="utf-8"))
    body_path = HERE / "patched" / f"{slug}.postBody.html"
    if not body_path.exists():
        body_path = HERE / "live" / f"{slug}.postBody.html"
    body = body_path.read_text(encoding="utf-8")
    tags = [TAGS.get(int(t), str(t)) for t in meta.get("tagIds") or []]
    tags = [t for t in tags if t != "Retired"]

    s = TEMPLATE.read_text(encoding="utf-8")
    s = re.sub(r"\A<!--.*?-->\s*", "", s, flags=re.S)
    s = re.sub(r"\{#.*?#\}", "", s, flags=re.S)
    s = s.replace('{{ require_css(get_asset_url("../css/blog-technical.css")) }}',
                  f'<link rel="stylesheet" href="{CSS}">')
    s = re.sub(r"\{\{ standard_(header|footer)_includes \}\}", "", s)
    s = re.sub(r"\{% (global_partial|boolean|image) [^%]*%\}", "", s)
    s = s.replace("{{ content.name|striptags }}", meta["name"])
    s = s.replace("{{ content.meta_description }}", meta.get("metaDescription", ""))

    date = datetime.datetime.fromisoformat(meta["publishDate"].replace("Z", "+00:00"))
    words = len(re.sub(r"<[^>]+>", " ", body).split())
    hero = '<header class="hero col">\n'
    if widget(meta, "eyebrow"):
        hero += f'<div class="kicker">{widget(meta, "eyebrow")}</div>\n'
    hero += f'<h1 class="title">{meta["name"]}</h1>\n'
    if widget(meta, "subtitle"):
        hero += f'<p class="standfirst">{widget(meta, "subtitle")}</p>\n'
    hero += (f'<div class="byline"><span class="au">{meta.get("authorName", "")}</span>'
             f'<span class="r"><time>{date:%B %d, %Y}</time> · {max(1, words // 300)} min read</span></div>\n'
             '</header>')
    s = re.sub(r'<header class="hero col">.*?</header>', lambda m: hero, s, count=1, flags=re.S)

    dev = re.search(r"\{% set developer = \[\] %\}.*?\{% if developer %\}(.*?)\{% endif %\}\n", s, re.S)
    s = s[:dev.start()] + (dev.group(1) if "Developer" in tags else "") + s[dev.end():]

    foot = re.search(r"\{% set tags = \[\] %\}.*?\{% endif %\}\s*(?=</article>)", s, re.S)
    links = "".join(f'<a href="#" rel="tag">{t}</a>' for t in tags)
    postfoot = (f'<div class="postfoot col"><p class="postfoot__h">Filed under</p>'
                f'<div class="tags">{links}</div></div>\n' if tags else "")
    s = s[:foot.start()] + postfoot + s[foot.end():]
    s = s.replace("{{ content.post_body }}", body)

    left = re.findall(r"\{\{|\{%", s)
    if left:
        sys.exit(f"{slug}: unrendered HubL remains: {len(left)}")
    out = HERE / "preview" / f"{slug}.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(s, encoding="utf-8")
    print("wrote", out, "Developer" in tags and "(Developer: line shown)" or "(not Developer: no line)")


for slug in sys.argv[1:]:
    render(slug)
