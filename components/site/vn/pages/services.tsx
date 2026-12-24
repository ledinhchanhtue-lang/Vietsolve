"use client"

import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { projects } from "@/lib/content/projects"
import { cn } from "@/lib/utils"
import { AiNote } from "../../ai-note"
import { useCopy, type Service } from "../../copy"
import { ArrowButton, Rise, WordReveal, useCalm } from "../../fx"
import { problemParts, useWords } from "../../words"
import { Page, Poster, Sheet, SlideRow, Wall, fill, looks, poster } from "../poster"
import { useWall } from "../wall"

/* Six posters on one pile: each service gets a full sheet, its name as wide as the wall. */
export default function ServicesPage() {
  const c = useCopy()
  const w = useWords().services
  const t = useWall().services
  return (
    <Page>
      <Poster h1={t.h1} top={t.top} big={t.big} />

      <section data-tone="red" className="relative bg-[var(--red)] text-white">
        <div className="v-edge relative z-20 grid gap-12 pb-32 pt-16 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-20 lg:pb-40 lg:pt-28">
          <WordReveal
            className="text-[clamp(2.6rem,6.4vw,6.6rem)] font-extrabold leading-[1.08] [font-family:var(--display)]"
            text={t.say}
          />
          <nav aria-label={w.parts}>
            <ul className="border-b-2 border-white">
              {c.services.map((s) => (
                <li key={s.id} className="border-t-2 border-white">
                  <a
                    href={`#${s.id}`}
                    className="group flex min-h-[52px] items-center justify-between gap-4 py-1.5 text-lg font-semibold"
                  >
                    {s.name}
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 shrink-0 bg-white transition-transform duration-300 group-hover:scale-[2] group-focus-visible:scale-[2]"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div>
        {c.services.map((s, i) => (
          <ServiceSheet key={s.id} s={s} i={i} last={i === c.services.length - 1} />
        ))}
      </div>

      <Problems />

      <section data-tone="dark" className="relative z-20 bg-[var(--ink)] pt-20 text-white lg:pt-28">
        <Wall lines={t.steps} accent={false} className="v-edge pb-12 lg:pb-16" />
        {/* The last row runs straight into the red footer: no line, no empty band. */}
        <ol>
          {c.steps.map((x, i) => (
            <SlideRow
              key={x.name}
              flip={i % 2 === 1}
              tone="dark"
              name={
                <>
                  <span className="text-[#ff3b33]">{i + 1}.</span> {x.name}
                </>
              }
            >
              {x.line}
            </SlideRow>
          ))}
        </ol>
      </section>
    </Page>
  )
}

function ServiceSheet({ s, i, last }: { s: Service; i: number; last: boolean }) {
  const w = useWords().services
  const d = w.details[s.id]
  const calm = useCalm()
  const pic = useRef<HTMLDivElement>(null)
  const drift = useTransform(
    useScroll({ target: pic, offset: ["start end", "end start"] }).scrollYProgress,
    [0, 1],
    ["-12%", "0%"],
  )
  const look = looks[i % 3]
  const line = look.tone === "light" ? "border-black/20" : "border-white/35"
  const done = projects.filter((p) => p.services.includes(s.id))
  return (
    <Sheet id={s.id} look={look} last={last} className="flex flex-col">
      <h3
        className="v-edge pt-24 text-[clamp(3.2rem,15.5vw,6rem)] lg:whitespace-nowrap lg:pt-[92px] lg:text-[length:var(--fit)]"
        style={{ ...poster, lineHeight: 1.14, "--fit": fill(s.name, 25) } as React.CSSProperties}
      >
        {s.name}
      </h3>
      <div className="mt-6 grid flex-1 gap-x-12 gap-y-9 lg:mt-5 lg:grid-cols-[4fr_4fr_5fr] xl:gap-x-16">
        {/* The photo runs off the left and bottom edge of the sheet. */}
        <div ref={pic} className="relative max-lg:order-3 max-lg:h-[62vw] lg:min-h-[340px]">
          <div className="absolute inset-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              src={s.pagePhoto.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-[114%] w-full object-cover"
              style={{ objectPosition: s.pagePhoto.at, y: calm ? 0 : drift }}
            />
            <AiNote src={s.pagePhoto.src} className="bottom-auto top-3" />
          </div>
        </div>
        <div className="flex flex-col gap-6 max-lg:px-[var(--edge)] lg:justify-between lg:pb-10">
          <div>
            <p className="text-xl font-semibold leading-snug">{s.line}</p>
            <p className="mt-4 text-base leading-relaxed">
              <strong className="font-semibold">{w.when}:</strong> {d.when}
            </p>
          </div>
          <div>
            {done.length > 0 && (
              <p className="mb-4 flex flex-wrap items-center gap-x-4 text-base">
                {w.related}:
                {done.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/case-studies#${p.slug}`}
                    className="inline-flex min-h-[44px] items-center font-semibold underline decoration-2 underline-offset-[6px]"
                  >
                    {p.name}
                  </Link>
                ))}
              </p>
            )}
            <ArrowButton href={`/contact?service=${s.id}`} look={look.tone === "light" ? "red" : "white"}>
              {w.talk}
            </ArrowButton>
          </div>
        </div>
        <dl className="max-lg:px-[var(--edge)] lg:self-end lg:pb-10 lg:pr-[var(--edge)]">
          {s.list.map((name, k) => (
            <div key={name} className={cn("border-t py-2.5", line)}>
              <dt className="text-[17px] font-semibold leading-snug">{name}</dt>
              <dd className="mt-0.5 text-[15px] leading-snug">{d.items[k]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Sheet>
  )
}

/** Five problems as wide rows. The open one turns red and says who joins in. */
function Problems() {
  const c = useCopy()
  const w = useWords().services
  const t = useWall().services
  const [at, setAt] = useState(0)
  return (
    <section data-tone="light" className="relative z-20 bg-white pt-24 text-[var(--ink)] lg:pt-36">
      <div className="v-edge">
        <Wall lines={t.pick} />
        <Rise>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[var(--graphite)]">{w.mixLead}</p>
        </Rise>
      </div>
      <ul className="mt-12 lg:mt-16">
        {w.problems.map((p, i) => {
          const on = i === at
          return (
            <li
              key={p.name}
              className={cn(
                "border-t-2 border-[var(--ink)] transition-colors duration-500",
                on ? "bg-[var(--red)] text-white" : "bg-white text-[var(--ink)]",
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`problem-${i}`}
                  onClick={() => setAt(on ? -1 : i)}
                  className={cn(
                    "v-edge block w-full py-4 text-left text-[clamp(2.7rem,8.4vw,8.6rem)] transition-[padding,color] duration-500 lg:py-3",
                    !on && "hover:pl-[calc(var(--edge)*2)] hover:text-[var(--red)]",
                  )}
                  style={{ ...poster, lineHeight: 1.16 }}
                >
                  {p.name}
                </button>
              </h3>
              <div id={`problem-${i}`} className="v-fold" data-open={on}>
                <div>
                  <div className="v-edge grid gap-8 pb-10 pt-2 lg:grid-cols-[5fr_4fr_auto] lg:items-end lg:gap-16 lg:pb-12">
                    <p className="max-w-[32rem] text-xl font-semibold leading-snug">{p.result}</p>
                    <div>
                      <p className="text-base">{t.joins}</p>
                      <ul className="mt-2 text-lg font-semibold leading-relaxed">
                        {problemParts[i].groups.map((g) => (
                          <li key={g}>{c.serviceById(g).name}</li>
                        ))}
                      </ul>
                    </div>
                    <ArrowButton href={`/contact?service=${problemParts[i].service}`} look="white">
                      {w.mixTalk}
                    </ArrowButton>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
