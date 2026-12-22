"use client"

import Link from "next/link"
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import Lenis from "lenis"
import { ArrowUpRight } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { BIRD_BOX, LOGO_BIRD_PATH, LOGO_TEXT_PATH, LOGO_VIEWBOX } from "@/lib/lac-path"
import { LacMark } from "@/components/tech/lac-mark"
import { nav, partners } from "./content"
import "./mau.css"

const OUT = [0.2, 0.8, 0.2, 1] as const

/** Reduced motion, read after mount so the server and first client render agree. */
export function useCalm() {
  const [calm, setCalm] = useState(false)
  useEffect(() => setCalm(matchMedia("(prefers-reduced-motion: reduce)").matches), [])
  return calm
}

/** Inertial scrolling, so pinned sections glide on a mouse wheel. */
export function useSmoothScroll(ready = true) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({ lerp: 0.1, anchors: true })
    if (!ready) lenis.stop()
    let id = requestAnimationFrame(function raf(now) {
      lenis.raf(now)
      id = requestAnimationFrame(raf)
    })
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [ready])
}

/** The logo draws itself, fills with red, then the page opens. */
export function Preloader({
  exit,
  ready,
  onOpen,
}: {
  exit: "iris" | "lift" | "doors"
  /** The bird is ready to be shown. */
  ready: boolean
  onOpen: () => void
}) {
  const [drawn, setDrawn] = useState(false)
  const [stage, setStage] = useState<"draw" | "leaving" | "gone">("draw")
  const open = useRef(onOpen)
  open.current = onOpen

  useEffect(() => {
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches
    const a = setTimeout(() => setDrawn(true), quick ? 0 : 2150)
    // Never hold the reader for longer than this.
    const b = setTimeout(() => setStage((s) => (s === "draw" ? "leaving" : s)), 8000)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [])
  useEffect(() => {
    if (drawn && ready) setStage((s) => (s === "draw" ? "leaving" : s))
  }, [drawn, ready])
  useEffect(() => {
    if (stage !== "leaving") return
    open.current()
    const b = setTimeout(() => setStage("gone"), 1150)
    return () => clearTimeout(b)
  }, [stage])

  if (stage === "gone") return null
  const leaving = stage === "leaving"
  return (
    <div className="m-load" data-exit={exit} data-leaving={leaving}>
      {exit === "doors" && (
        <>
          <span className="m-door" />
          <span className="m-door" />
        </>
      )}
      <motion.div
        className="relative flex flex-col items-center gap-10"
        animate={leaving ? { opacity: 0, scale: 1.06 } : {}}
        transition={{ duration: 0.35 }}
      >
        <svg viewBox={LOGO_VIEWBOX} className="w-[min(62vw,340px)]" role="img" aria-label="VietSolve">
          <motion.path
            d={LOGO_BIRD_PATH}
            fillRule="evenodd"
            stroke="#db0004"
            strokeWidth={3}
            initial={{ pathLength: 0, fill: "rgba(219,0,4,0)" }}
            animate={{ pathLength: 1, fill: "rgba(219,0,4,1)" }}
            transition={{
              pathLength: { duration: 1.15, ease: "easeInOut" },
              fill: { delay: 1.05, duration: 0.3 },
            }}
          />
          <motion.path
            d={LOGO_TEXT_PATH}
            fill="#15161a"
            fillRule="evenodd"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ delay: 1.05, duration: 0.6, ease: OUT }}
          />
        </svg>
        <span className="h-0.5 w-32 overflow-hidden bg-black/10">
          <motion.span
            className="block h-full origin-left bg-[#db0004]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
      {!leaving && (
        <button
          type="button"
          onClick={() => setStage("leaving")}
          className="absolute bottom-6 right-6 min-h-[44px] px-3 text-sm text-black/50 hover:text-black"
        >
          Bỏ qua
        </button>
      )}
    </div>
  )
}

export function ProgressBar({ color = "var(--red)" }: { color?: string }) {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
      style={{ scaleX: scrollYProgress, background: color }}
    />
  )
}

/** Header that recolours itself over dark, red and light sections. */
export function TopBar({ look = "pill" }: { look?: "pill" | "white" | "bar" }) {
  const [tone, setTone] = useState<string>("light")
  useEffect(() => {
    let id = 0
    const read = () => {
      id = 0
      let found = "light"
      document.querySelectorAll<HTMLElement>("[data-tone]").forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= 44 && r.bottom > 44 && r.left < innerWidth && r.right > 0) found = el.dataset.tone!
      })
      setTone(found)
    }
    const on = () => (id ||= requestAnimationFrame(read))
    read()
    addEventListener("scroll", on, { passive: true })
    addEventListener("resize", on)
    return () => {
      cancelAnimationFrame(id)
      removeEventListener("scroll", on)
      removeEventListener("resize", on)
    }
  }, [])
  const light = tone === "light"
  const ink = light ? "#15161a" : "#ffffff"
  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-colors duration-300" style={{ color: ink }}>
      <div className="m-wrap flex h-[76px] items-center justify-between gap-6">
        <a href="#top" aria-label="VietSolve, về đầu trang" className="flex min-h-[44px] items-center">
          <svg viewBox={LOGO_VIEWBOX} className="h-11" aria-hidden="true">
            <path
              d={LOGO_BIRD_PATH}
              fillRule="evenodd"
              style={{ fill: light ? "#db0004" : "#fff", transition: "fill .3s" }}
            />
            <path d={LOGO_TEXT_PATH} fillRule="evenodd" fill="currentColor" />
          </svg>
        </a>
        <nav
          aria-label="Mục trong trang"
          className={
            "hidden items-center lg:flex " +
            (look === "pill"
              ? "rounded-full bg-[#15161a]/85 px-2 text-white"
              : look === "bar"
                ? "gap-2 border-b border-current/20"
                : "rounded-full bg-white px-2 text-[#15161a]")
          }
        >
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="flex min-h-[44px] items-center px-4 text-[15px] font-medium opacity-85 transition-opacity hover:opacity-100"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <ArrowButton href="/contact" look={light ? "red" : "white"} small>
          Trao đổi dự án
        </ArrowButton>
      </div>
    </header>
  )
}

/** Pill button. The label rolls, the arrow flies through, and it leans to the cursor. */
export function ArrowButton({
  href,
  children,
  look = "ink",
  small = false,
}: {
  href: string
  children: ReactNode
  look?: "ink" | "red" | "white"
  small?: boolean
}) {
  const x = useSpring(0, { stiffness: 220, damping: 16 })
  const y = useSpring(0, { stiffness: 220, damping: 16 })
  return (
    <motion.span
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.16)
        y.set((e.clientY - r.top - r.height / 2) * 0.24)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      <Link
        href={href}
        className="m-btn"
        data-look={look}
        style={small ? { minHeight: 46, fontSize: "0.9rem", paddingLeft: 18, gap: 10 } : undefined}
      >
        <span className="m-btn-label">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
        <span className="m-btn-dot" style={small ? { width: 34, height: 34 } : undefined} aria-hidden="true">
          <ArrowUpRight size={small ? 16 : 20} />
          <ArrowUpRight size={small ? 16 : 20} />
        </span>
      </Link>
    </motion.span>
  )
}

export function Streaks({
  rows,
}: {
  rows: Array<[top: string, width: string, height: number, t: number, d: number]>
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {rows.map(([top, width, height, t, d], i) => (
        <span
          key={i}
          className="m-streak"
          style={{ top, width, height, "--t": `${t}s`, "--d": `${d}s` } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

function Word({
  p,
  from,
  to,
  children,
}: {
  p: MotionValue<number>
  from: number
  to: number
  children: ReactNode
}) {
  const opacity = useTransform(p, [from, to], [0.13, 1])
  const y = useTransform(p, [from, to], ["0.16em", "0em"])
  return (
    <motion.span className="inline-block" style={{ opacity, y }}>
      {children}
    </motion.span>
  )
}

/** A sentence that lights up word by word with the scroll. "|" places a lit capsule. */
export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const still = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 42%"] })
  const words = text.split(" ")
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const inner = w === "|" ? <span className="m-pill" aria-hidden="true" /> : w
        return (
          <span key={i}>
            {still ? (
              inner
            ) : (
              <Word p={scrollYProgress} from={i / (words.length + 2)} to={(i + 2.5) / (words.length + 2)}>
                {inner}
              </Word>
            )}{" "}
          </span>
        )
      })}
    </p>
  )
}

/** Heading whose lines slide in from alternating sides as it scrolls into view. */
export function SlideLines({
  lines,
  className = "",
  shift = 22,
}: {
  lines: string[]
  className?: string
  shift?: number
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 100%", "center 52%"] })
  return (
    <h2 ref={ref} className={className}>
      {lines.map((l, i) => (
        <SlideLine key={l} p={scrollYProgress} from={(i % 2 ? 1 : -1) * shift}>
          {l}
        </SlideLine>
      ))}
    </h2>
  )
}
function SlideLine({ p, from, children }: { p: MotionValue<number>; from: number; children: ReactNode }) {
  const still = useCalm()
  const x = useTransform(p, [0, 1], [`${from}vw`, "0vw"])
  const opacity = useTransform(p, [0, 0.7], [0, 1])
  return (
    <motion.span className="block" style={still ? undefined : { x, opacity }}>
      {children}
    </motion.span>
  )
}

/** The rule above a row draws itself when the row arrives. */
export function DrawLine({ color = "currentColor", delay = 0 }: { color?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className="block h-px origin-left"
      style={{ background: color }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, delay, ease: OUT }}
    />
  )
}

export function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: OUT }}
    >
      {children}
    </motion.div>
  )
}

/** Pinned section that turns vertical scroll into a sideways run. */
export function Rail({
  id,
  head,
  children,
  backdrop,
}: {
  id: string
  head: (p: MotionValue<number>) => ReactNode
  children: ReactNode
  backdrop?: (p: MotionValue<number>) => ReactNode
}) {
  const host = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(0)
  useEffect(() => {
    const el = track.current
    if (!el) return
    const fit = () => setRun(innerWidth >= 1024 ? Math.max(0, el.scrollWidth - innerWidth) : 0)
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    addEventListener("resize", fit)
    fit()
    return () => {
      ro.disconnect()
      removeEventListener("resize", fit)
    }
  }, [])
  const { scrollYProgress } = useScroll({ target: host, offset: ["start start", "end end"] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -run])
  return (
    <section ref={host} id={id} style={{ height: run ? `calc(100vh + ${run}px)` : undefined }}>
      <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden">
        {backdrop?.(scrollYProgress)}
        <div className="relative flex h-full flex-col justify-center gap-10 py-20 lg:pb-10 lg:pt-24">
          {head(scrollYProgress)}
          {/* Phones swipe the same track sideways */}
          <div className="overflow-x-auto [scrollbar-width:none] lg:overflow-visible">
            <motion.div ref={track} className="flex w-max gap-4 px-5 lg:gap-6 lg:px-10" style={{ x }}>
              {children}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** The logo bird circles in along a spiral while the heading arrives. */
export function Spiral({ className = "", color = "#15161a" }: { className?: string; color?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  const bird = useRef<SVGGElement>(null)
  const { scrollYProgress } = useScroll({ target: host, offset: ["start 90%", "end 40%"] })
  const place = (p: number) => {
    const el = path.current
    if (!el || !bird.current) return
    const L = el.getTotalLength()
    const s = Math.min(0.999, Math.max(0.001, p)) * L
    const a = el.getPointAtLength(s)
    const b = el.getPointAtLength(Math.min(L, s + 2))
    // The logo bird already points 34° up; cancel that before following the path.
    const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 34
    bird.current.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${deg})`)
  }
  useMotionValueEvent(scrollYProgress, "change", place)
  useEffect(() => place(scrollYProgress.get()), [scrollYProgress])
  const pts: string[] = []
  for (let i = 0; i <= 220; i++) {
    const k = i / 220
    const a = k * Math.PI * 5.2 + 0.6
    const r = 40 + 420 * Math.pow(1 - k, 1.05)
    pts.push(
      `${i ? "L" : "M"}${(500 + Math.cos(a) * r).toFixed(1)} ${(470 + Math.sin(a) * r * 0.92).toFixed(1)}`,
    )
  }
  return (
    <div ref={host} className={className} aria-hidden="true">
      <svg viewBox="0 0 1000 940" className="h-full w-full" fill="none">
        <path d={pts.join("")} stroke={color} strokeOpacity={0.1} />
        <motion.path
          ref={path}
          d={pts.join("")}
          stroke="#db0004"
          strokeWidth={1.6}
          style={{ pathLength: scrollYProgress }}
        />
        <g ref={bird}>
          <svg
            x={-32}
            y={-34}
            width={64}
            height={68}
            viewBox={`${BIRD_BOX.x} ${BIRD_BOX.y} ${BIRD_BOX.w} ${BIRD_BOX.h}`}
            fill="#db0004"
            fillRule="evenodd"
          >
            <path d={LOGO_BIRD_PATH} />
          </svg>
        </g>
      </svg>
    </div>
  )
}

/** Partner logos in full colour. Real partners only. */
export function PartnerMarquee({
  plate = "bg-white",
  reverse = false,
}: {
  plate?: string
  reverse?: boolean
}) {
  const group = (hidden: boolean) => (
    <ul className="flex shrink-0 gap-4 pr-4 lg:gap-6 lg:pr-6" aria-hidden={hidden}>
      {[...partners, ...partners].map((p, i) => (
        <li
          key={i}
          aria-hidden={i >= partners.length || undefined}
          className={`flex h-32 w-52 items-center justify-center rounded-2xl lg:h-40 lg:w-64 ${plate}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.logo}
            decoding="async"
            alt={hidden || i >= partners.length ? "" : `${p.name}, đối tác của VietSolve`}
            className="max-h-20 w-auto max-w-[68%] object-contain lg:max-h-24"
          />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="m-marquee-host overflow-hidden">
      <div className="m-marquee" data-reverse={reverse}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-[15px] font-semibold ${className}`}>
      <LacMark className="h-5 w-5" />
      {children}
    </p>
  )
}

/** Jump between the samples while comparing them. */
export function SampleSwitch({ at }: { at: 1 | 2 | 3 }) {
  return (
    <nav
      aria-label="Chọn mẫu"
      className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2 flex items-center gap-1 rounded-full bg-white p-1.5 text-sm font-semibold text-[#15161a] shadow-[0_6px_28px_rgba(0,0,0,.22)]"
    >
      <span className="pl-3 pr-1 text-black/55">Mẫu</span>
      {[1, 2, 3].map((n) => (
        <Link
          key={n}
          href={`/mau/${n}`}
          aria-current={n === at ? "page" : undefined}
          className={`grid h-9 w-9 place-items-center rounded-full ${n === at ? "bg-[#db0004] text-white" : "hover:bg-black/5"}`}
        >
          {n}
        </Link>
      ))}
    </nav>
  )
}
