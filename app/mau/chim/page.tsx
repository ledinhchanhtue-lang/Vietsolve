"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import type { Shot } from "@/components/mau/bird/stage"

const BirdStage = dynamic(() => import("@/components/mau/bird/stage"), { ssr: false })

/** Bench for looking at the bird alone: /mau/chim?tone=dark&ry=0.6&explode=0.5 */
export default function Bench() {
  const [q, setQ] = useState<URLSearchParams | null>(null)
  useEffect(() => {
    setQ(new URLSearchParams(location.search))
    // Re-bake the reflections after editing createStudio(): see bird/studio.ts
    if (process.env.NODE_ENV === "development")
      import("@/components/mau/bird/studio").then((m) => Object.assign(window, { bakeStudio: m.bakeStudio }))
  }, [])
  if (!q) return null
  const n = (k: string, d: number) => Number(q.get(k) ?? d)
  const tone = (q.get("tone") ?? "dark") as "dark" | "light" | "red"
  const shot: Shot = {
    x: n("x", 0),
    y: n("y", 0),
    size: n("size", 1),
    rx: n("rx", 0.2),
    ry: n("ry", 0.7),
    rz: n("rz", 0),
    flap: n("flap", 0.4),
    explode: n("explode", 0),
    spread: n("spread", 1),
    power: n("power", 1),
    beat: n("beat", 1),
  }
  const bg = {
    dark: "radial-gradient(circle at 60% 40%,#3a0508,#0c0a0c 70%)",
    light: "#f3f4f6",
    red: "#db0004",
  }[tone]
  return (
    <div id="bench" style={{ background: bg, height: "100vh" }}>
      <BirdStage
        tone={tone}
        livery={q.has("chrome") ? "chrome" : "brand"}
        intro={q.has("intro")}
        cues={[{ el: "#bench", at: 0, shot }]}
      />
    </div>
  )
}
