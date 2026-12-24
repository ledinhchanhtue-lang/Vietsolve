"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { useRef, type CSSProperties } from "react"
import { projects, type Project, type Screen } from "@/lib/content/projects"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import type { Shot } from "../../bird/stage"
import { Clip } from "../../clip"
import { useCopy } from "../../copy"
import { ArrowButton, PartnerMarquee, Rise, useCalm } from "../../fx"
import { siteLabel, useWords } from "../../words"
import { Page, Poster, Sheet, Wall, fill, looks, poster } from "../poster"
import { useWall } from "../wall"

const pose: Partial<Shot> = { rx: -0.56, ry: 0.72, rz: 0.08, flap: 0.24 }

/* One sheet per client: the name as wide as the wall, and what we built standing in front of it. */
export default function WorkPage() {
  const c = useCopy()
  const w = useWords().work
  const t = useWall().work
  return (
    <Page>
      <Poster h1={t.h1} top={t.top} big={t.big} pose={pose} />

      <section data-tone="red" className="relative bg-[var(--red)] text-white">
        <div className="v-edge relative z-20 pb-28 pt-12 lg:pb-36 lg:pt-20">
          <Rise>
            <p className="max-w-[36rem] text-lg leading-relaxed">{w.lead}</p>
          </Rise>
          <nav aria-label={t.index} className="mt-10 lg:mt-14">
            <ul className="border-b-2 border-white">
              {projects.map((p) => (
                <li key={p.slug} className="border-t-2 border-white">
                  <a href={`#${p.slug}`} className="group grid items-center gap-x-8 overflow-hidden py-2 sm:grid-cols-[auto_1fr]">
                    <span
                      className="text-[clamp(2.7rem,8vw,8rem)] transition-transform duration-500 ease-out group-hover:translate-x-6 group-focus-visible:translate-x-6"
                      style={{ ...poster, lineHeight: 1.18 }}
                    >
                      {p.name}
                    </span>
                    <span className="pb-3 text-base font-semibold sm:pb-0 sm:text-right sm:text-lg">{p.industry[c.lang]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div>
        {projects.map((p, i) => (
          <Client key={p.slug} p={p} i={i} last={i === projects.length - 1} />
        ))}
      </div>

      <section data-tone="light" className="relative z-20 bg-white py-24 lg:py-36">
        <h2 className="v-edge mb-12 text-[clamp(3.2rem,9vw,9rem)]" style={poster}>
          {c.vn.partners[0]} <span className="text-[var(--red)]">{c.vn.partners[1]}</span>
        </h2>
        <PartnerMarquee plate="border-2 border-[#15161a] bg-white" />
      </section>
    </Page>
  )
}

function Client({ p, i, last }: { p: Project; i: number; last: boolean }) {
  const { lang } = useLanguage()
  const w = useWords().work
  const look = looks[i % 3]
  const light = look.tone === "light"
  const url = p.site.url
  return (
    <Sheet id={p.slug} look={look} last={last} className="pb-16 lg:pb-20">
      <h2
        className="v-edge whitespace-nowrap pt-20 lg:pt-[76px]"
        style={{ ...poster, lineHeight: 1.18, fontSize: fill(p.name, 46) }}
      >
        {p.name}
      </h2>
      {/* The window stands on the foot of the letters. */}
      <div className="v-edge relative grid gap-8 lg:-mt-[3.4vw] lg:grid-cols-[4fr_8fr] lg:gap-12">
        <div className="flex flex-col gap-6 max-lg:order-2 lg:justify-end lg:pt-24">
          <div>
            <p className="text-base font-semibold">
              {p.industry[lang]}, {p.year}
            </p>
            <p className="mt-3 text-xl leading-snug">{p.summary[lang]}</p>
          </div>
          <div>
            <h3 className="sr-only">{w.scope}</h3>
            <ul className={cn("border-b", light ? "border-black/25" : "border-white/40")}>
              {p.deliverables[lang].map((d) => (
                <li key={d} className={cn("border-t py-2.5 text-[17px] font-semibold leading-snug", light ? "border-black/25" : "border-white/40")}>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          {p.metrics.length > 0 && (
            <dl className="flex flex-wrap gap-x-10 gap-y-4">
              {p.metrics.map((m) => (
                <div key={m.value}>
                  <dt className="text-base">{m.label[lang]}</dt>
                  <dd className="text-4xl" style={poster}>
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <ArrowButton href={`/contact?service=${p.services[0]}`} look={light ? "red" : "white"}>
              {w.similar}
            </ArrowButton>
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold underline decoration-2 underline-offset-[6px]"
              >
                {siteLabel(url) ?? w.open}
                <ArrowUpRight aria-hidden="true" size={18} />
                <span className="sr-only">({w.newTab})</span>
              </a>
            )}
          </div>
        </div>
        <Window p={p} />
      </div>

      <ul className="v-edge mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-x-8">
        {p.screens.map((s, k) => (
          <li key={s.src} className={p.screens.length < 6 ? "lg:col-span-4" : k < 2 ? "lg:col-span-6" : "lg:col-span-3"}>
            <Plate s={s} light={light} />
          </li>
        ))}
      </ul>
    </Sheet>
  )
}

/** The metal rim of the laptop and the phone: keeps their dark bodies visible on the charcoal and red sheets. */
const rim = "ring-1 ring-[#9a9da5]"

/** The website itself on a laptop, with a phone standing in front (owner's choice, 24/12/2026). A tall page moves through it with the scroll. */
function Window({ p }: { p: Project }) {
  const w = useWords().work
  const { site } = p
  const calm = useCalm()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 10%"] })
  const frame = 0.54 // height of the window, in widths
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${-Math.max(0, 1 - (frame * site.w) / site.h) * 100}%`])
  const lift = useTransform(scrollYProgress, [0, 1], [46, -46])
  return (
    <div ref={ref} className="relative max-lg:order-1">
      <div
        className={cn(
          "rounded-t-[clamp(9px,1.4vw,20px)] bg-[#15161a] p-[clamp(4px,.8vw,11px)] pb-[clamp(5px,1vw,14px)]",
          rim,
        )}
      >
        <div className="overflow-hidden rounded-[clamp(4px,.6vw,9px)] bg-[#e9ebee]" style={{ aspectRatio: `1 / ${frame}` }}>
          {site.clip ? (
            <Clip src={site.clip} still={site.page} label={`${w.website} ${p.name}`} />
          ) : (
            <motion.img
              src={site.page}
              alt={`${w.website} ${p.name}`}
              width={site.w}
              height={site.h}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
              style={{ y: calm ? 0 : y }}
            />
          )}
        </div>
      </div>
      {/* The foot of the laptop, a little wider than its screen. */}
      <div
        aria-hidden="true"
        className="relative mx-[-2.4%] h-[clamp(6px,1.05vw,15px)] rounded-b-[clamp(6px,1.1vw,16px)] rounded-t-[2px] bg-[linear-gradient(#d9dbe0,#a6a9b0_55%,#7f828a)]"
      >
        <span className="absolute inset-x-[43%] top-0 h-[42%] rounded-b-[8px] bg-[#8d9097]" />
      </div>
      <motion.div
        className={cn("absolute -bottom-5 right-3 w-[22%] max-w-[210px] bg-[#15161a] p-[3px] lg:-bottom-8 lg:right-8 lg:p-[6px]", rim)}
        style={{ y: calm ? 0 : lift, borderRadius: "14% / 6.6%" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={site.phone}
          alt={`${w.website} ${p.name}, ${w.onPhone}`}
          width={560}
          height={1212}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
          style={{ borderRadius: "11.5% / 5.3%" }}
        />
      </motion.div>
    </div>
  )
}

/** One function of the product. Vertical pictures stand on a plain ground. */
function Plate({ s, light }: { s: Screen; light: boolean }) {
  const { lang } = useLanguage()
  const pic = s.clip ? (
    <Clip src={s.clip} still={s.src} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={s.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
  )
  return (
    <figure>
      <div
        className={cn(
          "aspect-[8/5] overflow-hidden rounded-[clamp(10px,1.05vw,14px)] ring-1 ring-[rgba(128,130,138,.45)]",
          s.phone && "flex items-end justify-center",
        )}
        style={s.phone ? { background: light ? "#e9ebee" : "rgba(255,255,255,.16)" } : undefined}
      >
        {s.phone ? (
          <div className={cn("h-[92%] rounded-t-[20px] bg-[#15161a] p-[5px] pb-0", rim)} style={{ aspectRatio: "9 / 14.4" } as CSSProperties}>
            <div className="h-full overflow-hidden rounded-t-[15px]">{pic}</div>
          </div>
        ) : (
          pic
        )}
      </div>
      <figcaption>
        <h3 className="mt-4 text-[clamp(1.7rem,2.4vw,2.3rem)]" style={{ ...poster, lineHeight: 1.18 }}>
          {s.name[lang]}
        </h3>
        <p className="mt-1.5 max-w-[34rem] text-base leading-relaxed">{s.line[lang]}</p>
      </figcaption>
    </figure>
  )
}
