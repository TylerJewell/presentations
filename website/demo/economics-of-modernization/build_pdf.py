"""Prints the review page to economics-of-modernization.pdf for reading on a phone. Each figure's video is replaced by
its poster frame, the last frame of the animation, and the page keeps its dark background.

    py -3 build_page.py && py -3 build_pdf.py
"""
import re
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
SRC = HERE / "economics-of-modernization.html"
PRINT = HERE / "economics-of-modernization.print.html"
OUT = HERE / "economics-of-modernization.pdf"

page_html = SRC.read_text(encoding="utf-8")
page_html = re.sub(r'<video[^>]*poster="([^"]+)"[^>]*>.*?</video>', r'<img src="\1" alt="" style="display:block;width:100%">',
                   page_html, flags=re.S)
# A phone-width page: one column, figures full width, no hover-only styling.
page_html = page_html.replace("display=optional", "display=swap")
page_html = page_html.replace("</style>", """
@page{size:430px 932px;margin:0}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
main{padding:40px 18px 60px}
figure{margin:28px 0 32px;break-inside:avoid}
figcaption{padding:10px 0 0}
h2{break-after:avoid}
</style>""")
PRINT.write_text(page_html, encoding="utf-8", newline="\n")

with sync_playwright() as p:
    browser = p.chromium.launch()
    tab = browser.new_page(viewport={"width": 430, "height": 932})
    tab.goto(PRINT.as_uri(), wait_until="networkidle")
    tab.evaluate("document.fonts.ready")
    tab.pdf(path=str(OUT), width="430px", height="932px", print_background=True,
            margin={"top": "0", "bottom": "0", "left": "0", "right": "0"})
    browser.close()
PRINT.unlink()
print(OUT, f"{OUT.stat().st_size / 1e6:.1f} MB")
