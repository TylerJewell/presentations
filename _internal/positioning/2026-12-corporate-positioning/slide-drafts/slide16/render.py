"""Render the slide 16 concepts with headless Edge: a settled-frame PNG and a three-frame strip per concept,
and contact.png with every settled frame.

    py -3 render.py            every concept
    py -3 render.py 1-ledger   one concept

Each concept is rendered at fixed moments through its ?t= parameter. The settled frame is also measured:
every text box has to end above y = 860 and no text may be set below 27px.
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
# A profile of its own keeps the headless run out of any Edge window that is already open.
PROFILE = Path(tempfile.gettempdir()) / "slide16-edge-profile"

# concept file stem -> (title, the two moments shown before the settled frame)
CONCEPTS = {
    "1-ledger": ("1  Ledger", (3.2, 5.9)),
    "2-bottom-line": ("2  Bottom line", (2.0, 4.6)),
    "3-wide-column": ("3  Wide column", (3.2, 5.4)),
    "4-cadence": ("4  Cadence", (2.6, 6.9)),
    "5-margin-note": ("5  Margin note", (3.0, 5.6)),
    "6-wide-cadence": ("6  Wide column with cadence", (2.4, 6.8)),
}


def edge(*args):
    return subprocess.run(
        [EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
         f"--user-data-dir={PROFILE}", "--window-size=1920,1080", "--virtual-time-budget=2000", *args],
        capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=120)


def shot(stem, t, out):
    edge(f"--screenshot={out}", f"{(HERE / (stem + '.html')).as_uri()}?t={t}")
    return Image.open(out).convert("RGB")


def measure(stem):
    dom = edge("--dump-dom", f"{(HERE / (stem + '.html')).as_uri()}?t=end&measure").stdout
    data = json.loads(re.search(r'<pre id="measure">(.*?)</pre>', dom, re.S).group(1).replace("&quot;", '"'))
    problems = []
    for b in data["boxes"]:
        if b["b"] > 860:
            problems.append(f"{b['m']} ends at y={b['b']}")
        if b["m"] not in ("head",) and not b["m"].startswith("fig") and float(b["size"][:-2]) < 27:
            problems.append(f"{b['m']} is set at {b['size']}")
    lowest = max(b["b"] for b in data["boxes"])
    print(f"  {stem}: viewport {data['inner']}, lowest text box ends at y={lowest}" + ("" if not problems else "  PROBLEMS: " + "; ".join(problems)))
    for b in data["boxes"]:
        print(f"      {b['m']:<8} x {b['x']:>4}..{b['r']:<4}  y {b['y']:>4}..{b['b']:<4}  {b['size']}")


def main():
    stems = sys.argv[1:] or list(CONCEPTS)
    frames = HERE / "frames"
    frames.mkdir(exist_ok=True)
    for stem in stems:
        _, (t1, t2) = CONCEPTS[stem]
        final = shot(stem, "end", HERE / f"{stem}.png")
        early = [shot(stem, t, frames / f"{stem}-{n}.png") for n, t in ((1, t1), (2, t2))]
        strip = Image.new("RGB", (3 * 960 + 2 * 12, 540), "#2a2a2a")
        for i, im in enumerate(early + [final]):
            strip.paste(im.resize((960, 540), Image.LANCZOS), (i * 972, 0))
        strip.save(HERE / f"{stem}-strip.png")
        measure(stem)

    # contact sheet: every settled frame, two across, each under its title
    done = [s for s in CONCEPTS if (HERE / f"{s}.png").exists()]
    font = ImageFont.truetype(r"C:\Windows\Fonts\segoeui.ttf", 30)
    w, h, pad, cap = 960, 540, 40, 64
    cols = 2
    rows = -(-len(done) // cols)
    sheet = Image.new("RGB", (cols * w + (cols + 1) * pad, rows * (h + cap) + (rows + 1) * pad), "#141414")
    d = ImageDraw.Draw(sheet)
    for i, stem in enumerate(done):
        x = pad + (i % cols) * (w + pad)
        y = pad + (i // cols) * (h + cap + pad)
        d.text((x, y + 8), CONCEPTS[stem][0], font=font, fill="#F1F1F1")
        sheet.paste(Image.open(HERE / f"{stem}.png").convert("RGB").resize((w, h), Image.LANCZOS), (x, y + cap))
    sheet.save(HERE / "contact.png")


if __name__ == "__main__":
    main()
