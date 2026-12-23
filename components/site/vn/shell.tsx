"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { LOGO_TEXT_PATH, LOGO_VIEWBOX } from "@/lib/lac-path"
import { LOGO_INK, LOGO_MARK, LOGO_RED } from "../logo"

/** Fired once the doors start to open. `html[data-doors="closed"]` is set until then. */
export const DOORS_OPEN = "vs-doors-open"

const tidy = (path: string) => path.replace(/\/$/, "") || "/"

/**
 * The signature of vietsolve.vn: going to another page closes two white doors, the logo draws
 * itself on them, and they open on the new page. Same doors as the opening of the homepage.
 *
 * Only plain clicks on links to another page are taken over. Back and forward, new tabs and
 * reduced motion work as the browser does them. The doors never stay shut for longer than 6 s.
 */
export default function Shell({ children }: { children: ReactNode }) {
  const router = useRouter()
  const path = tidy(usePathname())
  const [stage, setStage] = useState<"off" | "closed" | "open">("off")
  const trip = useRef<{ to: string; href: string; at: number; sent: boolean } | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms))
  }
  /** Changes the page. Called when the logo is complete, so building the page disturbs nothing. */
  const leave = () => {
    const t = trip.current
    if (!t || t.sent) return
    t.sent = true
    router.push(t.href)
  }
  const open = useRef(() => {})
  open.current = () => {
    if (!trip.current) return
    trip.current = null
    timers.current.forEach(clearTimeout)
    timers.current = []
    delete document.documentElement.dataset.doors
    dispatchEvent(new Event(DOORS_OPEN))
    // The homepage has its own, longer opening on the same white doors.
    if (tidy(location.pathname) === "/") return setStage("off")
    setStage("open")
    later(() => setStage("off"), 1100)
  }

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)")
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm.matches) return
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]")
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || tidy(url.pathname) === tidy(location.pathname)) return
      e.preventDefault()
      e.stopPropagation()
      if (trip.current) return
      const href = url.pathname + url.search + url.hash
      trip.current = { to: tidy(url.pathname), href, at: performance.now(), sent: false }
      router.prefetch(href)
      document.documentElement.dataset.doors = "closed"
      setStage("closed")
      // In case the drawing never reports its end (tab in the background).
      later(leave, 1700)
      later(() => open.current(), 6000)
    }
    // Capture on window: before the click handler of next/link.
    addEventListener("click", onClick, true)
    return () => removeEventListener("click", onClick, true)
    // `leave` and `later` only touch refs and the router.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router])

  // Arrived: open once the logo is complete and the bird of the new page is ready.
  useEffect(() => {
    const t = trip.current
    if (!t || t.to !== path) return
    const shown = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      const waiting = document.querySelector("[data-bird-wait]") && now - shown < 2600
      if (now - t.at < 1250 || waiting) return
      clearInterval(id)
      open.current()
    }, 60)
    return () => clearInterval(id)
  }, [path])

  return (
    <>
      {children}
      {stage !== "off" && (
        <div
          aria-hidden="true"
          className="v-doors"
          data-open={stage === "open"}
          onAnimationEnd={(e) => e.animationName === "v-ink" && leave()}
        >
          <span />
          <span />
          <div>
            <svg viewBox={LOGO_VIEWBOX} fillRule="evenodd">
              <path className="v-mark" pathLength={1} d={LOGO_MARK} fill={LOGO_RED} stroke={LOGO_RED} strokeWidth={2} />
              <path className="v-text" d={LOGO_TEXT_PATH} fill={LOGO_INK} />
            </svg>
            <i />
          </div>
        </div>
      )}
    </>
  )
}
