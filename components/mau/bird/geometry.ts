import * as THREE from "three"
import { mergeGeometries, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js"

/**
 * Hand-built geometry for the steel Lạc bird. Nothing is loaded from a model
 * file: every plate and feather is generated, so the bird can be taken apart.
 *
 * Axes: +X right wing, +Y up, +Z towards the beak.
 */

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/* ── Feather blade ─────────────────────────────────────────────────────────
   Runs along +X from its root. +Z is the leading edge. The cross-section has a
   raised ridge like a knife, which is what makes the metal catch light. */
export function bladeGeometry({
  len,
  width,
  thick = 0.02,
  droop = 0.05,
  sweep = 0.06,
}: {
  len: number
  width: number
  thick?: number
  /** Downward curve at the tip, as a share of the length. Negative curls up. */
  droop?: number
  /** Backward curve at the tip, as a share of the length. */
  sweep?: number
}) {
  const N = 18
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []

  const section = (s: number) => {
    const root = 0.42 + 0.58 * smooth(0, 0.22, s)
    const lead = width * 0.5 * root * (1 - 0.72 * smooth(0.72, 1, s))
    const cut = smooth(0.66, 1, s)
    const trail = -width * 0.5 * root * (1 - cut) + width * 0.5 * 0.28 * cut
    const bend = -sweep * len * s * s
    const y = -droop * len * s * s
    const h = thick * (1 - 0.85 * smooth(0.6, 1, s))
    const ridge = lead + (trail - lead) * 0.3
    return {
      x: len * s,
      pts: [
        [y, lead + bend, 0],
        [y + h, ridge + bend, 0.3],
        [y, trail + bend, 1],
        [y - h * 0.5, ridge + bend, 0.3],
      ] as const,
    }
  }

  // Four strips that do not share vertices, so the ridge stays a hard edge.
  const strips = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
  ]
  for (const [a, b] of strips) {
    const base = pos.length / 3
    for (let i = 0; i <= N; i++) {
      const s = i / N
      const { x, pts } = section(s)
      for (const k of [a, b]) {
        pos.push(x, pts[k][0], pts[k][1])
        uv.push(pts[k][2], s)
      }
    }
    for (let i = 0; i < N; i++) {
      const p = base + i * 2
      idx.push(p, p + 2, p + 1, p + 1, p + 2, p + 3)
    }
  }

  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

/** The same blade above and below the wing, so both faces look finished. */
export function doubleBlade(spec: Parameters<typeof bladeGeometry>[0], offset: number) {
  const upper = bladeGeometry(spec)
  const lower = upper.clone().scale(1, -1, 1)
  const index = lower.getIndex()!
  for (let i = 0; i < index.count; i += 3) {
    const b = index.getX(i + 1)
    index.setX(i + 1, index.getX(i + 2))
    index.setX(i + 2, b)
  }
  lower.computeVertexNormals()
  upper.translate(0, offset, 0)
  lower.translate(0, -offset, 0)
  return mergeGeometries([upper, lower])
}

/* ── Hull ──────────────────────────────────────────────────────────────────
   The body and neck are one swept tube. Plates are patches of that tube. */
type Table = Array<[number, number]>
export type Hull = (t: number, a: number) => { p: THREE.Vector3; n: THREE.Vector3; c: THREE.Vector3 }

const profile = (table: Table, t: number) => {
  for (let i = 1; i < table.length; i++) {
    if (t <= table[i][0]) {
      const [t0, r0] = table[i - 1]
      const [t1, r1] = table[i]
      return r0 + (r1 - r0) * smooth(t0, t1, t)
    }
  }
  return table[table.length - 1][1]
}

const X = new THREE.Vector3(1, 0, 0)

/** Point and outward normal on the hull. a = 0 is the back, a = π the belly. */
function createHull(points: Array<[number, number, number]>, RX: Table, RY: Table): Hull {
  const spine = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(...p)),
    false,
    "centripetal",
  )
  return (t, a) => {
    const k = Math.min(1, Math.max(0, t))
    const c = spine.getPoint(k)
    const tan = spine.getTangent(k)
    const up = new THREE.Vector3().crossVectors(tan, X).normalize()
    // Slightly squared cross-section: machined, not organic.
    const s = Math.sin(a)
    const o = Math.cos(a)
    const e = 0.86
    const sx = Math.sign(s) * Math.pow(Math.abs(s), e)
    const cy = Math.sign(o) * Math.pow(Math.abs(o), e)
    const rx = profile(RX, k)
    const ry = profile(RY, k)
    const p = c
      .clone()
      .addScaledVector(X, rx * sx)
      .addScaledVector(up, ry * cy)
    const n = new THREE.Vector3()
      .addScaledVector(X, s / rx)
      .addScaledVector(up, o / ry)
      .normalize()
    return { p, n, c }
  }
}

export const hulls = {
  /** vietsolve.com: compact, short neck. */
  brand: createHull(
    [
      [0, -0.34, -1.12],
      [0, -0.2, -0.62],
      [0, -0.04, -0.06],
      [0, 0.05, 0.32],
      [0, 0.27, 0.6],
      [0, 0.53, 0.72],
      [0, 0.74, 0.8],
    ],
    [
      [0, 0.07],
      [0.14, 0.16],
      [0.34, 0.225],
      [0.52, 0.28],
      [0.63, 0.255],
      [0.73, 0.175],
      [0.83, 0.12],
      [1, 0.1],
    ],
    [
      [0, 0.05],
      [0.14, 0.12],
      [0.34, 0.205],
      [0.52, 0.285],
      [0.63, 0.265],
      [0.73, 0.185],
      [0.83, 0.132],
      [1, 0.108],
    ],
  ),
  /** vietsolve.vn: long S-shaped neck, deep chest, drawn-out waist. */
  lac: createHull(
    [
      [0, -0.26, -1.3],
      [0, -0.18, -0.72],
      [0, -0.06, -0.1],
      [0, 0.02, 0.34],
      [0, 0.32, 0.72],
      [0, 0.76, 0.74],
      [0, 1.06, 0.94],
    ],
    [
      [0, 0.055],
      [0.14, 0.135],
      [0.34, 0.215],
      [0.5, 0.285],
      [0.62, 0.24],
      [0.73, 0.145],
      [0.84, 0.095],
      [1, 0.082],
    ],
    [
      [0, 0.045],
      [0.14, 0.105],
      [0.34, 0.2],
      [0.5, 0.3],
      [0.62, 0.255],
      [0.73, 0.155],
      [0.84, 0.105],
      [1, 0.09],
    ],
  ),
}

/** One armour plate: a raised, bevelled patch of the hull with a gap around it. */
export function plateGeometry(
  hull: Hull,
  t0: number,
  t1: number,
  a0: number,
  a1: number,
  { th = 0.028, gap = 0.012, lift = 0.018, chevron = 0 } = {},
) {
  const NU = 7
  const NV = 9
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  const mid = (a0 + a1) / 2

  const at = (u: number, v: number, off: number) => {
    const a = a0 + (a1 - a0) * v
    const t = t0 + (t1 - t0) * u + chevron * Math.cos(a)
    const { p, n } = hull(t, a)
    // The rear edge rides over the plate behind it.
    return p.addScaledVector(n, off + lift * (1 - u))
  }
  const ru = Math.min(0.3, gap / (t1 - t0) / 1.9)
  const rv = Math.min(0.2, gap / Math.abs(a1 - a0) / 0.26)
  const bu = ru * 1.9
  const bv = rv * 1.9
  const axis = (n: number, r: number, b: number) => {
    const list = [
      [r, 0],
      [b, 1],
    ]
    for (let i = 1; i < n; i++) list.push([b + ((1 - 2 * b) * i) / n, 1])
    list.push([1 - b, 1], [1 - r, 0])
    return list
  }
  const us = axis(NU, ru, bu)
  const vs = axis(NV, rv, bv)
  for (const [u, hu] of us)
    for (const [v, hv] of vs) {
      const p = at(u, v, hu && hv ? th : -0.01)
      pos.push(p.x, p.y, p.z)
      uv.push(v, u)
    }
  const W = vs.length
  for (let i = 0; i < us.length - 1; i++)
    for (let j = 0; j < W - 1; j++) {
      const p = i * W + j
      idx.push(p, p + W, p + 1, p + 1, p + W, p + W + 1)
    }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  const out = toCreasedNormals(g, 0.5)
  const c = hull((t0 + t1) / 2 + chevron * Math.cos(mid), mid)
  // Pivot at the plate centre so an exploded plate can tumble in place.
  out.translate(-c.p.x, -c.p.y, -c.p.z)
  return { geometry: out, center: c.p, normal: c.n }
}

/** The dark inner hull that shows through the gaps between plates. */
export function innerHullGeometry(hull: Hull) {
  const NT = 60
  const NA = 28
  const pos: number[] = []
  const idx: number[] = []
  for (let i = 0; i <= NT; i++)
    for (let j = 0; j <= NA; j++) {
      const { p, n } = hull(i / NT, (j / NA) * Math.PI * 2)
      p.addScaledVector(n, -0.016)
      pos.push(p.x, p.y, p.z)
    }
  for (let i = 0; i < NT; i++)
    for (let j = 0; j < NA; j++) {
      const p = i * (NA + 1) + j
      idx.push(p, p + NA + 1, p + 1, p + 1, p + NA + 1, p + NA + 2)
    }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

/* ── Faceted loft ──────────────────────────────────────────────────────────
   Skull, beak and wing-arm armour: polygon sections joined with flat facets. */
export function loftGeometry(sections: Array<Array<[number, number, number]>>, crease = 0.3) {
  const n = sections[0].length
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  sections.forEach((ring, i) =>
    ring.forEach((p, j) => {
      pos.push(...p)
      uv.push(j / n, i / (sections.length - 1))
    }),
  )
  for (let i = 0; i < sections.length - 1; i++)
    for (let j = 0; j < n; j++) {
      const a = i * n + j
      const b = i * n + ((j + 1) % n)
      idx.push(a, b, a + n, b, b + n, a + n)
    }
  for (const [ring, flip] of [
    [0, true],
    [sections.length - 1, false],
  ] as const) {
    const base = ring * n
    for (let j = 1; j < n - 1; j++)
      idx.push(...(flip ? [base, base + j + 1, base + j] : [base, base + j, base + j + 1]))
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return toCreasedNormals(g, crease)
}

/** Armour segment along a wing bone: a blunt aerofoil from p0 to p1. */
export function armGeometry(p0: THREE.Vector3, p1: THREE.Vector3, r0: number, r1: number) {
  const dir = p1.clone().sub(p0)
  const len = dir.length()
  dir.normalize()
  const back = new THREE.Vector3(0, 1, 0).cross(dir).normalize() // points to −Z-ish
  if (back.z > 0) back.negate()
  const up = new THREE.Vector3(0, 1, 0)
  // Section: sharp leading edge, thick shoulder, thin tail under the feathers.
  const shape: Array<[number, number]> = [
    [-1.15, 0],
    [-0.5, 0.62],
    [0.35, 0.66],
    [1.5, 0.24],
    [1.5, -0.12],
    [0.35, -0.5],
    [-0.5, -0.46],
  ]
  shape.reverse() // counter-clockwise around the bone, so facets face out
  const ring = (s: number, r: number, inset: number) => {
    const c = p0.clone().addScaledVector(dir, len * s)
    return shape.map(([b, u]) => {
      const p = c
        .clone()
        .addScaledVector(back, b * r * inset)
        .addScaledVector(up, u * r * inset)
      return [p.x, p.y, p.z] as [number, number, number]
    })
  }
  const r = (s: number) => r0 + (r1 - r0) * s
  return loftGeometry(
    [ring(0.02, r(0), 0.8), ring(0.07, r(0.07), 1), ring(0.93, r(0.93), 1), ring(0.98, r(1), 0.8)],
    0.25,
  )
}
