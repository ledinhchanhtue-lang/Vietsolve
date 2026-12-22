"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useRef, useState } from "react"
import { BIRD_BOX } from "@/lib/lac-path"
import { BIRD_FULL } from "./logo"
import type { Cue, Shot } from "./bird/stage"
import { cta, intro, pillars, services, steps } from "./content"
import { SampleFooter } from "./footer"
import {
  ArrowButton,
  DrawLine,
  Eyebrow,
  PartnerMarquee,
  Preloader,
  ProgressBar,
  Rail,
  Rise,
  SampleSwitch,
  SlideLines,
  Spiral,
  Streaks,
  TopBar,
  WordReveal,
  useCalm,
  useSmoothScroll,
} from "./fx"

const BirdStage = dynamic(() => import("./bird/stage"), { ssr: false })

/* Sample 1 — "Đêm thép". The company cover brought to life: a dark forge, the
   steel bird over the headline; it dives at the reader, the logo opens like a
   gate, and the rest of the page is white. */

const HERO = 246 // vh of scroll the opening takes
const at = (vh: number) => vh / HERO
const base: Shot = {
  x: 0,
  y: 0,
  size: 1,
  rx: 0,
  ry: 0,
  rz: 0,
  flap: 0.3,
  explode: 0,
  spread: 1,
  power: 1,
  beat: 1,
}

const cues: Cue[] = [
  {
    el: "#top",
    at: 0,
    shot: { ...base, x: 0.4, y: 0.1, size: 1.14, rx: -0.72, ry: 0.42, rz: 0.12, flap: 0.34, beat: 0.6 },
    mobile: { x: 0.12, y: 0.16, size: 0.5 },
  },
  {
    el: "#top",
    at: at(55),
    shot: { ...base, y: -0.02, size: 1.1, rx: -0.42, ry: 0.05, flap: 0.6 },
    mobile: { size: 0.7 },
  },
  {
    el: "#top",
    at: at(120),
    shot: { ...base, y: -0.42, size: 3, rx: -0.12, flap: 0.12, power: 1.5 },
    mobile: { size: 1.8 },
  },
  { el: "#top", at: at(168), shot: { ...base, y: -0.7, size: 4, rx: 0, flap: 0.3 }, mobile: { size: 2.4 } },
  { el: "#top", at: at(172), shot: { ...base, x: -0.64, size: 0.01, rx: -0.6, ry: 0.6, flap: 0.5 } },
  {
    el: "#gioi-thieu",
    at: 0.18,
    view: 0.5,
    shot: { ...base, x: -0.68, y: 0.16, size: 0.46, rx: -0.6, ry: 0.75, rz: 0.1, flap: 0.5 },
    mobile: { x: 0.45, y: 0.62, size: 0.26 },
  },
  {
    el: "#gioi-thieu",
    at: 0.62,
    view: 0.5,
    shot: { ...base, x: -0.68, y: 0.05, size: 0.46, rx: -0.2, ry: 1.2, rz: 0.1, flap: 0.3 },
    mobile: { x: 0.45, y: 0.62, size: 0.26 },
  },
  {
    el: "#gioi-thieu",
    at: 1,
    view: 0.62,
    shot: { ...base, x: 1.7, y: 1.1, size: 0.5, rx: 0, ry: 1.3, rz: 0.4, flap: 0.6 },
    mobile: { size: 0.01 },
  },
  {
    el: "#lien-he",
    at: 0,
    view: 1,
    shot: { ...base, x: 1.8, y: -0.4, size: 0.9, rx: -0.5, ry: -0.9, flap: 0.6 },
  },
  {
    el: "#lien-he",
    at: 0.5,
    view: 0.52,
    shot: { ...base, x: 0.46, y: 0.02, size: 0.98, rx: -0.62, ry: -0.5, rz: -0.12, flap: 0.42 },
    mobile: { x: 0.1, y: 0.42, size: 0.5 },
  },
  {
    el: "#lien-he",
    at: 1,
    view: 0.35,
    shot: { ...base, x: 0.5, y: 1.9, size: 0.98, rx: -1, ry: -0.4, flap: 0.7 },
    mobile: { size: 0.5 },
  },
]

/** Reduced motion: no dive at the reader and no zoom through the logo. */
const calmCues = cues
  .filter((c, i) => i === 0 || c.el !== "#top")
  .flatMap((c, i) => (i ? [c] : [c, { ...c, at: at(140) }]))

/** Rings of a Đông Sơn drum, drawn like the dial of an instrument. */
function Dial() {
  const ticks = Array.from({ length: 120 }, (_, i) => i)
  return (
    <svg
      viewBox="-500 -500 1000 1000"
      className="absolute left-[67%] top-[44%] w-[min(120vh,92vw)] -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
      fill="none"
    >
      <g className="m-spin" style={{ "--t": "160s" } as React.CSSProperties} stroke="#ff5a4d">
        {ticks.map((i) => (
          <line
            key={i}
            y1={-470}
            y2={i % 5 ? -458 : -440}
            transform={`rotate(${i * 3})`}
            strokeOpacity={i % 5 ? 0.35 : 0.8}
          />
        ))}
        <circle r={430} strokeOpacity={0.35} />
        <path d="M0 -400 A400 400 0 0 1 346 -200" strokeWidth={5} strokeOpacity={0.75} />
        <path d="M-346 200 A400 400 0 0 0 -120 382" strokeWidth={5} strokeOpacity={0.75} />
      </g>
      <g
        className="m-spin"
        style={{ "--t": "110s", animationDirection: "reverse" } as React.CSSProperties}
        stroke="#ff5a4d"
      >
        <circle r={330} strokeOpacity={0.3} strokeDasharray="2 10" />
        <path d="M0 -300 A300 300 0 1 1 -260 -150" strokeOpacity={0.5} />
      </g>
      <path
        stroke="#ff5a4d"
        strokeOpacity={0.35}
        d={
          Array.from({ length: 28 }, (_, i) => {
            const r = i % 2 ? 92 : 210
            const a = (i / 28) * Math.PI * 2 - Math.PI / 2
            return `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`
          }).join("") + "Z"
        }
      />
    </svg>
  )
}

/** The logo bird grows until its own body fills the screen with white. */
function Gate({ p }: { p: MotionValue<number> }) {
  const g = useRef<SVGGElement>(null)
  const root = useRef<SVGSVGElement>(null)
  const draw = (v: number) => {
    const k = Math.min(1, Math.max(0, (v - 0.5) / 0.46))
    if (!root.current || !g.current) return
    root.current.style.visibility = k > 0 && v < HERO / 170 ? "visible" : "hidden"
    const s = 0.03 * Math.pow(34 / 0.03, k)
    g.current.setAttribute(
      "transform",
      `rotate(${(1 - k) * -16}) scale(${s}) translate(${-GATE.x} ${-GATE.y})`,
    )
  }
  useMotionValueEvent(p, "change", draw)
  return (
    <svg
      ref={root}
      viewBox="-500 -500 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none fixed inset-0 z-[15] h-full w-full"
      style={{ visibility: "hidden" }}
      aria-hidden="true"
    >
      <g ref={g}>
        <path d={BIRD_FULL} fill="#fff" fillRule="evenodd" />
      </g>
    </svg>
  )
}
const GATE = { x: 844, y: 478 } // widest solid spot of the bird

const giant = {
  fontFamily: "var(--display)",
  fontStretch: "118%",
  fontWeight: 600,
  letterSpacing: "-0.035em",
  lineHeight: 1.2,
  textTransform: "uppercase",
  fontSize: "clamp(2.9rem, min(9.6vw, 17vh), 12rem)",
} as const

export default function SampleOne() {
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  useSmoothScroll(open)
  const calm = useCalm()

  const top = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  // 0 → 1 while the opening plays. It runs past 1 until the white page covers it.
  const p = useTransform(scrollY, (y) => (typeof window === "undefined" ? 0 : y / (innerHeight * 1.7)))
  const left = useTransform(p, [0, 0.42], ["0vw", "-70vw"])
  const right = useTransform(p, [0, 0.42], ["0vw", "110vw"])
  const copy = useTransform(p, [0, 0.16], [1, 0])
  const copyY = useTransform(p, [0, 0.16], [0, -40])
  const shown = useTransform(p, (v) => (v < 1 ? "visible" : "hidden"))
  const copyShown = useTransform(p, (v) => (v < 0.2 ? "visible" : "hidden"))

  const rise = (d: number) => ({
    initial: { y: "105%" },
    animate: open ? { y: "0%" } : {},
    transition: { duration: 1.1, delay: d, ease: [0.2, 0.8, 0.2, 1] as const },
  })
  const show = (d: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: open ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay: d },
  })

  return (
    <div className="m-root" style={{ fontFamily: "var(--body)" }}>
      <Preloader exit="iris" ready={ready} onOpen={() => setOpen(true)} />
      <ProgressBar />
      <TopBar />
      <SampleSwitch at={1} />
      <BirdStage
        tone="dark"
        cues={calm ? calmCues : cues}
        play={open}
        onReady={() => setReady(true)}
        className="z-10"
      />
      {!calm && <Gate p={p} />}

      <main id="main">
        {/* ── Opening ── */}
        <section ref={top} id="top" className="relative" style={{ height: `${HERO}vh` }}>
          {/* The header turns dark again once the logo has filled the screen */}
          <span
            data-tone="dark"
            aria-hidden="true"
            className="absolute inset-x-0 top-0"
            style={{ height: "144vh" }}
          />
          <motion.div
            className="fixed inset-0 overflow-hidden bg-[#0c0a0c] text-white"
            style={{ visibility: shown }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(70% 85% at 68% 44%, #8f0306 0%, #5c0205 26%, #2b0507 52%, rgba(12,10,12,0) 78%), linear-gradient(180deg, #0c0a0c 0%, #12080a 60%, #3a0305 100%)",
              }}
            />
            <Dial />
            <Streaks
              rows={[
                ["24%", "44%", 14, 9, 0.6],
                ["57%", "32%", 7, 7, 2.4],
                ["78%", "56%", 20, 12, 1.2],
              ]}
            />
            <h1 className="sr-only">Giải pháp công nghệ và sáng tạo cho doanh nghiệp Việt</h1>
            {/* The first line flies behind the bird, the second in front of it. */}
            <motion.p
              aria-hidden="true"
              className="absolute left-0 top-[12.5vh] overflow-hidden px-5 lg:px-10"
              style={{ ...giant, x: left }}
            >
              <motion.span className="block" {...rise(0.25)}>
                Công nghệ
              </motion.span>
            </motion.p>
          </motion.div>
          <motion.p
            aria-hidden="true"
            className="fixed left-0 top-[52vh] z-20 overflow-hidden px-5 text-white lg:top-[53vh] lg:px-10"
            style={{ ...giant, x: right, visibility: shown }}
          >
            <motion.span className="block" {...rise(0.38)}>
              & Sáng tạo
            </motion.span>
          </motion.p>

          <motion.div
            className="fixed inset-x-0 bottom-0 z-20 text-white"
            style={{ opacity: copy, y: copyY, visibility: copyShown }}
          >
            <div className="m-wrap flex flex-col gap-7 pb-24 lg:flex-row lg:items-end lg:justify-between lg:pb-12">
              <motion.div {...show(0.85)} className="max-w-[440px]">
                <p className="mb-3 text-xl font-semibold">Giải pháp cho doanh nghiệp Việt</p>
                <p className="text-base leading-relaxed text-white/80">{intro}</p>
              </motion.div>
              <motion.div {...show(1)}>
                <ArrowButton href="/contact" look="white">
                  Trao đổi dự án
                </ArrowButton>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* ── What VietSolve is ── */}
        <section id="gioi-thieu" data-tone="light" className="relative bg-white">
          <div className="m-wrap relative z-20 grid gap-10 pb-28 pt-20 lg:grid-cols-[3fr_9fr] lg:pb-32 lg:pt-24">
            <Eyebrow className="self-start text-[var(--red)]">VietSolve</Eyebrow>
            <div>
              <WordReveal
                className="text-[clamp(1.9rem,4.1vw,4rem)] font-medium leading-[1.22] tracking-[-0.03em]"
                text="VietSolve kết hợp chiến lược, sáng tạo | và công nghệ AI để giúp doanh nghiệp bán hàng nhanh hơn, vận hành tinh gọn hơn | và tăng trưởng có thể đo lường."
              />
              <div className="mt-20 grid gap-10 sm:grid-cols-3 lg:mt-28">
                {pillars.map((x, i) => (
                  <div key={x.name}>
                    <DrawLine color="#15161a" delay={i * 0.12} />
                    <Rise delay={i * 0.12} className="pt-5">
                      <h3 className="text-2xl font-semibold tracking-tight">{x.name}</h3>
                      <p className="mt-2 text-base leading-relaxed text-[var(--graphite)]">{x.line}</p>
                    </Rise>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Services ── */}
        <div data-tone="light" className="relative bg-white">
          <Rail
            id="dich-vu"
            backdrop={(q) => <RailBird p={q} />}
            head={(q) => (
              <div className="m-wrap w-full">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                  <h2
                    className="text-[clamp(2.4rem,5.4vw,5.4rem)] font-semibold leading-[1.08] tracking-[-0.04em]"
                    style={{ fontFamily: "var(--display)", fontStretch: "108%" }}
                  >
                    Sáu nhóm dịch vụ <span className="block text-[#8b9098]">trong một hệ thống</span>
                  </h2>
                  <p className="max-w-xs text-base leading-relaxed text-[var(--graphite)]">
                    Từ chiến lược thương hiệu đến công nghệ và automation, trong cùng một đội ngũ.
                  </p>
                </div>
                <div className="relative mt-8 hidden h-px bg-black/10 lg:block">
                  <motion.span
                    className="absolute inset-0 origin-left bg-[var(--red)]"
                    style={{ scaleX: q }}
                  />
                </div>
              </div>
            )}
          >
            {services.map((s, i) => (
              <Link
                key={s.id}
                href={`/services#${s.id}`}
                className={`group relative flex h-[440px] w-[280px] shrink-0 flex-col justify-end overflow-hidden rounded-[22px] bg-[var(--ink)] p-6 text-white lg:h-[min(50vh,470px)] lg:w-[360px] ${i % 2 ? "lg:mt-10" : "lg:mb-10"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.photo.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-[72%] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: s.photo.at }}
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,22,26,0)_30%,#15161a_68%)]" />
                <span className="relative">
                  <span className="block text-[1.45rem] font-semibold leading-tight tracking-tight">
                    {s.name}
                  </span>
                  <span className="mt-2.5 block text-[15px] leading-relaxed text-white/75">{s.line}</span>
                  <span className="mt-4 block text-[15px] font-semibold underline decoration-[var(--red)] decoration-2 underline-offset-[6px]">
                    Xem dịch vụ
                  </span>
                </span>
              </Link>
            ))}
            <div className="flex h-[440px] w-[280px] shrink-0 flex-col justify-between rounded-[22px] bg-[var(--red)] p-7 text-white lg:h-[min(50vh,470px)] lg:w-[360px]">
              <p className="text-[1.7rem] font-semibold leading-snug tracking-tight">{cta.title}</p>
              <div>
                <ArrowButton href="/contact" look="white">
                  Trao đổi dự án
                </ArrowButton>
              </div>
            </div>
          </Rail>
        </div>

        {/* ── Partners ── */}
        <section id="doi-tac" data-tone="light" className="bg-white py-24 lg:py-32">
          <div className="m-wrap mb-12">
            <SlideLines
              className="text-[clamp(2.2rem,4.6vw,4.4rem)] font-semibold leading-[1.1] tracking-[-0.04em]"
              lines={["Đối tác đồng hành", "cùng VietSolve"]}
            />
          </div>
          <PartnerMarquee plate="bg-[var(--mist)]" />
        </section>

        {/* ── Process ── */}
        <section
          id="quy-trinh"
          data-tone="light"
          className="relative overflow-hidden bg-white pb-28 pt-24 lg:pb-40"
        >
          <div className="relative">
            <Spiral className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[min(1000px,150vw)] -translate-x-1/2 -translate-y-1/2" />
            <SlideLines
              className="relative py-24 text-center text-[clamp(3rem,9vw,8.6rem)] font-semibold leading-[1.08] tracking-[-0.05em]"
              lines={["Từ bài toán", "đến kết quả"]}
            />
          </div>
          <ol className="m-wrap mt-16">
            {steps.map((s, i) => (
              <li key={s.name}>
                <DrawLine color="#15161a" />
                <Rise className="grid gap-3 py-9 md:grid-cols-[1fr_4fr_6fr] md:items-baseline">
                  <span className="text-base font-semibold text-[var(--red)]">Bước {i + 1}</span>
                  <h3 className="text-[clamp(1.7rem,2.8vw,2.6rem)] font-semibold tracking-[-0.03em]">
                    {s.name}
                  </h3>
                  <p className="text-lg leading-relaxed text-[var(--graphite)]">{s.line}</p>
                </Rise>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Contact ── */}
        <Closing />
      </main>
      <SampleFooter />
    </div>
  )
}

/** Outline of the logo bird crossing behind the service cards. */
function RailBird({ p }: { p: MotionValue<number> }) {
  const x = useTransform(p, [0, 1], ["58vw", "4vw"])
  return (
    <motion.svg
      aria-hidden="true"
      viewBox={`${BIRD_BOX.x} ${BIRD_BOX.y} ${BIRD_BOX.w} ${BIRD_BOX.h}`}
      className="absolute left-0 top-[6vh] hidden h-[88vh] lg:block"
      style={{ x }}
      fill="none"
      stroke="#15161a"
      strokeOpacity={0.13}
      strokeWidth={0.8}
    >
      <path d={BIRD_FULL} />
    </motion.svg>
  )
}

function Closing() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 15%"] })
  const inset = useTransform(scrollYProgress, [0, 1], ["4.5vw", "0.75rem"])
  return (
    <section ref={ref} id="lien-he" data-tone="dark" className="relative text-white">
      <motion.div
        className="absolute inset-y-0 overflow-hidden rounded-[36px] bg-[#0f0c0e]"
        style={{ left: inset, right: inset }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(60%_90%_at_74%_50%,#a80306_0%,#4e0305_38%,rgba(15,12,14,0)_74%)]" />
        <Streaks
          rows={[
            ["22%", "40%", 10, 10, 0],
            ["66%", "50%", 16, 13, 3],
          ]}
        />
      </motion.div>
      <div className="m-wrap relative z-20 flex min-h-[92vh] flex-col justify-end gap-9 py-20 px-4 max-lg:pt-[52vh] lg:justify-center lg:px-10">
        <h2
          className="max-w-[11ch] text-[clamp(2.7rem,6.4vw,6.4rem)] font-semibold leading-[1.1] tracking-[-0.045em]"
          style={{ fontFamily: "var(--display)", fontStretch: "110%" }}
        >
          Bạn có một bài toán cần giải?
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-white/80">{cta.body}</p>
        <div>
          <ArrowButton href="/contact" look="white">
            Trao đổi dự án
          </ArrowButton>
        </div>
      </div>
    </section>
  )
}
