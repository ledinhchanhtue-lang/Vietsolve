"use client"

import { Pause, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { useCalm } from "./fx"
import { useWords } from "./words"

/**
 * A short silent loop of a client's product. It loads when it comes near, plays only while it is
 * on screen, and can be stopped. With reduced motion it starts as a still picture.
 */
export function Clip({
  src,
  still,
  label = "",
  className,
  onEnd,
}: {
  src: string
  still: string
  /** What it shows, for screen readers. Empty when the caption beside it already says so. */
  label?: string
  className?: string
  /** Plays once and reports the end, instead of looping. */
  onEnd?: () => void
}) {
  const w = useWords().work
  const calm = useCalm()
  const video = useRef<HTMLVideoElement>(null)
  const [stopped, setStopped] = useState(false)
  const off = useRef(false)
  off.current = stopped

  useEffect(() => {
    if (calm) setStopped(true)
  }, [calm])

  useEffect(() => {
    const v = video.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => {
        // Autoplay can be refused (battery saver): the still picture then stays.
        if (e.isIntersecting && !off.current) v.play().catch(() => {})
        else v.pause()
      },
      { rootMargin: "160px 0px" },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [stopped])

  return (
    <span className="relative block h-full w-full">
      <video
        ref={video}
        poster={still}
        muted
        loop={!onEnd}
        onEnded={onEnd}
        playsInline
        preload="none"
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        tabIndex={-1}
        className={cn("block h-full w-full object-cover", className)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        aria-label={stopped ? w.play : w.pause}
        onClick={() => setStopped((s) => !s)}
        className="absolute bottom-2 left-2 grid h-11 w-11 place-items-center text-white"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-black/55 transition-colors hover:bg-black/80">
          {stopped ? <Play aria-hidden="true" size={14} fill="currentColor" /> : <Pause aria-hidden="true" size={14} fill="currentColor" />}
        </span>
      </button>
    </span>
  )
}
