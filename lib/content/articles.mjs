/**
 * Articles of the knowledge centre (vietsolve.vn/blog), read from Markdown while building.
 *
 *  - Published: content/blog/<slug>.md. THIS REPO IS PUBLIC: put a file there only once the owner has
 *    approved the article, with its real date and without the review notes at the end.
 *  - Drafts: a folder outside the repo, named by ARTICLE_DRAFTS. Only `npm run build:nhap` sets it, and
 *    that build lands in out-nhap/, never in the folder that gets deployed.
 *
 * Links between articles: write the sentence that needs another article as
 *    <!-- khi <slug>: the sentence with its [link](/blog/<slug>). -->
 * It shows up by itself once that article exists. Every other comment is dropped.
 *
 * The build stops on a broken link, a missing field, a missing date or left-over review notes.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { Marked } from "marked"

/**
 * @typedef {object} Insight What the menu, the list and the sitemap need to know.
 * @property {string} slug
 * @property {string} title Title for Google.
 * @property {string} heading Title on the page.
 * @property {string} excerpt
 * @property {string} category
 * @property {string} author
 * @property {string} publishedAt ISO date. Empty while the article is a draft.
 * @property {string} updatedAt ISO date. Empty when nothing changed since.
 * @property {number} minutes
 * @property {string} service Group id in services.ts
 * @property {string} project Slug in projects.ts, or empty
 * @property {string[]} related Slugs of articles that exist
 * @property {string} picture
 * @property {string} clip Silent loop shown in place of the picture
 * @property {string} caption
 * @property {boolean} phone The picture is a phone screen
 * @property {string} ratio Shape of a wide picture, "width / height", so that nothing of it is cut off
 *
 * @typedef {object} Body
 * @property {string} lead HTML of the short answer that opens the article
 * @property {string} html
 * @property {{ id: string, text: string }[]} contents
 */

const REVIEW = /\r?\n---\r?\n+---\r?\n+# PHẦN DUYỆT[\s\S]*$/
const NEEDED = ["title", "description", "slug", "category", "author", "service", "picture", "caption"]

/** @param {string} text */
export const anchor = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

/** @param {string} text */
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;")

/** `key: "value"`, `key: value` or `key: ["a", "b"]`, with an optional # note behind it. */
function readHead(/** @type {string} */ raw, /** @type {string} */ file) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  if (!m) throw new Error(`${file}: thiếu phần khai báo ở đầu file`)
  /** @type {Record<string, string>} */
  const head = {}
  /** @type {string[]} */
  let related = []
  for (const line of m[1].split(/\r?\n/)) {
    const [, key, rest] = line.match(/^(\w+):\s*(.*)$/) ?? []
    if (!key) continue
    if (key === "related") related = [...rest.matchAll(/"([^"]+)"/g)].map((x) => x[1])
    else head[key] = rest.startsWith('"') ? (rest.match(/^"([^"]*)"/)?.[1] ?? "") : rest.replace(/\s+#.*$/, "").trim()
  }
  return { head, related, text: raw.slice(m[0].length) }
}

/** Values of `key: "…"` in a TypeScript file, which plain Node cannot import. */
const ids = (/** @type {string} */ file, /** @type {string} */ key) =>
  [...readFileSync(path.resolve(file), "utf8").matchAll(new RegExp(`^\\s+${key}: "([^"]+)"`, "gm"))].map((m) => m[1])

/**
 * @returns {(Insight & Body)[]} Newest first; drafts in the order of their file names.
 */
export function readArticles() {
  const live = path.resolve("content/blog")
  const drafts = process.env.ARTICLE_DRAFTS
  const list = (/** @type {string | undefined} */ dir, /** @type {boolean} */ draft) =>
    dir && existsSync(dir)
      ? readdirSync(dir)
          .filter((f) => f.endsWith(".md"))
          .sort()
          .map((f) => ({ file: path.join(dir, f), draft }))
      : []

  /** @type {{ file: string, draft: boolean, head: Record<string, string>, related: string[], text: string }[]} */
  const found = []
  for (const { file, draft } of [...list(live, false), ...list(drafts, true)]) {
    const raw = readFileSync(file, "utf8")
    if (!draft && raw.includes("PHẦN DUYỆT")) throw new Error(`${file}: còn phần ghi chú duyệt, repo này công khai`)
    const a = { file, draft, ...readHead(raw.replace(REVIEW, "\n"), file) }
    const missing = NEEDED.filter((k) => !a.head[k])
    if (missing.length) throw new Error(`${file}: thiếu ${missing.join(", ")}`)
    if (!draft && !/^\d{4}-\d\d-\d\d$/.test(a.head.publishedAt ?? "")) throw new Error(`${file}: thiếu ngày đăng thật`)
    // An approved article wins over its old draft.
    if (!found.some((x) => x.head.slug === a.head.slug)) found.push(a)
  }
  if (!found.length) return []

  const slugs = new Set(found.map((a) => a.head.slug))
  const projects = new Set(ids("lib/content/projects.ts", "slug"))
  const services = new Set(ids("lib/content/services.ts", "id"))

  /** @param {string} href @param {string} file */
  const check = (href, file) => {
    const [page, hash] = href.split("#")
    const ok = page.startsWith("/blog/")
      ? slugs.has(page.slice(6))
      : page === "/case-studies"
        ? !hash || projects.has(hash)
        : page === "/services"
          ? !hash || services.has(hash)
          : /^https:\/\//.test(href) || ["/about", "/contact", "/blog"].includes(page)
    if (!ok) throw new Error(`${file}: link hỏng ${href}`)
  }

  return found
    .map(({ file, draft, head, related, text }) => {
      check(`/services#${head.service}`, file)
      if (head.project) check(`/case-studies#${head.project}`, file)
      for (const src of [head.picture, head.clip])
        if (src && !existsSync(path.join("public", src))) throw new Error(`${file}: không có hình ${src}`)

      // The last step keeps the two words of our name on one line.
      const clean = text
        .replace(/<!--\s*khi ([\w-]+):\s*([\s\S]*?)\s*-->/g, (_, slug, line) => (slugs.has(slug) ? line : ""))
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/Viet Solve/g, "Viet\u00a0Solve")
      const h1 = clean.match(/^# (.+)$/m)
      if (!h1) throw new Error(`${file}: thiếu tiêu đề`)
      const body = clean.slice((h1.index ?? 0) + h1[0].length).trim()
      const cut = body.indexOf("\n\n")

      /** @type {Body["contents"]} */
      const contents = []
      const md = new Marked({
        renderer: {
          heading({ tokens, depth }) {
            const inner = this.parser.parseInline(tokens)
            const plain = this.parser.parseInline(tokens, this.parser.textRenderer)
            const id = anchor(plain)
            if (depth === 2) contents.push({ id, text: plain })
            return `<h${depth} id="${id}">${inner}</h${depth}>\n`
          },
          link({ href, tokens }) {
            check(href, file)
            const out = href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""
            return `<a href="${escape(href)}"${out}>${this.parser.parseInline(tokens)}</a>`
          },
          // Every cell carries the name of its column: on phones each row becomes a small card.
          table({ header, rows }) {
            const names = header.map((h) => this.parser.parseInline(h.tokens, this.parser.textRenderer))
            const th = header.map((h) => `<th scope="col">${this.parser.parseInline(h.tokens)}</th>`).join("")
            const tr = rows
              .map(
                (r) =>
                  `<tr>${r.map((c, i) => `<td data-name="${escape(names[i])}">${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`,
              )
              .join("")
            return `<table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>\n`
          },
        },
      })
      const lead = String(md.parseInline(body.slice(0, cut).trim().replace(/^\*\*([\s\S]*)\*\*$/, "$1")))
      const html = String(md.parse(body.slice(cut)))
      const words = body.replace(/\]\([^)]*\)/g, "]").split(/\s+/).length

      return {
        slug: head.slug,
        title: head.title,
        heading: h1[1].trim(),
        excerpt: head.description,
        category: head.category,
        author: head.author,
        publishedAt: draft ? "" : head.publishedAt,
        updatedAt: draft ? "" : (head.updatedAt ?? ""),
        minutes: Math.max(1, Math.round(words / 230)),
        service: head.service,
        project: head.project ?? "",
        related: related.filter((s) => slugs.has(s) && s !== head.slug),
        picture: head.picture,
        clip: head.clip ?? "",
        caption: head.caption,
        phone: head.phone === "true",
        ratio: head.ratio || "8 / 5",
        lead,
        html,
        contents,
      }
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

/** The part that travels to the browser on every page: no article text. @returns {Insight[]} */
export const readInsights = () => readArticles().map(({ lead, html, contents, ...meta }) => meta)
