"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState, type CSSProperties, type ReactNode } from "react"
import { preload } from "react-dom"
import { AiNote } from "../ai-note"
import type { Cue } from "../bird/stage"
import { studioImage } from "../bird/studio-image"
import { SiteFooter, SiteHeader } from "../chrome"
import { useCopy, type Service } from "../copy"
import { ArrowButton, PartnerMarquee, Preloader, Rise, WordReveal, useCalm, useSmoothScroll } from "../fx"
import { base, looks, poster } from "./poster"
import { behindDoors, useOpen } from "./shell"

const load = () => import("../bird/stage")
const BirdStage = dynamic(load, { ssr: false })
// The cover waits for the bird, so fetch it before React gets to it.
if (typeof window !== "undefined") void load()

/* vietsolve.vn — "Áp phích đỏ". One poster in the brand red, the engraved Lạc bird in
   flight, type as large as the wall. The services stack up like sheets. */

/* The bird always flies in three-quarter view, beak to the right. Cues run in scroll order:
   a cue that lands before the one above it makes the bird turn back.
   `gap` is where the big word opens up for the body; it differs per language. */
const plan = (gap: number): Cue[] => [
  // Taking off between the two lines: head over the first, body in the gap of the second.
  {
    el: "#top",
    at: 0,
    shot: { ...base, x: gap, y: -0.19, size: 1.18, rx: -0.5, ry: 0.8, rz: 0.15, flap: 0.32, beat: 0.5 },
    mobile: { x: 0, y: -0.02, size: 0.6 },
  },
  {
    el: "#top",
    at: 0.3,
    shot: { ...base, x: gap + 0.08, y: 0.3, size: 1.34, rx: -0.42, ry: 0.88, rz: 0.2, flap: 0.46 },
    mobile: { x: 0.06, y: 0.4, size: 0.66 },
  },
  {
    el: "#top",
    at: 0.85,
    shot: { ...base, x: 0.5, y: 2.5, size: 1.6, rx: -0.3, ry: 1, rz: 0.3, flap: 0.6 },
    mobile: { x: 0.5, y: 1.9, size: 0.8 },
  },
  // Gone while the sheets stack up: the last one shrinks and would show a stray wing.
  { el: "#dich-vu", at: 0, view: 0.4, shot: { ...base, x: 1.4, y: 2.9, size: 0.01, ry: 1.2, rz: 0.5 } },
  { el: "#lien-he", at: 0, view: 1.2, shot: { ...base, x: -1.3, y: -2, size: 0.01, ry: 1, rz: 0.4 } },
  {
    el: "#lien-he",
    at: 0,
    view: 0.9,
    shot: { ...base, x: -1.3, y: -2, size: 1.2, rx: 0.1, ry: 1, rz: 0.4, flap: 0.8 },
    mobile: { size: 0.6 },
  },
  {
    el: "#lien-he",
    at: 0.5,
    view: 0.5,
    shot: { ...base, x: -0.02, y: -0.16, size: 1.12, rx: 0.12, ry: 1.02, rz: 0.16, flap: 0.46, beat: 0.8 },
    mobile: { x: 0.02, y: 0.1, size: 0.54 },
  },
  {
    el: "#lien-he",
    at: 1,
    view: 0.3,
    shot: { ...base, x: 1.1, y: 2.4, size: 1.3, rx: 0.1, ry: 1.2, rz: 0.5, flap: 0.8 },
    mobile: { size: 0.6 },
  },
]
const plans = { vi: plan(-0.08), en: plan(0.2) }

export default function Home() {
  preload(studioImage("red"), { as: "image" })
  const c = useCopy()
  // Coming from another page, the doors already show the logo: they take the place of the cover.
  const [cover] = useState(() => !behindDoors())
  const [shown, setShown] = useState(false)
  const past = useOpen()
  const open = cover ? shown : past
  const [ready, setReady] = useState(false)
  useSmoothScroll(open)
  const top = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: top, offset: ["start start", "end start"] })
  const up = useTransform(scrollYProgress, [0, 1], ["0vh", "-34vh"])
  const down = useTransform(scrollYProgress, [0, 1], ["0vh", "30vh"])

  const line = (d: number) => ({
    initial: { y: "110%" },
    animate: open ? { y: "0%" } : {},
    transition: { duration: 1.1, delay: d, ease: [0.2, 0.8, 0.2, 1] as const },
    // Drawn ahead of time, so it only has to slide when the page opens.
    style: { willChange: "transform" },
  })

  return (
    <div className="m-root">
      {cover ? (
        <Preloader exit="doors" ready={ready} onOpen={() => setShown(true)} />
      ) : (
        !ready && <span hidden data-bird-wait />
      )}
      <SiteHeader overlay />
      <BirdStage
        tone="red"
        livery="lac"
        cues={plans[c.lang]}
        play={open}
        onReady={() => setReady(true)}
        className="z-10"
      />

      <main id="main">
        {/* ── Poster ── */}
        <section
          ref={top}
          id="top"
          data-tone="red"
          className="relative h-screen min-h-[480px] overflow-hidden bg-[var(--red)] text-white"
          style={
            (c.lang === "vi"
              ? { "--small": "min(11.6vw, 21vh)", "--big": "min(23.5vw, 48vh)" }
              : { "--small": "min(10.4vw, 21vh)", "--big": "min(21.5vw, 48vh)" }) as CSSProperties
          }
        >
          <h1 className="sr-only">{c.vn.h1}</h1>
          {/* Behind the bird: beak and wings cross this line. */}
          <motion.p
            aria-hidden="true"
            className="absolute inset-x-0 top-[max(10.5vh,78px)] text-center text-[17.5vw] lg:text-[length:var(--small)]"
            style={{ ...poster, y: up, lineHeight: 1.16 }}
          >
            {c.vn.top.map((l, i) => (
              <span key={l} className="block overflow-hidden lg:inline-block lg:align-top">
                <motion.span className="block" {...line(0.55 + i * 0.07)}>
                  {l}
                  {i === 0 && <span className="hidden lg:inline">&nbsp;</span>}
                </motion.span>
              </span>
            ))}
          </motion.p>
          {/* In front of the bird. The gap leaves room for its body. */}
          <motion.p
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[12vh] z-20 overflow-hidden whitespace-nowrap text-center lg:bottom-[-2vh]"
            style={{
              ...poster,
              y: down,
              fontSize: "var(--big)",
              lineHeight: 1.16,
              paddingTop: "0.14em",
            }}
          >
            <motion.span className="block" {...line(0.66)}>
              {c.vn.big[0]}
              <span className="inline-block w-[0.34em]" />
              {c.vn.big[1]}
            </motion.span>
          </motion.p>
        </section>

        {/* ── Statement ── */}
        <section id="gioi-thieu" data-tone="red" className="relative bg-[var(--red)] text-white">
          <div className="m-wrap relative z-20 grid gap-12 pb-32 pt-24 lg:grid-cols-[8fr_4fr] lg:items-end lg:pb-44 lg:pt-36">
            <WordReveal
              className="text-[clamp(2.6rem,6.4vw,6.6rem)] font-extrabold leading-[1.08] [font-family:var(--display)]"
              text={c.vn.statement}
            />
            <Rise>
              <p className="text-lg leading-relaxed">{c.intro}</p>
              <div className="mt-8">
                <ArrowButton href="/contact" look="white">
                  {c.cta.primary}
                </ArrowButton>
              </div>
            </Rise>
          </div>
        </section>

        {/* ── Services: sheets stacking up ── */}
        <section id="dich-vu" aria-labelledby="dv">
          <h2 id="dv" className="sr-only">
            {c.servicesTitle}
          </h2>
          {c.services.map((s, i) => (
            <Sheet key={s.id} s={s} i={i} />
          ))}
        </section>

        {/* ── Partners ── */}
        <section id="doi-tac" data-tone="light" className="relative z-20 bg-white py-28 lg:py-36">
          <h2 className="m-wrap mb-12 text-[clamp(3.2rem,9vw,9rem)]" style={poster}>
            {c.vn.partners[0]} <span className="text-[var(--red)]">{c.vn.partners[1]}</span>
          </h2>
          <PartnerMarquee plate="border-2 border-[#15161a] bg-white" />
        </section>

        {/* ── Process ── */}
        <section id="quy-trinh" data-tone="light" className="relative z-20 bg-white pb-28 lg:pb-40">
          <h2 className="sr-only">{c.process}</h2>
          <ol>
            {c.steps.map((x, i) => (
              <StepRow key={x.name} n={i + 1} name={x.name}>
                {x.line}
              </StepRow>
            ))}
          </ol>
        </section>

        {/* ── Contact ── */}
        <section id="lien-he" data-tone="red" className="relative overflow-hidden bg-[var(--red)] text-white">
          <div className="flex min-h-screen flex-col justify-between pb-20 pt-28 text-center">
            <h2 className="relative z-20 px-4 text-[min(12.4vw,22vh)]" style={poster}>
              {c.vn.contact}
            </h2>
            <div className="m-wrap relative z-20 flex flex-col items-center gap-7 lg:flex-row lg:items-end lg:justify-between lg:text-left">
              <p className="max-w-[24rem] text-lg leading-relaxed">{c.cta.body}</p>
              <ArrowButton href="/contact" look="white">
                {c.cta.primary}
              </ArrowButton>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter cta={false} />
    </div>
  )
}

/** A full-height sheet. It shrinks back as the next one slides over it. */
function Sheet({ s, i }: { s: Service; i: number }) {
  const { seeService } = useCopy()
  const ref = useRef<HTMLDivElement>(null)
  const still = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  // Once the next sheet covers it completely there is nothing left to draw.
  const visibility = useTransform(scrollYProgress, (v) => (v >= 1 ? "hidden" : "visible"))
  const enter = useScroll({ target: ref, offset: ["start end", "start start"] }).scrollYProgress
  const drift = useTransform(enter, [0, 1], ["-10%", "0%"])
  const look = looks[i % 3]
  return (
    <div ref={ref} data-tone={look.tone} className="sticky top-0 z-20 h-screen min-h-[600px]">
      {/* A gradient, not a box-shadow: the blur of a sheet this large froze the page for 80 ms. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -top-5 h-14 bg-gradient-to-t from-black/[.14] to-transparent"
      />
      <motion.article
        className="relative grid h-full overflow-hidden rounded-t-[28px] lg:grid-cols-[7fr_5fr]"
        style={{
          background: look.background,
          color: look.color,
          visibility,
          willChange: "transform",
          scale: still ? 1 : scale,
          transformOrigin: "50% 0%",
        }}
      >
        <div className="flex flex-col justify-end gap-6 p-6 pb-24 max-lg:order-2 lg:justify-between lg:p-14 lg:pt-28">
          <h3 className="text-[clamp(3rem,min(8.6vw,16vh),8.8rem)]" style={poster}>
            {s.name}
          </h3>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-lg leading-relaxed">{s.line}</p>
              <Link
                href={`/services#${s.id}`}
                className="mt-3 inline-flex min-h-[44px] items-center text-base font-semibold underline decoration-2 underline-offset-[6px]"
              >
                {seeService}
              </Link>
            </div>
            <ul className="hidden text-base leading-relaxed lg:block">
              {s.list.slice(0, 5).map((l) => (
                <li key={l} className="border-t border-current/25 py-2">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative overflow-hidden max-lg:h-[36vh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            src={s.photo.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-[112%] w-full object-cover"
            style={{ objectPosition: s.photo.at, y: still ? 0 : drift }}
          />
          <AiNote src={s.photo.src} className="lg:bottom-auto lg:top-24" />
        </div>
      </motion.article>
    </div>
  )
}

/** Step name slides across as wide type; the number is the real order of work. */
function StepRow({ n, name, children }: { n: number; name: string; children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null)
  const still = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 72%"] })
  const x = useTransform(scrollYProgress, [0, 1], [n % 2 ? "-30%" : "30%", "0%"])
  return (
    <li ref={ref} className="overflow-hidden border-t-2 border-[#15161a] py-6 lg:py-7">
      <div className="m-wrap grid gap-3 lg:grid-cols-[8fr_4fr] lg:items-center">
        {/* Own layer: stacked Vietnamese accents rise above the line box and left a trail while sliding. */}
        <motion.h3
          className="text-[clamp(3.6rem,12vw,12rem)]"
          style={{ ...poster, lineHeight: 1.2, willChange: "transform", x: still ? 0 : x }}
        >
          <span className="text-[var(--red)]">{n}.</span> {name}
        </motion.h3>
        <p className="max-w-sm text-lg leading-relaxed text-[var(--graphite)]">{children}</p>
      </div>
    </li>
  )
}
