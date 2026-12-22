"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState, type ReactNode } from "react"
import type { Cue, Shot } from "./bird/stage"
import { cta, intro, services, steps, type Service } from "./content"
import { SampleFooter } from "./footer"
import {
  ArrowButton,
  PartnerMarquee,
  Preloader,
  Rise,
  SampleSwitch,
  TopBar,
  WordReveal,
  useCalm,
  useSmoothScroll,
} from "./fx"

const BirdStage = dynamic(() => import("./bird/stage"), { ssr: false })

/* Sample 3 — "Áp phích đỏ". One poster in the brand red, a chrome bird at full
   wingspan, type as large as the wall. The services stack up like sheets. */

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
    shot: { ...base, y: -0.14, size: 1.36, rx: -0.95, flap: 0.5 },
    mobile: { y: 0.02, size: 0.56 },
  },
  {
    el: "#top",
    at: 0.3,
    shot: { ...base, y: 0.05, size: 1.6, rx: -0.7, flap: 0.7 },
    mobile: { y: 0.1, size: 0.62 },
  },
  {
    el: "#top",
    at: 1,
    view: 0.9,
    shot: { ...base, y: 1.5, size: 2.1, rx: -1.2, flap: -0.1 },
    mobile: { size: 0.9 },
  },
  { el: "#gioi-thieu", at: 0.3, view: 0.5, shot: { ...base, y: 2.9, size: 1.2, rx: -1.2, flap: 0 } },
  {
    el: "#lien-he",
    at: 0,
    view: 0.9,
    shot: { ...base, y: -2.4, size: 1.3, rx: -1.1, flap: 0.8 },
    mobile: { size: 0.6 },
  },
  {
    el: "#lien-he",
    at: 0.5,
    view: 0.5,
    shot: { ...base, y: -0.16, size: 1.3, rx: -0.95, flap: 0.46 },
    mobile: { y: 0.12, size: 0.56 },
  },
  {
    el: "#lien-he",
    at: 1,
    view: 0.3,
    shot: { ...base, y: 2.6, size: 1.3, rx: -1.2, flap: 0.8 },
    mobile: { size: 0.6 },
  },
]

const poster = {
  fontFamily: "var(--display)",
  fontWeight: 800,
  lineHeight: 1.02,
  letterSpacing: "-0.015em",
  textTransform: "uppercase",
} as const

export default function SampleThree() {
  const [open, setOpen] = useState(false)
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
  })

  return (
    <div className="m-root" style={{ fontFamily: "var(--body)" }}>
      <Preloader exit="doors" ready={ready} onOpen={() => setOpen(true)} />
      <TopBar look="bar" />
      <SampleSwitch at={3} />
      <BirdStage
        tone="red"
        livery="chrome"
        cues={cues}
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
          className="relative h-screen min-h-[620px] overflow-hidden bg-[var(--red)] text-white"
        >
          <h1 className="sr-only">Đưa doanh nghiệp Việt cất cánh</h1>
          <motion.p
            aria-hidden="true"
            className="absolute inset-x-0 top-[10.5vh] overflow-hidden text-center"
            style={{ ...poster, y: up, fontSize: "min(11.6vw, 21vh)", lineHeight: 1.18 }}
          >
            <motion.span className="block" {...line(0.3)}>
              Doanh nghiệp Việt
            </motion.span>
          </motion.p>
          <motion.p
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[12vh] z-20 overflow-hidden text-center lg:bottom-[-2vh]"
            style={{
              ...poster,
              y: down,
              fontSize: "min(23.5vw, 48vh)",
              lineHeight: 1.16,
              paddingTop: "0.14em",
            }}
          >
            <motion.span className="block" {...line(0.42)}>
              {/* The gap leaves room for the body of the bird */}
              Cất
              <span className="inline-block w-[0.34em]" />
              cánh
            </motion.span>
          </motion.p>
        </section>

        {/* ── Statement ── */}
        <section id="gioi-thieu" data-tone="red" className="relative bg-[var(--red)] text-white">
          <div className="m-wrap relative z-20 grid gap-12 pb-32 pt-24 lg:grid-cols-[8fr_4fr] lg:items-end lg:pb-44 lg:pt-36">
            <WordReveal
              className="text-[clamp(2.6rem,6.4vw,6.6rem)] font-extrabold leading-[1.08] [font-family:var(--display)]"
              text="VIETSOLVE KẾT HỢP CHIẾN LƯỢC, SÁNG TẠO VÀ CÔNG NGHỆ AI TRONG CÙNG MỘT ĐỘI NGŨ."
            />
            <Rise>
              <p className="text-lg leading-relaxed">{intro}</p>
              <div className="mt-8">
                <ArrowButton href="/contact" look="white">
                  Trao đổi dự án
                </ArrowButton>
              </div>
            </Rise>
          </div>
        </section>

        {/* ── Services: sheets stacking up ── */}
        <section id="dich-vu" aria-labelledby="dv">
          <h2 id="dv" className="sr-only">
            Dịch vụ
          </h2>
          {services.map((s, i) => (
            <Sheet key={s.id} s={s} i={i} />
          ))}
        </section>

        {/* ── Partners ── */}
        <section id="doi-tac" data-tone="light" className="relative z-20 bg-white py-28 lg:py-36">
          <h2 className="m-wrap mb-12 text-[clamp(3.2rem,9vw,9rem)]" style={poster}>
            Đối tác <span className="text-[var(--red)]">đồng hành</span>
          </h2>
          <PartnerMarquee plate="border-2 border-[#15161a] bg-white" />
        </section>

        {/* ── Process ── */}
        <section id="quy-trinh" data-tone="light" className="relative z-20 bg-white pb-28 lg:pb-40">
          <h2 className="sr-only">Quy trình</h2>
          <ol>
            {steps.map((x, i) => (
              <StepRow key={x.name} n={i + 1} name={x.name}>
                {x.line}
              </StepRow>
            ))}
          </ol>
        </section>

        {/* ── Contact ── */}
        <section id="lien-he" data-tone="red" className="relative overflow-hidden bg-[var(--red)] text-white">
          <div className="flex min-h-screen flex-col justify-between pb-20 pt-28 text-center">
            <h2 className="px-4 text-[min(12.4vw,22vh)]" style={poster}>
              Bạn có bài toán?
            </h2>
            <div className="m-wrap relative z-20 flex flex-col items-center gap-7 lg:flex-row lg:items-end lg:justify-between lg:text-left">
              <p className="max-w-[24rem] text-lg leading-relaxed">{cta.body}</p>
              <ArrowButton href="/contact" look="white">
                Trao đổi dự án
              </ArrowButton>
            </div>
          </div>
        </section>
      </main>
      <SampleFooter tone="red" />
    </div>
  )
}

const looks = [
  { background: "#ffffff", color: "#15161a", tone: "light" },
  { background: "#15161a", color: "#ffffff", tone: "dark" },
  { background: "#db0004", color: "#ffffff", tone: "red" },
] as const

/** A full-height sheet. It shrinks back as the next one slides over it. */
function Sheet({ s, i }: { s: Service; i: number }) {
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
      <motion.article
        className="relative grid h-full overflow-hidden rounded-t-[28px] shadow-[0_-6px_24px_rgba(0,0,0,.16)] lg:grid-cols-[7fr_5fr]"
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
                Xem dịch vụ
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
    <li ref={ref} className="overflow-hidden border-t-2 border-[#15161a] py-8 lg:py-10">
      <div className="m-wrap grid gap-3 lg:grid-cols-[8fr_4fr] lg:items-center">
        <motion.h3 className="text-[clamp(3.6rem,12vw,12rem)]" style={{ ...poster, x: still ? 0 : x }}>
          <span className="text-[var(--red)]">{n}.</span> {name}
        </motion.h3>
        <p className="max-w-sm text-lg leading-relaxed text-[var(--graphite)]">{children}</p>
      </div>
    </li>
  )
}
