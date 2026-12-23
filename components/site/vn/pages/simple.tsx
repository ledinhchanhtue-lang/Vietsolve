"use client"

import Link from "next/link"
import { publishedInsights } from "@/lib/content/insights"
import { useLanguage } from "@/lib/i18n"
import type { Shot } from "../../bird/stage"
import { ArrowButton } from "../../fx"
import { useWords } from "../../words"
import { Page, Poster, poster } from "../poster"
import { useWall } from "../wall"

/** On its way out of the picture, seen from behind. */
const leaving: Partial<Shot> = { rx: -0.3, ry: 2.3, rz: 0.24, flap: 0.6, beat: 0.9 }

function Foot({ text, href, action }: { text: string; href: string; action: string }) {
  return (
    // On the right: the tail of the bird hangs over the left half.
    <div className="flex flex-col gap-5 lg:ml-auto lg:w-[56%] lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <p className="max-w-[26rem] text-lg leading-relaxed">{text}</p>
      <ArrowButton href={href} look="white">
        {action}
      </ArrowButton>
    </div>
  )
}

export function MissingPage() {
  const w = useWords().missing
  const t = useWall().missing
  return (
    <Page cta={false}>
      <Poster h1={t.h1} top={t.top} big={t.big} pose={leaving} foot={<Foot text={w.lead} href="/" action={w.home} />} />
    </Page>
  )
}

/** Shows articles as soon as real ones exist in lib/content/insights.ts. Never placeholder posts. */
export function BlogPage() {
  const { lang } = useLanguage()
  const w = useWords().blog
  const t = useWall().blog
  const posts = publishedInsights
  return (
    <Page>
      <Poster
        h1={t.h1}
        top={t.top}
        big={t.big}
        foot={posts.length ? undefined : <Foot text={w.lead} href="/case-studies" action={w.work} />}
      />
      {posts.length > 0 && (
        <section data-tone="light" className="relative z-20 rounded-t-[28px] bg-white py-24 text-[var(--ink)]">
          <ul className="border-b-2 border-[var(--ink)]">
            {posts.map((p) => (
              <li key={p.slug} className="border-t-2 border-[var(--ink)]">
                <Link href={`/blog/${p.slug}`} className="v-edge group grid gap-4 py-8 lg:grid-cols-[8fr_4fr] lg:gap-16">
                  <h2
                    className="text-[clamp(2.4rem,5.4vw,5.4rem)] group-hover:text-[var(--red)]"
                    style={{ ...poster, lineHeight: 1.14 }}
                  >
                    {p.title[lang]}
                  </h2>
                  <div>
                    <p className="text-lg leading-relaxed text-[var(--graphite)]">{p.excerpt[lang]}</p>
                    <p className="mt-3 text-base">
                      {p.author},{" "}
                      <time dateTime={p.publishedAt}>
                        {new Date(p.publishedAt).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB")}
                      </time>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Page>
  )
}
