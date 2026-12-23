"use client"

import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { projects } from "@/lib/content/projects"
import { cn } from "@/lib/utils"
import type { AnchorName } from "../bird/build"
import type { Cue, StageFrame } from "../bird/stage"
import { useCopy, type Service } from "../copy"
import { ArrowButton, DrawLine, Rise, SlideLines } from "../fx"
import { Blueprint, Follow, HERO, Page, PageBird, Photo, Title, com, still } from "./kit"
import { problemParts, useWords } from "./words"

/* The opening is a parts diagram: the bird hangs in the air taken apart, every assembly is
   labelled with the service it stands for, and the label leads there. It closes up and leaves
   as soon as the reader scrolls. */
const cues: Cue[] = [
  {
    el: "#top",
    at: 0,
    shot: { ...still, x: 0.34, y: 0.04, size: 1.06, rx: 0.16, ry: 0.92, rz: 0.12, flap: 0.5, explode: 0.62, beat: 0.35 },
    mobile: { x: 0.05, y: 0.42, size: 0.46 },
  },
  {
    el: "#top",
    at: 0.42,
    shot: { ...still, x: 0.4, y: 0.4, size: 1.06, rx: -0.1, ry: 0.95, rz: 0.2, flap: 0.6 },
    mobile: { x: 0.1, y: 0.7, size: 0.5 },
  },
  { el: "#top", at: 0.95, shot: { ...still, x: 0.75, y: 2.6, size: 1.1, rx: -0.4, ry: 1.1, rz: 0.3, flap: 0.8 } },
]

/** Where each label sits in the opening, in % of the screen. */
const labels: { id: string; anchor: AnchorName; left: string; top: string }[] = [
  { id: "marketing-growth", anchor: "wing", left: "43%", top: "17%" },
  { id: "data-seo-analytics", anchor: "wrist", left: "66%", top: "13%" },
  { id: "branding-strategy", anchor: "eye", left: "83%", top: "24%" },
  { id: "ai-automation", anchor: "core", left: "82%", top: "62%" },
  { id: "website-digital", anchor: "chest", left: "70%", top: "80%" },
  { id: "media-creative", anchor: "tail", left: "49%", top: "74%" },
]

/** A delivered project that used this service, by the project's own capability field. */
const capabilityOf: Record<string, string> = {
  "branding-strategy": "brand-growth",
  "marketing-growth": "brand-growth",
  "website-digital": "digital-products",
}

export default function ServicesPage() {
  const c = useCopy()
  const w = useWords().services
  const lines = useRef<Record<string, SVGPathElement | null>>({})
  const dots = useRef<Record<string, SVGCircleElement | null>>({})
  const tags = useRef<Record<string, HTMLAnchorElement | null>>({})
  const top = useRef<HTMLElement>(null)
  /** The bird is on screen: labels follow once it has assembled. */
  const [here, setHere] = useState(false)

  /** Leader lines from the live 3D parts to their labels. */
  const onFrame = ({ project }: StageFrame) => {
    const box = top.current?.getBoundingClientRect()
    if (!box || box.bottom < 0 || innerWidth < 1024) return
    const spots = labels.map((l) => ({ l, a: project(l.anchor), r: tags.current[l.id]!.getBoundingClientRect() }))
    for (const { l, a, r } of spots) {
      const x = Math.max(r.left, Math.min(r.right, a.x))
      const y = a.y < r.top ? r.top : a.y > r.bottom ? r.bottom : r.top + r.height / 2
      const [ax, ay] = [a.x, a.y - box.top]
      lines.current[l.id]?.setAttribute("d", `M${ax} ${ay}L${x} ${y - box.top}`)
      dots.current[l.id]?.setAttribute("cx", String(ax))
      dots.current[l.id]?.setAttribute("cy", String(ay))
    }
  }

  return (
    <Page>
      <PageBird cues={cues} onFrame={onFrame} onReady={() => setHere(true)} />

      {/* ── Parts diagram ── */}
      <section
        ref={top}
        id="top"
        data-tone={HERO.tone}
        className={cn("relative min-h-[600px] overflow-hidden lg:h-screen", HERO.className)}
      >
        <Blueprint x={270} y={-20} />
        <div className="m-wrap relative z-20 flex min-h-[600px] flex-col justify-end pb-14 pt-[46vh] lg:h-full lg:pb-14 lg:pt-24">
          <Title lines={w.title} className="whitespace-nowrap" />
          <Follow className="mt-7 max-w-[30rem]">
            <p className={cn("text-lg leading-relaxed", com && "text-[var(--graphite)]")}>{w.lead}</p>
          </Follow>
        </div>
        <nav aria-label={w.parts} data-here={here} className="s-map hidden lg:block">
          <svg aria-hidden="true" className="s-wires pointer-events-none absolute inset-0 z-20 h-full w-full" fill="none">
            {labels.map((l) => (
              <g key={l.id} stroke={com ? "#db0004" : "#fff"}>
                <path
                  ref={(e) => {
                    lines.current[l.id] = e
                  }}
                  strokeWidth={1.5}
                />
                <circle
                  ref={(e) => {
                    dots.current[l.id] = e
                  }}
                  r={4}
                  fill={com ? "#db0004" : "#fff"}
                />
              </g>
            ))}
          </svg>
          {labels.map((l, i) => (
            <Link
              key={l.id}
              ref={(e) => {
                tags.current[l.id] = e
              }}
              href={`#${l.id}`}
              className={cn(
                "s-tag absolute z-20 flex min-h-[44px] items-center whitespace-nowrap bg-white px-4 text-[15px] font-semibold text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white",
                com && "rounded-full",
              )}
              style={{ left: l.left, top: l.top, transitionDelay: here ? `${1.5 + i * 0.09}s` : undefined }}
            >
              {c.serviceById(l.id).name}
            </Link>
          ))}
        </nav>
      </section>

      <Catalogue />
      <Mix />

      {/* ── Process ── */}
      <section
        data-tone="dark"
        className={cn("relative z-20 bg-[var(--ink)] py-24 text-white lg:py-36", com && "-mb-9 rounded-[36px]")}
      >
        <div className="m-wrap">
          <SlideLines className="site-display s-h2" lines={c.com.process} />
          <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0 lg:mt-20">
            {c.steps.map((x, i) => (
              <li key={x.name}>
                <DrawLine color="#ff3b33" delay={i * 0.3} />
                <Rise delay={i * 0.18} className="pr-10 pt-8">
                  <p className="text-base text-white/70">
                    {c.step} {i + 1}
                  </p>
                  <h3 className="site-display s-h3 mt-2">{x.name}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white/80">{x.line}</p>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {com && <div className="h-9 bg-white" data-tone="light" />}
    </Page>
  )
}

/** Six services, one after another. On desktop one pinned frame swaps its photo as the text goes by. */
function Catalogue() {
  const c = useCopy()
  const [now, setNow] = useState(0)
  const rows = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    let id = 0
    const read = () => {
      id = 0
      const line = innerHeight * 0.5
      let found = 0
      rows.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < line) found = i
      })
      setNow(found)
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

  return (
    <section
      data-tone="light"
      className={cn("relative z-20 bg-white text-[var(--ink)]", com && "rounded-t-[36px]")}
    >
      <h2 className="sr-only">{c.servicesTitle}</h2>
      <div className="m-wrap grid gap-x-16 py-16 lg:grid-cols-[5fr_6fr] lg:py-0 xl:gap-x-24">
        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-screen items-center py-24">
            <div className="s-r relative h-full max-h-[720px] w-full overflow-hidden bg-black/5">
              {c.services.map((s, i) => (
                <motion.div
                  key={s.id}
                  aria-hidden="true"
                  className="absolute inset-0"
                  initial={false}
                  animate={{ clipPath: i <= now ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
                  transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <motion.img
                    src={s.photo.src}
                    alt=""
                    decoding="async"
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: s.photo.at }}
                    initial={false}
                    animate={{ scale: i === now ? 1 : 1.12 }}
                    transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <div>
          {c.services.map((s, i) => (
            <Chapter
              key={s.id}
              s={s}
              hold={(e) => {
                rows.current[i] = e
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function Chapter({ s, hold }: { s: Service; hold: (e: HTMLElement | null) => void }) {
  const c = useCopy()
  const w = useWords().services
  const d = w.details[s.id]
  const done = projects.find((p) => p.capability === capabilityOf[s.id])
  return (
    <article
      id={s.id}
      ref={hold}
      className="flex scroll-mt-0 flex-col justify-center border-b border-black/10 py-14 last:border-0 lg:min-h-screen lg:py-24"
    >
      <Photo src={s.photo.src} alt="" at={s.photo.at} className="mb-8 aspect-[4/3] lg:hidden" />
      {com && <p className="text-base font-semibold text-[var(--red)]">{c.com.parts[s.id]}</p>}
      <h3 className={cn("site-display s-h2", com && "mt-2")}>{s.name}</h3>
      <p className="mt-5 max-w-[34rem] text-xl leading-relaxed">{s.line}</p>
      <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-[var(--graphite)]">
        <strong className="font-semibold text-[var(--ink)]">{w.when}:</strong> {d.when}
      </p>
      <dl className="mt-8">
        {s.list.map((name, i) => (
          <div key={name}>
            <DrawLine color="rgba(21,22,26,.16)" delay={i * 0.06} />
            <div className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <dt className="text-[17px] font-semibold">{name}</dt>
              <dd className="text-base leading-relaxed text-[var(--graphite)]">{d.items[i]}</dd>
            </div>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <ArrowButton href={`/contact?service=${s.id}`} look="red">
          {w.talk}
        </ArrowButton>
        {done && (
          <p className="text-base text-[var(--graphite)]">
            {w.related}:{" "}
            <Link
              href={`/case-studies#${done.slug}`}
              className="inline-flex min-h-[44px] items-center font-semibold text-[var(--ink)] underline decoration-[var(--red)] decoration-2 underline-offset-[6px]"
            >
              {done.name}
            </Link>
          </p>
        )}
      </div>
    </article>
  )
}

/** Pick a problem, see which services join. */
function Mix() {
  const c = useCopy()
  const w = useWords().services
  const [at, setAt] = useState(0)
  const { groups, service } = problemParts[at]
  return (
    <section
      data-tone="light"
      className="relative z-20 bg-[#f4f5f6] py-24 text-[var(--ink)] lg:py-36"
    >
      <div className="m-wrap">
        <SlideLines className="site-display s-h2" lines={w.mixTitle} />
        <Rise>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[var(--graphite)]">{w.mixLead}</p>
        </Rise>
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[6fr_5fr] lg:gap-20">
          <ul>
            {w.problems.map((p, i) => (
              <li key={p.name} className="border-t border-black/15 last:border-b">
                <button
                  type="button"
                  aria-pressed={i === at}
                  onClick={() => setAt(i)}
                  className={cn(
                    "site-display s-pick flex w-full items-center py-5 text-left transition-colors duration-300",
                    i === at ? "text-[var(--red)]" : "text-[var(--ink)] hover:text-[var(--red)]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="h-[3px] shrink-0 bg-[var(--red)] transition-[width,margin] duration-500"
                    style={{ width: i === at ? 36 : 0, marginRight: i === at ? 16 : 0 }}
                  />
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="s-r self-start bg-white p-6 lg:p-9" aria-live="polite">
            <ul>
              {c.services.map((s) => {
                const on = groups.includes(s.id)
                return (
                  <li key={s.id} className="flex min-h-[46px] items-center gap-4 text-[17px] font-semibold">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-3 w-3 shrink-0 transition-all duration-500",
                        com && "rounded-full",
                        on ? "scale-100 bg-[var(--red)]" : "scale-50 bg-black/20",
                      )}
                    />
                    <span className={cn("transition-colors duration-500", !on && "font-medium text-[#6d727a]")}>
                      {s.name}
                    </span>
                  </li>
                )
              })}
            </ul>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={at}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-6 min-h-[3.5rem] text-lg leading-relaxed"
              >
                {w.problems[at].result}
              </motion.p>
            </AnimatePresence>
            <div className="mt-6">
              <ArrowButton href={`/contact?service=${service}`} look="ink">
                {w.mixTalk}
              </ArrowButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
