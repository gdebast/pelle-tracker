"""Walking skeleton: a page that shows what Home Assistant ingress sends us."""
from http.server import BaseHTTPRequestHandler, HTTPServer


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        body = (
            "<h1>Hello from my app</h1>"
            f"<p>Caller IP (should be 172.30.32.2): {self.client_address[0]}</p>"
            f"<p>X-Ingress-Path: {self.headers.get('X-Ingress-Path')}</p>"
            f"<p>Path received: {self.path}</p>"
        ).encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(body)


HTTPServer(("0.0.0.0", 8099), Handler).serve_forever()
