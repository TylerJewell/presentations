# Writes the mock fragments and screens.json for the Playwright spec, and, with
# --index, the manifest and the gallery from the PNGs the spec produced.
#   py -3 gen.py          fragments + screens.json
#   py -3 gen.py --index  manifest.json + index.html
import json, os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import p1, p2

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
FRAG = os.path.join(HERE, "frag")


def build():
    os.makedirs(FRAG, exist_ok=True)
    screens = []
    for s in p1.screens() + p2.screens():
        fn = s.pop("fn")
        entry = {k: v for k, v in s.items()}
        if fn is not None:
            res = fn()
            if isinstance(res, tuple):
                parts = list(res)
            else:
                parts = [res]
            open(os.path.join(FRAG, f"{s['id']}.html"), "w", encoding="utf8").write(parts[0])
            if len(parts) > 1:
                open(os.path.join(FRAG, f"{s['id']}.tray.html"), "w", encoding="utf8").write(parts[1])
            if len(parts) > 2:
                open(os.path.join(FRAG, f"{s['id']}.term.html"), "w", encoding="utf8").write(parts[2])
        screens.append(entry)
    json.dump(screens, open(os.path.join(HERE, "screens.json"), "w", encoding="utf8"), indent=1)
    print(len(screens), "screens")


def index():
    screens = json.load(open(os.path.join(HERE, "screens.json"), encoding="utf8"))
    manifest = []
    for s in screens:
        manifest.append(dict(id=s["id"], phase=s["phase"], title=s["title"], story_ids=s["story_ids"], what_it_shows=s["what_it_shows"],
                             labelled_png=f"{s['id']}.png", clean_png=f"{s['id']}-clean.png", html=f"{s['id']}.html", clean_html=f"{s['id']}-clean.html"))
    json.dump(manifest, open(os.path.join(OUT, "manifest.json"), "w", encoding="utf8"), indent=1)
    E = html.escape
    groups = {1: "Phase 1: migration planning", 2: "Phase 2: migration observability, state only"}
    body = []
    for ph in (1, 2):
        items = [m for m in manifest if m["phase"] == ph]
        cards = "".join(
            f'<article><a href="{E(m["labelled_png"])}"><img src="{E(m["clean_png"])}" alt="{E(m["title"])}" loading="lazy"></a>'
            f'<h3>{E(m["id"].split("-")[0].upper())}-{E(m["id"].split("-")[1])} · {E(m["title"])}</h3><p>{E(m["what_it_shows"])}</p>'
            f'<p class="links"><a href="{E(m["labelled_png"])}">Labelled</a> · <a href="{E(m["clean_png"])}">Clean</a> · '
            f'<a href="{E(m["html"])}">Labelled HTML</a> · <a href="{E(m["clean_html"])}">Clean HTML</a></p>'
            f'<p class="st">Stories: {E(", ".join(m["story_ids"]))}</p></article>' for m in items)
        body.append(f'<section><h2>{groups[ph]} <span>{len(items)} mocks</span></h2><div class="grid">{cards}</div></section>')
    doc = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Migration planning and observability: mocks</title>
<style>
:root{{color-scheme:light;--fg:#1d1d22;--mu:#6b6b76;--rule:#e4e4ea;--bg:#f6f6f8}}
*{{box-sizing:border-box}}
body{{margin:0;font:15px/1.5 "Instrument Sans",system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--fg);background:var(--bg)}}
main{{max-width:1280px;margin:0 auto;padding:28px 20px 60px}}
h1{{font-size:26px;font-weight:600;margin:0 0 6px}}
.intro{{color:var(--mu);margin:0 0 26px;max-width:760px}}
h2{{font-size:19px;font-weight:600;margin:30px 0 14px;display:flex;gap:10px;align-items:baseline}}
h2 span{{font-size:13px;color:var(--mu);font-weight:400}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:18px}}
article{{background:#fff;border-radius:12px;box-shadow:inset 0 0 0 1px var(--rule);overflow:hidden;display:flex;flex-direction:column}}
article img{{display:block;width:100%;height:210px;object-fit:cover;object-position:top left;border-bottom:1px solid var(--rule)}}
article h3{{font-size:15px;font-weight:600;margin:12px 14px 4px}}
article p{{margin:0 14px 8px;font-size:14px}}
article .links{{font-size:13px}}
article .st{{color:var(--mu);font-size:12px;margin-bottom:14px}}
a{{color:#0e7490}}
@media (max-width:520px){{main{{padding:20px 14px 40px}}h1{{font-size:22px}}.grid{{grid-template-columns:minmax(0,1fr)}}}}
</style></head><body><main>
<h1>Migration planning and observability: mocks</h1>
<p class="intro">Full local console pages for phases 1 and 2 of migration support in Akka Specify, on the demo idea 011, Move loan servicing off the legacy core. Each mock has a labelled version, with pink labels that say what each part does, and a clean version. Phase 2 shows state only: nothing on its screens moves, advances, rolls back or retires anything.</p>
{"".join(body)}
</main></body></html>"""
    open(os.path.join(OUT, "index.html"), "w", encoding="utf8").write(doc)
    print(len(manifest), "in manifest")


if __name__ == "__main__":
    index() if "--index" in sys.argv else build()
