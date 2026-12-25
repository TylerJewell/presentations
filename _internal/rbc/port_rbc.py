#!/usr/bin/env python3
"""Publish the RBC overview film at akka.io/rbc: a password-protected page shared by link only that plays the
film muted on load.

page.html beside this script is the page. The MP4 and a poster frame from it are uploaded to the file
manager folder /website/rbc-overview (not indexable), and the page is a HubSpot site page on its own
coded template. Kept in _internal/ because the repository is public and the page is not linked anywhere.

    py -3 _internal/rbc/port_rbc.py --preview VIDEO   # write preview.html beside this script, playing VIDEO
    py -3 _internal/rbc/port_rbc.py --push VIDEO      # upload VIDEO and its poster, publish akka.io/rbc
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "tools" / "hubspot"))
from port_tour import _json_call, _curl, API, IMG_FOLDER_PARENT, put_source, push_live  # noqa: E402

OUT = HERE / "out"
FOLDER = "rbc-overview"
VIDEO_NAME = "rbc-overview.mp4"
POSTER_NAME = "rbc-overview-poster"
POSTER_AT = 3                         # seconds into the film: the title card
TEMPLATE = "custom-templates/rbc-overview.html"
# HubSpot asks for the password before it serves the page.
PAGE = {"name": "RBC overview", "slug": "rbc", "htmlTitle": "RBC overview | Akka", "password": "akka-heart-rbc-payments"}

ANNOTATION = """<!--
    templateType: page
    isAvailableForNewContent: false
    label: RBC overview
-->
"""


def poster(video):
    OUT.mkdir(exist_ok=True)
    jpg = OUT / (POSTER_NAME + ".jpg")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(POSTER_AT), "-i", str(video), "-frames:v", "1",
                    "-q:v", "3", str(jpg)], check=True)
    return jpg


def folder_id():
    found = json.loads(_curl([f"{API}/files/v3/folders/search?path=/website/{FOLDER}&limit=5"]))
    fid = next((f["id"] for f in found.get("results", []) if f.get("path") == "/website/" + FOLDER), None)
    if not fid:
        r = json.loads(_json_call("POST", "/files/v3/folders", {"name": FOLDER, "parentFolderId": IMG_FOLDER_PARENT}))
        fid = r.get("id") or sys.exit(f"folder create failed: {r}")
    return fid


def upload(path, name, fid):
    # An MP4 keeps the extension in its name; the file manager adds one to an image (.jpeg for a JPEG).
    opts = json.dumps({"access": "PUBLIC_NOT_INDEXABLE", "overwrite": True})
    r = json.loads(_curl(["-X", "POST", API + "/files/v3/files", "-F", f"file=@{path}", "-F", f"folderId={fid}",
                          "-F", f"fileName={name}", "-F", f"options={opts}"]))
    if not r.get("url"):
        sys.exit(f"upload failed for {path}: {str(r)[:300]}")
    print("  uploaded", r["url"])
    return r["url"]


def render(video_url, poster_url, hubspot):
    page = (HERE / "page.html").read_text(encoding="utf-8")
    for key, value in (("__VIDEO__", video_url), ("__POSTER__", poster_url)):
        if key not in page:
            sys.exit(f"page.html has no {key}")
        page = page.replace(key, value)
    if hubspot:
        for d in ("{{", "{%", "{#"):
            if d in page:
                sys.exit(f"page.html: HubL delimiter {d!r} in content")
        page = ANNOTATION + page.replace("<!-- hubspot:head -->", "{{ standard_header_includes }}") \
                                .replace("<!-- hubspot:foot -->", "{{ standard_footer_includes }}")
    return page


def publish(template_path):
    put_source(TEMPLATE, template_path)
    found = json.loads(_curl([API + "/cms/v3/pages/site-pages?limit=5&slug=" + PAGE["slug"]]))
    pid = next((p["id"] for p in found.get("results", []) if p["slug"] == PAGE["slug"]), None)
    body = dict(PAGE, templatePath=TEMPLATE, state="PUBLISHED", publishImmediately=True,
                language="en", subcategory="site_page")
    if pid:
        r = json.loads(_json_call("PATCH", "/cms/v3/pages/site-pages/" + pid, body))
    else:
        r = json.loads(_json_call("POST", "/cms/v3/pages/site-pages", body))
        pid = r.get("id")
    if not pid:
        sys.exit(f"page publish failed: {str(r)[:300]}")
    push_live(pid, "https://akka.io/" + PAGE["slug"])


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("video", type=Path)
    mode = ap.add_mutually_exclusive_group(required=True)
    mode.add_argument("--preview", action="store_true")
    mode.add_argument("--push", action="store_true")
    a = ap.parse_args()
    jpg = poster(a.video)
    if a.preview:
        out = HERE / "preview.html"
        out.write_text(render(a.video.resolve().as_uri(), jpg.resolve().as_uri(), hubspot=False), encoding="utf-8")
        print("wrote", out)
    else:
        fid = folder_id()
        # The CDN keeps whatever it first served at a URL; the film's mtime makes each upload a new URL.
        video_url = upload(a.video, VIDEO_NAME, fid) + f"?v={int(a.video.stat().st_mtime)}"
        poster_url = upload(jpg, POSTER_NAME, fid)
        OUT.mkdir(exist_ok=True)
        tpl = OUT / "rbc-overview.html"
        tpl.write_text(render(video_url, poster_url, hubspot=True), encoding="utf-8")
        publish(tpl)
