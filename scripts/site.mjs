// node scripts/site.mjs dev|build com|vn [port] [--nhap]
// --nhap: vietsolve.vn with the unapproved articles of ../Bai-viet, built into out-nhap/. Never deploy it.
import { spawn } from "node:child_process"
import { readdirSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"

const draft = process.argv.includes("--nhap")
const [task, site, port] = process.argv.slice(2).filter((a) => a !== "--nhap")
if (!["dev", "build"].includes(task) || !["com", "vn"].includes(site)) {
  console.error("Dùng: node scripts/site.mjs dev|build com|vn [port] [--nhap]")
  process.exit(1)
}

/**
 * Whoever ends up on the raw data of a page (/services.txt) is taken to the page. Scripts that
 * fetch the file ignore this header. It also helps tabs that still run an older version.
 */
function writeHeaders(out) {
  const pages = readdirSync(out, { recursive: true })
    .map((f) => String(f).replaceAll("\\", "/"))
    .filter((f) => f.endsWith(".txt") && f !== "robots.txt" && !f.startsWith("_next/"))
  const rule = (f) => `/${f}\n  Refresh: 0; url=/${f === "index.txt" ? "" : f.slice(0, -4)}\n`
  writeFileSync(`${out}/_headers`, pages.map(rule).join("\n"))
}

const next = createRequire(import.meta.url).resolve("next/dist/bin/next")
const args = [next, task, ...(port ? ["-p", port] : [])]
spawn(process.execPath, args, {
  stdio: "inherit",
  env: { ...process.env, NEXT_PUBLIC_SITE: site, ARTICLE_DRAFTS: draft ? path.resolve("../Bai-viet") : "" },
}).on("exit", (code) => {
  if (task === "build" && code === 0) writeHeaders(draft ? "out-nhap" : `out-${site}`)
  process.exit(code ?? 1)
})
