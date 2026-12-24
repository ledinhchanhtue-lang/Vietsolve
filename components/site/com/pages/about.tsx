"use client"

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useRef } from "react"
import { aiNote, productionPhotos } from "@/lib/content/company-media"
import { BIRD_BOX, LOGO_BIRD_PATH } from "@/lib/lac-path"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { AiNote } from "../../ai-note"
import type { Cue } from "../../bird/stage"
import { DrawLine, Rise, SlideLines, WordReveal, useCalm } from "../../fx"
import { Blueprint, Follow, HERO, Page, PageBird, Photo, Title, still } from "./kit"
import { useWords } from "../../words"

/* The bird crosses the opening, slips behind the team photo, and comes back once:
   next to its own drawing in the logo. */
const cues: Cue[] = [
  {
    el: "#top",
    at: 0,
    shot: { ...still, x: 0.46, y: 0.24, size: 1.05, rx: 0.1, ry: -0.86, rz: -0.14, flap: 0.62 },
    mobile: { x: -0.04, y: 0.42, size: 0.44 },
  },
  {
    el: "#top",
    at: 0.5,
    shot: { ...still, x: 0.2, y: 0.5, size: 1.15, rx: -0.2, ry: -0.95, rz: -0.2, flap: 0.5 },
    mobile: { x: 0, y: 0.9, size: 0.5 },
  },
  { el: "#top", at: 1, view: 0.1, shot: { ...still, x: -0.3, y: 2.5, size: 1.1, rx: -0.4, ry: -1, rz: -0.3, flap: 0.8 } },
  {
    el: "#chim-lac",
    at: 0,
    view: 1,
    shot: { ...still, x: 1.7, y: -1.2, size: 1, rx: 0.1, ry: -0.9, rz: -0.2, flap: 0.7 },
    // On a phone it stays below the text and lands in the empty space under it.
    mobile: { x: 0.3, y: -2.8, size: 0.46 },
  },
  {
    el: "#chim-lac",
    at: 1,
    view: 1,
    shot: { ...still, x: 0.52, y: -0.06, size: 1.02, rx: 0.05, ry: -0.9, rz: -0.12, flap: 0.6 },
    mobile: { x: 0.05, y: -0.52, size: 0.46 },
  },
  {
    el: "#chim-lac",
    at: 1,
    view: 0.15,
    shot: { ...still, x: -0.2, y: 2.4, size: 1.1, rx: -0.4, ry: -1, rz: -0.3, flap: 0.8 },
    mobile: { x: -2.6, y: 0.1, size: 0.5 },
  },
]

/** The three value panels: white, dark, red. */
const looks = [
  { background: "#f4f5f6", color: "#15161a" },
  { background: "#15161a", color: "#ffffff" },
  { background: "#db0004", color: "#ffffff" },
]

export default function AboutPage() {
  const w = useWords().about
  return (
    <Page>
      <PageBird cues={cues} />

      {/* ── Opening ── */}
      <section
        id="top"
        data-tone={HERO.tone}
        className={cn("relative overflow-hidden", HERO.className)}
      >
        <Blueprint x={360} y={-150} />
        <div className="m-wrap relative z-20 flex min-h-[86vh] flex-col justify-end pb-16 pt-[44vh] lg:pb-14 lg:pt-32">
          <Title lines={w.title} />
          <Follow className="mt-7 max-w-[36rem]">
            <p className="text-lg leading-relaxed text-[var(--graphite)]">{w.lead}</p>
          </Follow>
        </div>
      </section>
      <TeamPhoto alt={w.team} />

      {/* ── Statement ── */}
      <section data-tone="light" className="relative z-20 bg-white text-[var(--ink)]">
        <div className="m-wrap py-24 lg:py-40">
          <WordReveal className="site-display s-h2 lg:max-w-[88%]" text={w.statement} />
        </div>
      </section>

      {/* ── Values ── */}
      <section data-tone="light" className="relative z-20 bg-white pb-24 text-[var(--ink)] lg:pb-36">
        <div className="m-wrap">
          <SlideLines className="site-display s-h2" lines={w.valuesTitle} />
          <ul className="mt-12 grid md:grid-cols-3 lg:mt-16 gap-4 lg:gap-5">
            {w.values.map((v, i) => (
              <motion.li
                key={v.name}
                className="s-r flex min-h-[300px] flex-col justify-between gap-12 p-7 lg:min-h-[430px] lg:p-9"
                style={looks[i]}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <h3 className="site-display s-word">{v.name}</h3>
                <p className="text-lg leading-relaxed">{v.line}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <Symbol title={w.birdTitle} lead={w.birdLead} />
      <Film lines={w.filmTitle} />

      {/* ── Who is on a project ── */}
      <section data-tone="light" className="relative z-20 bg-white pb-24 text-[var(--ink)] lg:pb-40">
        <div className="m-wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SlideLines className="site-display s-h2" lines={w.rolesTitle} shift={10} />
            <Rise>
              <p className="mt-6 max-w-[26rem] text-lg leading-relaxed text-[var(--graphite)]">{w.rolesLead}</p>
            </Rise>
          </div>
          <ul>
            {w.roles.map((r, i) => (
              <li key={r.name}>
                <DrawLine color="rgba(21,22,26,.2)" />
                <Rise delay={0.05} className="grid gap-2 py-7 sm:grid-cols-[5fr_6fr] sm:items-baseline sm:gap-8 lg:py-9">
                  <h3 className={cn("site-display s-pick", i === 0 && "text-[var(--red)]")}>{r.name}</h3>
                  <p className="text-lg leading-relaxed text-[var(--graphite)]">{r.line}</p>
                </Rise>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  )
}

/** The team photo rises over the opening and grows to the full width of the page. */
function TeamPhoto({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const calm = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 15%"] })
  const clipPath = useTransform(scrollYProgress, (v) => {
    const k = 1 - v
    return `inset(${k * 6}% ${k * 16}% 0% ${k * 16}% round 36px 36px 0px 0px)`
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1])
  return (
    <div
      ref={ref}
      data-tone="light"
      className={cn("relative z-20", "")}
    >
      <motion.div className="relative h-[62vw] max-h-[92vh] overflow-hidden" style={{ clipPath: calm ? undefined : clipPath }}>
        <motion.img
          src="/images/company/team-work.webp"
          alt={alt}
          fetchPriority="high"
          className="h-full w-full object-cover"
          style={{ objectPosition: "50% 62%", scale: calm ? 1 : scale }}
        />
        <AiNote src="/images/company/team-work.webp" className="lg:bottom-6 lg:right-6" />
      </motion.div>
    </div>
  )
}

/** The bird of the logo draws itself with the scroll, outline only, and the real one lands beside it. */
function Symbol({ title, lead }: { title: string; lead: string }) {
  const ref = useRef<HTMLElement>(null)
  const calm = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "center 45%"] })
  return (
    <section
      ref={ref}
      id="chim-lac"
      data-tone={HERO.tone}
      className={cn("relative overflow-hidden", HERO.className)}
    >
      <Blueprint x={-330} y={0} />
      <div className="m-wrap relative grid items-center gap-10 pb-48 pt-20 lg:min-h-screen lg:grid-cols-2 lg:py-28">
        <svg
          viewBox={`${BIRD_BOX.x - 3} ${BIRD_BOX.y - 3} ${BIRD_BOX.w + 6} ${BIRD_BOX.h + 6}`}
          aria-hidden="true"
          fill="none"
          className="mx-auto w-[min(86%,520px)] lg:mx-0"
        >
          <motion.path
            d={LOGO_BIRD_PATH}
            stroke="#db0004"
            strokeWidth={1.4}
            strokeLinejoin="round"
            style={{ pathLength: calm ? 1 : scrollYProgress }}
          />
        </svg>
        <div className="relative z-20 max-lg:pb-[44vh] lg:self-end">
          <h2 className="site-display s-h2">{title}</h2>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-[var(--graphite)]">{lead}</p>
        </div>
      </div>
    </section>
  )
}

/** Two rows of set photos that slide against each other as the page moves. */
function Film({ lines }: { lines: string[] }) {
  const { lang } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const a = useTransform(scrollYProgress, [0, 1], ["2%", "-26%"])
  const b = useTransform(scrollYProgress, [0, 1], ["-26%", "2%"])
  const rows: [typeof productionPhotos, MotionValue<string>][] = [
    [productionPhotos.slice(0, 4), a],
    [productionPhotos.slice(4), b],
  ]
  return (
    <section
      ref={ref}
      data-tone="light"
      className="relative z-20 overflow-hidden bg-white py-24 text-[var(--ink)] lg:py-36 rounded-t-[36px]"
    >
      <div className="m-wrap">
        <SlideLines className="site-display s-h2" lines={lines} />
      </div>
      <div className={cn("mt-12 grid lg:mt-16", "gap-4 lg:gap-5")}>
        {rows.map(([photos, x], i) => (
          <motion.ul key={i} className="flex w-max gap-4 lg:gap-5" style={{ x }}>
            {photos.map((p) => (
              <li key={p.src} className="s-r h-[46vw] max-h-[420px] overflow-hidden bg-black/5" style={{ aspectRatio: p.w / p.h < 0.8 ? "4 / 5" : p.w / p.h > 1.2 ? "3 / 2" : "1" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  alt={lang === "vi" ? p.alt : p.altEn}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </li>
            ))}
          </motion.ul>
        ))}
      </div>
      <p className="m-wrap mt-6 text-base text-[var(--graphite)]">{aiNote.strip[lang]}</p>
    </section>
  )
}
