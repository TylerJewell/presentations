"""Checks delivery.html in a browser and photographs it.

    py -3 shots.py

Writes shots/*.png, results.json and contact-sheet.png, and prints each check with PASS or FAIL. The exit status is
1 when a check fails. Reduced motion is off in every check but the one that names it.

At 1440 x 900 the checks are:

  wheel     100px wheel notches, one at a time, from the moment the top of #delivery reaches the header. Counts the
            notches until the copy box is fully shown and photographs every notch and the move aside.
  steady    the same notches sent without a pause, at two paces.
  fast      a fast scroll from the top of the page that stops inside the section, and one that runs past the
            section and comes back up into it.
  anchor    the page opened at #delivery and at #platform, and a jump to the middle of the section.
  reload    the page reloaded with the scroll position inside the section, after the story and during it.
  reduced   prefers-reduced-motion: the settled picture with no scrolling inside the section.

Then the section under the figure at 1024 x 768, and the phone drawing with the box below it at 390 x 844.

"Fully shown" means the section carries .cbd-on, every line of the box is at full opacity, and beside the figure the
slide has reached its smaller scale.
"""
import json
import pathlib
import sys
import tempfile
import time

from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
SHOTS = HERE / "shots"
URL = (HERE / "delivery.html").as_uri()
HIDE = ".rv-dock{display:none!important}"   # the Review button is not part of the design

STATE = """() => {
  const sec = document.querySelector('#delivery'), track = sec.querySelector('.track'), pin = track.firstElementChild;
  const stage = sec.querySelector('.stage'), box = sec.querySelector('.cbd-box');
  const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head')), r = track.getBoundingClientRect();
  const vh = innerHeight / 100, hold = (parseFloat(getComputedStyle(track).getPropertyValue('--hold')) || 0) * vh;
  const lines = [...box.querySelectorAll('.cbd-lead, li, .textlink')].map((e) => +getComputedStyle(e).opacity);
  const b = box.getBoundingClientRect(), s = stage.getBoundingClientRect();
  const side = document.documentElement.classList.contains('cbd-side'), on = sec.classList.contains('cbd-on');
  const k = parseFloat(getComputedStyle(stage.parentElement).getPropertyValue('--cbd-k')) || 1;
  const scale = stage.offsetWidth ? s.width / stage.offsetWidth : 0;
  return { y: Math.round(scrollY), gone: Math.round(head - r.top), story: Math.round(r.height - pin.offsetHeight - hold),
    hold: Math.round(hold), pinned: Math.round(r.height - pin.offsetHeight), side, on, k, scale: +scale.toFixed(3),
    lines, boxTop: Math.round(b.top), boxBottom: Math.round(b.bottom), inView: b.top >= head && b.bottom <= innerHeight,
    shown: on && lines.every((o) => o > 0.999) && (!side || Math.abs(scale - k) < 0.004) };
}"""
# scrolls, in one move, so that the #delivery track has gone `px` under the header
GONE = """(px) => {
  const r = document.querySelector('#delivery .track').getBoundingClientRect();
  const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'));
  scrollTo({ top: scrollY + r.top - head + px, behavior: 'instant' });
}"""

results, failed = [], []


def check(name, ok, detail):
    results.append({"check": name, "pass": bool(ok), "detail": detail})
    if not ok:
        failed.append(name)
    print(f"{'PASS' if ok else 'FAIL'}  {name}: {detail}")


def open_page(browser, width=1440, height=900, reduced=False, phone=False, url=URL):
    ctx = browser.new_context(viewport={"width": width, "height": height}, is_mobile=phone, has_touch=phone,
                              device_scale_factor=2 if phone else 1,
                              reduced_motion="reduce" if reduced else "no-preference")
    page = ctx.new_page()
    page.errors = []
    page.on("pageerror", lambda e: page.errors.append(str(e)))
    page.goto(url, wait_until="load")
    page.add_style_tag(content=HIDE)
    page.wait_for_timeout(1500)
    page.mouse.move(width // 2, height // 2)
    return page


def state(page):
    return page.evaluate(STATE)


def shot(page, name):
    page.screenshot(path=str(SHOTS / f"{name}.png"))


def until_shown(page, limit=6000):
    """ms until the box is fully shown, or None"""
    t0 = time.monotonic()
    while (time.monotonic() - t0) * 1000 < limit:
        if state(page)["shown"]:
            return round((time.monotonic() - t0) * 1000)
        page.wait_for_timeout(40)
    return None


def to_section_top(page, pause=250):
    """Ten wheel notches that end with the top of #delivery exactly at the header."""
    page.evaluate(GONE, -1000)
    page.wait_for_timeout(600)
    for _ in range(10):
        page.mouse.wheel(0, 100)
        page.wait_for_timeout(pause)
    page.wait_for_timeout(900)
    return state(page)


def wheel(browser):
    page = open_page(browser)
    s = to_section_top(page)
    shot(page, "wheel-00")
    check("wheel: start", s["gone"] == 0 and not s["on"], f"section top at the header, story distance {s['story']}px, "
          f"pinned distance {s['pinned']}px, box hidden")
    notches, frames = 0, []
    while notches < 30:
        page.mouse.wheel(0, 100)
        notches += 1
        t0, on = time.monotonic(), False
        while (time.monotonic() - t0) < 0.9:
            if state(page)["on"]:
                on = True
                break
            page.wait_for_timeout(25)
        if on:
            break
        shot(page, f"wheel-{notches:02d}")
    # the move aside, photographed as fast as the browser allows
    t0 = time.monotonic()
    while True:
        ms = round((time.monotonic() - t0) * 1000)
        shot(page, f"split-{ms:04d}")
        frames.append(ms)
        if state(page)["shown"] or ms > 4000:
            break
    page.wait_for_timeout(400)
    s = state(page)
    shot(page, f"wheel-{notches:02d}")
    check("wheel: notches to the box", s["shown"] and s["inView"],
          f"{notches} notches of 100px from the section top at the header, then the box is fully shown "
          f"about {frames[-1]} ms after the last notch; {s['gone']}px scrolled of {s['pinned']}px pinned")
    # the rest of the hold, then the way out
    rest = 0
    while state(page)["gone"] < s["pinned"]:
        page.mouse.wheel(0, 100)
        rest += 1
        page.wait_for_timeout(250)
    shot(page, "wheel-hold-end")
    for _ in range(4):
        page.mouse.wheel(0, 100)
        page.wait_for_timeout(250)
    page.wait_for_timeout(500)
    shot(page, "wheel-leaving")
    # back up into the story: the figure returns to full width
    page.evaluate(GONE, s["story"] - 60)
    page.wait_for_timeout(1500)
    b = state(page)
    shot(page, "wheel-back")
    check("wheel: scrolling back", not b["on"] and b["scale"] > 0.995 and max(b["lines"]) < 0.01,
          f"60px back inside the story the figure is at full width and the box is hidden")
    check("wheel: script errors", not page.errors, page.errors or "none")
    page.context.close()
    return notches, frames, rest


def steady(browser, pause):
    page = open_page(browser)
    to_section_top(page)
    notches, t0, seen = 0, time.monotonic(), None
    while notches < 40:
        page.mouse.wheel(0, 100)
        notches += 1
        page.wait_for_timeout(pause)
        s = state(page)
        if s["shown"]:
            seen = s
            break
    ms = round((time.monotonic() - t0) * 1000)
    shot(page, f"steady-{pause}")
    visible = bool(seen) and seen["boxBottom"] > 78 + 40 and seen["boxTop"] < 900
    check(f"steady: a notch every {pause} ms", bool(seen) and visible,
          f"box fully shown after {notches} notches ({ms} ms)" + (f", box at y {seen['boxTop']}..{seen['boxBottom']}" if seen else ""))
    page.context.close()
    return notches


def fast(browser):
    # 300px every 16 ms from the top of the page, stopping inside the hold
    page = open_page(browser)
    target = None
    for _ in range(400):
        page.mouse.wheel(0, 300)
        page.wait_for_timeout(16)
        s = state(page)
        if s["gone"] >= s["story"] + 250:
            target = s
            break
    ms = until_shown(page)
    s = state(page)
    shot(page, "fast-stop")
    check("fast: scroll from the top of the page, stop in the section", ms is not None and s["inView"],
          f"stopped {s['gone']}px into the section, box fully shown {ms} ms after the stop")
    page.context.close()

    # the same scroll, past the section, then back up into it
    page = open_page(browser)
    for _ in range(400):
        page.mouse.wheel(0, 300)
        page.wait_for_timeout(16)
        s = state(page)
        if s["gone"] >= s["pinned"] + 1200:
            break
    page.wait_for_timeout(700)
    while state(page)["gone"] > s["story"] + 300:
        page.mouse.wheel(0, -100)
        page.wait_for_timeout(120)
    first = state(page)
    ms = until_shown(page)
    shot(page, "fast-back")
    check("fast: past the section, then back up into it", ms is not None and first["on"],
          f"box fully shown {ms} ms after coming back to {first['gone']}px")
    check("fast: script errors", not page.errors, page.errors or "none")
    page.context.close()


def anchor(browser):
    page = open_page(browser, url=URL + "#delivery")
    s = state(page)
    check("anchor: page opened at #delivery", abs(s["gone"]) <= 1 and not s["on"],
          f"section top at the header ({s['gone']}px), box hidden, as at the start of the section")
    n = 0
    while not state(page)["on"] and n < 30:
        page.mouse.wheel(0, 100)
        n += 1
        page.wait_for_timeout(250)
    ms = until_shown(page)
    shot(page, "anchor-delivery")
    check("anchor: scrolling on from #delivery", ms is not None, f"box fully shown after {n} notches")
    page.context.close()

    page = open_page(browser, url=URL + "#platform")
    for _ in range(4):
        page.mouse.wheel(0, -100)
        page.wait_for_timeout(200)
    s = state(page)
    ms = until_shown(page)
    shot(page, "anchor-platform-up")
    check("anchor: page opened at #platform, four notches back up", ms is not None and s["on"],
          f"box fully shown {ms} ms after the last notch, {s['gone']}px into the section")
    page.context.close()

    page = open_page(browser)
    s = state(page)
    page.evaluate(GONE, s["story"] + 300)
    page.wait_for_timeout(120)
    s = state(page)
    shot(page, "anchor-jump")
    check("anchor: one jump from the top of the page to the middle of the section", s["shown"] and s["inView"],
          f"box fully shown 120 ms after the jump, {s['gone']}px into the section")
    check("anchor: script errors", not page.errors, page.errors or "none")
    page.context.close()


def reload(browser):
    page = open_page(browser)
    s = state(page)
    page.evaluate(GONE, s["story"] + 300)
    page.wait_for_timeout(1200)
    before = state(page)
    page.reload(wait_until="load")
    page.add_style_tag(content=HIDE)
    page.wait_for_timeout(250)
    early = state(page)
    shot(page, "reload-hold-250ms")
    page.wait_for_timeout(1500)
    s = state(page)
    shot(page, "reload-hold")
    check("reload: inside the section, after the story", s["shown"] and s["inView"] and abs(s["y"] - before["y"]) <= 2,
          f"scroll position restored to {s['y']}px, box fully shown with no scrolling"
          f" (250 ms after load: on {early['on']}, opacities {early['lines']}, scale {early['scale']})")

    page.evaluate(GONE, round(s["story"] * 0.5))
    page.wait_for_timeout(1500)
    before = state(page)
    page.reload(wait_until="load")
    page.add_style_tag(content=HIDE)
    page.wait_for_timeout(1500)
    s = state(page)
    shot(page, "reload-story")
    ok = not s["on"] and abs(s["y"] - before["y"]) <= 2
    n = 0
    while not state(page)["on"] and n < 30:
        page.mouse.wheel(0, 100)
        n += 1
        page.wait_for_timeout(250)
    ms = until_shown(page)
    check("reload: inside the section, during the story", ok and ms is not None,
          f"restored at {s['gone']}px with the box hidden, then fully shown after {n} more notches")
    check("reload: script errors", not page.errors, page.errors or "none")
    page.context.close()


def reduced(browser):
    page = open_page(browser, reduced=True)
    # the section half way up the screen: the settled picture is there before the section reaches the header
    page.evaluate(GONE, -420)
    page.wait_for_timeout(900)
    a = state(page)
    shot(page, "reduced-rising")
    page.evaluate(GONE, 0)
    page.wait_for_timeout(900)
    b = state(page)
    shot(page, "reduced-top")
    check("reduced motion: settled directly", a["shown"] and b["shown"] and b["pinned"] == 0,
          f"box fully shown while the section rises and at the header, figure at scale {b['scale']}, "
          f"no pinned distance ({b['pinned']}px)")
    check("reduced motion: script errors", not page.errors, page.errors or "none")
    page.context.close()


def under(browser):
    page = open_page(browser, width=1024, height=768)
    s = state(page)
    page.evaluate(GONE, s["pinned"] + 430)
    ms = until_shown(page)
    s = state(page)
    shot(page, "under-1024")
    check("1024 x 768: box under the figure", (not s["side"]) and ms is not None,
          f"shown {ms} ms after it came on screen; pinned distance {s['pinned']}px")
    page.context.close()


def phone(browser):
    page = open_page(browser, width=390, height=844, phone=True)
    s = state(page)
    for name, px in (("phone-1-top", 0), ("phone-2-story", round(s["pinned"] * 0.5)), ("phone-3-end", s["pinned"])):
        page.evaluate(GONE, px)
        page.wait_for_timeout(3200)
        shot(page, name)
    # the box under the drawing
    page.evaluate("() => { const r = document.querySelector('#delivery .cbd-box').getBoundingClientRect(); scrollTo({top: scrollY + r.top - 360, behavior: 'instant'}); }")
    ms = until_shown(page)
    page.wait_for_timeout(300)
    s = state(page)
    shot(page, "phone-4-box")
    wide = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check("390 x 844: box under the phone drawing", ms is not None and not s["side"] and wide <= 1,
          f"shown {ms} ms after it came on screen, no sideways scroll")
    check("390 x 844: script errors", not page.errors, page.errors or "none")
    page.context.close()


def sheet(browser, notches, frames):
    def fig(name, cap, cls="w"):
        return f'<figure><img class="{cls}" src="{(SHOTS / (name + ".png")).as_uri()}"><figcaption>{cap}</figcaption></figure>'

    path = [fig("wheel-00", "Section top at the header")]
    path += [fig(f"wheel-{n:02d}", f"Notch {n}" + (" · story finished" if n == notches - 1 else "")) for n in range(1, notches)]
    # four frames of the move aside, spread over its length
    picks = sorted({min(frames, key=lambda f: abs(f - t)) for t in (150, 400, 650, 900)})
    split = [fig(f"split-{ms:04d}", f"Notch {notches} · {ms} ms") for ms in picks]
    split += [fig(f"wheel-{notches:02d}", f"Notch {notches} · box fully shown"), fig("wheel-hold-end", "End of the pinned distance"),
              fig("wheel-leaving", "Four notches later"), fig("wheel-back", "Scrolled back into the story")]
    tests = [fig("fast-stop", "Fast scroll from the page top, stopped in the section"), fig("fast-back", "Fast scroll past the section, then back up"),
             fig("anchor-jump", "One jump to the middle of the section, 120 ms later"), fig("anchor-platform-up", "Opened at #platform, four notches up"),
             fig("reload-hold-250ms", "Reloaded inside the section, 250 ms after load"), fig("reload-story", "Reloaded during the story"),
             fig("reduced-rising", "Reduced motion · section rising"), fig("reduced-top", "Reduced motion · section at the header")]
    small = [fig("phone-1-top", "390 × 844 · section top", "n"), fig("phone-2-story", "Story half played", "n"), fig("phone-3-end", "Story finished", "n"),
             fig("phone-4-box", "Box under the drawing", "n"), fig("under-1024", "1024 × 768 · box under the figure", "m")]
    doc = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
body{{margin:0;padding:44px 48px 40px;width:1972px;background:#000;color:#F1F1F1;font:400 16px/1.45 'Instrument Sans',sans-serif}}
h1{{margin:0 0 8px;font-size:34px;letter-spacing:-.03em;line-height:1.1}} h1 span{{color:#FFCE4A}}
p{{margin:0 0 32px;max-width:1100px;color:#A6A6A6;font-size:16px}}
h2{{margin:0 0 14px;font:600 13px/1 'JetBrains Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#A6A6A6}}
section{{margin-bottom:36px}} .r{{display:flex;flex-wrap:wrap;gap:20px 16px;align-items:flex-start}}
figure{{margin:0}} img{{display:block;border:1px solid rgba(241,241,241,.2)}}
img.w{{width:480px}} img.n{{width:214px}} img.m{{width:480px}}
figcaption{{margin-top:8px;font:500 12px/1.3 'JetBrains Mono',monospace;letter-spacing:.04em;color:#A6A6A6}}
</style></head><body>
<h1>Copy box, option D, <span>on IT solutions delivery.</span></h1>
<p>The slide plays at full width, then moves aside, and the copy box shows in the room it leaves. The copy in the box is placeholder wording. Frames are 1440 by 900 unless a caption gives another size.</p>
<section><h2>The scroll path in 100px wheel notches</h2><div class="r">{"".join(path)}</div></section>
<section><h2>The move aside on notch {notches}, and the way out</h2><div class="r">{"".join(split)}</div></section>
<section><h2>Arriving other ways</h2><div class="r">{"".join(tests)}</div></section>
<section><h2>Smaller windows</h2><div class="r">{"".join(small)}</div></section>
</body></html>"""
    with tempfile.TemporaryDirectory() as tmp:
        f = pathlib.Path(tmp) / "sheet.html"
        f.write_text(doc, encoding="utf-8")
        page = browser.new_context(viewport={"width": 2068, "height": 900}).new_page()
        page.goto(f.as_uri(), wait_until="networkidle")
        page.wait_for_timeout(600)
        page.screenshot(path=str(HERE / "contact-sheet.png"), full_page=True)
        page.context.close()


SHOTS.mkdir(exist_ok=True)
for old in SHOTS.glob("*.png"):
    old.unlink()
with sync_playwright() as p:
    b = p.chromium.launch()
    notches, frames, rest = wheel(b)
    paces = {pause: steady(b, pause) for pause in (300, 150)}
    fast(b)
    anchor(b)
    reload(b)
    reduced(b)
    under(b)
    phone(b)
    sheet(b, notches, frames)
    b.close()
(HERE / "results.json").write_text(json.dumps({"wheel_notches": notches, "split_frames_ms": frames, "hold_notches_after": rest,
                                               "steady_notches": paces, "checks": results}, indent=2), encoding="utf-8", newline="\n")
print(f"\n{len(results) - len(failed)} of {len(results)} checks passed; wrote contact-sheet.png")
sys.exit(1 if failed else 0)
