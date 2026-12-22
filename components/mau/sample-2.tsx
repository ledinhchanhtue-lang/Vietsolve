"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { motion, useMotionValueEvent, useScroll } from "framer-motion"
import { useRef, useState } from "react"
import type { AnchorName } from "./bird/build"
import type { Cue, Shot, StageFrame } from "./bird/stage"
import { cta, intro, partners, serviceById, steps } from "./content"
import { SampleFooter } from "./footer"
import {
  ArrowButton,
  DrawLine,
  Preloader,
  ProgressBar,
  Rise,
  SampleSwitch,
  SlideLines,
  TopBar,
  WordReveal,
  useSmoothScroll,
} from "./fx"

const BirdStage = dynamic(() => import("./bird/stage"), { ssr: false })

/* Sample 2 — "Tháo lắp". A white workshop. The bird assembles itself, then the
   page takes it apart: every assembly of the machine is one VietSolve service. */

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

type Station = { id: string; anchor: AnchorName; part: string; shot: Partial<Shot>; mobile: Partial<Shot> }
const stations: Station[] = [
  {
    id: "branding-strategy",
    anchor: "eye",
    part: "Mắt: nhìn đúng hướng",
    shot: { x: -0.42, y: -0.42, size: 1.9, rx: 0.1, ry: 0.95, flap: 0.5, explode: 0.3 },
    mobile: { x: -0.7, y: 0.12, size: 1 },
  },
  {
    id: "marketing-growth",
    anchor: "wing",
    part: "Cánh: tạo lực nâng",
    shot: { x: -0.1, y: 0, size: 1.12, rx: 0.95, ry: 0.35, flap: 0.12, explode: 0.42 },
    mobile: { x: 0, y: 0.42, size: 0.52 },
  },
  {
    id: "media-creative",
    anchor: "tail",
    part: "Đuôi: giữ dáng bay",
    shot: { x: 0, y: 0.12, size: 1.2, rx: 0.55, ry: 2.45, flap: 0.35, explode: 0.36 },
    mobile: { x: 0, y: 0.45, size: 0.55 },
  },
  {
    id: "website-digital",
    anchor: "chest",
    part: "Thân: khung chịu lực",
    shot: { x: -0.06, y: 0.02, size: 1.4, rx: -0.5, ry: 0.55, flap: 0.3, explode: 0.5 },
    mobile: { x: 0, y: 0.45, size: 0.6 },
  },
  {
    id: "ai-automation",
    anchor: "core",
    part: "Lõi: nguồn năng lượng",
    shot: { x: -0.04, y: -0.12, size: 1.42, rx: 0.12, ry: 1.05, flap: 0.6, explode: 0.9, power: 1.5 },
    mobile: { x: 0, y: 0.3, size: 0.58 },
  },
  {
    id: "data-seo-analytics",
    anchor: "wrist",
    part: "Khớp cánh: tinh chỉnh từng nhịp",
    shot: { x: -0.16, y: -0.05, size: 1.25, rx: 0.6, ry: -0.3, flap: 0.2, explode: 0.34 },
    mobile: { x: -0.4, y: 0.42, size: 0.62 },
  },
]

const SPAN = (stations.length + 1) * 100 // vh
const cues: Cue[] = [
  {
    el: "#top",
    at: 0,
    shot: { ...base, x: 0.43, y: -0.02, size: 1.22, rx: 0.02, ry: 0.98, rz: 0.2, flap: 0.72 },
    mobile: { x: 0.12, y: 0.42, size: 0.56 },
  },
  {
    el: "#gioi-thieu",
    at: 0.5,
    view: 0.5,
    shot: { ...base, x: 0.62, y: 0, size: 0.72, rx: 0.1, ry: -1.1, rz: -0.08, flap: 0.5 },
    mobile: { x: 0.35, y: 0.66, size: 0.3 },
  },
  ...stations.flatMap(({ shot, mobile }, i): Cue[] =>
    [14, 80].map((v) => ({
      el: "#dich-vu",
      at: (i * 100 + v) / SPAN,
      shot: { ...base, beat: 0.35, ...shot },
      mobile,
    })),
  ),
  {
    el: "#dich-vu",
    at: (SPAN - 60) / SPAN,
    shot: { ...base, y: 0.5, size: 1, rx: -0.6, ry: 0.4, flap: 0.6 },
    mobile: { y: 0.6, size: 0.5 },
  },
  {
    el: "#dich-vu",
    at: 1,
    view: 0.2,
    shot: { ...base, x: 0.5, y: 2.3, size: 1, rx: -0.9, ry: 0.4, flap: 0.8 },
  },
  {
    el: "#lien-he",
    at: 0,
    view: 1,
    shot: { ...base, x: -1.9, y: 0.4, size: 0.9, rx: 0, ry: 1.2, flap: 0.6 },
  },
  {
    el: "#lien-he",
    at: 0.5,
    view: 0.5,
    shot: { ...base, x: 0.56, y: 0.04, size: 1, rx: -0.5, ry: -0.75, rz: -0.12, flap: 0.5 },
    mobile: { x: 0.1, y: 0.44, size: 0.5 },
  },
  {
    el: "#lien-he",
    at: 1,
    view: 0.3,
    shot: { ...base, x: 0.5, y: 2.1, size: 1, rx: -0.9, ry: -0.4, flap: 0.8 },
  },
]

export default function SampleTwo() {
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  useSmoothScroll(open)

  const area = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const line = useRef<SVGPathElement>(null)
  const dot = useRef<HTMLSpanElement>(null)
  const [step, setStep] = useState(0)
  const now = useRef(0)
  const { scrollYProgress } = useScroll({ target: area, offset: ["start start", "end end"] })
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const i = Math.min(stations.length - 1, Math.floor(p * stations.length))
    if (i !== now.current) {
      now.current = i
      setStep(i)
    }
  })

  /** Leader line from the live 3D part to its description. */
  const onFrame = ({ project }: StageFrame) => {
    if (!line.current || !dot.current || !panel.current || !area.current) return
    const box = area.current.getBoundingClientRect()
    const on = box.top < 4 && box.bottom > innerHeight - 4
    line.current.style.opacity = dot.current.style.opacity = on ? "1" : "0"
    if (!on) return
    const a = project(stations[now.current].anchor)
    const r = panel.current.getBoundingClientRect()
    dot.current.style.transform = `translate(${a.x}px, ${a.y}px)`
    const wide = innerWidth >= 1024
    const ex = wide ? r.left : r.left + 24
    const ey = wide ? r.top + 40 : r.top
    const kx = wide ? Math.max(a.x + 30, ex - Math.abs(ey - a.y) * 0.6) : ex
    line.current.setAttribute("d", `M${a.x} ${a.y}L${kx} ${ey}L${ex} ${ey}`)
  }

  const s = stations[step]
  const service = serviceById(s.id)

  return (
    <div
      className="m-root"
      style={{ fontFamily: "var(--display)", "--paper": "#f4f5f6" } as React.CSSProperties}
    >
      <Preloader exit="lift" ready={ready} onOpen={() => setOpen(true)} />
      <ProgressBar />
      <TopBar look="white" />
      <SampleSwitch at={2} />
      <BirdStage
        tone="light"
        cues={cues}
        play={open}
        onReady={() => setReady(true)}
        onFrame={onFrame}
        className="z-10"
      />

      <main id="main">
        {/* ── Opening ── */}
        <section id="top" data-tone="light" className="relative h-[118vh]">
          <div className="absolute inset-0 overflow-hidden">
            <Blueprint />
          </div>
          <div className="sticky top-0 z-20 h-screen overflow-hidden">
            <div className="m-wrap absolute inset-x-0 bottom-0 z-20 pb-24 lg:pb-16">
              <h1
                className="max-w-[12ch] text-[clamp(2.7rem,min(6.6vw,12vh),7rem)] font-semibold leading-[1.06] tracking-[-0.045em]"
                style={{ fontStretch: "112%" }}
              >
                {["Sáu năng lực.", "Một cỗ máy", "tăng trưởng."].map((l, i) => (
                  <span key={l} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                    <motion.span
                      className={`block ${i ? "" : "text-[var(--red)]"}`}
                      initial={{ y: "115%" }}
                      animate={open ? { y: "0%" } : {}}
                      transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                      {l}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.div
                className="mt-7 flex max-w-[560px] flex-col items-start gap-7"
                initial={{ opacity: 0, y: 20 }}
                animate={open ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                <p className="text-lg leading-relaxed text-[var(--graphite)]">{intro}</p>
                <ArrowButton href="/contact" look="red">
                  Trao đổi dự án
                </ArrowButton>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Statement ── */}
        <section id="gioi-thieu" data-tone="light" className="relative">
          <div className="m-wrap relative z-20 py-32 lg:py-52">
            <WordReveal
              className="max-w-[17ch] text-[clamp(2.2rem,5.4vw,5.4rem)] font-semibold leading-[1.12] tracking-[-0.045em] sm:max-w-[60%]"
              text="Mỗi bộ phận làm một việc. Ráp lại đúng cách, | cả doanh nghiệp cất cánh."
            />
          </div>
        </section>

        {/* ── The machine, taken apart ── */}
        <section ref={area} id="dich-vu" data-tone="light" style={{ height: `${SPAN}vh` }}>
          <h2 className="sr-only">Dịch vụ</h2>
          {/* Drawing under the bird, text above it: two pinned layers */}
          <div className="sticky top-0 h-screen overflow-hidden">
            <Blueprint faint />
          </div>
          <div className="sticky top-0 z-20 -mt-[100vh] h-screen overflow-hidden">
            <svg
              className="pointer-events-none fixed inset-0 z-20 h-full w-full"
              aria-hidden="true"
              fill="none"
            >
              <path
                ref={line}
                stroke="#db0004"
                strokeWidth={1.5}
                style={{ opacity: 0, transition: "opacity .3s" }}
              />
            </svg>
            <span
              ref={dot}
              aria-hidden="true"
              className="pointer-events-none fixed left-0 top-0 z-20"
              style={{ opacity: 0 }}
            >
              <span className="m-ping absolute -left-[7px] -top-[7px] block h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[var(--red)]" />
            </span>

            <div className="m-wrap relative z-20 flex h-full flex-col justify-end pb-24 lg:grid lg:grid-cols-[290px_1fr_380px] lg:items-center lg:pb-0">
              <ol className="hidden rounded-2xl bg-white px-5 py-3 lg:block">
                {stations.map((x, i) => (
                  <li key={x.id}>
                    <button
                      type="button"
                      aria-current={i === step ? "step" : undefined}
                      onClick={() => {
                        const top = area.current!.getBoundingClientRect().top + scrollY
                        scrollTo({ top: top + innerHeight * (i + 0.5), behavior: "smooth" })
                      }}
                      className={`flex min-h-[48px] w-full items-center gap-3 text-left text-[17px] font-semibold tracking-tight transition-colors duration-300 ${
                        i === step ? "text-[var(--ink)]" : "text-[#8b9098] hover:text-[var(--ink)]"
                      }`}
                    >
                      <span
                        className="h-[3px] rounded-full bg-[var(--red)] transition-all duration-500"
                        style={{ width: i === step ? 28 : 0 }}
                      />
                      {serviceById(x.id).name}
                    </button>
                  </li>
                ))}
              </ol>
              <div className="lg:col-start-3">
                <motion.div
                  ref={panel}
                  key={s.id}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                  className="rounded-2xl bg-white p-5 lg:p-7"
                >
                  <p className="text-base font-semibold text-[var(--red)]">{s.part}</p>
                  <h3 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--graphite)] lg:text-lg">
                    {service.line}
                  </p>
                  <ul className="mt-5 hidden lg:block">
                    {service.list.slice(0, 5).map((l) => (
                      <li key={l} className="border-t border-black/10 py-2.5 text-[15px]">
                        {l}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services#${s.id}`}
                    className="mt-2 inline-flex min-h-[44px] items-center text-base font-semibold underline decoration-[var(--red)] decoration-2 underline-offset-[6px]"
                  >
                    Xem dịch vụ
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Partners ── */}
        <section
          id="doi-tac"
          data-tone="light"
          className="relative z-20 bg-white pb-36 pt-28 lg:pb-48 lg:pt-40"
        >
          <div className="m-wrap">
            <SlideLines
              className="text-[clamp(2.4rem,5.4vw,5.2rem)] font-semibold leading-[1.08] tracking-[-0.045em]"
              lines={["Đối tác đồng hành", "cùng VietSolve"]}
            />
            <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-6 lg:mt-20 lg:gap-5">
              {partners.map((p, i) => (
                <motion.li
                  key={p.name}
                  className={`flex h-36 items-center justify-center rounded-2xl bg-[#f4f5f6] lg:h-56 ${
                    i < 2 ? "md:col-span-3" : "md:col-span-2"
                  } ${i === 4 ? "max-md:col-span-2" : ""}`}
                  initial={{ opacity: 0, y: 50, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.logo}
                    alt={`${p.name}, đối tác của VietSolve`}
                    loading="lazy"
                    decoding="async"
                    className="max-h-20 max-w-[62%] object-contain lg:max-h-28"
                  />
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Process ── */}
        <section
          id="quy-trinh"
          data-tone="dark"
          className="relative z-20 -mt-9 rounded-[36px] bg-[var(--ink)] py-28 text-white lg:py-40"
        >
          <div className="m-wrap">
            <SlideLines
              className="text-[clamp(2.4rem,5.4vw,5.2rem)] font-semibold leading-[1.08] tracking-[-0.045em]"
              lines={["Từ bài toán", "đến kết quả"]}
            />
            <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-0 lg:mt-24">
              {steps.map((x, i) => (
                <li key={x.name}>
                  <div className="relative">
                    <DrawLine color="#ff3b33" delay={i * 0.35} />
                    <motion.span
                      aria-hidden="true"
                      className="absolute -top-[6px] left-0 h-3 w-3 rounded-full bg-[#ff3b33]"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.35 }}
                    />
                  </div>
                  <Rise delay={i * 0.2} className="pr-10 pt-8">
                    <p className="text-base text-white/65">Bước {i + 1}</p>
                    <h3 className="mt-2 text-[clamp(1.8rem,3vw,2.8rem)] font-semibold tracking-[-0.035em]">
                      {x.name}
                    </h3>
                    <p className="mt-3 text-lg leading-relaxed text-white/75">{x.line}</p>
                  </Rise>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="lien-he" data-tone="light" className="relative">
          <div className="m-wrap relative z-20 flex min-h-[96vh] flex-col justify-end gap-8 pb-24 max-lg:pt-[52vh] lg:justify-center lg:pb-0">
            <h2
              className="max-w-[11ch] text-[clamp(2.7rem,6.6vw,6.8rem)] font-semibold leading-[1.06] tracking-[-0.05em]"
              style={{ fontStretch: "110%" }}
            >
              Bạn có một bài toán cần giải?
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-[var(--graphite)]">{cta.body}</p>
            <div>
              <ArrowButton href="/contact" look="red">
                Trao đổi dự án
              </ArrowButton>
            </div>
          </div>
        </section>
      </main>
      <SampleFooter tone="light" />
    </div>
  )
}

/** Construction lines of a Đông Sơn drum, as a draughtsman would lay them out. */
function Blueprint({ faint = false }: { faint?: boolean }) {
  return (
    <svg
      viewBox="-800 -500 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      fill="none"
      stroke="#15161a"
      strokeOpacity={faint ? 0.06 : 0.1}
    >
      <g transform={faint ? "" : "translate(290 -40)"}>
        {[120, 210, 300, 330, 430].map((r) => (
          <circle key={r} r={r} />
        ))}
        <g className="m-spin" style={{ "--t": "220s" } as React.CSSProperties}>
          {Array.from({ length: 72 }, (_, i) => (
            <line key={i} y1={-430} y2={i % 6 ? -420 : -400} transform={`rotate(${i * 5})`} />
          ))}
        </g>
        <path d="M-900 0H900M0 -700V700M-640 -640L640 640M640 -640L-640 640" strokeDasharray="14 6 2 6" />
      </g>
    </svg>
  )
}
