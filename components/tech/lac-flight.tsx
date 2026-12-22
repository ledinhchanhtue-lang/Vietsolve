"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import { TechLayer } from "@/components/tech/tech-layer"
import { BIRD_AXIS, BIRD_BOX, BIRD_PARTS, LOGO_BIRD_PATH } from "@/lib/lac-path"

/**
 * Hero signature — the logo's Lạc bird taking off from a Đông Sơn drum face.
 *
 * On the real bronze drums the Lạc birds circle a central star, counter-
 * clockwise. Here a line-drawn flock does exactly that, and the VietSolve bird
 * is the one that leaves the ring: its outline is drawn, it fills with the
 * logo red, then it flaps, glides, and flies off up-right as the page scrolls.
 *
 * The bird is the real logo path in three stacked layers (body, two wings).
 * Wings rotate in 3D about the body axis, so at rest it IS the logo.
 *
 * One rAF loop writes compositor-only transforms. It stops off-screen and
 * never starts under prefers-reduced-motion (the bird then simply sits still).
 */

const LOGO_RED = "#db0004" // sampled from logo-vietsolve-official.png
const VIEWBOX = `${BIRD_BOX.x} ${BIRD_BOX.y} ${BIRD_BOX.w} ${BIRD_BOX.h}`

const pct = (x: number, y: number) =>
  `${(((x - BIRD_BOX.x) / BIRD_BOX.w) * 100).toFixed(2)}% ${(((y - BIRD_BOX.y) / BIRD_BOX.h) * 100).toFixed(2)}%`

const partStyle = (part: keyof typeof BIRD_PARTS): CSSProperties => ({
  clipPath: `polygon(${BIRD_PARTS[part].clip.map(([x, y]) => pct(x, y)).join(", ")})`,
  transformOrigin: pct(...(BIRD_PARTS[part].hinge as [number, number])),
})

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

export function LacFlight({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null)
  const drum = useRef<HTMLDivElement>(null)
  const bird = useRef<HTMLDivElement>(null)
  const upper = useRef<SVGSVGElement>(null)
  const lower = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const finePointer = window.matchMedia("(pointer: fine)").matches

    let frame = 0
    let last = 0
    let clock = 0 // seconds of visible time
    let phase = 0 // wing-beat phase
    let effort = 0 // 0 gliding … 1 flapping hard
    let scrollPush = 0 // extra effort while the reader is scrolling
    let lastY = window.scrollY
    let exit = 0
    let px = 0
    let py = 0
    let targetX = 0
    let targetY = 0

    const tick = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
      last = now
      clock += dt
      const ease = (tau: number) => 1 - Math.exp(-dt / tau)

      const y = window.scrollY
      scrollPush += (clamp01(Math.abs(y - lastY) / dt / 1400) - scrollPush) * ease(0.18)
      lastY = y
      exit += (clamp01(y / (el.offsetHeight * 1.25)) - exit) * ease(0.12)

      // Beats for a couple of seconds, then glides — like a large bird does.
      // Nothing moves until the outline has been drawn and filled (1.8s).
      const beating = clock > 1.8 && (clock - 1.8) % 6 < 2.6 ? 1 : 0
      effort += (Math.max(beating, scrollPush) - effort) * ease(0.28)
      phase += dt * Math.PI * 2 * (1.15 + scrollPush * 0.9)

      const awake = clamp01((clock - 1.8) / 0.8)
      const flap = effort * 56 * Math.sin(phase) + awake * 5 * Math.sin(clock * 1.3)
      const axis = `${BIRD_AXIS.x}, ${BIRD_AXIS.y}, 0`
      if (upper.current) upper.current.style.transform = `rotate3d(${axis}, ${(-flap).toFixed(2)}deg)`
      if (lower.current) lower.current.style.transform = `rotate3d(${axis}, ${flap.toFixed(2)}deg)`

      px += (targetX - px) * ease(0.25)
      py += (targetY - py) * ease(0.25)

      const w = el.offsetWidth
      // The body rises on the down-stroke and sinks on the recovery.
      const bob = -effort * w * 0.016 * Math.sin(phase - 1.1) + awake * w * 0.01 * Math.sin(clock * 0.9)
      if (bird.current) {
        const bx = exit * w * 0.55 + px * 16
        const by = -exit * w * 0.42 + py * 12 + bob
        bird.current.style.transform =
          `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0) ` +
          `rotate(${(-exit * 7 + awake * 1.2 * Math.sin(clock * 0.7)).toFixed(2)}deg) scale(${(1 + exit * 0.14).toFixed(3)})`
      }
      if (drum.current) {
        drum.current.style.transform = `translate3d(${(-px * 10).toFixed(2)}px, ${(-py * 8 + exit * w * 0.1).toFixed(2)}px, 0)`
      }

      frame = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX / window.innerWidth - 0.5
      targetY = e.clientY / window.innerHeight - 0.5
    }

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      last = 0
      lastY = window.scrollY
      frame = requestAnimationFrame(tick)
    })
    io.observe(el)
    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true })

    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
    }
  }, [])

  return (
    <div ref={root} className={className} aria-hidden="true">
      <TechLayer className="overflow-visible">
        <div ref={drum} className="absolute inset-0">
          <DrumFace />
        </div>

        <div ref={bird} className="absolute left-[13%] top-[13%] w-[70%]">
          <SpeedLines />
          <div className="relative" style={{ aspectRatio: `${BIRD_BOX.w} / ${BIRD_BOX.h}` }}>
            {/* 1 — the outline draws itself, then hands over to the fill */}
            <svg viewBox={VIEWBOX} className="lac-outline vs-anim absolute inset-0 h-full w-full overflow-visible" fill="none">
              <path
                d={LOGO_BIRD_PATH}
                pathLength={1}
                stroke={LOGO_RED}
                strokeWidth="2.5"
                strokeLinejoin="round"
                className="vs-draw vs-anim"
              />
            </svg>
            {/* 2 — the logo itself, split at the shoulders */}
            <div className="lac-fill vs-anim absolute inset-0">
              <BirdPart part="body" />
              <BirdPart part="upperWing" ref={upper} />
              <BirdPart part="lowerWing" ref={lower} />
            </div>
          </div>
        </div>
      </TechLayer>
    </div>
  )
}

function BirdPart({ part, ref }: { part: keyof typeof BIRD_PARTS; ref?: React.Ref<SVGSVGElement> }) {
  return (
    <svg ref={ref} viewBox={VIEWBOX} className="absolute inset-0 h-full w-full" style={partStyle(part)}>
      <path d={LOGO_BIRD_PATH} fill={LOGO_RED} fillRule="evenodd" />
    </svg>
  )
}

/** Three air streaks behind the tail, running along the body axis. */
function SpeedLines() {
  return (
    <div className="absolute left-[4%] top-[92%] w-[62%] origin-top-left" style={{ transform: "rotate(-34deg) translateX(-100%)" }}>
      {[
        { top: -26, width: "72%", delay: "2.2s" },
        { top: 0, width: "100%", delay: "2.7s" },
        { top: 24, width: "58%", delay: "3.4s" },
      ].map((l) => (
        <span
          key={l.top}
          className="lac-streak vs-anim absolute right-0 h-[2px] rounded-full"
          style={{ top: l.top, width: l.width, animationDelay: l.delay }}
        />
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------- the drum */

const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`
}

/** A closed zigzag between two radii — used for the star and the saw-tooth bands. */
const zigzag = (outer: number, inner: number, points: number) =>
  `M${Array.from({ length: points * 2 }, (_, i) => at(i % 2 ? inner : outer, (i * 180) / points - 90)).join("L")}Z`

/** The drums' "tangent circle" band: dotted circles joined by slanted lines. */
function CircleBand({ r, count, size }: { r: number; count: number; size: number }) {
  const step = 360 / count
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const [cx, cy] = at(r, i * step).split(" ")
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={size} />
            <circle cx={cx} cy={cy} r={size * 0.22} fill="currentColor" />
            <path d={`M${at(r + size, i * step + step * 0.12)}L${at(r - size, (i + 1) * step - step * 0.12)}`} />
          </g>
        )
      })}
    </>
  )
}

const FLOCK = 10

function DrumFace() {
  return (
    <>
      {/* Engraved bands — turn clockwise, very slowly */}
      <svg
        viewBox="-320 -320 640 640"
        className="lac-spin vs-anim absolute inset-0 h-full w-full text-gray-900/20"
        style={{ animationDuration: "220s" }}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        {[92, 97, 126, 131, 152, 228, 233, 253, 258, 288, 293, 314].map((r) => (
          <circle key={r} r={r} />
        ))}
        <CircleBand r={111.5} count={32} size={7} />
        <path d={zigzag(149, 134, 60)} />
        <path
          d={Array.from({ length: 150 }, (_, i) => `M${at(236, i * 2.4)}L${at(250, i * 2.4)}`).join("")}
        />
        <CircleBand r={273} count={66} size={7.5} />
        <path d={zigzag(311, 296, 110)} />
      </svg>

      {/* The flock — counter-clockwise, as on the bronze originals */}
      <svg
        viewBox="-320 -320 640 640"
        className="lac-spin vs-anim absolute inset-0 h-full w-full"
        style={{ animationDuration: "80s", animationDirection: "reverse" }}
        fill="none"
        stroke={LOGO_RED}
        strokeOpacity="0.6"
      >
        {Array.from({ length: FLOCK }, (_, i) => {
          const deg = (i * 360) / FLOCK
          /* heading = tangent (deg - 90); the logo bird already points -34° */
          return (
            <path
              key={i}
              d={LOGO_BIRD_PATH}
              strokeWidth="7"
              strokeLinejoin="round"
              transform={`translate(${at(190, deg)}) rotate(${deg - 56}) scale(0.168) translate(-830 -462)`}
            />
          )
        })}
      </svg>

      {/* 14-ray star at the centre — still, everything turns around it */}
      <svg viewBox="-320 -320 640 640" className="absolute inset-0 h-full w-full" fill="none">
        <path d={zigzag(86, 34, 14)} fill="rgb(219 0 4 / 0.07)" stroke={LOGO_RED} strokeOpacity="0.4" strokeLinejoin="round" />
      </svg>
    </>
  )
}
