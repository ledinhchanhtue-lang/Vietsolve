"use client"

import { insights } from "@/lib/content/insights"
import type { Shot } from "../../bird/stage"
import { ArrowButton } from "../../fx"
import { useWords } from "../../words"
import { Page, Poster } from "../poster"
import { useWall } from "../wall"
import { ArticleRow } from "./article"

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

/** The knowledge centre. Lists real articles only: see lib/content/articles.mjs. Never placeholder posts. */
export function BlogPage() {
  const w = useWords().blog
  const t = useWall().blog
  return (
    <Page>
      <Poster
        h1={t.h1}
        top={t.top}
        big={t.big}
        foot={insights.length ? undefined : <Foot text={w.lead} href="/case-studies" action={w.work} />}
      />
      {insights.length > 0 && (
        <div className="relative z-20 bg-[var(--red)]">
          <section data-tone="light" className="rounded-t-[28px] bg-white pt-16 text-[var(--ink)] lg:pt-24">
            <p className="v-edge mb-12 text-[clamp(1.3rem,1.9vw,1.65rem)] font-medium leading-[1.5] lg:mb-16">
              <span className="block max-w-[46rem]">{w.intro}</span>
            </p>
            <ul>
              {insights.map((p) => (
                <ArticleRow key={p.slug} p={p} />
              ))}
            </ul>
          </section>
        </div>
      )}
    </Page>
  )
}
