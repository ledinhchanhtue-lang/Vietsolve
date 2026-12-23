"use client"

import Link from "next/link"
import { publishedInsights } from "@/lib/content/insights"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import type { Cue } from "../bird/stage"
import { ArrowButton } from "../fx"
import { Blueprint, Follow, HERO, Page, PageBird, Title, com, still } from "./kit"
import { useWords } from "./words"

/** 404: the bird is already on its way out of the picture. */
const away: Cue[] = [
  {
    el: "#top",
    at: 0,
    shot: { ...still, x: 0.6, y: 0.34, size: 0.8, rx: -0.3, ry: 2.2, rz: 0.28, flap: 0.7, beat: 1.3 },
    mobile: { x: 0.2, y: 0.5, size: 0.42 },
  },
  { el: "#top", at: 1, shot: { ...still, x: 1.4, y: 2.4, size: 0.7, rx: -0.4, ry: 2.4, rz: 0.4, flap: 0.8 } },
]

function Opening({ lines, lead, href, action }: { lines: string[]; lead: string; href: string; action: string }) {
  return (
    <section id="top" data-tone={HERO.tone} className={cn("relative overflow-hidden", HERO.className)}>
      <Blueprint x={380} y={-90} />
      <div className="m-wrap relative z-20 flex min-h-screen flex-col justify-end pb-20 pt-[46vh] lg:pt-28">
        <Title lines={lines} />
        <Follow className="mt-7 max-w-[33rem]">
          <p className={cn("text-lg leading-relaxed", com && "text-[var(--graphite)]")}>{lead}</p>
          <div className="mt-9">
            <ArrowButton href={href} look={com ? "red" : "white"}>
              {action}
            </ArrowButton>
          </div>
        </Follow>
      </div>
    </section>
  )
}

export function MissingPage() {
  const w = useWords().missing
  return (
    <Page cta={false}>
      <PageBird cues={away} />
      <Opening lines={w.title} lead={w.lead} href="/" action={w.home} />
    </Page>
  )
}

/** Shows articles as soon as real ones exist in lib/content/insights.ts. Never placeholder posts. */
export function BlogPage() {
  const { lang } = useLanguage()
  const w = useWords().blog
  return (
    <Page>
      <PageBird cues={away} />
      <Opening lines={w.title} lead={w.lead} href="/case-studies" action={w.work} />
      {publishedInsights.length > 0 && (
        <section data-tone="light" className="relative z-20 bg-white py-24 text-[var(--ink)] lg:py-36">
          <ul className="m-wrap">
            {publishedInsights.map((p) => (
              <li key={p.slug} className="border-t border-black/15 last:border-b">
                <Link href={`/blog/${p.slug}`} className="group grid gap-3 py-9 lg:grid-cols-[7fr_5fr] lg:gap-16">
                  <h2 className="site-display s-h3 group-hover:text-[var(--red)]">{p.title[lang]}</h2>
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
