"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { useRef } from "react"
import { projects, type Project, type Screen } from "@/lib/content/projects"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { ArrowButton, DrawLine, PartnerMarquee, Rise, SlideLines, useCalm } from "../fx"
import { Follow, HERO, Page, Title, com } from "./kit"
import { useWords } from "./words"

/** Pictures here are always our own work: the website we built, its functions, our guidelines. */
export default function WorkPage() {
  const w = useWords().work
  return (
    <Page>
      {/* ── Opening: the work itself ── */}
      <section id="top" data-tone={HERO.tone} className={cn("relative overflow-hidden", HERO.className)}>
        <div className="m-wrap grid gap-12 pb-14 pt-32 lg:min-h-screen lg:grid-cols-[5fr_7fr] lg:items-end lg:gap-14 lg:pb-14 lg:pt-28">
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
          {projects.map((p) => (
            <Entry key={p.slug} p={p} />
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

/** One tall screen per project, each moving at its own speed. They lead to the projects below. */
function Stack() {
  const calm = useCalm()
  const { scrollY } = useScroll()
  const drift = [
    useTransform(scrollY, [0, 900], [0, -80]),
    useTransform(scrollY, [0, 900], [0, -190]),
    useTransform(scrollY, [0, 900], [0, -40]),
    useTransform(scrollY, [0, 900], [0, -140]),
  ]
  return (
    <ul className="grid grid-cols-2 items-end gap-x-3 gap-y-6 sm:grid-cols-4 lg:gap-5">
      {projects.map((p, i) => (
        <motion.li
          key={p.slug}
          className={["sm:mb-16 lg:mb-28", "sm:mb-4 lg:mb-6", "sm:mb-24 lg:mb-44", "sm:mb-10 lg:mb-20"][i % 4]}
          style={calm ? undefined : { y: drift[i % 4] }}
        >
          <motion.a
            href={`#${p.slug}`}
            className="group block"
            initial={{ opacity: 0, y: 90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25 + i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span className={cn("block aspect-[1/2] w-full overflow-hidden bg-black/10", com && "rounded-[18px]")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.cover}
                alt=""
                fetchPriority="high"
                className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </span>
            <span className="mt-3 block min-h-[24px] text-base font-semibold underline-offset-4 group-hover:underline">
              {p.name}
            </span>
          </motion.a>
        </motion.li>
      ))}
    </ul>
  )
}

function Entry({ p }: { p: Project }) {
  const { lang } = useLanguage()
  const w = useWords().work
  return (
    <article id={p.slug} className="scroll-mt-4 border-b border-black/10 py-20 last:border-0 lg:py-32">
      <div className="grid gap-6 lg:grid-cols-[6fr_5fr] lg:items-end lg:gap-16">
        <div>
          <p className="text-base font-semibold text-[var(--red)]">
            {p.industry[lang]}, {p.year}
          </p>
          <h2 className="site-display s-h2 mt-2">{p.name}</h2>
        </div>
        <div className="lg:pb-2">
          <p className="max-w-[34rem] text-xl leading-relaxed">{p.summary[lang]}</p>
          {p.site?.url && (
            <a
              href={p.site.url}
              target="_blank"
              rel="noopener"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold underline decoration-[var(--red)] decoration-2 underline-offset-[6px]"
            >
              {p.site.url.replace("https://", "")}
              <ArrowUpRight aria-hidden="true" size={20} />
              <span className="sr-only">({w.newTab})</span>
            </a>
          )}
        </div>
      </div>

      {p.site ? <Site p={p} site={p.site} /> : <Guide p={p} />}

      {p.site && (
        <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3 lg:mt-16 lg:gap-x-8">
          {p.screens.map((s, i) => (
            <li key={s.src}>
              <Rise delay={i * 0.1}>
                <Feature s={s} />
              </Rise>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-14 lg:mt-20">
        <h3 className="text-base text-[var(--graphite)]">{w.scope}</h3>
        <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4">
          {p.deliverables[lang].map((d, i) => (
            <li key={d}>
              <DrawLine color="rgba(21,22,26,.22)" delay={i * 0.1} />
              <p className="py-4 pr-6 text-lg font-semibold leading-snug">{d}</p>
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
        <div className="mt-8">
          <ArrowButton href={`/contact?service=${p.site ? "website-digital" : p.services[0]}`} look="red">
            {w.similar}
          </ArrowButton>
        </div>
      </div>
    </article>
  )
}

/** The website in a window. Its page scrolls by itself while the reader scrolls past. */
function Site({ p, site }: { p: Project; site: NonNullable<Project["site"]> }) {
  const w = useWords().work
  const ref = useRef<HTMLDivElement>(null)
  const calm = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const frame = 0.54 // height of the window, in widths
  const y = useTransform(scrollYProgress, [0.26, 0.8], ["0%", `${-(1 - (frame * site.w) / site.h) * 100}%`])
  const lift = useTransform(scrollYProgress, [0, 1], [70, -70])
  return (
    <div ref={ref} className="relative mt-10 lg:mt-14">
      <Rise>
        <div className={cn("overflow-hidden border border-black/10 bg-[#e9ebee]", com && "rounded-[18px]")}>
          <div aria-hidden="true" className="flex h-9 items-center gap-2 px-4 lg:h-11">
            {[0, 1, 2].map((i) => (
              <span key={i} className={cn("h-2.5 w-2.5 bg-black/20", com && "rounded-full")} />
            ))}
          </div>
          <div className="overflow-hidden" style={{ aspectRatio: `1 / ${frame}` }}>
            <motion.img
              src={site.page}
              alt={`${w.website} ${p.name}`}
              width={site.w}
              height={site.h}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
              style={{ y: calm ? 0 : y }}
            />
          </div>
        </div>
      </Rise>
      <motion.div
        className={cn(
          "absolute -bottom-6 right-4 w-[21%] max-w-[230px] overflow-hidden border-[3px] border-[#15161a] bg-[#15161a] sm:right-8 lg:-bottom-10 lg:right-12 lg:border-[6px]",
          com && "rounded-[14px] lg:rounded-[30px]",
        )}
        style={{ y: calm ? 0 : lift }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={site.phone}
          alt={`${w.website} ${p.name}, ${w.onPhone}`}
          width={560}
          height={1212}
          loading="lazy"
          decoding="async"
          className={cn("block h-auto w-full", com && "rounded-[10px] lg:rounded-[24px]")}
        />
      </motion.div>
    </div>
  )
}

function Feature({ s }: { s: Screen }) {
  const { lang } = useLanguage()
  return (
    <figure>
      <div
        className={cn(
          "aspect-[8/5] overflow-hidden border border-black/10",
          com && "rounded-[14px]",
          s.phone && "flex justify-center bg-[#e9ebee] pt-6",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={s.src}
          alt=""
          loading="lazy"
          decoding="async"
          className={
            s.phone
              ? cn("h-auto w-[46%] self-start border-[4px] border-b-0 border-[#15161a]", com && "rounded-t-[18px]")
              : "h-full w-full object-cover object-top"
          }
        />
      </div>
      <figcaption>
        <h3 className="mt-5 text-xl font-semibold">{s.name[lang]}</h3>
        <p className="mt-1.5 text-base leading-relaxed text-[var(--graphite)]">{s.line[lang]}</p>
      </figcaption>
    </figure>
  )
}

/** Pages of a guideline, laid out side by side like proofs on a table. */
function Guide({ p }: { p: Project }) {
  const { lang } = useLanguage()
  return (
    <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-6">
      {p.screens.map((s, i) => (
        <li key={s.src} className={cn(i % 2 === 1 && "lg:translate-y-10")}>
          <Rise delay={i * 0.1}>
            <figure>
              <div className={cn("overflow-hidden border border-black/10", com && "rounded-[14px]")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt=""
                  width={900}
                  height={1273}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </div>
              <figcaption>
                <h3 className="mt-5 text-xl font-semibold">{s.name[lang]}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[var(--graphite)]">{s.line[lang]}</p>
              </figcaption>
            </figure>
          </Rise>
        </li>
      ))}
    </ul>
  )
}
