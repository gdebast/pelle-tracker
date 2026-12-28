// Tiny stand-in for Home Assistant ingress, to test the "unknown sub-path" problem
// without Home Assistant. Usage: node tools/fake-ingress.mjs
// Then open http://localhost:8123/api/hassio_ingress/fake-token/
import http from "node:http";

const PREFIX = "/api/hassio_ingress/fake-token";
const TARGET = { hostname: "127.0.0.1", port: 8000 };

http
  .createServer((req, res) => {
    if (req.url === PREFIX) {
      res.writeHead(307, { Location: `${PREFIX}/` });
      return res.end();
    }
    if (!req.url.startsWith(`${PREFIX}/`)) {
      res.writeHead(404);
      return res.end(`Not found. Open ${PREFIX}/`);
    }
    // Like the real ingress: strip the prefix, add X-Ingress-Path.
    const upstream = http.request(
      {
        ...TARGET,
        path: req.url.slice(PREFIX.length),
        method: req.method,
        headers: { ...req.headers, "x-ingress-path": PREFIX },
      },
      (up) => {
        res.writeHead(up.statusCode ?? 502, up.headers);
        up.pipe(res);
      },
    );
    upstream.on("error", () => {
      res.writeHead(502);
      res.end("Backend not reachable on :8000");
    });
    req.pipe(upstream);
  })
  .listen(8123, () =>
    console.log(`Fake ingress on http://localhost:8123${PREFIX}/`),
  );
