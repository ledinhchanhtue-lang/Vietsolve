"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { complete, DrawnLogo, drawn } from "../drawn-logo"

/** Fired once the doors start to open. `html[data-doors="closed"]` is set until then. */
export const DOORS_OPEN = "vs-doors-open"

/** The doors are shut in front of the page being built right now. */
export const behindDoors = () => typeof document !== "undefined" && document.documentElement.dataset.doors === "closed"

/** False while the doors are shut in front of this page. */
export function useOpen() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!behindDoors()) return setOpen(true)
    const on = () => setOpen(true)
    addEventListener(DOORS_OPEN, on)
    return () => removeEventListener(DOORS_OPEN, on)
  }, [])
  return open
}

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
  const doors = useRef<HTMLDivElement>(null)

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
  const open = useRef(async () => {})
  open.current = async () => {
    if (!trip.current) return
    trip.current = null
    timers.current.forEach(clearTimeout)
    timers.current = []
    const start = () => {
      delete document.documentElement.dataset.doors
      dispatchEvent(new Event(DOORS_OPEN))
    }
    if (doors.current) await complete(doors.current, start)
    else start()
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

  // The page changes once the logo is complete.
  useEffect(() => {
    if (stage === "closed" && doors.current) drawn(doors.current).then(leave)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage])

  // Arrived: open once the bird of the new page is ready.
  useEffect(() => {
    const t = trip.current
    if (!t || t.to !== path) return
    const shown = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      const waiting = document.querySelector("[data-bird-wait]") && now - shown < 2600
      if (now - t.at < 1000 || waiting) return
      clearInterval(id)
      open.current()
    }, 60)
    return () => clearInterval(id)
  }, [path])

  return (
    <>
      {children}
      {stage !== "off" && (
        <div ref={doors} aria-hidden="true" className="v-doors" data-open={stage === "open"}>
          <span />
          <span />
          <DrawnLogo />
        </div>
      )}
    </>
  )
}
