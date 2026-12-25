"""Builds economics-of-modernization-light.html: the review page as one small self-contained file for a phone app's
viewer. Each figure plays as an embedded animated WebP (640x360, 8 frames a second) instead of a video, and the main
styles are also written on each element, so the page keeps its look in a viewer that drops the <style> block.

    py -3 build_page.py && py -3 build_light.py            # animated figures
    py -3 build_page.py && py -3 build_light.py --stills   # economics-of-modernization-phone.html, under 0.5 MB

The phone app renders a sent HTML page only when the file is small, so the --stills page carries each figure's final
frame as a 720 px WebP still.
"""
import base64
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).parent
SRC = HERE / "economics-of-modernization.html"
STILLS = "--stills" in sys.argv
OUT = HERE / ("economics-of-modernization-phone.html" if STILLS else "economics-of-modernization-light.html")
WEBP = HERE / "figures" / "webp"
WEBP.mkdir(exist_ok=True)


def still(mp4_name):
    src = HERE / "figures" / "out" / (Path(mp4_name).stem + ".png")
    dst = HERE / "figures" / "still" / (Path(mp4_name).stem + ".webp")
    dst.parent.mkdir(exist_ok=True)
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vf", "scale=720:405:flags=lanczos",
                        "-c:v", "libwebp", "-quality", "55", str(dst)], check=True)
    return "data:image/webp;base64," + base64.b64encode(dst.read_bytes()).decode()


def animated(mp4_name):
    if STILLS:
        return still(mp4_name)
    src = HERE / "figures" / "out" / mp4_name
    dst = WEBP / (Path(mp4_name).stem + ".webp")
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vf", "fps=8,scale=640:360:flags=lanczos",
                        "-c:v", "libwebp_anim", "-q:v", "45", "-loop", "0", "-an", str(dst)], check=True)
    return "data:image/webp;base64," + base64.b64encode(dst.read_bytes()).decode()


INLINE = {
    "body": "margin:0;background:#000;color:#F1F1F1;font:400 17px/1.6 'Instrument Sans',system-ui,sans-serif",
    "main": "max-width:760px;margin:0 auto;padding:32px 16px 80px;background:#000",
    "h1": "font-size:34px;line-height:1.08;font-weight:700;letter-spacing:-0.02em;margin:0 0 16px;color:#F1F1F1",
    "h2": "font-size:24px;line-height:1.2;font-weight:700;margin:48px 0 14px;color:#F1F1F1",
    "p": "margin:0 0 16px;color:#F1F1F1",
    "li": "margin:0 0 10px;color:#F1F1F1",
    "a": "color:#00DBDD;text-decoration:none",
    "figure": "margin:28px 0 30px",
    "figcaption": "padding:10px 0 0;font-size:15px;line-height:1.45;color:#F1F1F1",
    "table": "width:100%;border-collapse:collapse;font-size:14px;line-height:1.4",
    "th": "text-align:left;padding:8px 10px 8px 0;border-bottom:1px solid #4E4E4E;color:#A6A6A6;font-size:11px;text-transform:uppercase;letter-spacing:0.08em",
    "td": "padding:8px 10px 8px 0;border-bottom:1px solid #262626;vertical-align:top;color:#F1F1F1",
}

page = SRC.read_text(encoding="utf-8")
page = re.sub(r'<video[^>]*>\s*<source src="figures/out/([^"]+)"[^>]*>\s*</video>',
              lambda m: f'<img src="{animated(m.group(1))}" alt="" style="display:block;width:100%;height:auto">', page)
for tag, style in INLINE.items():
    page = re.sub(rf"<{tag}(?=[\s>])(?![^>]*style=)", f'<{tag} style="{style}"', page)
page = page.replace('class="lede"', 'class="lede" style="font-size:20px;line-height:1.45;margin:0 0 14px;color:#F1F1F1"')
page = page.replace('class="byline"', 'class="byline" style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#A6A6A6;margin:0 0 32px"')
page = page.replace('class="tldr"', 'class="tldr" style="background:#141414;padding:20px 20px 6px;margin:0 0 32px"')
page = re.sub(r'class="(label|fn)"', lambda m: f'class="{m.group(1)}" style="font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:#FFCE4A;margin:0 0 10px;display:block"', page)
page = page.replace('class="src"', 'class="src" style="margin:4px 0 0;font-size:13px;color:#A6A6A6"')
page = page.replace('class="frame"', 'class="frame" style="border:1px solid #262626;background:#000"')
OUT.write_text(page, encoding="utf-8", newline="\n")
print(OUT, f"{OUT.stat().st_size / 1e6:.1f} MB")
