"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { BIRD_BOX, LOGO_BIRD_PATH } from "@/lib/lac-path"
import { buildBird, type AnchorName, type BirdPose, type SteelBird } from "./build"
import { createMaterials, type Livery, type StudioTone } from "./materials"
import { loadStudio, pause } from "./studio"

/** Where the bird is and what it is doing at one point of the page. */
export type Shot = BirdPose & {
  /** Position in half-viewports: 0,0 is the centre, 1,1 the top-right corner. */
  x: number
  y: number
  /** 1 ≈ body and tail fill about half of the screen height. */
  size: number
  /** Pitch, heading and roll in radians. */
  rx: number
  ry: number
  rz: number
  /** How strongly the idle wing beat plays. 0 holds the wings still. */
  beat: number
}

export type Cue = {
  /** CSS selector of the section this cue belongs to. */
  el: string
  /** Point inside the section, 0 = its top edge, 1 = its bottom edge … */
  at: number
  /** … when that point sits here in the viewport, 0 = top, 1 = bottom. */
  view?: number
  shot: Shot
  /** Overrides below 768px. */
  mobile?: Partial<Shot>
}

export type StageFrame = {
  bird: SteelBird
  t: number
  /** Screen position of a named point on the bird. */
  project: (name: AnchorName) => { x: number; y: number }
  scroll: number
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k

function mix(a: Shot, b: Shot, k: number): Shot {
  const out = {} as Shot
  for (const key of Object.keys(a) as Array<keyof Shot>) out[key] = lerp(a[key], b[key], k)
  return out
}

type Mark = { y: number; shot: Shot; slope: Shot }

/**
 * How fast every value should be changing as the bird passes each mark. Without this it
 * would brake to a stop at every mark. Monotone cubic (Fritsch–Butland): the bird never
 * overshoots a shot, and two equal shots in a row still hold it still.
 */
function chart(list: Array<{ y: number; shot: Shot }>): Mark[] {
  const at = [...list].sort((a, b) => a.y - b.y)
  return at.map((m, i) => {
    const slope = {} as Shot
    const [a, b] = [at[i - 1], at[i + 1]]
    for (const key of Object.keys(m.shot) as Array<keyof Shot>) {
      slope[key] = 0
      if (!a || !b) continue
      const h0 = m.y - a.y || 1
      const h1 = b.y - m.y || 1
      const d0 = (m.shot[key] - a.shot[key]) / h0
      const d1 = (b.shot[key] - m.shot[key]) / h1
      if (d0 * d1 > 0) slope[key] = (3 * (h0 + h1)) / ((2 * h1 + h0) / d0 + (h1 + 2 * h0) / d1)
    }
    return { ...m, slope }
  })
}

function between(a: Mark, b: Mark, y: number): Shot {
  const h = b.y - a.y || 1
  const k = (y - a.y) / h
  const [k2, k3] = [k * k, k * k * k]
  const out = {} as Shot
  for (const key of Object.keys(a.shot) as Array<keyof Shot>)
    out[key] =
      (2 * k3 - 3 * k2 + 1) * a.shot[key] +
      (k3 - 2 * k2 + k) * h * a.slope[key] +
      (3 * k2 - 2 * k3) * b.shot[key] +
      (k3 - k2) * h * b.slope[key]
  return out
}

/**
 * The one WebGL canvas of the page. It is fixed behind (or in front of) the
 * content and the bird flies from cue to cue as the reader scrolls.
 */
export default function BirdStage({
  tone,
  livery = "brand",
  cues,
  play = true,
  intro = true,
  onFrame,
  onReady,
  className = "",
}: {
  tone: StudioTone
  livery?: Livery
  cues: Cue[]
  /** The bird assembles itself once this turns true. */
  play?: boolean
  /** false = start fully assembled. */
  intro?: boolean
  onFrame?: (f: StageFrame) => void
  /** The bird runs smoothly (or is out of the picture, or WebGL is not available). */
  onReady?: () => void
  className?: string
}) {
  const host = useRef<HTMLDivElement>(null)
  const playing = useRef(play)
  const frame = useRef(onFrame)
  const ready = useRef(onReady)
  const cueRef = useRef(cues)
  const remeasure = useRef<() => void>(undefined)
  const [failed, setFailed] = useState(false)
  playing.current = play
  frame.current = onFrame
  ready.current = onReady
  cueRef.current = cues

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      })
    } catch {
      setFailed(true)
      ready.current?.()
      return
    }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const small = () => innerWidth < 768
    let ratio = Math.min(devicePixelRatio, small() ? 1.5 : 1.75)

    renderer.setPixelRatio(ratio)
    renderer.setClearColor(0, 0)
    renderer.toneMapping = THREE.NeutralToneMapping
    renderer.toneMappingExposure = tone === "light" ? 1.02 : 1.1
    // Reading the shader log forces the browser to finish each compile in turn.
    renderer.debug.checkShaderErrors = false
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    el.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%"

    const scene = new THREE.Scene()
    scene.environmentIntensity = { light: 1.05, dark: 1.3, red: 1.25 }[tone]

    const key = new THREE.DirectionalLight("#ffffff", tone === "light" ? 1.6 : 2)
    key.position.set(3, 7, 6)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    key.shadow.camera.left = key.shadow.camera.bottom = -4
    key.shadow.camera.right = key.shadow.camera.top = 4
    key.shadow.camera.far = 20
    key.shadow.bias = -0.0008
    key.shadow.normalBias = 0.02
    scene.add(key, key.target)
    if (tone === "dark") {
      const rim = new THREE.DirectionalLight("#ff1512", 1.6)
      rim.position.set(-5, -3, -5)
      scene.add(rim)
    }

    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60)
    const VIEW = 5.2 // world units that fit the screen height at z = 0
    camera.position.z = VIEW / 2 / Math.tan(THREE.MathUtils.degToRad(13))

    let bird: SteelBird // built in start(); nothing below uses it before `live`
    const rig = new THREE.Group()
    rig.rotation.order = "YXZ"
    scene.add(rig)

    let w = 1
    let h = 1
    let marks: Mark[] = []
    const measure = () => {
      const m = small()
      marks = chart(
        cueRef.current.flatMap((c) => {
          const box = document.querySelector(c.el)?.getBoundingClientRect()
          if (!box) return []
          const y = box.top + scrollY + box.height * c.at - innerHeight * (c.view ?? 0)
          return [{ y, shot: m && c.mobile ? { ...c.shot, ...c.mobile } : c.shot }]
        }),
      )
    }
    remeasure.current = measure
    const resize = () => {
      w = el.clientWidth
      h = el.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      measure()
    }
    const sample = (y: number): Shot | null => {
      if (!marks.length) return null
      if (y <= marks[0].y) return marks[0].shot
      for (let i = 1; i < marks.length; i++)
        if (y < marks[i].y) return between(marks[i - 1], marks[i], y)
      return marks[marks.length - 1].shot
    }

    const ro = new ResizeObserver(resize)
    ro.observe(el)
    ro.observe(document.body)
    resize()

    const pointer = { x: 0, y: 0, sx: 0, sy: 0 }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      pointer.x = (e.clientX / innerWidth) * 2 - 1
      pointer.y = (e.clientY / innerHeight) * 2 - 1
    }
    addEventListener("pointermove", onMove, { passive: true })

    const v = new THREE.Vector3()
    const project = (name: AnchorName) => {
      bird.anchors[name].getWorldPosition(v).project(camera)
      return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h }
    }

    let cur: Shot | null = null
    let raf = 0
    let last = performance.now()
    let t = 0
    let built = still || !intro ? 1 : 0
    let slow = 0
    let flight = 0 // 0 = hovering, 1 = crossing the page
    let phase = 0 // of the wing beat
    let hidden = false
    let live = false // shaders compiled, reflections loaded
    let gone = false // component removed
    let first = 0 // time of the first picture
    let even = 0 // frames in a row without a stall
    const settle = () => {
      if (el.dataset.ready) return
      el.dataset.ready = "1"
      ready.current?.()
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (now - last) / 1000)
      // Drop resolution once if this machine cannot keep up.
      if (now - last > 30 && now - last < 400) slow++
      else slow = Math.max(0, slow - 1)
      if (slow > 40 && ratio > 1) {
        ratio = 1
        renderer.setPixelRatio(ratio)
        renderer.setSize(w, h, false)
        slow = 0
      }
      even = now - last < 45 ? even + 1 : 0
      last = now
      const target = sample(scrollY)
      if (!target) return
      if (!still) t += dt
      if (playing.current) built = Math.min(1, built + dt / 2.1)
      const from: Shot = cur ?? target
      cur = still ? target : mix(from, target, 1 - Math.exp(-dt * 7))
      // The wings work harder while the bird travels.
      const speed = dt ? Math.hypot(cur.x - from.x, cur.y - from.y) / dt : 0
      flight = lerp(flight, Math.min(1, speed / 1.6), 1 - Math.exp(-dt * 3))
      if (!still) phase += dt * (2.1 + flight * 4)

      // Off the page: stop drawing, keep listening.
      const reach = 2.4 * cur.size
      const away =
        Math.abs(cur.y) * (VIEW / 2) - reach > VIEW / 2 ||
        Math.abs(cur.x) * (VIEW / 2) * camera.aspect - reach * 1.4 > (VIEW / 2) * camera.aspect ||
        cur.size < 0.02
      if (away) {
        if (!hidden) {
          renderer.clear()
          // An empty canvas still costs a full-screen blend; take it out.
          renderer.domElement.style.visibility = "hidden"
        }
        hidden = true
        settle()
        return
      }
      if (hidden) renderer.domElement.style.visibility = "visible"
      hidden = false

      const k = 1 - Math.exp(-dt * 4)
      pointer.sx = lerp(pointer.sx, pointer.x, k)
      pointer.sy = lerp(pointer.sy, pointer.y, k)

      const arrive = 1 - Math.pow(1 - built, 3)
      const wave = Math.sin(t * 2.1)
      rig.position.set(
        cur.x * (VIEW / 2) * camera.aspect,
        cur.y * (VIEW / 2) + (wave * 0.045 + (1 - arrive) * -0.5) * cur.size,
        0,
      )
      rig.scale.setScalar(cur.size)
      rig.rotation.set(
        cur.rx + pointer.sy * 0.1,
        cur.ry + pointer.sx * 0.22 + (1 - arrive) * -1.1,
        cur.rz + Math.sin(t * 0.7) * 0.02,
      )
      bird.setPose(
        {
          flap: cur.flap + Math.sin(phase) * (0.24 + flight * 0.12) * cur.beat * arrive,
          spread: cur.spread * (0.35 + 0.65 * arrive),
          explode: Math.max(cur.explode, 1.25 * (1 - arrive)),
          power: cur.power * (0.2 + 0.8 * arrive),
        },
        t,
      )
      bird.head.rotation.y = pointer.sx * 0.22
      // The head stays level while the body rears up.
      bird.head.rotation.x = -0.12 - Math.min(0, cur.rx) * 0.55
      // Highlights travel over the steel instead of sitting still.
      scene.environmentRotation.y = t * 0.1 + pointer.sx * 0.35
      key.target.position.copy(rig.position)
      key.position.copy(rig.position).add(v.set(3, 7, 6))
      renderer.render(scene, camera)
      // The first pictures stall while the graphics card takes everything in. Whoever covers the
      // bird (preloader, doors) should wait for that too, within reason.
      first ||= now
      if (even >= 8 || now - first > 1200) settle()
      frame.current?.({ bird, t, project, scroll: scrollY })
    }
    const wake = () => {
      cancelAnimationFrame(raf)
      if (live && !document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    document.addEventListener("visibilitychange", wake)
    let env: THREE.Texture | null = null
    // In steps with a breath in between, so the page keeps answering while the bird is made.
    const start = async () => {
      const room = loadStudio(tone).catch(() => null)
      await pause()
      if (gone) return
      const mat = createMaterials(livery)
      await pause()
      if (gone) return
      bird = buildBird(livery, tone === "light" ? 0.35 : 1, mat)
      // Turn around the chest, not around the tail.
      bird.root.position.set(0, 0.05, -0.05)
      rig.add(bird.root)
      scene.add(bird.skin)
      scene.environment = env = await room
      if (gone) return env?.dispose()
      await renderer.compileAsync(scene, camera)
      if (gone) return
      // Hand everything to the graphics card now, too small to be seen.
      rig.scale.setScalar(1e-4)
      bird.setPose({ flap: 0, spread: 1, explode: 0, power: 1 }, 0)
      renderer.render(scene, camera)
      live = true
      wake()
    }
    start().catch(() => {
      if (gone) return
      setFailed(true)
      ready.current?.()
    })

    return () => {
      gone = true
      cancelAnimationFrame(raf)
      document.removeEventListener("visibilitychange", wake)
      removeEventListener("pointermove", onMove)
      ro.disconnect()
      bird?.dispose()
      env?.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [tone, livery, intro])
  // Another language, another flight plan.
  useEffect(() => remeasure.current?.(), [cues])

  return (
    <div ref={host} aria-hidden="true" className={`pointer-events-none fixed inset-0 ${className}`}>
      {failed && (
        <svg
          viewBox={`${BIRD_BOX.x} ${BIRD_BOX.y} ${BIRD_BOX.w} ${BIRD_BOX.h}`}
          className="absolute right-[8%] top-1/3 w-[min(70vw,520px)]"
        >
          <path d={LOGO_BIRD_PATH} fill="#db0004" fillRule="evenodd" />
        </svg>
      )}
    </div>
  )
}
