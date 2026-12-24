// Serves the finished builds: .com on 3001, .vn on 3002, .vn with unapproved articles on 3003.
import { createServer } from "node:http"
import { createReadStream, existsSync, statSync } from "node:fs"
import path from "node:path"

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
}
const isFile = (f) => existsSync(f) && statSync(f).isFile()

for (const [site, port] of [
  ["com", 3001],
  ["vn", 3002],
  ["nhap", 3003],
]) {
  const root = path.resolve(`out-${site}`)
  createServer((req, res) => {
    let url = "/"
    try {
      url = decodeURIComponent(new URL(req.url, "http://localhost").pathname)
    } catch {
      // Malformed address: fall through to the homepage.
    }
    const base = path.join(root, url)
    let file = [base, `${base}.html`, path.join(base, "index.html")].find(
      (f) => f.startsWith(root + path.sep) && isFile(f),
    )
    const found = Boolean(file)
    file ??= path.join(root, "404.html")
    if (!isFile(file)) {
      res.writeHead(404, { "content-type": TYPES[".txt"] })
      return res.end(`Chưa có out-${site}. Chạy: npm run build:${site}`)
    }
    res.writeHead(found ? 200 : 404, {
      "content-type": TYPES[path.extname(file)] ?? "application/octet-stream",
      "cache-control": url.startsWith("/_next/static/") ? "max-age=31536000, immutable" : "no-cache",
    })
    createReadStream(file).pipe(res)
  }).listen(port, "127.0.0.1", () => console.log(`out-${site} → http://localhost:${port}`))
}
