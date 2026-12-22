// node scripts/site.mjs dev|build com|vn [port]
import { spawn } from "node:child_process"

const [task, site, port] = process.argv.slice(2)
if (!["dev", "build"].includes(task) || !["com", "vn"].includes(site)) {
  console.error("Dùng: node scripts/site.mjs dev|build com|vn [port]")
  process.exit(1)
}
const args = ["node_modules/next/dist/bin/next", task, ...(port ? ["-p", port] : [])]
spawn(process.execPath, args, {
  stdio: "inherit",
  env: { ...process.env, NEXT_PUBLIC_SITE: site },
}).on("exit", (code) => process.exit(code ?? 1))
