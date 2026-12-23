"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { projects, type Project } from "@/lib/content/projects"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { ArrowButton, DrawLine, PartnerMarquee, Rise, SlideLines, useCalm } from "../fx"
import { Follow, HERO, Page, Photo, Title, com } from "./kit"
import { useWords } from "./words"

/** Each photo keeps its own proportions; `at` is what must stay in view in the opening. */
const frames: Record<string, { ratio: string; at: string }> = {
  "2phong": { ratio: "941 / 1672", at: "50% 78%" },
  "nam-hai-furniture": { ratio: "4 / 5", at: "50% 55%" },
  jade: { ratio: "7 / 6", at: "62% 50%" },
}

export default function WorkPage() {
  const w = useWords().work
  return (
    <Page>
      {/* ── Opening: the work itself ── */}
      <section
        id="top"
        data-tone={HERO.tone}
        className={cn("relative overflow-hidden", HERO.className)}
      >
        <div className="m-wrap grid gap-12 pb-14 pt-32 lg:min-h-screen lg:grid-cols-[6fr_7fr] lg:items-end lg:gap-10 lg:pb-14 lg:pt-28">
          <div className="relative z-10 lg:pb-2">
            <Title lines={w.title} />
            <Follow className="mt-7 max-w-[30rem]">
              <p className={cn("text-lg leading-relaxed", com && "text-[var(--graphite)]")}>{w.lead}</p>
            </Follow>
          </div>
          <Stack />
        </div>
      </section>

      {/* ── Projects ── */}
      <section data-tone="light" className={cn("relative z-20 bg-white text-[var(--ink)]", com && "rounded-t-[36px]")}>
        <div className="m-wrap">
          {projects.map((p, i) => (
            <Entry key={p.slug} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* ── Partners ── */}
      <section data-tone="light" className="relative z-20 bg-[#f4f5f6] py-24 text-[var(--ink)] lg:py-36">
        <SlideLines className="site-display s-h2 m-wrap mb-12 lg:mb-16" lines={w.partners} />
        <PartnerMarquee plate={com ? "bg-white" : "border-2 border-[#15161a] bg-white !rounded-none"} />
      </section>
    </Page>
  )
}

/** Three tall frames, each moving at its own speed. They lead to the projects below. */
function Stack() {
  const ref = useRef<HTMLUListElement>(null)
  const calm = useCalm()
  const { scrollY } = useScroll()
  const drift = [
    useTransform(scrollY, [0, 900], [0, -90]),
    useTransform(scrollY, [0, 900], [0, -210]),
    useTransform(scrollY, [0, 900], [0, -40]),
  ]
  return (
    <ul ref={ref} className="grid grid-cols-3 items-end gap-3 lg:gap-5">
      {projects.map((p, i) => (
        <motion.li
          key={p.slug}
          className={["mb-10 lg:mb-20", "mb-0", "mb-20 lg:mb-40"][i]}
          style={calm ? undefined : { y: drift[i] }}
        >
          <motion.a
            href={`#${p.slug}`}
            className="group block"
            initial={{ opacity: 0, y: 90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span className="s-r block aspect-[3/5] max-h-[62vh] w-full overflow-hidden bg-black/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image!}
                alt=""
                fetchPriority="high"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ objectPosition: frames[p.slug]?.at }}
              />
            </span>
            <span className="mt-3 block min-h-[24px] text-sm font-semibold underline-offset-4 group-hover:underline lg:text-base">
              {p.name}
            </span>
          </motion.a>
        </motion.li>
      ))}
    </ul>
  )
}

function Entry({ p, flip }: { p: Project; flip: boolean }) {
  const { lang } = useLanguage()
  const w = useWords().work
  const wide = p.slug === "jade"
  return (
    <article
      id={p.slug}
      className={cn(
        "grid scroll-mt-10 gap-10 border-b border-black/10 py-20 last:border-0 lg:gap-20 lg:py-32",
        wide ? "lg:grid-cols-[7fr_5fr]" : flip ? "lg:grid-cols-[6fr_6fr]" : "lg:grid-cols-[4fr_6fr]",
      )}
    >
      <Photo
        src={p.image!}
        alt={`${p.name}: ${p.summary[lang]}`}
        at={frames[p.slug]?.at}
        className={cn("w-full", flip && "lg:order-2")}
        ratio={frames[p.slug]?.ratio}
        fixed={p.slug === "2phong"}
      />
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-base font-semibold text-[var(--red)]">
          {p.industry[lang]}, {p.year}
        </p>
        <h2 className="site-display s-word mt-3">{p.name}</h2>
        <p className="mt-6 max-w-[32rem] text-xl leading-relaxed">{p.summary[lang]}</p>
        <h3 className="mt-10 text-base text-[var(--graphite)]">{w.scope}</h3>
        <ul className="mt-3">
          {p.deliverables[lang].map((d, i) => (
            <li key={d}>
              <DrawLine color="rgba(21,22,26,.18)" delay={i * 0.06} />
              <p className="py-3.5 text-lg font-medium">{d}</p>
            </li>
          ))}
        </ul>
        {p.metrics.length > 0 && (
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5">
            {p.metrics.map((m) => (
              <div key={m.value}>
                <dt className="text-base text-[var(--graphite)]">{m.label[lang]}</dt>
                <dd className="site-display s-h3 mt-1">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <Rise className="mt-9">
          <ArrowButton href="/contact" look="red">
            {w.similar}
          </ArrowButton>
        </Rise>
      </div>
    </article>
  )
}
