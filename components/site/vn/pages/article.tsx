"use client"

import { Plus } from "lucide-react"
import Link from "next/link"
import { memo, type CSSProperties } from "react"
import type { Body } from "@/lib/content/articles.mjs"
import { insights, type Insight } from "@/lib/content/insights"
import { projects } from "@/lib/content/projects"
import { serviceGroups } from "@/lib/content/services"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Clip } from "../../clip"
import { useSection } from "../../legal"
import { useWords } from "../../words"
import { Page, poster } from "../poster"

/** A title breaks after its "?" or ":" first, and only then in the middle of a phrase. */
function Heading({ text }: { text: string }) {
  return text.split(/(?<=[?:]) /).map((part, i) => (
    <span key={part}>
      {i > 0 && " "}
      <span className="inline-block">{part}</span>
    </span>
  ))
}

/** Memo: React 19 writes the HTML again on every render, which throws away the headings the index watches. */
const Html = memo(function Html({ html }: { html: string }) {
  return <div id="article" className="a-text mt-10 lg:mt-12" dangerouslySetInnerHTML={{ __html: html }} />
})

/** Who and when. A draft says so instead of showing a date that does not exist yet. */
export function Byline({ p, className }: { p: Insight; className?: string }) {
  const { lang } = useLanguage()
  const w = useWords().blog
  return (
    <p className={cn("text-base", className)}>
      {p.author}
      <span aria-hidden="true"> · </span>
      {p.publishedAt ? (
        <time dateTime={p.publishedAt}>
          {new Date(p.publishedAt).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB", { timeZone: "UTC" })}
        </time>
      ) : (
        <strong>{w.draft}</strong>
      )}
      <span aria-hidden="true"> · </span>
      <span className="whitespace-nowrap">
        {p.minutes} {w.minutes}
      </span>
    </p>
  )
}

/** One article in a list: the title does the talking. */
export function ArticleRow({ p, small = false }: { p: Insight; small?: boolean }) {
  const H = small ? "h3" : "h2"
  return (
    <li className="border-t-2 border-[var(--ink)]">
      <Link
        href={`/blog/${p.slug}`}
        className="v-edge group grid gap-x-16 gap-y-5 py-8 lg:grid-cols-[8fr_4fr] lg:py-10"
      >
        <H
          lang="vi"
          className={cn(
            "max-w-[26ch] text-balance transition-[color,translate] duration-500 ease-out group-hover:translate-x-4 group-hover:text-[var(--red)] group-focus-visible:translate-x-4 motion-reduce:transition-none",
            small ? "text-[clamp(2rem,3.7vw,3.8rem)]" : "text-[clamp(2.3rem,4.9vw,5.2rem)]",
          )}
          style={{ ...poster, lineHeight: 1.16 }}
        >
          <Heading text={p.heading} />
        </H>
        <div lang="vi" className="lg:pt-2">
          <p className="text-base font-semibold text-[var(--red)]">{p.category}</p>
          <p className="mt-2 text-lg leading-relaxed text-[var(--graphite)]">{p.excerpt}</p>
          <Byline p={p} className="mt-3" />
        </div>
      </Link>
    </li>
  )
}

/** Our own work, as on the case study page: a phone screen stands on a plain ground, a wide one fills the plate. */
function Picture({ p }: { p: Insight }) {
  const pic = p.clip ? (
    <Clip src={p.clip} still={p.picture} label={p.caption} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p.picture} alt={p.caption} decoding="async" className="h-full w-full object-cover object-top" />
  )
  return (
    <figure>
      <div
        className={cn(
          "overflow-hidden rounded-[clamp(10px,1.05vw,14px)] ring-1 ring-[rgba(128,130,138,.45)]",
          // The words in our films stand at the bottom left, so the stop button moves to the right here.
          "[&_button]:left-auto [&_button]:right-2",
          p.phone && "flex aspect-[4/3] items-end justify-center bg-[#e9ebee] sm:aspect-[8/5]",
        )}
        style={p.phone ? undefined : { aspectRatio: p.ratio }}
      >
        {p.phone ? (
          <div
            className="h-[92%] rounded-t-[26px] bg-[#15161a] p-[6px] pb-0 ring-1 ring-[#9a9da5]"
            style={{ aspectRatio: "9 / 13" }}
          >
            <div className="h-full overflow-hidden rounded-t-[20px]">{pic}</div>
          </div>
        ) : (
          pic
        )}
      </div>
      <figcaption className="mt-3 text-base text-[var(--graphite)]">{p.caption}</figcaption>
    </figure>
  )
}

/** One article. No bird here: this page is for reading, and it opens faster without it. */
export default function ArticlePage({ meta: p, body }: { meta: Insight; body: Body }) {
  const { lang } = useLanguage()
  const w = useWords().blog
  const now = useSection("#article", p.slug)
  const project = projects.find((x) => x.slug === p.project)
  const service = serviceGroups.find((x) => x.id === p.service)
  const next = p.related.flatMap((s) => insights.find((x) => x.slug === s) ?? [])

  const contents = (
    <ul>
      {body.contents.map((c) => (
        <li key={c.id}>
          <a
            href={`#${c.id}`}
            aria-current={now === c.id ? "true" : undefined}
            className={cn(
              "flex min-h-[44px] items-center py-1.5 text-base leading-snug transition-colors hover:text-[var(--red)]",
              now === c.id ? "font-semibold text-[var(--red)]" : "text-[var(--graphite)]",
            )}
          >
            {c.text}
          </a>
        </li>
      ))}
    </ul>
  )
  const more = "font-semibold underline decoration-2 underline-offset-[6px] hover:text-[var(--red)]"

  return (
    <Page>
      <article>
        <header id="top" data-tone="red" className="bg-[var(--red)] pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
          <div className="v-edge">
            <div className="s-follow" style={{ "--i": 0 } as CSSProperties}>
              <nav aria-label={w.path} className="flex flex-wrap items-center gap-x-3 text-base">
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] items-center font-semibold underline decoration-2 underline-offset-[6px]"
                >
                  {w.name}
                </Link>
                <span aria-hidden="true">/</span>
                <span>{p.category}</span>
              </nav>
            </div>
            <h1
              lang="vi"
              className="s-follow mt-4 max-w-[21ch] text-balance text-[clamp(2.9rem,7.6vw,8.4rem)] lg:mt-6"
              style={{ ...poster, lineHeight: 1.14, "--i": 1 } as CSSProperties}
            >
              <Heading text={p.heading} />
            </h1>
            <div className="s-follow mt-8 lg:mt-10" style={{ "--i": 3 } as CSSProperties}>
              <Byline p={p} />
              {w.note && <p className="mt-2 text-base font-semibold">{w.note}</p>}
            </div>
          </div>
        </header>

        <div className="bg-[var(--red)]">
          <div data-tone="light" className="relative rounded-t-[28px] bg-white py-14 text-[var(--ink)] lg:py-24">
            <div className="v-edge grid gap-12 lg:grid-cols-[minmax(0,3.4fr)_minmax(0,8.6fr)] lg:gap-16">
              <nav aria-label={w.contents} lang="vi" className="hidden lg:block">
                <div className="sticky top-28 max-w-[19rem]">{contents}</div>
              </nav>
              <div className="min-w-0 max-w-[47rem]" lang="vi">
                <p
                  className="a-lead text-[clamp(1.3rem,1.9vw,1.65rem)] font-medium leading-[1.5]"
                  dangerouslySetInnerHTML={{ __html: body.lead }}
                />
                <div className="mt-10 lg:mt-12">
                  <Picture p={p} />
                </div>
                <details className="group mt-10 border-y border-black/15 py-2 lg:hidden">
                  <summary className="flex min-h-[44px] cursor-pointer items-center justify-between text-lg font-semibold">
                    {w.contents}
                    <Plus aria-hidden="true" size={22} className="transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  {contents}
                </details>
                <Html html={body.html} />
                <dl className="mt-14 grid gap-x-10 gap-y-5 border-t-2 border-[var(--ink)] pt-6 text-lg sm:grid-cols-2" lang={lang}>
                  {/* The trade, not the client's name: the owner keeps clients out of the articles (24/12/2026). */}
                  {project && (
                    <div>
                      <dt className="text-base text-[var(--graphite)]">{w.project}</dt>
                      <dd>
                        <Link href={`/case-studies#${project.slug}`} className={cn(more, "inline-flex min-h-[44px] items-center")}>
                          {project.industry[lang]}
                        </Link>
                      </dd>
                    </div>
                  )}
                  {service && (
                    <div>
                      <dt className="text-base text-[var(--graphite)]">{w.service}</dt>
                      <dd>
                        <Link href={`/services#${service.id}`} className={cn(more, "inline-flex min-h-[44px] items-center")}>
                          {service.name[lang]}
                        </Link>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </article>

      {next.length > 0 && (
        <section data-tone="light" className="relative bg-white pb-4 pt-8 text-[var(--ink)] lg:pt-12">
          <h2 className="v-edge mb-6 text-[clamp(3.2rem,9vw,9rem)] text-[var(--red)] lg:mb-10" style={{ ...poster, lineHeight: 1.2 }}>
            {w.next}
          </h2>
          <ul>
            {next.map((x) => (
              <ArticleRow key={x.slug} p={x} small />
            ))}
          </ul>
        </section>
      )}
    </Page>
  )
}
