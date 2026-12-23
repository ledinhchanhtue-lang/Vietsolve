"use client"

import Link from "next/link"
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion"
import Lenis from "lenis"
import { ArrowUpRight } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { LOGO_TEXT_PATH, LOGO_VIEWBOX } from "@/lib/lac-path"
import { partners, useCopy } from "./copy"
import { LOGO_INK, LOGO_MARK, LOGO_RED } from "./logo"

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
  exit: "lift" | "doors"
  /** The bird is ready to be shown. */
  ready: boolean
  onOpen: () => void
}) {
  const [drawn, setDrawn] = useState(false)
  const [brief, setBrief] = useState(false)
  const [stage, setStage] = useState<"draw" | "leaving" | "gone">("draw")
  const open = useRef(onOpen)
  open.current = onOpen
  const { skip } = useCopy()

  useEffect(() => {
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches
    // .vn plays the full drawing every time: it is part of its poster. On .com it plays once per
    // visit, and coming back to the homepage is quick.
    let seen = false
    try {
      seen = exit === "lift" && !!sessionStorage.getItem("vs-intro")
      sessionStorage.setItem("vs-intro", "1")
    } catch {
      // Storage can be blocked; the intro then simply plays again.
    }
    setBrief(seen)
    const a = setTimeout(() => setDrawn(true), quick ? 0 : seen ? 500 : 2150)
    // Never hold the reader for longer than this.
    const b = setTimeout(() => setStage((s) => (s === "draw" ? "leaving" : s)), 8000)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [exit])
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
        <svg
          key={brief ? "brief" : "full"}
          viewBox={LOGO_VIEWBOX}
          className="w-[min(76vw,480px)] overflow-visible"
          role="img"
          aria-label="VietSolve"
        >
          <motion.path
            d={LOGO_MARK}
            fillRule="evenodd"
            stroke={LOGO_RED}
            strokeWidth={2}
            initial={brief ? false : { pathLength: 0, fill: "rgba(219,0,4,0)" }}
            animate={{ pathLength: 1, fill: "rgba(219,0,4,1)", strokeOpacity: 0 }}
            transition={{
              pathLength: { duration: 1.15, ease: "easeInOut" },
              fill: { delay: 1.05, duration: 0.3 },
              // The outline would thicken the fine cuts of the wing and the star.
              strokeOpacity: { delay: 1.2, duration: 0.3 },
            }}
          />
          <motion.path
            d={LOGO_TEXT_PATH}
            fill={LOGO_INK}
            initial={brief ? false : { clipPath: "inset(0 100% 0 0)" }}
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
          {skip}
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
        // small: phones drop the arrow, so the full logo fits beside it in the bar.
        className={small ? "m-btn max-sm:!pr-[18px]" : "m-btn"}
        data-look={look}
        style={small ? { minHeight: 46, fontSize: "0.9rem", paddingLeft: 18, gap: 10 } : undefined}
      >
        <span className="m-btn-label">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
        <span className={small ? "m-btn-dot max-sm:!hidden" : "m-btn-dot"} style={small ? { width: 34, height: 34 } : undefined} aria-hidden="true">
          <ArrowUpRight size={small ? 16 : 20} />
          <ArrowUpRight size={small ? 16 : 20} />
        </span>
      </Link>
    </motion.span>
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

/** Partner logos in full colour. Real partners only. */
export function PartnerMarquee({
  plate = "bg-white",
  reverse = false,
}: {
  plate?: string
  reverse?: boolean
}) {
  const { partnerOf } = useCopy()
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
            alt={hidden || i >= partners.length ? "" : `${p.name}, ${partnerOf}`}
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
