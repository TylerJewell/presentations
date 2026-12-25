"""Build the Wave 1 in-context previews from the downloaded live pages.

    py -3 _internal/wave1-preview/build.py

install.html   the live /platform/tour page (same template shell port_install.py uses) with
               its body swapped for website/install.html
home.html      the live home page with the tour band from website/console-tour, Start
               Building pointed at /install, and the JSON-LD
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
LIVE = ROOT / "_internal" / "site-refresh-2026-10-data" / "live"
sys.path.insert(0, str(ROOT / "tools" / "hubspot"))
import install_line  # noqa: E402
import port_home  # noqa: E402
import port_install  # noqa: E402

CHROME = HERE / "chrome_preview.py"   # header and footer swap (run port_chrome.py first)


def one(s, a, b):
    assert s.count(a) == 1, (a[:80], s.count(a))
    return s.replace(a, b)


def install():
    s = (LIVE / "page-platform_tour.html").read_text(encoding="utf-8")
    src = port_install.SRC.read_text(encoding="utf-8")
    block = src[src.index("<!-- install:start"):src.index("<!-- install:end -->")]
    ld = '<script type="application/ld+json">' + json.dumps(port_install.JSON_LD, ensure_ascii=False) + "</script>\n"
    a = s.index("<!-- tour:start")
    b = s.index('    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1')
    s = s[:a] + ld + block + "\n" + s[b:]
    s = re.sub(r"<title>.*?</title>", "<title>Install Akka</title>", s, count=1, flags=re.S)
    s = re.sub(r'(<meta name="description" content=")[^"]*', r"\g<1>" + port_install.PAGE["description"], s, count=1)
    return s


def home():
    s = (ROOT / "website" / "console-tour" / "home-preview.html").read_text(encoding="utf-8")
    s = re.sub(r'href="https://akka\.io/get-started/build(\?hsLang=en)?"', 'href="https://akka.io/install"', s)
    s = one(s, "</head>", port_home.LD_TAG + "\n</head>")
    if "install-line:start" not in s:
        s = one(s, "</body>", install_line.assets() + "\n</body>")
    return s


def main():
    outs = {"install.html": install(), "home.html": home()}
    for name, text in outs.items():
        (HERE / name).write_text(text, encoding="utf-8")
        print("wrote", HERE / name)
    if CHROME.exists():
        for name in outs:
            subprocess.run([sys.executable, str(CHROME), str(HERE / name), str(HERE / name)], check=True)
        print("swapped header and footer")


if __name__ == "__main__":
    main()
