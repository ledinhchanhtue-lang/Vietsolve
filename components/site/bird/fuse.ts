import * as THREE from "three"
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"

type Bin = { material: THREE.Material; cast: boolean; pieces: THREE.BufferGeometry[] }

/** A copy of one part, placed in the space of its joint. */
function placed(mesh: THREE.Mesh, m: THREE.Matrix4) {
  const src = mesh.geometry as THREE.BufferGeometry
  const n = src.attributes.position.count
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", src.attributes.position.clone())
  g.setAttribute("normal", src.attributes.normal.clone())
  g.setAttribute("uv", src.attributes.uv?.clone() ?? new THREE.Float32BufferAttribute(n * 2, 2))
  const index = src.index ? Array.from(src.index.array) : Array.from({ length: n }, (_, i) => i)
  g.setIndex(index)
  return g.applyMatrix4(m)
}

/**
 * Merges the parts that hang on each joint into one mesh per material.
 * `show(true)` swaps the loose parts for the merged copy, `show(false)` swaps back.
 * Call it with every part in its closed position. Anything in `keep` stays as it is.
 */
export function fuse(joints: THREE.Object3D[], keep: Set<THREE.Object3D>) {
  const isJoint = new Set(joints)
  const swaps: Array<{ joint: THREE.Object3D; loose: THREE.Object3D[]; solid: THREE.Mesh[] }> = []

  for (const joint of new Set(joints)) {
    const bins = new Map<string, Bin>()
    const loose: THREE.Object3D[] = []
    for (const child of joint.children) {
      if (isJoint.has(child) || keep.has(child)) continue
      const meshes: Array<[THREE.Mesh, THREE.Matrix4]> = []
      let mixed = false
      const walk = (o: THREE.Object3D, parent: THREE.Matrix4) => {
        o.updateMatrix()
        const m = parent.clone().multiply(o.matrix)
        if (o instanceof THREE.Mesh) meshes.push([o, m])
        else if (!(o instanceof THREE.Group)) mixed = true
        if (isJoint.has(o) || keep.has(o)) mixed = true
        for (const c of o.children) walk(c, m)
      }
      walk(child, new THREE.Matrix4())
      // Lights, callout points and anything that moves by itself stay on the joint.
      if (mixed || !meshes.length) continue
      loose.push(child)
      for (const [mesh, m] of meshes) {
        const material = mesh.material as THREE.Material
        const id = material.uuid + mesh.castShadow
        const bin = bins.get(id) ?? { material, cast: mesh.castShadow, pieces: [] }
        bin.pieces.push(placed(mesh, m))
        bins.set(id, bin)
      }
    }
    const solid = [...bins.values()].map(({ material, cast, pieces }) => {
      const mesh = new THREE.Mesh(mergeGeometries(pieces), material)
      pieces.forEach((g) => g.dispose())
      mesh.castShadow = cast
      mesh.receiveShadow = true
      return mesh
    })
    swaps.push({ joint, loose, solid })
  }

  return {
    show(on: boolean) {
      for (const { joint, loose, solid } of swaps) {
        if (!loose.length) continue
        joint.remove(...(on ? loose : solid))
        joint.add(...(on ? solid : loose))
      }
    },
    dispose() {
      for (const { solid } of swaps) for (const m of solid) m.geometry.dispose()
    },
  }
}
