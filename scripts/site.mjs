// node scripts/site.mjs dev|build com|vn [port]
import { spawn } from "node:child_process"
import { readdirSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"

const [task, site, port] = process.argv.slice(2)
if (!["dev", "build"].includes(task) || !["com", "vn"].includes(site)) {
  console.error("Dùng: node scripts/site.mjs dev|build com|vn [port]")
  process.exit(1)
}

/**
 * Whoever ends up on the raw data of a page (/services.txt) is taken to the page. Scripts that
 * fetch the file ignore this header. It also helps tabs that still run an older version.
 */
function writeHeaders(out) {
  const pages = readdirSync(out).filter((f) => f.endsWith(".txt") && f !== "robots.txt")
  const rule = (f) => `/${f}\n  Refresh: 0; url=/${f === "index.txt" ? "" : f.slice(0, -4)}\n`
  writeFileSync(`${out}/_headers`, pages.map(rule).join("\n"))
}

const next = createRequire(import.meta.url).resolve("next/dist/bin/next")
const args = [next, task, ...(port ? ["-p", port] : [])]
spawn(process.execPath, args, {
  stdio: "inherit",
  env: { ...process.env, NEXT_PUBLIC_SITE: site },
}).on("exit", (code) => {
  if (task === "build" && code === 0) writeHeaders(`out-${site}`)
  process.exit(code ?? 1)
})
