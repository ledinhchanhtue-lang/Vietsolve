import { fileURLToPath } from "node:url"
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js"

const site = process.env.NEXT_PUBLIC_SITE === "com" ? "com" : "vn"

/** @returns {import('next').NextConfig} */
export default function config(phase) {
  const dev = phase === PHASE_DEVELOPMENT_SERVER
  return {
    output: "export",
    // Builds land in out-vn/ and out-com/. Dev keeps its own folder, so a build
    // never breaks a running dev server.
    distDir: dev ? `.next-${site}` : `out-${site}`,
    env: { NEXT_PUBLIC_SITE: site },
    // page.dev.tsx = a page that exists only while developing (the bird bench).
    pageExtensions: dev ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
    eslint: { ignoreDuringBuilds: true },
    // "@site/…" comes from the paths in this file. A webpack alias would lose to it.
    typescript: {
      ignoreBuildErrors: true,
      tsconfigPath: site === "com" ? "tsconfig.com.json" : "tsconfig.json",
    },
    images: { unoptimized: true },
    webpack(c) {
      // The two sites must not share cached modules.
      if (c.cache && typeof c.cache === "object") c.cache.name = `${c.name}-${c.mode}-${site}`
      if (!dev)
        c.module.rules.push({
          test: /router-reducer[\\/]fetch-server-response\.js$/,
          loader: fileURLToPath(new URL("./scripts/page-data-fallback.cjs", import.meta.url)),
        })
      return c
    },
  }
}
