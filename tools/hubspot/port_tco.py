#!/usr/bin/env python3
"""Publish a reference TCO comparison at akka.io/tco/<provider>, and embed it as a band on that provider's
comparison page, under the anchor #tco.

The TCO pages are built in the calculator repository (a sibling of this one) by
`node prospects/tco/build.js all`, which writes a standalone `out/tco-<provider>.html` for each cloud in its
`providers.js`. This script turns that file into a
HubSpot coded template and a site page. The band is inserted into the live comparison template between two
markers, so running it again replaces the band and leaves the rest of the template as it is; the same band is
written into the page's source in `comparisons/`.

    python tools/hubspot/port_tco.py google              # write both templates to scratchpad/hs-out; change nothing
    python tools/hubspot/port_tco.py google --push       # publish the TCO page, then the band on the comparison page
    python tools/hubspot/port_tco.py google --no-band    # with --push: publish the TCO page only

The token comes from the gitignored scratchpad/.hs_env.
"""
import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from port_tour import _json_call, _curl, API, put_source, push_live  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
CALC = ROOT.parent / "calculator" / "prospects"
OUT = ROOT / "scratchpad" / "hs-out"

LEDE = "Set the volume to your own, and open any cost to see how it is worked out and where its price was read."
PROVIDERS = {
    "google": {
        "name": "Reference TCO: Akka and Google ADK",
        "compare": "google-gemini-enterprise",
        "headline": "The platform cost of running agents on Akka and on Google ADK.",
        "lede": "A worked comparison of Akka on your Google Cloud with Google ADK on Agent Runtime and on GKE. " + LEDE,
    },
    "aws": {
        "name": "Reference TCO: Akka and Amazon Bedrock AgentCore",
        "compare": "aws-bedrock",
        "headline": "The platform cost of running agents on Akka and on AWS.",
        "lede": "A worked comparison of Akka on your AWS with agents on Bedrock AgentCore and on Amazon EKS. " + LEDE,
    },
    "azure": {
        "name": "Reference TCO: Akka and Microsoft Foundry",
        "compare": "azure-ai-foundry",
        "headline": "The platform cost of running agents on Akka and on Azure.",
        "lede": "A worked comparison of Akka on your Azure with agents on Foundry Agent Service and on AKS. " + LEDE,
    },
}
for _name, _p in PROVIDERS.items():
    _p["source"] = CALC / "tco" / "out" / f"tco-{_name}.html"

# Takes the blank lines around the band with it, so that replacing the band leaves the template as it was.
BAND_RE = re.compile(r"\n*<!-- tco-band:start -->.*?<!-- tco-band:end -->\n*", re.S)
# The band goes before the section that follows the table of chargeable items.
BEFORE = "  <!-- ===================== OBSERVE VS ENFORCE ===================== -->"


def annotation(label):
    # The annotation is YAML, where a colon in the label would start a mapping.
    return f"<!--\n    templateType: page\n    isAvailableForNewContent: false\n    label: {label.replace(':', ',')}\n-->\n"


def tco_template(p):
    page = p["source"].read_text(encoding="utf-8")
    for d in ("{{", "{%", "{#"):
        if d in page:
            sys.exit(f"{p['source']}: HubL delimiter {d!r} in content")
    for marker in ("<!-- hubspot:head -->", "<!-- hubspot:foot -->"):
        if page.count(marker) != 1:
            sys.exit(f"{p['source']}: expected one {marker}")
    return annotation(p["name"]) + page.replace("<!-- hubspot:head -->", "{{ standard_header_includes }}") \
                                       .replace("<!-- hubspot:foot -->", "{{ standard_footer_includes }}")


def band(provider, p):
    """The band: a 16:9 stage with its 64 px of controls beneath, framed from the TCO page's own address."""
    return f"""
<!-- tco-band:start -->
  <style>
    #tco{{scroll-margin-top:96px}}
    .tcoframe{{position:relative;width:100%;padding-top:calc(56.25% + 64px);border:1px solid rgba(241,241,241,.16);background:#000}}
    .tcoframe iframe{{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}}
    @media (max-width:900px){{.tcoframe{{padding-top:0;height:78vh}}}}
  </style>
  <section class="band--hair" id="tco">
    <div class="inner">
      <div class="sec-head">
        <div class="eyebrow rv">What it adds up to</div>
        <h2 class="rv">{p['headline']}</h2>
        <p class="lede rv">{p['lede']}</p>
      </div>
      <div class="tcoframe rv"><iframe src="https://akka.io/tco/{provider}" title="{p['name']}" loading="lazy" allowfullscreen></iframe></div>
      <p class="costnote rv">Model usage is the same on every option and is handled separately. Prices are list prices, and the Akka fee is the Day 2 Ops tier.</p>
    </div>
  </section>
<!-- tco-band:end -->

"""


def with_band(src, provider, p):
    src = BAND_RE.sub("\n\n", src)
    if src.count(BEFORE) != 1:
        sys.exit(f"expected one {BEFORE.strip()!r} in the comparison template, found {src.count(BEFORE)}")
    block = band(provider, p)
    for d in ("{{", "{%", "{#"):
        if d in block:
            sys.exit(f"the band holds the HubL delimiter {d!r}")
    return src.replace(BEFORE, block.lstrip("\n") + BEFORE)


def publish_page(provider, p, tpl):
    template = f"custom-templates/tco-{provider}.html"
    slug = f"tco/{provider}"
    put_source(template, tpl)
    found = json.loads(_curl([API + "/cms/v3/pages/site-pages?limit=5&slug=" + slug]))
    pid = next((x["id"] for x in found.get("results", []) if x["slug"] == slug), None)
    body = {"name": p["name"], "slug": slug, "htmlTitle": p["name"] + " | Akka", "templatePath": template, "state": "PUBLISHED",
            "publishImmediately": True, "language": "en", "subcategory": "site_page"}
    if pid:
        r = json.loads(_json_call("PATCH", "/cms/v3/pages/site-pages/" + pid, body))
    else:
        r = json.loads(_json_call("POST", "/cms/v3/pages/site-pages", body))
        pid = r.get("id")
    if not pid:
        sys.exit(f"page publish failed: {str(r)[:300]}")
    push_live(pid, "https://akka.io/" + slug)


def publish_band(p, tpl):
    template = f"custom-templates/comparison-{p['compare']}.html"
    slug = f"compare/akka-vs-{p['compare']}"
    put_source(template, tpl)
    found = json.loads(_curl([API + "/cms/v3/pages/site-pages?limit=5&slug=" + slug]))
    pid = next((x["id"] for x in found.get("results", []) if x["slug"] == slug), None)
    if not pid:
        sys.exit(f"no site page at {slug}")
    push_live(pid, "https://akka.io/" + slug)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("provider", choices=sorted(PROVIDERS))
    ap.add_argument("--push", action="store_true")
    ap.add_argument("--no-band", action="store_true")
    a = ap.parse_args()
    p = PROVIDERS[a.provider]
    OUT.mkdir(parents=True, exist_ok=True)

    tco = OUT / f"tco-{a.provider}.html"
    tco.write_text(tco_template(p), encoding="utf-8")
    print("wrote", tco)

    compare_template = f"custom-templates/comparison-{p['compare']}.html"
    live = _curl([f"{API}/cms/v3/source-code/published/content/{compare_template}"])
    if "standard_header_includes" not in live:
        sys.exit(f"could not read {compare_template}")
    cmp_out = OUT / f"comparison-{p['compare']}-with-tco.html"
    cmp_out.write_text(with_band(live, a.provider, p), encoding="utf-8")
    print("wrote", cmp_out)

    # The page's source in this repository carries the same band.
    page = ROOT / "comparisons" / f"compare-{p['compare']}.html"
    raw = page.read_bytes().decode("utf-8")
    eol = "\r\n" if "\r\n" in raw else "\n"
    page.write_bytes(with_band(raw.replace("\r\n", "\n"), a.provider, p).replace("\n", eol).encode("utf-8"))
    print("updated", page)

    if a.push:
        publish_page(a.provider, p, tco)
        if not a.no_band:
            publish_band(p, cmp_out)
