"""Fetch the live akka.io pages the local site needs into the cache, slowly.

    py -3 _internal/wave1-preview/site/fetch.py

Reads paths from live-site/urls.txt, skips any already cached, waits 4 s between requests,
and backs off for a minute when Cloudflare answers with a challenge.
"""
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
CACHE = ROOT / "_internal" / "site-refresh-2026-10-data" / "live-site"
CHALLENGE = re.compile(r"Verifying you are human|Just a moment\.\.\.", re.I)
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) "
                  "Chrome/130.0 Safari/537.36 Edg/130.0",
    "Accept": "text/html,application/xhtml+xml",
    "Accept-Language": "en-US,en;q=0.9",
}


def name(path):
    return (path.strip("/").replace("/", "__") or "home") + ".html"


def main():
    paths = [p.strip() for p in (CACHE / "urls.txt").read_text(encoding="utf-8").splitlines() if p.strip()]
    for path in paths:
        out = CACHE / name(path)
        if out.exists():
            continue
        for attempt in range(4):
            try:
                req = urllib.request.Request("https://akka.io" + path, headers=HEADERS)
                with urllib.request.urlopen(req, timeout=30) as r:
                    body = r.read().decode("utf-8")
                if CHALLENGE.search(body[:20000]):
                    raise urllib.error.HTTPError(path, 403, "challenge", None, None)
                out.write_text(body, encoding="utf-8")
                print("ok", path, flush=True)
                break
            except urllib.error.HTTPError as e:
                print("retry", path, e.code, flush=True)
                time.sleep(60)
        else:
            print("FAILED", path, flush=True)
        time.sleep(4)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
