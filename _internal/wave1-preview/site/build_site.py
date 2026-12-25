"""Build a local copy of akka.io and akka.ai with the Wave 1 changes applied.

    py -3 _internal/wave1-preview/site/fetch.py        # once: cache the live pages
    py -3 _internal/wave1-preview/site/build_site.py   # build into site/akka.io and site/akka.ai
    py -3 _internal/wave1-preview/site/serve.py        # akka.io on :8701, akka.ai on :8702

Each page starts from the live HTML. The builder applies the difference between what
HubSpot publishes today and what the repo builds now, then puts the new header and footer
in. Links to pages in the copy stay local; every other link goes to the live site.
"""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
DATA = ROOT / "_internal" / "site-refresh-2026-10-data"
LIVE, CACHE, PUB = DATA / "live", DATA / "live-site", DATA / "published"
HS_OUT = ROOT / "scratchpad" / "hs-out"
OUT_IO, OUT_AI = HERE / "akka.io", HERE / "akka.ai"
IO, AI = "http://localhost:8701", "http://localhost:8702"

sys.path.insert(0, str(ROOT / "tools" / "hubspot"))
sys.path.insert(0, str(HERE.parent))
import install_line  # noqa: E402
import port_home  # noqa: E402
import port_install  # noqa: E402
import redirects  # noqa: E402
import chrome_preview  # noqa: E402

DECKS = ("overview", "sdk", "verify", "optimize", "specify")
COMPARE = {  # live slug -> repo comparison page
    "aws-bedrock": "aws-bedrock", "azure-ai-foundry": "azure-ai-foundry", "crewai": "crewai",
    "databricks": "databricks", "google-gemini-enterprise": "google-gemini-enterprise",
    "langchain": "langchain", "llamaindex": "llamaindex", "n8n": "n8n", "nvidia": "nvidia",
    "orkes": "orkes", "pydantic-ai": "pydantic-ai", "salesforce-agentforce": "salesforce-agentforce",
    "temporal": "temporal", "vercel-ai-sdk": "vercel-ai-sdk",
}
POSTS = ("introducing-akka-specify", "announcing-akkas-agentic-ai-release",
         "introducing-akkas-new-agent-component")
DEVELOPER_POSTS = {"introducing-akka-specify", "introducing-akkas-new-agent-component"}
CHROME_ONLY = {"/about-us": "page-about-us.html", "/calculator": "page-calculator.html",
               "/customers": "page-customers.html"}

report = []


def read(p):
    # Cached pages were saved through a text-mode write, which doubled their carriage returns.
    return re.sub(r"\r+\n", "\n", Path(p).read_bytes().decode("utf-8"))


def no_hsl(s):
    return (s.replace("?hsLang=en&amp;", "?").replace("?hsLang=en&", "?").replace("?hsLang=en", "")
            .replace("&amp;hsLang=en", "").replace("&hsLang=en", ""))


def strip_hdr(s):
    return re.sub(r"^\s*<!--\s*templateType.*?-->\s*", "", s, flags=re.S)


def patch(page, old, new, label):
    """Apply the line changes from old to new onto page, finding each change by the old lines around it."""
    a, b = old.splitlines(keepends=True), new.splitlines(keepends=True)
    applied = missed = 0
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == "equal":
            continue
        mid_old, mid_new = "".join(a[i1:i2]), "".join(b[j1:j2])
        for n in (3, 2, 1):
            before, after = "".join(a[max(0, i1 - n):i1]), "".join(a[i2:i2 + n])
            hit = None
            for pre, post in ((before, after), (before, ""), ("", after)):
                needle = pre + mid_old + post
                if needle.strip() and len(needle.strip()) > 12 and page.count(needle) == 1:
                    hit = (needle, pre + mid_new + post)
                    break
            if hit:
                page = page.replace(*hit)
                applied += 1
                break
        else:
            # The footer module carries the install line's CSS and JS on every page, so a
            # page-level copy of that block that cannot be placed changes nothing visible.
            if "<!-- install-line:start" in mid_new:
                continue
            missed += 1
            report.append(f"  {label}: change at source line {i1 + 1} not placed")
    return page, applied, missed


def region(page, start, end_marker, last=True):
    a = page.index(start)
    b = (page.rindex(end_marker) if last else page.index(end_marker, a)) + len(end_marker)
    return a, b


def span_block_end(s, start):
    depth = 0
    for m in re.finditer(r"<span\b|</span>", s[start:]):
        depth += 1 if m.group(0) == "<span" else -1
        if depth == 0:
            return start + m.end()
    raise ValueError("unclosed span")


# ---------------------------------------------------------------- page types

def deck(name):
    page = no_hsl(read(LIVE / f"page-platform_{name}.html"))
    for kind in ("styles", "scripts"):
        old = no_hsl(strip_hdr(read(PUB / f"custom-templates__partials__{name}-{kind}.html"))).strip()
        new = strip_hdr(read(HS_OUT / f"{name}-{kind}.html")).strip()
        assert page.count(old) == 1, (name, kind)
        page = page.replace(old, new)
    new_body = strip_hdr(read(HS_OUT / f"{name}-body.html")).strip()
    a, b = region(page, f'<div class="{name}-content">', "<!-- DEMO_HTML_MARKER -->")
    return page[:a] + new_body + page[b:]


def capabilities():
    page = no_hsl(read(LIVE / "page-platform_capabilities.html"))
    old = strip_hdr(read(PUB.parent / "rollback-20261013-090455" / "custom-templates__partials__capabilities-body.html")).strip()
    new = strip_hdr(read(HS_OUT / "capabilities-body.html")).strip()
    assert page.count(old) == 1, "capabilities partial"
    return page.replace(old, new)


def tour():
    page = no_hsl(read(LIVE / "page-platform_tour.html"))
    built = read(HS_OUT / "platform-tour.html")
    jq = '    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1'
    new = built[built.index("<!-- tour:start"):built.index(jq)]
    a = page.index("<!-- tour:start")
    return page[:a] + new + page[page.index(jq):]


def home():
    page = no_hsl(read(LIVE / "home.html"))
    old = strip_hdr(read(PUB / "AKKA-2024__modules__Home Tour Band.module__module.html"))
    new = read(HS_OUT / "home-tour-band.module.html")
    page, ok, miss = patch(page, old, new, "home band")
    report.append(f"  home band: {ok} changes placed, {miss} missed")
    page, n = re.subn(r'href="https://akka\.io/get-started/build"', 'href="https://akka.io/install"', page)
    assert n == 1, "Start Building link"
    page = page.replace("</head>", port_home.LD_TAG + "\n</head>", 1)
    return page


def install():
    page = no_hsl(read(LIVE / "page-platform_tour.html"))
    src = read(port_install.SRC)
    block = src[src.index("<!-- install:start"):src.index("<!-- install:end -->")]
    ld = '<script type="application/ld+json">' + json.dumps(port_install.JSON_LD, ensure_ascii=False) + "</script>\n"
    jq = '    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1'
    a = page.index("<!-- tour:start")
    page = page[:a] + ld + block + "\n" + page[page.index(jq):]
    page = re.sub(r"<title>.*?</title>", "<title>Install Akka</title>", page, count=1, flags=re.S)
    return re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + port_install.PAGE["description"],
                  page, count=1)


def guide(path):
    name = path.strip("/").replace("/", "-") + ".html"
    page = no_hsl(read(CACHE / (path.strip("/").replace("/", "__") + ".html")))
    old = read(PUB / f"custom-templates__guides__{name}")
    new = read(HS_OUT / "guides" / name)
    page, ok, miss = patch(page, old, new, path)
    return page, ok, miss


def compare(slug):
    page = no_hsl(read(CACHE / f"compare__akka-vs-{slug}.html"))
    rel = f"comparisons/compare-{COMPARE[slug]}.html"
    old = subprocess.run(["git", "show", f"HEAD:{rel}"], cwd=ROOT, capture_output=True).stdout.decode("utf-8").replace("\r\n", "\n")
    new = read(ROOT / rel)
    return patch(page, old, new, f"/compare/akka-vs-{slug}")


def post(slug):
    page = no_hsl(read(CACHE / f"blog__{slug}.html"))
    old = read(HERE.parent / "blog" / "live" / f"{slug}.postBody.html")
    new = read(HERE.parent / "blog" / "patched" / f"{slug}.postBody.html")
    page, ok, miss = patch(page, old, new, f"/blog/{slug}")
    if slug in DEVELOPER_POSTS:
        tpl = read(ROOT / "blog-technical/hubspot/blog-post-technical.html")
        block = tpl[tpl.index("{% if developer %}") + len("{% if developer %}"):tpl.index("{% endif %}", tpl.index("{% if developer %}"))]
        a = page.index('<span id="hs_cos_wrapper_post_body"')
        b = span_block_end(page, a)
        page = page[:b] + "\n" + block + page[b:]
    return page, ok, miss


# ---------------------------------------------------------------- links

def localize(html, local):
    html = re.sub(r'((?:src|href|action|poster)=")/(?!/)', r"\1https://akka.io/", html)
    html = re.sub(r"url\((['\"]?)/(?!/)", r"url(\1https://akka.io/", html)

    def io(m):
        path = (m.group(2) or "/").rstrip("/") or "/"
        rest = m.group(3) or ""
        if path in local:
            return f'{m.group(1)}{IO}{path}{rest}"'
        return m.group(0)
    html = re.sub(r'(<a\b[^>]*?\bhref=")https://akka\.io(/[^"#?]*)?([?#][^"]*)?"', io, html)
    html = re.sub(r'(<a\b[^>]*?\bhref=")https://akka\.ai(/[^"]*)?"',
                  lambda m: f'{m.group(1)}{AI}{m.group(2) or "/"}"', html)
    return html


def write(root, path, html):
    p = root / path.strip("/") / "index.html" if not path.endswith(".txt") else root / path.strip("/")
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(html, encoding="utf-8")


def main():
    for cmd in (["tools/hubspot/port_chrome.py"], ["tools/hubspot/port_tour.py"], ["tools/hubspot/port_guides.py"],
                ["tools/hubspot/port_install.py"], ["tools/hubspot/port_capabilities.py"], *[["tools/hubspot/port_deck.py", d, "--build-only"] for d in DECKS]):
        subprocess.run([sys.executable, *cmd], cwd=ROOT, check=True, capture_output=True)

    pages = {"/": home(), "/install": install(),
             "/platform/tour": tour(), "/platform/capabilities": capabilities()}
    for d in DECKS:
        pages[f"/platform/{d}"] = deck(d)
    for path in [p.strip() for p in read(CACHE / "urls.txt").splitlines() if p.startswith("/guides")]:
        html, ok, miss = guide(path)
        pages[path] = html
        if path != "/guides" and (ok, miss) != (2, 0):
            report.append(f"  {path}: {ok} placed, {miss} missed")
    for slug in COMPARE:
        html, ok, miss = compare(slug)
        pages[f"/compare/akka-vs-{slug}"] = html
        report.append(f"  /compare/akka-vs-{slug}: {ok} placed, {miss} missed")
    for slug in POSTS:
        html, ok, miss = post(slug)
        pages[f"/blog/{slug}"] = html
        report.append(f"  /blog/{slug}: {ok} placed, {miss} missed")
    for path, f in CHROME_ONLY.items():
        pages[path] = no_hsl(read(LIVE / f))

    local = set(pages) | {r for r in redirects.ROUTES} | {"/llms.txt", "/llms-full.txt"}
    for path, html in pages.items():
        html = chrome_preview.apply(html) if "footer-2026-mega" in html else html
        if path == "/":
            report.append(f"  /: {html.count('akka-install__s')} install lines")
        write(OUT_IO, path, localize(html, local))
    for f in ("llms.txt", "llms-full.txt"):
        write(OUT_IO, "/" + f, read(ROOT / "llms" / f))

    for f in ("index.html", "setup.html"):
        write(OUT_AI, "/" if f == "index.html" else "/setup", localize(read(ROOT / "akka-ai" / f), local))
    write(OUT_AI, "/llms.txt", read(ROOT / "akka-ai" / "llms.txt"))

    (HERE / "pages.json").write_text(json.dumps(sorted(pages), indent=1), encoding="utf-8")
    print(f"built {len(pages)} akka.io pages and akka.ai")
    print("\n".join(report))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
