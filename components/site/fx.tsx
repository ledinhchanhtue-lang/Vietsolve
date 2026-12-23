"use client"

import Link from "next/link"
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion"
import Lenis from "lenis"
import { ArrowUpRight } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { partners, useCopy } from "./copy"
import { complete as finishLine, DrawnLogo, drawn } from "./drawn-logo"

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

/**
 * Cover of the homepage: the logo draws itself, the red line runs to its end the moment the bird
 * is ready, and the page opens on that beat. On .com the drawing plays once per visit
 * (`html[data-seen]`, see com/shell.tsx); on .vn every time.
 */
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
  const host = useRef<HTMLDivElement>(null)
  const [complete, setComplete] = useState(false)
  // The cover is on screen before the page can answer a click. No button until it works.
  const [live, setLive] = useState(false)
  const [stage, setStage] = useState<"draw" | "leaving" | "gone">("draw")
  const opened = useRef(false)
  const open = useRef(() => {})
  open.current = () => {
    if (!opened.current) onOpen()
    opened.current = true
  }
  const { skip } = useCopy()
  const leave = () => setStage((s) => (s === "draw" ? "leaving" : s))

  useEffect(() => {
    setLive(true)
    // Less motion: there is no cover (site.css), so there is nothing to wait for.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      open.current()
      setStage("gone")
      return
    }
    if (host.current) drawn(host.current).then(() => setComplete(true))
    // Never hold the reader for longer than this.
    const id = setTimeout(leave, 8000)
    return () => clearTimeout(id)
  }, [])
  useEffect(() => {
    if (complete && ready && host.current) finishLine(host.current, () => open.current()).then(leave)
  }, [complete, ready])
  useEffect(() => {
    if (stage !== "leaving") return
    open.current()
    const id = setTimeout(() => {
      setStage("gone")
      if (exit !== "lift") return
      document.documentElement.dataset.seen = ""
      try {
        sessionStorage.setItem("vs-intro", "1")
      } catch {
        // Storage can be blocked; the drawing then plays again on the next load.
      }
    }, 1150)
    return () => clearTimeout(id)
  }, [stage, exit])

  if (stage === "gone") return null
  const leaving = stage === "leaving"
  return (
    <div ref={host} className="m-load" data-exit={exit} data-leaving={leaving}>
      <span className="m-door" />
      {exit === "doors" && <span className="m-door" />}
      <DrawnLogo />
      {live && !leaving && (
        <button
          type="button"
          onClick={leave}
          className="m-skip absolute bottom-6 right-6 min-h-[44px] px-3 text-sm text-black/60 hover:text-black"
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
