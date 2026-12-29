"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { hasInsights } from "@/lib/content/insights"
import { useLanguage } from "@/lib/i18n"
import { readVerified, siteConfig } from "@/lib/site-config"
import { SITE } from "@/lib/site-variant"
import { cn } from "@/lib/utils"
import { useCopy } from "./copy"
import { ArrowButton } from "./fx"
import { Logo } from "./logo"

type Tone = "light" | "dark" | "red"
/** Colour of the header and footer on the inner pages. */
const PAGE_TONE: Tone = SITE === "vn" ? "red" : "light"
const PAINT = {
  light: { background: "#ffffff", color: "#15161a" },
  dark: { background: "#15161a", color: "#ffffff" },
  red: { background: "#db0004", color: "#ffffff" },
}

function usePages() {
  const { t } = useLanguage()
  const pathname = usePathname()
  return [
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/case-studies", label: t.nav.caseStudies },
    // Blog stays out of the menu until there is a real article.
    ...(hasInsights ? [{ href: "/blog", label: t.nav.blog }] : []),
    { href: "/contact", label: t.nav.contact },
  ].map((p) => ({ ...p, here: pathname.startsWith(p.href) }))
}

/** On the homepage the header takes its colour from the section under it. */
function useTone(overlay: boolean) {
  const [tone, setTone] = useState<Tone>(PAGE_TONE)
  useEffect(() => {
    if (!overlay) return
    let id = 0
    const read = () => {
      id = 0
      let found: Tone = PAGE_TONE
      document.querySelectorAll<HTMLElement>("[data-tone]").forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= 44 && r.bottom > 44) found = el.dataset.tone as Tone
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
  }, [overlay])
  return tone
}

/** True once the page has moved: from then on text runs under the bar. */
function usePast(on: boolean) {
  const [past, setPast] = useState(false)
  useEffect(() => {
    if (!on) return
    const read = () => setPast(scrollY > 40)
    read()
    addEventListener("scroll", read, { passive: true })
    return () => removeEventListener("scroll", read)
  }, [on])
  return past
}

/** Steps aside while reading down, returns on the first scroll up. */
function useTucked() {
  const [tucked, setTucked] = useState(false)
  useEffect(() => {
    let last = scrollY
    const on = () => {
      if (Math.abs(scrollY - last) < 8) return
      setTucked(scrollY > last && scrollY > 400)
      last = scrollY
    }
    addEventListener("scroll", on, { passive: true })
    return () => removeEventListener("scroll", on)
  }, [])
  return tucked
}

/** `inner` = a page with long text: the strip behind the bar also shows on .com, as soon as the page moves. */
export function SiteHeader({ overlay = false, inner = false }: { overlay?: boolean; inner?: boolean }) {
  const c = useCopy()
  const pages = usePages()
  const tone = useTone(overlay)
  const tucked = useTucked()
  const [open, setOpen] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)
  const light = tone === "light"
  const past = usePast(inner && SITE === "com")

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-[#15161a] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        {c.toMain}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,color] duration-500 ease-out has-[:focus-visible]:translate-y-0 motion-reduce:transition-none",
          !overlay && light && "border-b border-black/10",
          tucked && !open && "-translate-y-full",
        )}
        style={overlay ? { color: PAINT[tone].color } : PAINT[tone]}
      >
        {/* .vn: the page's own colour, solid behind the text and gone by the bottom edge, so
            the headline and the bird slide under the bar instead of running through it. */}
        {overlay && (SITE === "vn" || past) && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 transition-colors duration-500 [mask-image:linear-gradient(#000_80%,transparent)] motion-reduce:transition-none"
            style={{ background: SITE === "com" && light ? "var(--paper)" : PAINT[tone].background }}
          />
        )}
        {/* Equal side columns keep the menu in the middle of the page, in line with the bird. */}
        <div className="m-wrap flex h-[76px] items-center justify-between gap-2 sm:gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label={c.home} className="flex min-h-[44px] min-w-0 items-center justify-self-start">
            {/* The beak rises above the letters: lifted so the letters sit level with the menu. */}
            <Logo mono={!light} className="h-5 max-w-full -translate-y-[3px] sm:h-7 sm:-translate-y-[5px]" />
          </Link>
          <nav
            aria-label={c.pages}
            className={cn(
              "hidden items-center lg:flex",
              // .com: a solid white pill, so a wing can pass behind it.
              overlay && SITE === "com" && "rounded-full bg-white px-2 text-[#15161a]",
              SITE === "vn" && "gap-2",
            )}
          >
            {pages.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                aria-current={p.here ? "page" : undefined}
                className={cn(
                  "group relative flex min-h-[44px] items-center px-4 text-[15px]",
                  // .vn: bare words, no lines. The current page is the bold one.
                  SITE === "vn" && "transition-opacity duration-300 hover:opacity-70",
                  SITE === "vn" && p.here ? "font-bold" : "font-medium",
                )}
              >
                {p.label}
                {SITE === "com" && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-4 bottom-1.5 h-0.5 origin-left bg-[var(--red)] transition-transform duration-300",
                      p.here ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                )}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-4 lg:justify-self-end">
            <LanguageSwitch className="hidden lg:flex" />
            <ArrowButton href="/contact" look={light ? "red" : "white"} small>
              {c.cta.primary}
            </ArrowButton>
            <button
              ref={opener}
              type="button"
              aria-label={c.openMenu}
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="-mr-2.5 grid h-11 w-11 place-items-center lg:hidden"
            >
              <span aria-hidden="true" className="grid gap-[7px]">
                <span className="block h-0.5 w-6 bg-current" />
                <span className="block h-0.5 w-6 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <MobileMenu
            onClose={() => {
              setOpen(false)
              opener.current?.focus()
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}

/** Full-screen menu for phones and tablets. */
function MobileMenu({ onClose }: { onClose: () => void }) {
  const c = useCopy()
  const pages = usePages()
  const email = readVerified(siteConfig.contact.email)
  const box = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = "hidden"
    box.current?.querySelector<HTMLElement>("button")?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close.current()
      if (e.key !== "Tab" || !box.current) return
      const all = box.current.querySelectorAll<HTMLElement>("a,button")
      const [first, last] = [all[0], all[all.length - 1]]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    // The menu exists only below lg.
    const wide = matchMedia("(min-width: 1024px)")
    const onWide = () => wide.matches && close.current()
    addEventListener("keydown", onKey)
    wide.addEventListener("change", onWide)
    return () => {
      root.style.overflow = before
      removeEventListener("keydown", onKey)
      wide.removeEventListener("change", onWide)
    }
  }, [])

  return (
    <motion.div
      ref={box}
      role="dialog"
      aria-modal="true"
      aria-label={c.pages}
      data-lenis-prevent
      className="fixed inset-0 z-[90] flex flex-col overflow-y-auto"
      style={PAINT[PAGE_TONE]}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="m-wrap flex h-[76px] shrink-0 items-center justify-between">
        <Logo mono={PAGE_TONE !== "light"} className="h-7 -translate-y-[5px]" />
        <button
          type="button"
          aria-label={c.closeMenu}
          onClick={onClose}
          className="grid h-11 w-11 place-items-center"
        >
          <span aria-hidden="true" className="relative block h-6 w-6">
            <span className="absolute left-0 top-1/2 h-0.5 w-6 rotate-45 bg-current" />
            <span className="absolute left-0 top-1/2 h-0.5 w-6 -rotate-45 bg-current" />
          </span>
        </button>
      </div>
      <nav aria-label={c.pages} className="m-wrap flex flex-1 flex-col justify-center py-8">
        {pages.map((p, i) => (
          <span key={p.href} className="block overflow-hidden border-b border-current/20">
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Link
                href={p.href}
                onClick={onClose}
                aria-current={p.here ? "page" : undefined}
                className="site-display block py-3 text-[clamp(2.4rem,12vw,4.5rem)] leading-[1.2]"
              >
                {p.label}
              </Link>
            </motion.span>
          </span>
        ))}
      </nav>
      <div className="m-wrap flex shrink-0 items-center justify-between gap-4 pb-8">
        {email && (
          <a href={`mailto:${email}`} className="inline-flex min-h-[44px] items-center font-semibold">
            {email}
          </a>
        )}
        <LanguageSwitch />
      </div>
    </motion.div>
  )
}

/** VI / EN capsule with a sliding thumb, in the colours of whatever it sits on. */
function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage()
  return (
    <div
      role="group"
      aria-label="Ngôn ngữ / Language"
      className={cn(
        "relative flex items-center rounded-full border border-current/30 p-0.5 text-[13px] font-semibold",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute bottom-0.5 left-0.5 top-0.5 w-10 rounded-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none",
          lang === "en" && "translate-x-full",
        )}
      />
      {(["vi", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          aria-label={code === "vi" ? "Tiếng Việt" : "English"}
          className="relative grid min-h-10 w-10 place-items-center rounded-full"
        >
          {/* White + difference = always the opposite of the thumb below it. */}
          <span className={cn(lang === code && "text-white mix-blend-difference")}>{code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )
}

/**
 * The logo at the end of the page runs out from left to right. On .vn it waits until it has fully
 * risen, so the reader sees all of it, and it runs again on every return to the end of the page.
 */
function ClosingLogo({ mono }: { mono: boolean }) {
  // The wrapper is what gets observed: a fully clipped element never counts as in view.
  const host = useRef<HTMLDivElement>(null)
  // The logo rests about 90px above the end of the page: the margin has to stay below that.
  const risen = useInView(
    host,
    SITE === "vn" ? { amount: 0.9, margin: "0px 0px -64px 0px" } : { amount: 0.3, once: true },
  )
  const near = useInView(host)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (risen) setOn(true)
    // Rewound only out of sight.
    else if (!near) setOn(false)
  }, [risen, near])
  return (
    <div ref={host} className="max-w-[620px] md:col-span-2 lg:col-span-1">
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: on ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
        transition={on ? { duration: 1.3, ease: [0.76, 0, 0.24, 1] } : { duration: 0 }}
      >
        <Logo mono={mono} className="w-full" />
      </motion.div>
    </div>
  )
}

/**
 * Closing strip of every page. The invitation to get in touch is made once, here;
 * the homepages have their own contact scene, so they pass cta={false}.
 */
export function SiteFooter({
  cta = true,
  tone = PAGE_TONE,
  wide = false,
}: {
  cta?: boolean
  tone?: Tone
  /** Lines up with pages that run to the edge of the screen (.vn) instead of the text column. */
  wide?: boolean
}) {
  const box = wide ? "v-edge" : "m-wrap"
  const c = useCopy()
  const pages = usePages()
  const email = readVerified(siteConfig.contact.email)
  const phone = readVerified(siteConfig.contact.phone)
  const address = readVerified(siteConfig.contact.address)
  const taxCode = readVerified(siteConfig.taxCode)
  const links = [
    ...pages,
    { href: "/privacy", label: c.t.footer.privacy },
    { href: "/terms", label: c.t.footer.terms },
  ]
  const link = "inline-flex min-h-[44px] items-center underline-offset-4 hover:underline"
  return (
    <footer data-tone={tone} className="relative z-20 overflow-hidden" style={PAINT[tone]}>
      {cta && (
        // On white the footer needs a hairline to start from. A coloured one starts by itself.
        <div className={tone === "light" ? "border-t border-black/15" : undefined}>
          <div className={`${box} grid gap-8 pb-4 pt-20 lg:grid-cols-[8fr_4fr] lg:items-end lg:pt-28`}>
            <h2 className="site-display max-w-[14ch] text-[clamp(2.7rem,7.4vw,7rem)] leading-[1.08]">
              {SITE === "vn" ? c.vn.contact : c.com.contact}
            </h2>
            <div className="flex flex-col items-start gap-6 lg:pb-4">
              <p className="max-w-md text-lg leading-relaxed">{c.cta.body}</p>
              <ArrowButton href="/contact" look={tone === "light" ? "red" : "white"}>
                {c.cta.primary}
              </ArrowButton>
            </div>
          </div>
        </div>
      )}
      <div className={`${box} grid gap-12 pb-10 pt-20 md:grid-cols-2 lg:grid-cols-[6fr_3fr_3fr] lg:items-end lg:pt-28`}>
        <ClosingLogo mono={tone !== "light"} />
        <address className="space-y-2 text-base not-italic leading-relaxed">
          <p className="font-semibold">{siteConfig.legalName[c.lang]}</p>
          {taxCode && (
            <p>
              {c.t.footer.taxCode}: {taxCode}
            </p>
          )}
          {address && (
            <p>
              {address.line1}
              <br />
              {address.line2}
            </p>
          )}
          {phone && (
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={`${link} block font-semibold`}>
              {phone}
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className={`${link} font-semibold`}>
              {email}
            </a>
          )}
        </address>
        <ul className="grid grid-cols-2 gap-x-6 text-base lg:grid-cols-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={link}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className={`${box} pb-8 text-sm opacity-80`}>
        © {new Date().getFullYear()} {"Viet\u00a0Solve"}. {c.t.footer.copyright}
      </p>
    </footer>
  )
}
