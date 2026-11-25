// Minimal static server that behaves like GitHub Pages: gzip, and 404.html fallback.
// node scripts/serve-static.mjs <rootDir> <port>
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { gzipSync } from "node:zlib";

const [, , root, port = "8091"] = process.argv;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json", ".webmanifest": "application/manifest+json" };

function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  let file = join(root, clean);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (existsSync(file)) return { file, status: 200 };
  const parts = clean.split("/").filter(Boolean);
  for (let i = parts.length; i > 0; i -= 1) {
    const candidate = join(root, ...parts.slice(0, i), "404.html");
    if (existsSync(candidate)) return { file: candidate, status: 404 };
  }
  return null;
}

createServer(function handle(req, res) {
  const hit = resolve(req.url ?? "/");
  if (!hit) {
    res.writeHead(404).end("not found");
    return;
  }
  const body = readFileSync(hit.file);
  const type = TYPES[extname(hit.file)] ?? "application/octet-stream";
  const compressible = /text|javascript|json|svg/.test(type);
  const headers = { "Content-Type": type, "Cache-Control": "max-age=600" };
  if (compressible && /gzip/.test(req.headers["accept-encoding"] ?? "")) {
    res.writeHead(hit.status, { ...headers, "Content-Encoding": "gzip" }).end(gzipSync(body));
  } else res.writeHead(hit.status, headers).end(body);
}).listen(Number(port));
console.log(`serving ${root} on ${port}`);
