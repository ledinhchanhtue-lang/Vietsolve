/**
 * Insights (articles) as the menu, the list and the sitemap see them.
 *
 * The articles themselves are Markdown files: see lib/content/articles.mjs for where they live, what
 * the build checks and how they link to each other. next.config.mjs hands the list over at build time.
 * With no article, the menu item, the sitemap entry and the article pages do not exist.
 *
 * Only vietsolve.vn has them (owner, 24/12/2026). Never a made-up author, date or filler post: the
 * site before this one shipped nine of those.
 */
export type { Insight } from "./articles.mjs"
import type { Insight } from "./articles.mjs"

export const insights: Insight[] = JSON.parse(process.env.NEXT_PUBLIC_ARTICLES || "[]")

export const hasInsights = insights.length > 0
