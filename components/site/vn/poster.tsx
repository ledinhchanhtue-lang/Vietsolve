"use client"

import dynamic from "next/dynamic"
import { motion, useScroll, useTransform } from "framer-motion"
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import type { Cue, Shot } from "../bird/stage"
import { SiteFooter, SiteHeader } from "../chrome"
import { useCalm, useSmoothScroll } from "../fx"
import { DOORS_OPEN } from "./shell"
import { em } from "./wall"

/* The language of vietsolve.vn, taken from its homepage: brand red, type as large as the wall
   locked together with the whole engraved bird, sheets that stack up, rows that slide in. */

const BirdStage = dynamic(() => import("../bird/stage"), { ssr: false })

export { em }

export const poster = {
  fontFamily: "var(--display)",
  fontWeight: 800,
  lineHeight: 1.02,
  letterSpacing: "-0.015em",
  textTransform: "uppercase",
} as const

export const base: Shot = {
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

/** White, ink, red: the order in which sheets follow each other. */
export const looks = [
  { background: "#ffffff", color: "#15161a", tone: "light" },
  { background: "#15161a", color: "#ffffff", tone: "dark" },
  { background: "#db0004", color: "#ffffff", tone: "red" },
] as const

/** Font size that makes `text` fill the width of a sheet, but never taller than `tall` vh. */
export const fill = (text: string, tall: number) => `min(calc((100vw - var(--edge) * 2) / ${em(text) + 0.04}), ${tall}vh)`

/** Frame of every inner page. */
export function Page({ children, cta = true }: { children: ReactNode; cta?: boolean }) {
  useSmoothScroll()
  return (
    <div className="m-root">
      <SiteHeader overlay inner />
      <main id="main">{children}</main>
      <SiteFooter cta={cta} wide />
    </div>
  )
}

/** False while the doors are shut in front of this page. */
function useOpen() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (document.documentElement.dataset.doors !== "closed") return setOpen(true)
    const on = () => setOpen(true)
    addEventListener(DOORS_OPEN, on)
    return () => removeEventListener(DOORS_OPEN, on)
  }, [])
  return open
}

/** The bird of an inner page. The doors wait for it, so its set-up is never seen. */
export function PageBird({ cues }: { cues: Cue[] }) {
  const open = useOpen()
  const [ready, setReady] = useState(false)
  return (
    <>
      {!ready && <span hidden data-bird-wait />}
      <BirdStage tone="red" livery="lac" cues={cues} play={open} onReady={() => setReady(true)} className="z-10" />
    </>
  )
}

const GAP = 0.34
const spread = (big: readonly string[]) => em(big[0]) + em(big[1]) + GAP

/** Where the gap between the two big words sits, in half-viewports from the centre. */
function useGap(big: readonly string[], tall: number) {
  const [gap, setGap] = useState(0)
  useEffect(() => {
    const read = () => {
      const size = Math.min((innerWidth * 0.88) / spread(big), (innerHeight * tall) / 100)
      setGap(((em(big[0]) - em(big[1])) * size) / innerWidth)
    }
    read()
    addEventListener("resize", read)
    return () => removeEventListener("resize", read)
  }, [big, tall])
  return gap
}

/**
 * Opening of every page: one line behind the bird, two big words in front of it, the body in
 * the gap. The words part as the reader scrolls and the bird leaves through the top.
 */
export function Poster({
  h1,
  top,
  big,
  after = [],
  pose,
  foot,
}: {
  h1: string
  top: string
  big: readonly string[]
  /** Cues further down the page. */
  after?: Cue[]
  /** How the bird holds itself on this page. */
  pose?: Partial<Shot>
  /** Line of text and button under the big words. */
  foot?: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  const calm = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const up = useTransform(scrollYProgress, [0, 1], ["0vh", "-34vh"])
  const down = useTransform(scrollYProgress, [0, 1], ["0vh", "30vh"])
  const tall = foot ? 40 : 48
  const gap = useGap(big, tall)
  const cues = useMemo<Cue[]>(() => {
    const p = { ...base, rx: -0.5, ry: 0.8, rz: 0.15, flap: 0.32, beat: 0.5, ...pose }
    return [
      {
        el: "#top",
        at: 0,
        shot: { ...p, x: gap + 0.04, y: foot ? -0.06 : -0.17, size: 1.16 },
        mobile: { x: gap, y: -0.02, size: 0.6 },
      },
      {
        el: "#top",
        at: 0.3,
        shot: { ...p, x: gap + 0.1, y: 0.3, size: 1.32, rx: p.rx + 0.08, rz: p.rz + 0.05, flap: 0.46, beat: 1 },
        mobile: { x: gap + 0.06, y: 0.4, size: 0.66 },
      },
      {
        el: "#top",
        at: 0.85,
        shot: { ...p, x: 0.5, y: 2.5, size: 1.6, rx: p.rx + 0.2, ry: 1, rz: 0.3, flap: 0.6, beat: 1 },
        mobile: { x: 0.5, y: 1.9, size: 0.8 },
      },
      ...after,
    ]
  }, [gap, after, pose, foot])

  return (
    <>
      <PageBird cues={cues} />
      <section
        ref={ref}
        id="top"
        data-tone="red"
        className="relative h-screen min-h-[480px] overflow-hidden bg-[var(--red)] text-white"
        style={
          {
            "--small": `min(${(88 / em(top)).toFixed(2)}vw, 21vh)`,
            "--small-m": `min(${(88 / em(top)).toFixed(2)}vw, 25vw)`,
            "--big": `min(${(88 / spread(big)).toFixed(2)}vw, ${tall}vh)`,
          } as CSSProperties
        }
      >
        <h1 className="sr-only">{h1}</h1>
        <motion.p
          aria-hidden="true"
          className="absolute inset-x-0 top-[max(10.5vh,78px)] whitespace-nowrap text-center text-[length:var(--small-m)] max-lg:top-[18vh] lg:text-[length:var(--small)]"
          style={{ ...poster, lineHeight: 1.16, y: calm ? 0 : up }}
        >
          <Line i={0}>{top}</Line>
        </motion.p>
        <motion.p
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 z-20 whitespace-nowrap text-center",
            foot ? "bottom-[30vh] lg:bottom-[15vh]" : "bottom-[12vh] lg:bottom-[-2vh]",
          )}
          style={{ ...poster, fontSize: "var(--big)", lineHeight: 1.16, y: calm ? 0 : down }}
        >
          <Line i={2}>
            {big[0]}
            <span className="inline-block" style={{ width: `${GAP}em` }} />
            {big[1]}
          </Line>
        </motion.p>
        {foot && (
          <div className="v-edge absolute inset-x-0 bottom-8 z-20 lg:bottom-9">
            <div className="s-follow" style={{ "--i": 6 } as CSSProperties}>
              {foot}
            </div>
          </div>
        )}
      </section>
    </>
  )
}

/** Rises out of its own mask. CSS only; it holds still while the doors are shut. */
function Line({ i, children }: { i: number; children: ReactNode }) {
  return (
    <span className="block overflow-hidden pt-[0.14em]">
      <span className="s-rise" style={{ "--i": i } as CSSProperties}>
        {children}
      </span>
    </span>
  )
}

/**
 * A sheet that the next one slides over. It pins once its last line is on screen, so sheets
 * taller than the window can be read to the end, on phones too.
 */
export function Sheet({
  id,
  look,
  last = false,
  className,
  children,
}: {
  id?: string
  look: (typeof looks)[number]
  /** Nothing covers the last sheet, so it does not shrink. */
  last?: boolean
  className?: string
  children: ReactNode
}) {
  const mark = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const calm = useCalm()
  const at = useRef({ from: Infinity, vh: 1 })
  const [top, setTop] = useState(0)
  const { scrollY } = useScroll()
  const covered = useTransform(scrollY, (y) =>
    last ? 0 : Math.max(0, Math.min(1, (y - at.current.from) / at.current.vh)),
  )
  const scale = useTransform(covered, [0, 1], [1, 0.92])
  // Covered completely: nothing left to draw, but still there for search and screen readers.
  const clipPath = useTransform(covered, (k) => (k >= 1 ? "inset(100% 0 0 0)" : "none"))

  useEffect(() => {
    const read = () => {
      const h = box.current?.offsetHeight ?? 0
      const start = mark.current?.getBoundingClientRect().top ?? 0
      at.current = { from: start + scrollY.get() + Math.max(0, h - innerHeight), vh: Math.min(h, innerHeight) || 1 }
      setTop(Math.min(0, innerHeight - h))
    }
    read()
    const ro = new ResizeObserver(read)
    ro.observe(document.body)
    addEventListener("resize", read)
    return () => {
      ro.disconnect()
      removeEventListener("resize", read)
    }
  }, [scrollY])

  return (
    <>
      {/* Links lead here: a pinned box has no fixed place on the page. */}
      <div ref={mark} id={id} />
      <div
        ref={box}
        data-tone={look.tone}
        className="sticky z-20"
        style={{ top }}
        onFocusCapture={(e) => {
          // Tabbing back into a covered sheet brings it out again.
          if (covered.get() > 0.4 && e.target.matches(":focus-visible")) mark.current?.scrollIntoView()
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -top-5 h-14 bg-gradient-to-t from-black/[.14] to-transparent"
        />
        <motion.article
          className={cn("relative min-h-screen overflow-hidden rounded-t-[28px]", className)}
          style={{
            background: look.background,
            color: look.color,
            scale: calm ? 1 : scale,
            clipPath,
            transformOrigin: "50% calc(100% - 50vh)",
          }}
        >
          {children}
        </motion.article>
      </div>
    </>
  )
}

/** A wide word slides across its row as it arrives; the text beside it stays put. */
export function SlideRow({
  flip = false,
  tone = "light",
  name,
  children,
}: {
  flip?: boolean
  tone?: "light" | "dark"
  name: ReactNode
  children: ReactNode
}) {
  const ref = useRef<HTMLLIElement>(null)
  const calm = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 72%"] })
  const x = useTransform(scrollYProgress, [0, 1], [flip ? "30%" : "-30%", "0%"])
  return (
    <li ref={ref} className="overflow-hidden border-t-2 border-current py-5 lg:py-6">
      <div className="v-edge grid gap-2 lg:grid-cols-[8fr_4fr] lg:items-center lg:gap-10">
        <motion.h3
          className="text-[clamp(3.2rem,10.4vw,11rem)]"
          style={{ ...poster, lineHeight: 1.2, willChange: "transform", x: calm ? 0 : x }}
        >
          {name}
        </motion.h3>
        <p className={cn("max-w-md text-lg leading-relaxed", tone === "light" && "text-[var(--graphite)]")}>{children}</p>
      </div>
    </li>
  )
}

/** Section heading, second line in red (or the first, on red ground, stays white). */
export function Wall({ lines, className, accent = true }: { lines: readonly string[]; className?: string; accent?: boolean }) {
  return (
    <h2 className={cn("text-[clamp(3.2rem,9vw,9rem)]", className)} style={{ ...poster, lineHeight: 1.1 }}>
      {lines.map((l, i) => (
        <span key={l} className={cn("block", accent && i === lines.length - 1 && "text-[var(--red)]")}>
          {l}{" "}
        </span>
      ))}
    </h2>
  )
}
