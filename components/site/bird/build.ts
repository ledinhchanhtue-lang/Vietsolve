import * as THREE from "three"
import {
  armGeometry,
  bladeGeometry,
  doubleBlade,
  hulls,
  innerHullGeometry,
  loftGeometry,
  plateGeometry,
} from "./geometry"
import { fuse, type Piece } from "./fuse"
import { createMaterials, glowTexture, seeded, type BirdMaterials, type Livery } from "./materials"

/** Places a callout line can point at. */
export type AnchorName = "eye" | "core" | "wing" | "wrist" | "chest" | "tail"

export type BirdPose = {
  /** 0 = wings level, + up, − down (radians at the shoulder). */
  flap: number
  /** 0 = closed armour, 1 = fully taken apart. */
  explode: number
  /** 0 = feathers folded together, 1 = full fan. */
  spread: number
  /** Brightness of circuits, eye and core. */
  power: number
}

type Part = {
  mesh: THREE.Object3D
  home: THREE.Vector3
  dir: THREE.Vector3
  dist: number
  delay: number
  turn: THREE.Vector3
  rest: THREE.Euler
}
type Feather = { mesh: THREE.Object3D; open: number; closed: number }

const ease = (x: number) => x * x * (3 - 2 * x)
const clamp = (x: number) => Math.min(1, Math.max(0, x))

export function buildBird(livery: Livery = "brand", coreGain = 1, mat: BirdMaterials = createMaterials(livery)) {
  const lac = livery === "lac"
  const hull = hulls[livery]
  const rnd = seeded(4242)
  const root = new THREE.Group()
  const parts: Part[] = []
  const pieces: Piece[] = []
  const feathers: Feather[] = []
  const anchors = {} as Record<AnchorName, THREE.Object3D>
  const spins: THREE.Object3D[] = []
  const glows: Array<{ sprite: THREE.Sprite; size: number }> = []

  /** Adds a piece. What comes back only holds its place; fuse() below draws all of them. */
  const add = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material) => {
    const at = new THREE.Object3D()
    at.castShadow = true
    parent.add(at)
    pieces.push({ at, geometry, material })
    return at
  }
  const part = (mesh: THREE.Object3D, dir: THREE.Vector3, dist: number, delay = rnd() * 0.3) => {
    parts.push({
      mesh,
      home: mesh.position.clone(),
      dir: dir.clone().normalize(),
      dist,
      delay,
      turn: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(1.1),
      rest: mesh.rotation.clone(),
    })
    return mesh
  }
  const anchor = (name: AnchorName, parent: THREE.Object3D, at: [number, number, number]) => {
    const o = new THREE.Object3D()
    o.position.set(...at)
    parent.add(o)
    anchors[name] = o
  }

  /* Glow: added light only, so it also works on a transparent canvas. */
  const glowMap = glowTexture(livery)
  const glow = (parent: THREE.Object3D, at: [number, number, number], size: number) => {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowMap,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneFactor,
        blendSrcAlpha: THREE.ZeroFactor,
        blendDstAlpha: THREE.OneFactor,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    sprite.position.set(...at)
    parent.add(sprite)
    glows.push({ sprite, size })
    return sprite
  }

  /* ── Body ─────────────────────────────────────────────────────────────── */
  // The lining is the one see-through piece, so it stays a mesh of its own.
  const inner = new THREE.Mesh(innerHullGeometry(hull), mat.inner)
  inner.receiveShadow = true
  root.add(inner)

  const P = Math.PI
  // Frame: ribs, spine and keel. Hidden by the armour, revealed when it opens.
  const inside = (t: number, a: number, k: number) => {
    const { p, c } = hull(t, a)
    return new THREE.Vector3(c.x, c.y, c.z).lerp(new THREE.Vector3(p.x, p.y, p.z), k)
  }
  const tube = (pts: THREE.Vector3[], r: number, closed: boolean, m: THREE.Material) => {
    const curve = new THREE.CatmullRomCurve3(pts, closed)
    add(root, new THREE.TubeGeometry(curve, closed ? 40 : 60, r, 6, closed), m).castShadow = false
  }
  for (let t = 0.08; t < 0.97; t += 0.074)
    tube(
      Array.from({ length: 14 }, (_, i) => inside(t, (i / 14) * P * 2, 0.8)),
      0.011,
      true,
      mat.steel,
    )
  for (const a of [0, P, P * 0.62, -P * 0.62])
    tube(
      Array.from({ length: 16 }, (_, i) => inside(0.03 + (i / 15) * 0.94, a, 0.8)),
      a ? 0.012 : 0.022,
      false,
      mat.dark,
    )
  const rows = [0.03, 0.15, 0.27, 0.385, 0.49, 0.585, 0.665]
  for (let i = 0; i < rows.length - 1; i++) {
    const [t0, t1] = [rows[i], rows[i + 1]]
    const front = i >= 2
    const segs: Array<[number, number, THREE.Material]> = [
      [-0.5, 0.5, mat.dark],
      [0.5, 1.45, mat.plate],
      [-1.45, -0.5, mat.plate],
      [1.45, P - 0.62, i >= 4 ? mat.enamel : i % 2 ? mat.dark : mat.steel],
      [-(P - 0.62), -1.45, i >= 4 ? mat.enamel : i % 2 ? mat.dark : mat.steel],
      [P - 0.62, P + 0.62, front ? mat.enamel : mat.steel],
    ]
    for (const [a0, a1, m] of segs) {
      const { geometry, center, normal } = plateGeometry(hull, t0, t1, a0, a1, { chevron: 0.028 })
      const mesh = add(root, geometry, m)
      mesh.position.copy(center)
      part(mesh, normal.clone().add(new THREE.Vector3(0, 0, (i - 3) * 0.16)), 0.62)
    }
  }
  // Neck: overlapping collars
  const collars = [0.675, 0.735, 0.79, 0.84, 0.89, 0.935, 0.98]
  for (let i = 0; i < collars.length - 1; i++) {
    const [t0, t1] = [collars[i], collars[i + 1]]
    for (const [a0, a1, m] of [
      [-0.75, 0.75, mat.enamel],
      [0.75, 2.2, mat.steel],
      [-2.2, -0.75, mat.steel],
      [2.2, 2 * P - 2.2, i % 2 ? mat.dark : mat.steel],
    ] as Array<[number, number, THREE.Material]>) {
      const { geometry, center, normal } = plateGeometry(hull, t0, t1, a0, a1, {
        th: 0.018,
        gap: 0.007,
        lift: 0.012,
        chevron: 0.012,
      })
      const mesh = add(root, geometry, m)
      mesh.position.copy(center)
      part(mesh, normal.clone().add(new THREE.Vector3(0, 0.5 + i * 0.12, 0.1)), 0.42)
    }
  }

  // Reactor behind the chest plates
  const coreAt = hull(0.5, 0).c
  const core = add(root, new THREE.IcosahedronGeometry(0.17, 1), mat.glow)
  core.position.copy(coreAt)
  core.castShadow = false
  for (const [r, tilt] of [
    [0.235, 0.3],
    [0.27, 1.3],
  ]) {
    const ring = add(root, new THREE.TorusGeometry(r, 0.012, 8, 48), mat.steel)
    ring.position.copy(coreAt)
    ring.rotation.x = tilt
  }
  const coreGlow = glow(root, [coreAt.x, coreAt.y, coreAt.z], 1.9)
  anchor("core", root, [coreAt.x, coreAt.y, coreAt.z])
  const belly = hull(0.55, P)
  anchor("chest", root, [belly.p.x, belly.p.y, belly.p.z])

  /* ── Head ─────────────────────────────────────────────────────────────── */
  const head = new THREE.Group()
  const top = hull(1, 0).c
  head.position.set(0, top.y + 0.03, top.z + 0.03)
  head.rotation.x = -0.12
  root.add(head)

  type P3 = [number, number, number]
  const ring = (z: number, w: number, h: number, y = 0, flat = 0.62): P3[] => [
    [w * flat, y + h, z],
    [-w * flat, y + h, z],
    [-w, y + h * 0.25, z],
    [-w * 0.86, y - h * 0.6, z],
    [-w * 0.42, y - h, z],
    [w * 0.42, y - h, z],
    [w * 0.86, y - h * 0.6, z],
    [w, y + h * 0.25, z],
  ]
  const skull = add(
    head,
    loftGeometry([
      ring(-0.2, 0.05, 0.05, 0.02),
      ring(-0.13, 0.115, 0.115, 0.02),
      ring(0.0, 0.132, 0.128, 0.01),
      ring(0.12, 0.108, 0.1, -0.005),
      ring(0.2, 0.07, 0.062, -0.02),
    ]),
    mat.steel,
  )
  part(skull, new THREE.Vector3(0, 1, 0.3), 0.3, 0.05)

  const beakRings = lac
    ? [
        ring(0.185, 0.062, 0.05, -0.008, 0.4),
        // One long, slightly hooked curve
        ...Array.from({ length: 9 }, (_, i) => {
          const u = i / 8
          const r = 0.043 * Math.pow(1 - u, 0.8) + 0.003
          return ring(0.34 + 1.04 * u, r, r * 0.88, 0.004 + 0.03 * u - 0.1 * u * u * u, 0.34)
        }),
      ]
    : [
        ring(0.185, 0.068, 0.05, -0.008, 0.4),
        ring(0.3, 0.043, 0.036, -0.004, 0.35),
        ring(0.58, 0.022, 0.02, -0.006, 0.3),
        ring(0.94, 0.003, 0.004, -0.03, 0.3),
      ]
  const beak = add(head, loftGeometry(beakRings), mat.steel)
  part(beak, new THREE.Vector3(0, 0.25, 1), 0.42, 0.02)
  const jaw = add(
    head,
    loftGeometry([
      ring(0.18, 0.052, 0.022, -0.062, 0.5),
      ring(0.32, 0.03, 0.014, -0.05, 0.4),
      ring(lac ? 1.12 : 0.76, 0.004, 0.004, lac ? -0.045 : -0.036, 0.3),
    ]),
    mat.dark,
  )
  part(jaw, new THREE.Vector3(0, -0.6, 1), 0.36, 0.08)

  for (const side of [1, -1]) {
    // Enamel brow, swept from beak to nape
    const brow = add(
      head,
      loftGeometry([
        ring(-0.24, 0.012, 0.008, 0.075, 0.5),
        ring(-0.05, 0.03, 0.034, 0.062, 0.5),
        ring(0.1, 0.022, 0.022, 0.045, 0.5),
        ring(0.215, 0.006, 0.006, 0.012, 0.5),
      ]),
      mat.enamel,
    )
    brow.position.x = side * 0.1
    part(brow, new THREE.Vector3(side, 0.5, 0), 0.26, 0.12)

    const socket = add(head, new THREE.TorusGeometry(0.036, 0.011, 8, 28), mat.dark)
    socket.position.set(side * 0.124, 0.012, 0.055)
    socket.rotation.y = side * (P / 2 - 0.2)
    const eye = add(head, new THREE.SphereGeometry(0.026, 16, 12), mat.glow)
    eye.position.set(side * 0.12, 0.012, 0.055)
    eye.castShadow = false
    glow(head, [side * 0.15, 0.012, 0.062], 0.34)
  }
  anchor("eye", head, [-0.13, 0.012, 0.055])

  // Crest: the swept blades every Lạc bird carries
  const crest = lac
    ? [
        [1.36, 0.17, 0.6, 0],
        [1.24, 0.16, 0.42, 0.04],
        [1.24, 0.16, 0.42, -0.04],
        [1.02, 0.14, 0.24, 0.065],
        [1.02, 0.14, 0.24, -0.065],
        [0.74, 0.12, 0.06, 0.085],
        [0.74, 0.12, 0.06, -0.085],
      ]
    : [
        [0.62, 0.1, 0.34, 0],
        [0.5, 0.085, 0.16, 0.045],
        [0.5, 0.085, 0.16, -0.045],
        [0.36, 0.07, 0.02, 0.07],
        [0.36, 0.07, 0.02, -0.07],
      ]
  crest.forEach(([len, w, lift, x], i) => {
    const pivot = new THREE.Group()
    pivot.position.set(x, 0.1 - i * 0.012, -0.1)
    // +X along the blade → point it backwards, then roll it on edge.
    pivot.rotation.set(0, P / 2, 0)
    const blade = add(
      pivot,
      bladeGeometry({ len, width: w, thick: 0.014, droop: lac ? 0 : -0.18, sweep: lac ? 0.16 : 0 }),
      lac ? mat.flight[i % 3] : i % 2 ? mat.covert[0] : mat.flight[0],
    )
    // Roll first, then lift: the plume rises in the plane of the head.
    if (lac) blade.rotation.order = "ZXY"
    blade.rotation.set(P / 2 + (x ? Math.sign(x) * 0.5 : 0), 0, 0)
    blade.rotation.z = lift
    head.add(pivot)
    part(pivot, new THREE.Vector3(x * 3, 0.9, -0.8), 0.34, 0.1 + i * 0.03)
  })

  /* ── Tail ─────────────────────────────────────────────────────────────── */
  const tail = new THREE.Group()
  const root0 = hull(0, 0).c
  tail.position.set(0, root0.y, root0.z + 0.05)
  tail.rotation.x = -0.2
  root.add(tail)
  const N_TAIL = lac ? 11 : 9
  for (let i = 0; i < N_TAIL; i++) {
    const k = i / (N_TAIL - 1) - 0.5
    const pivot = new THREE.Group()
    pivot.position.set(k * 0.12, 0.012 * ((N_TAIL - 1) / 2 - Math.abs(i - (N_TAIL - 1) / 2)), 0)
    tail.add(pivot)
    const len = lac ? 2.7 - Math.abs(k) * 2.1 : 1.95 - Math.abs(k) * 0.95
    const blade = add(
      pivot,
      bladeGeometry({ len, width: 0.165, droop: 0.1, sweep: k > 0 ? 0.04 : -0.04 }),
      mat.flight[i % 3],
    )
    // Outer feathers of the long tail stand on edge, so it reads from the side.
    blade.rotation.x = k * (lac ? 2.3 : 0.7)
    feathers.push({ mesh: pivot, open: P / 2 - k * (lac ? 0.95 : 1.25), closed: P / 2 - k * 0.3 })
    part(blade, new THREE.Vector3(1, 0, 0), 0.7, Math.abs(k) * 0.3)
    if (i % 2 === 0) {
      const cover = add(
        pivot,
        bladeGeometry({ len: len * 0.42, width: 0.15, droop: 0.06, sweep: 0 }),
        mat.steelFeather,
      )
      cover.position.y = 0.035
      cover.rotation.x = k * (lac ? 2.3 : 0.7)
      part(cover, new THREE.Vector3(0.5, 1, 0), 0.35)
    }
  }
  anchor("tail", tail, [0, 0.05, -0.8])

  /* ── Wings ────────────────────────────────────────────────────────────── */
  const joints: Array<Record<"mirror" | "shoulder" | "elbow" | "wrist", THREE.Group>> = []
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)

  const makeWing = (side: 1 | -1) => {
    const mirror = new THREE.Group()
    mirror.scale.x = side
    root.add(mirror)
    const shoulder = new THREE.Group()
    shoulder.position.set(0.25, 0.14, 0.24)
    mirror.add(shoulder)
    const E = lac ? V(0.66, 0, -0.14) : V(0.62, 0, -0.12)
    const Wr = lac ? V(0.84, 0, 0.3) : V(0.72, 0, 0.24)
    const T = lac ? V(0.68, 0, -0.14) : V(0.62, 0, -0.1)
    const elbow = new THREE.Group()
    elbow.position.copy(E)
    shoulder.add(elbow)
    const wrist = new THREE.Group()
    wrist.position.copy(Wr)
    elbow.add(wrist)
    joints.push({ mirror, shoulder, elbow, wrist })

    const bones: Array<[THREE.Group, THREE.Vector3, number, number, number]> = [
      [shoulder, E, 0.155, 0.135, 2],
      [elbow, Wr, 0.138, 0.112, 3],
      [wrist, T, 0.112, 0.045, 3],
    ]
    for (const [g, end, r0, r1, n] of bones) {
      // Rod and piston: the structure you see once the armour lifts off
      const len = end.length()
      const rod = add(g, new THREE.CylinderGeometry(0.026, 0.03, len, 12), mat.dark)
      rod.position.copy(end).multiplyScalar(0.5)
      rod.quaternion.setFromUnitVectors(V(0, 1, 0), end.clone().normalize())
      const piston = add(g, new THREE.CylinderGeometry(0.013, 0.013, len * 0.8, 10), mat.steel)
      piston.position.copy(rod.position).add(V(0, -0.045, -0.03))
      piston.quaternion.copy(rod.quaternion)

      for (let i = 0; i < n; i++) {
        const [s0, s1] = [i / n, (i + 1) / n]
        const arm = add(
          g,
          armGeometry(
            end.clone().multiplyScalar(s0),
            end.clone().multiplyScalar(s1),
            r0 + (r1 - r0) * s0,
            r0 + (r1 - r0) * s1,
          ),
          i === 1 && n === 3 ? mat.dark : mat.steel,
        )
        part(arm, V(0.1, 0.75, 0.9), 0.34, 0.05 + i * 0.08)
        // Bolts
        const mid = end.clone().multiplyScalar((s0 + s1) / 2)
        const r = r0 + (r1 - r0) * ((s0 + s1) / 2)
        const bolt = add(arm, new THREE.CylinderGeometry(0.016, 0.016, 0.014, 6), mat.dark)
        bolt.position.copy(mid).add(V(0, r * 0.66, -r * 0.05))
      }
      // Joint hub with a lit ring
      const hub = add(g, new THREE.CylinderGeometry(r0 * 0.6, r0 * 0.6, r0 * 1.5, 20), mat.dark)
      hub.castShadow = false
      const lit = add(g, new THREE.TorusGeometry(r0 * 0.4, 0.009, 8, 28), mat.glow)
      lit.rotation.x = P / 2
      lit.position.y = r0 * 0.76
      lit.castShadow = false
    }

    type Spec = { g: THREE.Group; end: THREE.Vector3; s: number; open: number; len: number }
    const specs: Spec[] = []
    const run = (
      g: THREE.Group,
      end: THREE.Vector3,
      n: number,
      s: [number, number],
      angle: [number, number],
      len: [number, number],
      curve = 1,
    ) => {
      for (let i = 0; i < n; i++) {
        const k = n === 1 ? 0 : i / (n - 1)
        const kk = Math.pow(k, curve)
        specs.push({
          g,
          end,
          s: s[0] + (s[1] - s[0]) * k,
          open: angle[0] + (angle[1] - angle[0]) * kk,
          len: len[0] + (len[1] - len[0]) * Math.sin((k * P) / 2),
        })
      }
    }
    if (lac) {
      run(shoulder, E, 5, [0.14, 0.94], [1.72, 1.54], [0.84, 1.04])
      run(elbow, Wr, 6, [0.08, 0.92], [1.5, 1.22], [1.1, 1.4])
      run(wrist, T, 9, [0.03, 1], [1.13, 0.08], [1.5, 2.12], 0.92)
    } else {
      run(shoulder, E, 4, [0.18, 0.92], [1.66, 1.5], [0.78, 0.92])
      run(elbow, Wr, 5, [0.1, 0.9], [1.46, 1.2], [0.98, 1.16])
      run(wrist, T, 8, [0.04, 1], [1.1, 0.1], [1.26, 1.62], 0.92)
    }

    specs.forEach((f, i) => {
      const pivot = new THREE.Group()
      pivot.position
        .copy(f.end)
        .multiplyScalar(f.s)
        .add(V(0, -0.012 - i * 0.0012, -0.03))
      f.g.add(pivot)
      const primary = f.g === wrist
      const flight = add(
        pivot,
        bladeGeometry({
          len: f.len,
          width: primary ? 0.17 : 0.185,
          droop: primary ? (lac ? -0.15 : -0.09) : 0.03,
          sweep: 0.07,
        }),
        mat.flight[i % 3],
      )
      flight.rotation.x = -0.16
      part(flight, V(1, 0.05, 0), 0.62, 0.05 + (i / specs.length) * 0.3)

      const covert = add(
        pivot,
        doubleBlade({ len: f.len * (lac ? 0.6 : 0.54), width: 0.18, droop: 0, sweep: 0.05 }, 0.034),
        mat.covert[i % 2],
      )
      covert.rotation.x = -0.16
      part(covert, V(0.35, 1, 0), 0.34, 0.02 + (i / specs.length) * 0.3)

      const scale = add(
        pivot,
        doubleBlade({ len: f.len * 0.3, width: 0.185, droop: 0, sweep: 0.03 }, 0.064),
        mat.steelFeather,
      )
      scale.rotation.x = -0.16
      part(scale, V(0.1, 1, 0), 0.6, (i / specs.length) * 0.3)

      feathers.push({ mesh: pivot, open: f.open, closed: f.open * 0.35 + 1.62 * 0.65 })
    })

    // Bronze-drum engine on the shoulder: the sun turns inside its rings.
    if (mat.drum) {
      const drum = new THREE.Group()
      drum.position.set(0.352, -0.04, 0.1)
      drum.rotation.set(0, P / 2 + 0.06, 0)
      mirror.add(drum)
      const face = add(drum, new THREE.CircleGeometry(0.3, 56), mat.drum)
      face.position.z = 0.03
      spins.push(face)
      const well = add(drum, new THREE.CylinderGeometry(0.325, 0.24, 0.16, 40), mat.dark)
      well.rotation.x = P / 2
      well.position.z = -0.055
      for (const [r, w] of [
        [0.318, 0.022],
        [0.211, 0.008],
      ])
        add(drum, new THREE.TorusGeometry(r, w, 10, 56), mat.steel).position.z = 0.034
      part(drum, V(1, -0.3, 0.2), 0.5, 0.05)
      glow(drum, [0, 0, 0.09], 0.42)
    }

    if (side === 1) {
      anchor("wing", elbow, [0.4, 0.1, -0.35])
      anchor("wrist", wrist, [0.2, 0.08, 0.04])
    }
    glow(elbow, [0, 0.1, 0], 0.3)
    glow(wrist, [0, 0.1, 0], 0.26)
  }
  makeWing(1)
  makeWing(-1)

  const lit = [...mat.flight, ...mat.covert]

  let whole = false
  const placeParts = (explode: number, spread: number) => {
    for (const f of feathers) {
      f.mesh.rotation.y = f.closed + (f.open - f.closed) * spread
      f.mesh.updateMatrix()
    }
    for (const p of parts) {
      const e = explode <= 0 ? 0 : ease(clamp(explode * 1.3 - p.delay))
      p.mesh.position.copy(p.home).addScaledVector(p.dir, p.dist * e)
      p.mesh.rotation.set(
        p.rest.x + p.turn.x * e * 0.35,
        p.rest.y + p.turn.y * e * 0.35,
        p.rest.z + p.turn.z * e * 0.35,
      )
      p.mesh.updateMatrix()
    }
  }
  placeParts(0, 1)
  const fused = fuse(root, pieces)
  // Pieces only move when placeParts() moves them; the turning ones are the exception.
  const turning = new Set<THREE.Object3D>([core, ...spins])
  for (const o of [...pieces.map((p) => p.at), ...parts.map((p) => p.mesh), ...feathers.map((f) => f.mesh)])
    if (!turning.has(o)) {
      o.updateMatrix()
      o.matrixAutoUpdate = false
    }

  /** Drive every joint and plate from one pose. */
  function setPose({ flap, explode, spread, power }: BirdPose, t: number) {
    for (const { shoulder, elbow, wrist } of joints) {
      // Each joint lags the one before it: that is what reads as a wing beat.
      shoulder.rotation.z = flap * 0.8
      shoulder.rotation.x = -flap * 0.12
      elbow.rotation.z = flap * 0.35 - 0.1
      wrist.rotation.z = flap * 0.45 - 0.06
    }
    const closed = explode < 0.001 && spread > 0.999
    if (!closed || !whole) placeParts(closed ? 0 : explode, closed ? 1 : spread)
    whole = closed
    for (const o of spins) o.rotation.z = t * 0.3
    core.rotation.set(t * 0.5, t * 0.7, 0)
    const beat = 1 + Math.sin(t * 2.4) * 0.12
    for (const { sprite, size } of glows) {
      sprite.scale.setScalar(size * beat * (0.6 + power * 0.4))
      sprite.material.color.setScalar(Math.min(1, power))
    }
    // The dark lining clears as the armour lifts, so the frame and reactor show.
    const lining = 1 - clamp(explode * 3.2)
    inner.visible = lining > 0.02
    mat.inner.opacity = lining
    // The reactor only shows once the chest opens.
    coreGlow.material.color.setScalar(coreGain * power * clamp(explode * 2.2))
    for (const m of lit) m.emissiveIntensity = 1.5 * power * (0.85 + 0.15 * Math.sin(t * 3))
  }

  function dispose() {
    fused.dispose()
    inner.geometry.dispose()
    glowMap.dispose()
    for (const m of [
      ...lit,
      mat.steelFeather,
      ...(mat.drum ? [mat.drum] : []),
      mat.plate,
      mat.steel,
      mat.dark,
      mat.inner,
      mat.enamel,
      mat.glow,
    ] as THREE.MeshStandardMaterial[]) {
      for (const k of ["map", "roughnessMap", "emissiveMap"] as const) m[k]?.dispose()
      m.dispose()
    }
  }

  return { root, skin: fused.mesh, head, anchors, setPose, dispose }
}

export type SteelBird = ReturnType<typeof buildBird>
