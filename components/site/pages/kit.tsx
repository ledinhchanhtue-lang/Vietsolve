"use client"

import dynamic from "next/dynamic"
import { motion, useScroll, useTransform } from "framer-motion"
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { SITE } from "@/lib/site-variant"
import { cn } from "@/lib/utils"
import type { Cue, Shot, StageFrame } from "../bird/stage"
import { SiteFooter, SiteHeader } from "../chrome"
import { useCalm, useSmoothScroll } from "../fx"

const BirdStage = dynamic(() => import("../bird/stage"), { ssr: false })

export const com = SITE === "com"
/** Colour of the opening of every inner page: white workshop (.com) or red poster (.vn). */
export const HERO = com
  ? { tone: "light", className: "text-[var(--ink)]" }
  : { tone: "red", className: "bg-[var(--red)] text-white" }

/** Frame of every inner page: menu, content, closing strip. */
export function Page({ children, cta = true }: { children: ReactNode; cta?: boolean }) {
  useSmoothScroll()
  return (
    <div className="m-root">
      <SiteHeader overlay inner />
      <main id="main">{children}</main>
      <SiteFooter cta={cta} />
    </div>
  )
}

export const still: Shot = {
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

/** The bird of this website. It arrives after the text, so the page can be read at once. */
export function PageBird({
  cues,
  onFrame,
  onReady,
}: {
  cues: Cue[]
  onFrame?: (f: StageFrame) => void
  onReady?: () => void
}) {
  const [go, setGo] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setGo(true), 450)
    return () => clearTimeout(id)
  }, [])
  if (!go) return null
  return (
    <BirdStage
      tone={com ? "light" : "red"}
      livery={com ? "brand" : "lac"}
      cues={cues}
      onFrame={onFrame}
      onReady={onReady}
      className="z-10"
    />
  )
}

/** Page title. The lines rise out of their own masks; CSS only, so it never waits for scripts. */
export function Title({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <h1 className={cn("site-display s-h1", className)}>
      {lines.map((l, i) => (
        <span key={l} className="s-line">
          <span
            className={cn("s-rise", com && i === 0 && "text-[var(--red)]")}
            style={{ "--i": i } as CSSProperties}
          >
            {l}{" "}
          </span>
        </span>
      ))}
    </h1>
  )
}

/** Text that follows the title on load. */
export function Follow({ children, className, i = 4 }: { children: ReactNode; className?: string; i?: number }) {
  return (
    <div className={cn("s-follow", className)} style={{ "--i": i } as CSSProperties}>
      {children}
    </div>
  )
}

/** A real photo: opens up when it arrives and drifts slowly inside its frame. */
export function Photo({
  src,
  alt,
  at,
  className,
  ratio,
  fixed = false,
  eager = false,
}: {
  src: string
  alt: string
  /** object-position */
  at?: string
  className?: string
  ratio?: string
  /** No drift: the whole picture stays in view. */
  fixed?: boolean
  eager?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const calm = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "0%"])
  return (
    // The wrapper is what gets observed: a clipped element may never count as in view.
    <motion.div
      ref={ref}
      className={className}
      style={{ aspectRatio: ratio }}
      initial={eager ? false : "off"}
      whileInView="on"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        className="s-r relative h-full overflow-hidden bg-black/5"
        variants={{
          off: { clipPath: "inset(14% 9% 14% 9% round 24px)" },
          on: { clipPath: `inset(0% 0% 0% 0% round ${com ? 24 : 0}px)` },
        }}
        transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <motion.img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
          className={cn("absolute inset-0 w-full object-cover", fixed ? "h-full" : "h-[111%]")}
          style={{ objectPosition: at, y: calm || fixed ? 0 : y }}
        />
      </motion.div>
    </motion.div>
  )
}

/** Construction lines of a Đông Sơn drum, as a draughtsman would lay them out. */
export function Blueprint({ x = 290, y = -40, faint = false }: { x?: number; y?: number; faint?: boolean }) {
  return (
    <svg
      viewBox="-800 -500 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeOpacity={faint ? 0.06 : 0.1}
    >
      <g transform={`translate(${x} ${y})`}>
        {[120, 210, 300, 330, 430].map((r) => (
          <circle key={r} r={r} />
        ))}
        <g className="m-spin" style={{ "--t": "220s" } as CSSProperties}>
          {Array.from({ length: 72 }, (_, i) => (
            <line key={i} y1={-430} y2={i % 6 ? -420 : -400} transform={`rotate(${i * 5})`} />
          ))}
        </g>
        <path d="M-1200 0H1200M0 -700V700M-640 -640L640 640M640 -640L-640 640" strokeDasharray="14 6 2 6" />
      </g>
    </svg>
  )
}
