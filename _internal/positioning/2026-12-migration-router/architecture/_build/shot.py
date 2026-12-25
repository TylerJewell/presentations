import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
d = Path(sys.argv[1]).resolve()
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1440, 390):
        pg = b.new_page(viewport={"width": w, "height": 900})
        pg.goto((d / "architecture.html").as_uri()); pg.wait_for_timeout(1500)
        pg.screenshot(path=str(d / "_shots" / f"architecture-{w}.png"), full_page=True)
        print(w, pg.evaluate("document.documentElement.scrollWidth"))
        if w == 1440:
            pg.locator("figure").first.screenshot(path=str(d / "_shots" / "main-1440.png"))
            for i in range(1, 4):
                pg.locator("figure").nth(i).screenshot(path=str(d / "_shots" / f"flow{i}-1440.png"))
    b.close()
