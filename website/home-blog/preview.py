"""Write home-preview.html: the live akka.io home page with the local blog band after the content band.

Usage: py -3 preview.py   (then open home-preview.html from disk)

Root-relative URLs in the fetched page are pointed back at akka.io so its assets load.
"""
import pathlib
import re
import urllib.request

HERE = pathlib.Path(__file__).parent
text = (HERE / "band.html").read_text(encoding="utf-8")
band = text[text.index("<!-- band:start"):text.index("<!-- band:end -->")]
band = band[band.index("-->") + 3:].strip()

req = urllib.request.Request("https://akka.io/", headers={"User-Agent": "Mozilla/5.0"})
home = urllib.request.urlopen(req).read().decode("utf-8")
home = re.sub(r'((?:src|href|action)=")/(?!/)', r"\1https://akka.io/", home)
home = re.sub(r"url\((['\"]?)/(?!/)", r"url(\1https://akka.io/", home)

opening = '<div id="hs_cos_wrapper_widget_home_content_band"'
if home.count(opening) != 1:
    raise SystemExit(f"home page has {home.count(opening)} of the content band")
marker = "<!--end widget-span -->"
at = home.index(marker, home.index(opening)) + len(marker)
home = home[:at] + "\n" + band + "\n" + home[at:]
(HERE / "home-preview.html").write_text(home, encoding="utf-8")
print("wrote", HERE / "home-preview.html")
