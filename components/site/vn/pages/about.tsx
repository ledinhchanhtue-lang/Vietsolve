"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { aiNote, productionPhotos } from "@/lib/content/company-media"
import { useLanguage } from "@/lib/i18n"
import { AiNote } from "../../ai-note"
import type { Cue, Shot } from "../../bird/stage"
import { Rise, WordReveal, useCalm } from "../../fx"
import { useWords } from "../../words"
import { Page, Poster, Sheet, SlideRow, Wall, base, em, fill, looks, poster } from "../poster"
import { useWall } from "../wall"

/* The bird climbs here, and comes back once in the scene named after it. */
const pose: Partial<Shot> = { rx: -0.42, ry: 0.94, rz: 0.24, flap: 0.5 }
const back: Cue[] = [
  // Out of the picture while the photo and the sheets pass over it.
  { el: "#doi-ngu", at: 0, view: 0.3, shot: { ...base, x: 1.4, y: 2.9, size: 0.01, ry: 1.2, rz: 0.5 } },
  { el: "#chim-lac", at: 0, view: 1.1, shot: { ...base, x: -1.4, y: -1.6, size: 0.01, ry: 1, rz: 0.4 } },
  {
    el: "#chim-lac",
    at: 0,
    view: 0.85,
    shot: { ...base, x: -1.4, y: -1.6, size: 1.2, rx: 0.1, ry: 1, rz: 0.4, flap: 0.8 },
    mobile: { size: 0.6 },
  },
  {
    el: "#chim-lac",
    at: 0.5,
    view: 0.5,
    shot: { ...base, x: 0.06, y: 0.1, size: 1.36, rx: -0.3, ry: 0.86, rz: 0.12, flap: 0.5, beat: 0.8 },
    mobile: { x: 0.02, y: 0.16, size: 0.62 },
  },
  {
    el: "#chim-lac",
    at: 1,
    view: 0.35,
    shot: { ...base, x: 1.1, y: 2.4, size: 1.4, rx: 0.1, ry: 1.2, rz: 0.5, flap: 0.8 },
    mobile: { size: 0.6 },
  },
]

export default function AboutPage() {
  const w = useWords().about
  const t = useWall().about
  return (
    <Page>
      <Poster h1={t.h1} top={t.top} big={t.big} pose={pose} after={back} />

      <section data-tone="red" className="relative bg-[var(--red)] text-white">
        <div className="v-edge relative z-20 grid gap-12 pb-24 pt-16 lg:grid-cols-[8fr_4fr] lg:items-end lg:pb-36 lg:pt-28">
          <WordReveal
            className="text-[clamp(2.6rem,6.4vw,6.6rem)] font-extrabold leading-[1.08] [font-family:var(--display)]"
            text={t.say}
          />
          <Rise>
            <p className="text-lg leading-relaxed">{w.lead}</p>
          </Rise>
        </div>
      </section>

      <TeamPhoto alt={w.team} />

      {/* ── Three values, three sheets ── */}
      <section aria-label={w.valuesTitle.join(" ")}>
        {w.values.map((v, i) => (
          <Sheet key={v.name} look={looks[i]} last={i === w.values.length - 1} className="flex flex-col justify-between max-lg:!min-h-[62vh]">
            <p className="v-edge ml-auto w-full pt-24 text-[clamp(1.35rem,2.1vw,2rem)] font-semibold leading-snug sm:w-[62%] lg:w-[44%]">
              {v.line}
            </p>
            <h2
              className="v-edge whitespace-nowrap pb-4 lg:pb-0"
              style={{ ...poster, lineHeight: 1.34, fontSize: fill(v.name, 56) }}
            >
              {v.name}
            </h2>
          </Sheet>
        ))}
      </section>

      {/* ── The bird of the logo ── */}
      <section id="chim-lac" data-tone="red" className="relative overflow-hidden bg-[var(--red)] text-white">
        <div className="flex min-h-screen flex-col justify-between pb-14 pt-24 lg:pb-16">
          <h2
            className="whitespace-nowrap text-center"
            style={{
              ...poster,
              lineHeight: 1.18,
              fontSize: `min(${(92 / (em(t.bird[0]) + em(t.bird[1]) + 0.3)).toFixed(2)}vw, 58vh)`,
            }}
          >
            {t.bird[0]}
            <span className="inline-block w-[0.3em]"> </span>
            {t.bird[1]}
          </h2>
          <Rise className="v-edge relative z-20 lg:ml-auto lg:w-[46%]">
            <p className="text-lg leading-relaxed">{w.birdLead}</p>
          </Rise>
        </div>
      </section>

      <Film title={t.film} />

      {/* ── Who is on a project ── */}
      <section data-tone="light" className="relative z-20 bg-white pt-10 text-[var(--ink)]">
        <div className="v-edge mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[8fr_4fr] lg:items-end lg:gap-10">
          <Wall lines={t.roles} />
          <Rise>
            <p className="max-w-md text-lg leading-relaxed text-[var(--graphite)] lg:pb-4">{w.rolesLead}</p>
          </Rise>
        </div>
        <ul>
          {w.roles.map((r, i) => (
            <SlideRow key={r.name} flip={i % 2 === 1} name={r.name}>
              {r.line}
            </SlideRow>
          ))}
        </ul>
      </section>
    </Page>
  )
}

/** The team, edge to edge, sliding over the red wall like a sheet of its own. */
function TeamPhoto({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const calm = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 0.55], [1.18, 1])
  return (
    <div ref={ref} id="doi-ngu" data-tone="dark" className="relative z-20 bg-[var(--red)]">
      <div className="relative h-[68vw] max-h-screen min-h-[320px] overflow-hidden rounded-t-[28px] lg:h-[62vw]">
        <motion.img
          src="/images/company/team-work.webp"
          alt={alt}
          decoding="async"
          className="h-full w-full object-cover"
          style={{ objectPosition: "50% 62%", scale: calm ? 1 : scale }}
        />
        <AiNote src="/images/company/team-work.webp" className="lg:bottom-5 lg:right-[var(--edge)]" />
      </div>
    </div>
  )
}

/** A strip of set photos pulled through the window by the scroll, under one wide line. */
function Film({ title }: { title: string }) {
  const { lang } = useLanguage()
  const calm = useCalm()
  const box = useRef<HTMLElement>(null)
  const strip = useRef<HTMLUListElement>(null)
  const [run, setRun] = useState(0)
  useEffect(() => {
    const el = strip.current
    if (!el) return
    const read = () => setRun(Math.max(0, el.scrollWidth - innerWidth))
    const ro = new ResizeObserver(read)
    ro.observe(el)
    addEventListener("resize", read)
    return () => {
      ro.disconnect()
      removeEventListener("resize", read)
    }
  }, [])
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] })
  const x = useTransform(scrollYProgress, (p) => -p * run)
  return (
    <section
      ref={box}
      data-tone="light"
      className="relative z-20 bg-white text-[var(--ink)]"
      // One pixel of scroll moves the strip by one pixel.
      style={{ height: calm ? undefined : `calc(100vh + ${run}px)` }}
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-center gap-6 overflow-hidden py-20 lg:gap-8">
        <h2 className="v-edge text-[clamp(3rem,12vw,5rem)] lg:whitespace-nowrap lg:text-[length:var(--fit)]" style={{ ...poster, lineHeight: 1.14, "--fit": fill(title, 22) } as React.CSSProperties}>
          {title}
        </h2>
        <div className={calm ? "overflow-x-auto" : undefined}>
          <motion.ul ref={strip} className="flex w-max" style={calm ? undefined : { x, willChange: "transform" }}>
            {productionPhotos.map((p) => (
              <li key={p.src} className="h-[56vh] max-h-[600px]" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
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
        </div>
        <p className="v-edge text-base text-[var(--graphite)]">{aiNote.strip[lang]}</p>
      </div>
    </section>
  )
}
