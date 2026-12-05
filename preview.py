"""Serve the static portfolio locally with its 404 page."""
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent


class PortfolioHandler(SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        if code != HTTPStatus.NOT_FOUND:
            super().send_error(code, message, explain)
            return

        page = (ROOT / "404.html").read_bytes()
        self.send_response(HTTPStatus.NOT_FOUND)
        self.send_header("Content-Type", "text/html; charset=UTF-8")
        self.send_header("Content-Length", str(len(page)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(page)


if __name__ == "__main__":
    handler = partial(PortfolioHandler, directory=ROOT)
    with ThreadingHTTPServer(("127.0.0.1", 8000), handler) as server:
        print("Portfolio preview at http://127.0.0.1:8000/")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
