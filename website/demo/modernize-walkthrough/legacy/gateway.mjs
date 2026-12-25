// Reverse proxy that lets discovery probes reach the local Fineract without credentials.
//
//   node legacy/gateway.mjs            listens on 127.0.0.1:8081, forwards to 127.0.0.1:8080
//
// Every request is sent as the Fineract user `discovery` (role Discovery Probe: reads everything and submits loan
// applications) with the tenant header `Fineract-Platform-TenantId: default`. Credentials a caller sends are
// replaced. One line per request goes to stdout; the process id is written to legacy/gateway.pid.

import http from "node:http";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LISTEN = { host: "127.0.0.1", port: 8081 };
const UPSTREAM = { host: "127.0.0.1", port: 8080 };
const AUTH = "Basic " + Buffer.from("discovery:Discovery.Probe#2026").toString("base64");

const server = http.createServer((req, res) => {
  const headers = { ...req.headers, host: `${UPSTREAM.host}:${UPSTREAM.port}`, authorization: AUTH,
    "fineract-platform-tenantid": "default" };
  const upstream = http.request({ ...UPSTREAM, method: req.method, path: req.url, headers }, (up) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url} ${up.statusCode}`);
    res.writeHead(up.statusCode, up.headers);
    up.pipe(res);
  });
  upstream.on("error", (err) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url} 502 ${err.message}`);
    if (!res.headersSent) res.writeHead(502, { "content-type": "text/plain" });
    res.end(`Fineract is not reachable at ${UPSTREAM.host}:${UPSTREAM.port}\n`);
  });
  req.pipe(upstream);
});

server.listen(LISTEN.port, LISTEN.host, () => {
  writeFileSync(join(dirname(fileURLToPath(import.meta.url)), "gateway.pid"), String(process.pid));
  console.log(`gateway on http://${LISTEN.host}:${LISTEN.port} -> http://${UPSTREAM.host}:${UPSTREAM.port}`);
});
