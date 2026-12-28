// Preview: builds the site, serves public/ on http://localhost:8080, and rebuilds when a note in
// vault/ changes (refresh the browser afterwards). `npm run serve`
import { spawnSync } from "child_process"
import fs from "fs"
import http from "http"
import path from "path"

const PORT = Number(process.env.PORT) || 8080
const ROOT = path.resolve("public")
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
}
const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile()

const build = () => {
  const { status } = spawnSync("npm run build", { shell: true, stdio: "inherit" })
  console.log(status ? "Build failed; see above." : `Ready: http://localhost:${PORT}`)
}

http
  .createServer((req, res) => {
    let url
    try {
      url = decodeURIComponent(new URL(req.url, "http://localhost").pathname)
    } catch {
      res.writeHead(400).end()
      return
    }
    const file = path.join(ROOT, url)
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
      res.writeHead(403).end()
      return
    }
    const found = [file, file + ".html", path.join(file, "index.html")].find(isFile)
    // relative links on a folder's page need the trailing slash
    if (found === path.join(file, "index.html") && !url.endsWith("/")) {
      res.writeHead(302, { Location: encodeURI(url) + "/" }).end()
      return
    }
    const send = found ?? path.join(ROOT, "404.html")
    if (!isFile(send)) {
      res.writeHead(503).end("Building, try again in a few seconds.")
      return
    }
    res.writeHead(found ? 200 : 404, {
      "Content-Type": TYPES[path.extname(send)] ?? "application/octet-stream",
      "Cache-Control": "no-cache",
    })
    res.end(fs.readFileSync(send))
  })
  .listen(PORT, "127.0.0.1")

build()
let timer
fs.watch("vault", { recursive: true }, (_, name) => {
  if (!name?.endsWith(".md")) return
  clearTimeout(timer)
  timer = setTimeout(build, 500)
})
