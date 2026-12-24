import { fileURLToPath } from "node:url"
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js"
import { readInsights } from "./lib/content/articles.mjs"

const site = process.env.NEXT_PUBLIC_SITE === "com" ? "com" : "vn"
/** npm run build:nhap: also shows articles that are not approved yet. Never deployed. */
const draft = Boolean(process.env.ARTICLE_DRAFTS)

/** @returns {import('next').NextConfig} */
export default function config(phase) {
  const dev = phase === PHASE_DEVELOPMENT_SERVER
  // The knowledge centre belongs to vietsolve.vn only.
  const articles = site === "vn" ? readInsights() : []
  return {
    output: "export",
    // Builds land in out-vn/ and out-com/. Dev keeps its own folder, so a build
    // never breaks a running dev server.
    distDir: dev ? `.next-${site}` : draft ? "out-nhap" : `out-${site}`,
    env: { NEXT_PUBLIC_SITE: site, NEXT_PUBLIC_ARTICLES: JSON.stringify(articles) },
    // page.dev.tsx = a page that exists only while developing (the bird bench).
    // page.article.tsx = the article page. A static export refuses a [slug] page with nothing in it,
    // so it exists only once there is an article.
    pageExtensions: [...(dev ? ["dev.tsx"] : []), ...(articles.length ? ["article.tsx"] : []), "tsx", "ts"],
    eslint: { ignoreDuringBuilds: true },
    // "@site/…" comes from the paths in this file. A webpack alias would lose to it.
    typescript: {
      ignoreBuildErrors: true,
      tsconfigPath: site === "com" ? "tsconfig.com.json" : "tsconfig.json",
    },
    images: { unoptimized: true },
    webpack(c) {
      // The two sites must not share cached modules.
      if (c.cache && typeof c.cache === "object") c.cache.name = `${c.name}-${c.mode}-${site}${draft ? "-nhap" : ""}`
      if (!dev)
        c.module.rules.push({
          test: /router-reducer[\\/]fetch-server-response\.js$/,
          loader: fileURLToPath(new URL("./scripts/page-data-fallback.cjs", import.meta.url)),
        })
      return c
    },
  }
}
