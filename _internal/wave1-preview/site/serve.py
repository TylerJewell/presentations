"""Serve the local akka.io copy on http://localhost:8701 and akka.ai on http://localhost:8702.

    py -3 _internal/wave1-preview/site/serve.py

The akka.io side answers the Wave 1 redirects with a 301, so an old link shows the redirect
working. akka.ai serves /setup as text/html, the way it will once the setup page exists.
"""
import functools
import http.server
import sys
import threading
from pathlib import Path
from urllib.parse import unquote, urlsplit

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[2] / "tools" / "hubspot"))
import redirects  # noqa: E402

IO_REDIRECTS = {path: dest.replace("https://akka.io", "http://localhost:8701")
                for path, dest in redirects.ROUTES.items()}


class Handler(http.server.SimpleHTTPRequestHandler):
    moved = {}

    def do_GET(self):
        parts = urlsplit(self.path)
        path = unquote(parts.path)
        key = path.rstrip("/") or "/"
        if key in self.moved:
            self.send_response(301)
            self.send_header("Location", self.moved[key])
            self.end_headers()
            return
        # Serve a page folder's index.html at the path without a trailing slash, as akka.io does.
        if not path.endswith("/") and (Path(self.directory) / path.lstrip("/")).is_dir():
            self.path = path + "/" + (("?" + parts.query) if parts.query else "")
        return super().do_GET()

    def guess_type(self, path):
        if str(path).endswith(".txt"):
            return "text/plain; charset=utf-8"
        if str(path).endswith(".html"):
            return "text/html; charset=utf-8"
        return super().guess_type(path)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):
        pass


def serve(port, root, moved):
    handler = functools.partial(type("H", (Handler,), {"moved": moved}), directory=str(root))
    http.server.ThreadingHTTPServer(("localhost", port), handler).serve_forever()


if __name__ == "__main__":
    threading.Thread(target=serve, args=(8702, HERE / "akka.ai", {}), daemon=True).start()
    print("akka.io copy: http://localhost:8701/   akka.ai copy: http://localhost:8702/", flush=True)
    serve(8701, HERE / "akka.io", IO_REDIRECTS)
