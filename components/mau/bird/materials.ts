import * as THREE from "three"

/**
 * Surfaces for the steel bird: brushed steel, dark steel, red enamel and
 * feathers with etched circuits. All textures are drawn on a canvas at runtime.
 */

/** Small seeded generator, so the bird looks the same on every visit. */
export function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s & 0xfffffff) / 0x10000000
  }
}

function canvas(w: number, h: number) {
  const el = document.createElement("canvas")
  el.width = w
  el.height = h
  return [el, el.getContext("2d")!] as const
}

function texture(el: HTMLCanvasElement, srgb: boolean) {
  const t = new THREE.CanvasTexture(el)
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
  t.anisotropy = 8
  return t
}

/** Fine directional scratches. Used as a roughness map (green channel). */
function brushed(seed: number) {
  const [el, c] = canvas(256, 256)
  const r = seeded(seed)
  c.fillStyle = "rgb(150,150,150)"
  c.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 900; i++) {
    const v = Math.floor(95 + r() * 130)
    c.strokeStyle = `rgba(${v},${v},${v},0.35)`
    c.lineWidth = 0.5 + r()
    const y = r() * 256
    const x = r() * 256
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(x + 30 + r() * 150, y + (r() - 0.5) * 3)
    c.stroke()
  }
  const t = texture(el, false)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

type FeatherStyle = "flight" | "covert" | "steel"
/** brand = red enamel and steel (vietsolve.com). lac = black and silver steel
    engraved with Đông Sơn drum patterns (vietsolve.vn, on red). */
export type Livery = "brand" | "lac"

/**
 * One band of a bronze drum: two rules, a saw-tooth row, circles with a dot
 * joined by tangents, and ladder hatching. x runs from x0 to x1, y grows down.
 */
function drumBand(c: CanvasRenderingContext2D, x0: number, x1: number, y: number, h: number, ink: string) {
  const w = x1 - x0
  c.strokeStyle = c.fillStyle = ink
  c.lineWidth = Math.max(2.5, h * 0.035)
  const rule = (v: number) => {
    c.beginPath()
    c.moveTo(x0, y + h * v)
    c.lineTo(x1, y + h * v)
    c.stroke()
  }
  ;[0, 0.3, 0.76, 1].forEach(rule)
  const teeth = Math.max(3, Math.round(w / (h * 0.24)))
  c.beginPath()
  for (let i = 0; i < teeth; i++) {
    const a = x0 + (w * i) / teeth
    const b = x0 + (w * (i + 1)) / teeth
    c.moveTo(a, y + h * 0.28)
    c.lineTo((a + b) / 2, y + h * 0.05)
    c.lineTo(b, y + h * 0.28)
  }
  c.fill()
  const n = Math.max(2, Math.round(w / (h * 0.5)))
  const r = h * 0.15
  const at = (i: number) => x0 + (w * (i + 0.5)) / n
  for (let i = -1; i <= n; i++) {
    c.beginPath()
    c.arc(at(i), y + h * 0.53, r, 0, Math.PI * 2)
    c.stroke()
    c.beginPath()
    c.arc(at(i), y + h * 0.53, r * 0.36, 0, Math.PI * 2)
    c.fill()
    c.beginPath()
    c.moveTo(at(i), y + h * 0.53 - r)
    c.lineTo(at(i + 1), y + h * 0.53 + r)
    c.stroke()
  }
  const bars = Math.round(w / (h * 0.11))
  for (let i = 0; i <= bars; i++) {
    c.beginPath()
    c.moveTo(x0 + (w * i) / bars, y + h * 0.78)
    c.lineTo(x0 + (w * i) / bars, y + h * 0.98)
    c.stroke()
  }
}

/** The face of the drum: a 14-ray sun, lit, inside engraved rings. */
function drumFace() {
  const S = 512
  const [colorEl, c] = canvas(S, S)
  const [ormEl, m] = canvas(S, S)
  const [glowEl, g] = canvas(S, S)
  const P2 = Math.PI * 2
  c.fillStyle = "#c3c8ce"
  c.fillRect(0, 0, S, S)
  m.fillStyle = "rgb(0,86,215)"
  m.fillRect(0, 0, S, S)
  g.fillStyle = "#000"
  g.fillRect(0, 0, S, S)
  for (const x of [c, m, g]) x.translate(S / 2, S / 2)
  c.fillStyle = "#17181b"
  c.beginPath()
  c.arc(0, 0, S * 0.27, 0, P2)
  c.fill()
  const star = (x: CanvasRenderingContext2D, fill: string) => {
    x.fillStyle = fill
    x.beginPath()
    for (let i = 0; i < 28; i++) {
      const r = i % 2 ? S * 0.085 : S * 0.25
      x.lineTo(Math.cos((i / 28) * P2) * r, Math.sin((i / 28) * P2) * r)
    }
    x.closePath()
    x.fill()
  }
  star(c, "#ffffff")
  star(g, "#ffffff")
  c.strokeStyle = c.fillStyle = "#1b1c20"
  c.lineWidth = 5
  for (const r of [0.29, 0.335, 0.42, 0.475]) {
    c.beginPath()
    c.arc(0, 0, S * r, 0, P2)
    c.stroke()
  }
  for (let i = 0; i < 22; i++) {
    c.save()
    c.rotate((i / 22) * P2)
    c.beginPath()
    c.arc(S * 0.378, 0, S * 0.024, 0, P2)
    c.stroke()
    c.beginPath()
    c.arc(S * 0.378, 0, S * 0.008, 0, P2)
    c.fill()
    c.restore()
  }
  for (let i = 0; i < 60; i++) {
    c.save()
    c.rotate((i / 60) * P2)
    c.fillRect(S * 0.42, -2, S * 0.055, 4)
    c.fillRect(S * 0.29, -2, S * 0.045, 4)
    c.restore()
  }
  return { map: texture(colorEl, true), orm: texture(ormEl, false), glow: texture(glowEl, true) }
}

/** Engraving for one body plate: a drum band along each edge, bare steel between. */
function plateMap() {
  const [el, c] = canvas(512, 256)
  c.fillStyle = "#ffffff"
  c.fillRect(0, 0, 512, 256)
  drumBand(c, 34, 478, 62, 128, "#2a2c31")
  return texture(el, true)
}

/**
 * One feather: enamel field, steel leading edge, steel tip cut on a diagonal,
 * and circuit traces that light up. v = 0 root … v = 1 tip (top of the canvas).
 */
function featherMaps(seed: number, style: FeatherStyle, livery: Livery) {
  const lac = livery === "lac"
  const W = 256
  const H = 1024
  const r = seeded(seed)
  const [colorEl, c] = canvas(W, H)
  const [ormEl, m] = canvas(W, H)
  const [glowEl, g] = canvas(W, H)
  const Y = (v: number) => H * (1 - v)

  const steel = (a = 1) => `rgba(222,226,231,${a})`
  // three.js reads roughness from green and metalness from blue.
  const STEEL = "rgb(0,78,205)" // not fully metallic: the tips stay silver from every angle
  const ENAMEL = "rgb(0,84,150)"
  const SEAM = "rgb(0,170,120)"

  const field = c.createLinearGradient(0, H, 0, 0)
  if (lac && style === "flight") {
    field.addColorStop(0, "#0c0d0f")
    field.addColorStop(0.55, "#1f2126")
    field.addColorStop(1, "#3a3d44")
  } else if (lac && style === "covert") {
    // Lacquer red, deeper than the page behind it.
    field.addColorStop(0, "#4d0002")
    field.addColorStop(0.55, "#8e0004")
    field.addColorStop(1, "#b00408")
  } else if (lac) {
    field.addColorStop(0, "#9aa0a8")
    field.addColorStop(0.5, "#c6cbd1")
    field.addColorStop(1, "#e4e7eb")
  } else if (style === "steel") {
    field.addColorStop(0, "#6d7279")
    field.addColorStop(1, "#c9ced4")
  } else if (style === "covert") {
    // Middle row is bare steel: it separates the red feathers from the arm.
    field.addColorStop(0, "#3a3d43")
    field.addColorStop(0.6, "#8d929a")
    field.addColorStop(1, "#b9bec4")
  } else {
    field.addColorStop(0, "#8a0003")
    field.addColorStop(0.4, "#c50205")
    field.addColorStop(1, "#e00a0c")
  }
  c.fillStyle = field
  c.fillRect(0, 0, W, H)
  m.fillStyle = style === "steel" || (lac ? style === "flight" : style === "covert") ? STEEL : ENAMEL
  m.fillRect(0, 0, W, H)
  g.fillStyle = "#000"
  g.fillRect(0, 0, W, H)

  // Steel tip, cut diagonally across the blade.
  const tip = style === "flight" ? 0.66 : 0.7
  const tipPath = (ctx: CanvasRenderingContext2D) => {
    ctx.beginPath()
    ctx.moveTo(0, Y(tip - 0.16))
    ctx.lineTo(W * 0.32, Y(tip - 0.02))
    ctx.lineTo(W, Y(tip + 0.08))
    ctx.lineTo(W, 0)
    ctx.lineTo(0, 0)
    ctx.closePath()
  }
  for (const [ctx, fill] of [
    [c, steel()],
    [m, STEEL],
  ] as const) {
    ctx.fillStyle = fill
    tipPath(ctx)
    ctx.fill()
    ctx.fillRect(0, 0, W * 0.17, H) // leading edge
  }

  // Seams
  for (const [ctx, col] of [
    [c, "rgba(20,4,5,0.92)"],
    [m, SEAM],
  ] as const) {
    ctx.strokeStyle = col
    ctx.lineWidth = 6
    tipPath(ctx)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(W * 0.13, H)
    ctx.lineTo(W * 0.13, Y(tip - 0.1))
    ctx.stroke()
    ctx.lineWidth = 4
    for (const v of style === "flight" ? [0.2, 0.43] : [0.34]) {
      ctx.beginPath()
      ctx.moveTo(W * 0.13, Y(v))
      ctx.lineTo(W * 0.4, Y(v + 0.02))
      ctx.lineTo(W, Y(v - 0.025))
      ctx.stroke()
    }
  }

  if (lac) {
    // Drum bands across the blade, a lit vein along it.
    const ink = style === "steel" ? "rgba(24,25,29,0.95)" : "rgba(226,230,236,0.95)"
    const x0 = W * 0.2
    if (style === "steel") drumBand(c, x0, W, Y(0.56), 150, ink)
    else {
      drumBand(c, x0, W, Y(tip - 0.13), 128, ink)
      if (style === "flight") drumBand(c, x0, W, Y(0.3), 118, ink)
      for (const [ctx, col, w] of [
        [c, "rgba(255,255,255,0.95)", 7],
        [g, "rgb(255,255,255)", 8],
      ] as const) {
        ctx.strokeStyle = ctx.fillStyle = col
        ctx.lineWidth = w
        ctx.lineJoin = "round"
        const [a, b] = style === "flight" ? [0.32, tip - 0.16] : [0.1, tip - 0.17]
        const x = W * (0.42 + r() * 0.16)
        ctx.beginPath()
        ctx.moveTo(x, Y(a))
        ctx.lineTo(x, Y((a + b) / 2 - 0.02))
        ctx.lineTo(x + W * 0.12, Y((a + b) / 2 + 0.012))
        ctx.lineTo(x + W * 0.12, Y(b))
        ctx.stroke()
        for (const [px, v] of [
          [x, a],
          [x + W * 0.12, b],
        ]) {
          ctx.beginPath()
          ctx.arc(px, Y(v), 11, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
  }

  // Circuit traces: long runs with 45° jogs, ending in a pad.
  if (!lac && style !== "steel") {
    const lanes = style === "flight" ? 3 : 2
    for (let i = 0; i < lanes; i++) {
      let x = W * (0.36 + 0.2 * i)
      let y = Y(0.05 + r() * 0.08)
      const end = Y(tip - 0.1 - r() * 0.16 - (i === 1 ? 0 : 0.08))
      const pts: Array<[number, number]> = [[x, y]]
      while (y > end) {
        y -= 70 + r() * 120
        pts.push([x, y])
        const jog = (r() > 0.5 ? 1 : -1) * W * 0.09
        if (x + jog > W * 0.24 && x + jog < W * 0.86) {
          x += jog
          y -= Math.abs(jog)
          pts.push([x, y])
        }
      }
      for (const [ctx, col, w] of [
        [c, "rgba(255,210,204,0.95)", 5],
        [g, "rgb(255,86,70)", 6],
      ] as const) {
        ctx.strokeStyle = col
        ctx.fillStyle = col
        ctx.lineWidth = w
        ctx.lineJoin = "round"
        ctx.beginPath()
        pts.forEach(([px, py], k) => (k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)))
        ctx.stroke()
        for (const [px, py] of [pts[0], pts[pts.length - 1]]) {
          ctx.beginPath()
          ctx.arc(px, py, 10, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
  }

  // Rivets along the leading edge
  for (let v = 0.06; v < tip - 0.18; v += 0.1) {
    c.fillStyle = "rgba(40,42,46,0.9)"
    c.beginPath()
    c.ellipse(W * 0.065, Y(v), 6, 9, 0, 0, Math.PI * 2)
    c.fill()
  }

  return { map: texture(colorEl, true), orm: texture(ormEl, false), glow: texture(glowEl, true) }
}

export type BirdMaterials = ReturnType<typeof createMaterials>

export function createMaterials(livery: Livery) {
  const scratch = brushed(7)
  const feather = (seed: number, style: FeatherStyle) => {
    const { map, orm, glow } = featherMaps(seed, style, livery)
    return new THREE.MeshStandardMaterial({
      map,
      roughnessMap: orm,
      metalnessMap: orm,
      roughness: 1,
      metalness: 1,
      emissiveMap: glow,
      emissive: new THREE.Color(livery === "lac" ? "#ffe9e2" : "#ff2a1c"),
      emissiveIntensity: 1.4,
      side: THREE.DoubleSide,
    })
  }

  const steel = new THREE.MeshStandardMaterial({
    color: "#dfe3e8",
    metalness: 0.9,
    roughness: 0.5,
    roughnessMap: scratch,
  })
  const dark = new THREE.MeshStandardMaterial({
    color: "#5d626a",
    metalness: 0.95,
    roughness: 0.62,
    roughnessMap: scratch,
  })
  const inner = new THREE.MeshStandardMaterial({
    color: "#121316",
    metalness: 0.9,
    roughness: 0.55,
    transparent: true,
  })
  const enamel = new THREE.MeshPhysicalMaterial({
    color: livery === "lac" ? "#a30004" : "#cf0306",
    metalness: 0.5,
    roughness: 0.34,
    clearcoat: 1,
    clearcoatRoughness: 0.14,
  })
  // On the red poster a red light would vanish, so .vn burns white.
  const glow = new THREE.MeshBasicMaterial({
    color: livery === "lac" ? new THREE.Color(1.6, 1.45, 1.4) : new THREE.Color(2.4, 0.07, 0.05),
    toneMapped: false,
  })

  let plate = steel
  let drum: THREE.MeshStandardMaterial | null = null
  if (livery === "lac") {
    plate = steel.clone()
    plate.map = plateMap()
    const { map, orm, glow } = drumFace()
    drum = new THREE.MeshStandardMaterial({
      map,
      roughnessMap: orm,
      metalnessMap: orm,
      roughness: 1,
      metalness: 1,
      emissiveMap: glow,
      emissive: new THREE.Color("#fff3ee"),
      emissiveIntensity: 1.3,
      side: THREE.DoubleSide,
    })
  }

  return {
    steel,
    plate,
    drum,
    dark,
    inner,
    enamel,
    glow,
    flight: [feather(11, "flight"), feather(29, "flight"), feather(53, "flight")],
    covert: [feather(71, "covert"), feather(97, "covert")],
    steelFeather: feather(5, "steel"),
  }
}

/** Soft round light, added on top of the page (works over a transparent canvas). */
export function glowTexture(livery: Livery) {
  const [el, c] = canvas(128, 128)
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  // Falls to black, not to transparent: the sprite is added, never blended.
  const stops =
    livery === "lac"
      ? ["255,255,255", "255,226,218", "120,84,78", "34,22,20"]
      : ["255,214,206", "255,96,80", "150,10,10", "44,1,1"]
  ;[0, 0.1, 0.3, 0.6].forEach((at, i) => g.addColorStop(at, `rgb(${stops[i]})`))
  g.addColorStop(1, "rgb(0,0,0)")
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
  return texture(el, true)
}

export type StudioTone = "dark" | "light" | "red"

/**
 * The room the steel reflects. Metal has no look of its own: long strip lights
 * give it clean highlights, and the dark gaps between them give it shape.
 */
export function createStudio(tone: StudioTone) {
  const scene = new THREE.Scene()
  const room = {
    dark: "#1b1b1f",
    light: "#aeb3ba",
    red: "#4a4e55",
  }[tone]
  scene.background = new THREE.Color(room)

  const panel = (color: string, power: number, size: [number, number], at: [number, number, number]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(...size),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(power),
        side: THREE.DoubleSide,
      }),
    )
    m.position.set(...at)
    m.lookAt(0, 0, 0)
    scene.add(m)
  }

  if (tone === "light") {
    panel("#ffffff", 5, [9, 3], [0, 9, 2])
    panel("#ffffff", 3.4, [2.2, 9], [-9, 2, 3])
    panel("#ffffff", 3, [2.2, 9], [9, 2, 4])
    panel("#ffffff", 1.4, [12, 6], [0, -2, 11])
    panel("#17181b", 1, [5, 12], [-6, 0, -8])
    panel("#17181b", 1, [5, 12], [7, 0, -7])
    panel("#17181b", 1, [14, 3], [0, -8, 1])
    panel("#17181b", 1, [1.6, 9], [-5.5, 1, 8])
    panel("#17181b", 1, [1.6, 9], [5.5, 1, 8])
    panel("#e00508", 1.6, [5, 1.2], [6, -5, 5])
  } else {
    const red = tone === "red"
    panel("#ffffff", red ? 6 : 7, [8, 1.6], [1, 9, 3])
    panel("#ffffff", red ? 5 : 5.5, [1.1, 9], [-9, 2, 2])
    panel("#ffffff", red ? 4 : 3.4, [0.9, 9], [8.5, 3, 4])
    panel("#ffffff", red ? 3 : 2.6, [8, 3], [-2, 3.5, 11])
    panel("#ffffff", red ? 2.4 : 2.2, [7, 1.6], [2, -5, 9])
    // The floor is what the underside of a raised wing reflects.
    panel("#ffffff", red ? 3.4 : 3.6, [9, 2.4], [-1, -8.5, -1.5])
    panel("#ff0a0a", red ? 1 : 2.4, [5, 0.8], [3, -8, 3])
    panel("#ff0808", red ? 1.5 : 3, [1.6, 8], [9, -2, -5])
    panel("#ff0808", red ? 1.5 : 2, [1.4, 7], [-8, -3, -6])
    if (red) {
      panel("#08090a", 1, [2.4, 12], [5.5, 0, 8])
      panel("#08090a", 1, [2.4, 12], [-6.5, 0, 7])
      panel("#08090a", 1, [12, 1.6], [0, -1, 12])
    }
  }
  return scene
}
