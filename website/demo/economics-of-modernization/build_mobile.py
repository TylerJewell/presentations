"""Builds economics-of-modernization-mobile.html: the review page as one self-contained file for a phone, with each
figure's video re-encoded at 960x540 and embedded with its poster, so the file opens without the figures folder.

    py -3 build_page.py && py -3 build_mobile.py
"""
import base64
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).parent
SRC = HERE / "economics-of-modernization.html"
OUT = HERE / "economics-of-modernization-mobile.html"
SMALL = HERE / "figures" / "mobile"
SMALL.mkdir(exist_ok=True)


def small(name):
    """A 960x540 copy of one figure video, or of its poster as JPEG."""
    src = HERE / "figures" / "out" / name
    if name.endswith(".mp4"):
        dst = SMALL / name
        args = ["-vf", "scale=960:540", "-c:v", "libx264", "-preset", "slow", "-crf", "30",
                "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an"]
    else:
        dst = SMALL / (Path(name).stem + ".jpg")
        args = ["-vf", "scale=960:540", "-q:v", "4"]
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), *args, str(dst)], check=True)
    mime = "video/mp4" if dst.suffix == ".mp4" else "image/jpeg"
    return f"data:{mime};base64,{base64.b64encode(dst.read_bytes()).decode()}"


page = SRC.read_text(encoding="utf-8")
page = re.sub(r'(poster|src)="figures/out/([^"]+)"', lambda m: f'{m.group(1)}="{small(m.group(2))}"', page)
OUT.write_text(page, encoding="utf-8", newline="\n")
print(OUT, f"{OUT.stat().st_size / 1e6:.1f} MB")
