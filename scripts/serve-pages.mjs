/**
 * Serves out/ under BASE_PATH, mimicking GitHub Pages for a project site.
 * Used to verify the static export before pushing — basePath mistakes show up
 * as unstyled pages or 404 assets, which a root-served preview would hide.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
const BASE = process.env.BASE_PATH ?? "";
const PORT = Number(process.env.PORT ?? 4321);

const TYPES = { ".html":"text/html", ".css":"text/css", ".js":"text/javascript",
  ".svg":"image/svg+xml", ".png":"image/png", ".jpg":"image/jpeg", ".xml":"application/xml",
  ".txt":"text/plain", ".json":"application/json", ".webp":"image/webp", ".ico":"image/x-icon" };

http.createServer((req, res) => {
  let url = decodeURIComponent(req.url.split("?")[0]);
  if (BASE && url.startsWith(BASE)) url = url.slice(BASE.length) || "/";
  else if (BASE && url !== "/") { res.writeHead(404); return res.end("outside basePath"); }

  let file = path.join(OUT, url);
  if (url.endsWith("/")) file = path.join(file, "index.html");
  else if (!path.extname(file)) {
    if (fs.existsSync(file + ".html")) file += ".html";
    else file = path.join(file, "index.html");
  }
  fs.readFile(file, (err, buf) => {
    if (err) {
      const nf = path.join(OUT, "404.html");
      if (fs.existsSync(nf)) { res.writeHead(404, {"Content-Type":"text/html"}); return res.end(fs.readFileSync(nf)); }
      res.writeHead(404); return res.end("not found");
    }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
    res.end(buf);
  });
}).listen(PORT, () => console.log(`Serving out/ at http://localhost:${PORT}${BASE}/`));
