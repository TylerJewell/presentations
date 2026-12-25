"""Screenshots of the four option pages, and the contact sheet made from them.

    py -3 shots.py

Writes shots/<option>-<frame>-<width>.png and contact-sheet.png. Every page is loaded with reduced motion off.
At 1440 x 900 each option is shot four times: #delivery while its slide plays, then #delivery, #specify and
#runtime once the slide has finished and the box shows. At 390 x 844 each section is shot with its box on screen.
The option links and the Review button are hidden, because neither is part of the design.
"""
import pathlib
import tempfile

from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
SHOTS = HERE / "shots"
OPTIONS = [("a", "a-below.html", "A · Below the figure"), ("b", "b-side.html", "B · Beside the figure"),
           ("c", "c-end-card.html", "C · Over the figure"), ("d", "d-split.html", "D · Figure moves aside")]
SECTIONS = ["delivery", "specify", "runtime"]
HIDE = ".cb-switch,.rv-dock{display:none!important}"

# the scroll position a fraction of the way through a section's track
AT = """([id, f]) => {
  const track = document.querySelector('#' + id + ' .track'), r = track.getBoundingClientRect();
  const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'));
  scrollTo({top: scrollY + r.top - head + f * (r.height - (innerHeight - head)), behavior: 'instant'});
}"""
# the scroll position that puts a section's box `top` px under the top of the window
BOX = """([id, top]) => {
  const r = document.querySelector('#' + id + ' .cb').getBoundingClientRect();
  scrollTo({top: scrollY + r.top - top, behavior: 'instant'});
}"""


def shoot(browser, key, name):
    url = (HERE / name).as_uri()
    wide = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="no-preference").new_page()
    wide.goto(url, wait_until="load")
    wide.add_style_tag(content=HIDE)
    wide.wait_for_timeout(1500)
    wide.evaluate(AT, ["delivery", 0.45])
    wide.wait_for_timeout(4500)
    wide.screenshot(path=str(SHOTS / f"{key}-delivery-playing-1440.png"))
    for sid in SECTIONS:
        if key == "a":
            # the end of the track first, so the slide finishes, then on to the box under it
            wide.evaluate(AT, [sid, 1])
            wide.wait_for_timeout(6000)
            for _ in range(2):
                wide.evaluate(BOX, [sid, 470])
                wide.wait_for_timeout(400)
            wide.wait_for_timeout(1600)
        else:
            wide.evaluate(AT, [sid, 0.95])
            wide.wait_for_timeout(8000)
        wide.screenshot(path=str(SHOTS / f"{key}-{sid}-1440.png"))
    wide.context.close()

    phone = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                                device_scale_factor=2, reduced_motion="no-preference").new_page()
    phone.goto(url, wait_until="load")
    phone.add_style_tag(content=HIDE)
    phone.wait_for_timeout(1500)
    for sid in SECTIONS:
        phone.evaluate(AT, [sid, 1])
        phone.wait_for_timeout(2500)
        for _ in range(3):
            phone.evaluate(BOX, [sid, 300])
            phone.wait_for_timeout(400)
        phone.wait_for_timeout(1600)
        phone.screenshot(path=str(SHOTS / f"{key}-{sid}-390.png"))
    phone.context.close()


def sheet(browser):
    rows = ""
    for key, _, label in OPTIONS:
        wide = "".join(f'<figure><img class="w" src="{(SHOTS / f"{key}-{f}-1440.png").as_uri()}"><figcaption>{cap}</figcaption></figure>'
                       for f, cap in [("delivery-playing", "#delivery, slide playing"), ("delivery", "#delivery, slide finished"),
                                      ("specify", "#specify, slide finished"), ("runtime", "#runtime, slide finished")])
        narrow = "".join(f'<figure><img class="n" src="{(SHOTS / f"{key}-{s}-390.png").as_uri()}"><figcaption>#{s}</figcaption></figure>'
                         for s in SECTIONS)
        rows += f'<section><h2>{label}</h2><div class="r">{wide}{narrow}</div></section>'
    doc = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
body{{margin:0;padding:44px 48px 36px;width:max-content;background:#000;color:#F1F1F1;font:500 16px/1.4 'Instrument Sans',sans-serif}}
h1{{margin:0 0 6px;font-size:34px;letter-spacing:-.03em}} h1 span{{color:#FFCE4A}}
p{{margin:0 0 30px;color:#A6A6A6;font-size:15px}}
h2{{margin:0 0 12px;font:600 13px/1 'JetBrains Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#FFCE4A}}
section{{margin-bottom:34px}} .r{{display:flex;gap:16px;align-items:flex-start}}
figure{{margin:0}} img{{display:block;border:1px solid rgba(241,241,241,.2)}} img.w{{width:660px}} img.n{{width:190.6px}}
figcaption{{margin-top:7px;font:500 11px/1 'JetBrains Mono',monospace;letter-spacing:.06em;text-transform:uppercase;color:#A6A6A6}}
</style></head><body>
<h1>Copy box placement <span>on the platform overview.</span></h1>
<p>Each row is one option at 1440 by 900 and at 390 by 844. The copy in every box is placeholder wording.</p>
{rows}</body></html>"""
    with tempfile.TemporaryDirectory() as tmp:
        f = pathlib.Path(tmp) / "sheet.html"
        f.write_text(doc, encoding="utf-8")
        page = browser.new_context(viewport={"width": 1600, "height": 900}).new_page()
        page.goto(f.as_uri(), wait_until="networkidle")
        page.wait_for_timeout(500)
        page.screenshot(path=str(HERE / "contact-sheet.png"), full_page=True)
        page.context.close()


SHOTS.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for key, name, _ in OPTIONS:
        shoot(b, key, name)
        print("shot", name)
    sheet(b)
    b.close()
print("wrote contact-sheet.png")
