import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const root = path.resolve("."), types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png" };
http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (req.method === "POST") {
    const name = path.basename(u.searchParams.get("name")), parts = [];
    req.on("data", (d) => parts.push(d)).on("end", () => {
      if (name === "DONE") { res.end("ok"); console.log("done"); setTimeout(() => process.exit(0), 200); return; }
      if (name === "LOG") { console.log(Buffer.concat(parts).toString()); res.end("ok"); return; }
      fs.writeFileSync(path.join(root, "out", name + ".png"), Buffer.from(Buffer.concat(parts).toString().split(",")[1], "base64")); res.end("ok");
    }); return;
  }
  const f = path.join(root, decodeURIComponent(u.pathname));
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
}).listen(4599, "127.0.0.1");
setTimeout(() => { console.log("timeout"); process.exit(1); }, 100000);
