import * as THREE from "three"

/** One piece of the bird: a shape that follows `at`. */
export type Piece = {
  at: THREE.Object3D
  geometry: THREE.BufferGeometry
  material: THREE.Material
}

/* Every vertex follows exactly one piece, so the four-bone blending of three.js would be wasted
   work: read one matrix and use it. */
Object.assign(THREE.ShaderChunk, {
  skinbase_vertex: "#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n#endif",
  skinning_vertex: "#ifdef USE_SKINNING\n\ttransformed = ( boneMatX * vec4( transformed, 1.0 ) ).xyz;\n#endif",
  skinnormal_vertex: "#ifdef USE_SKINNING\n\tobjectNormal = mat3( boneMatX ) * objectNormal;\n#endif",
})

/**
 * Draws all pieces with one mesh per material. The bird has more than 500 pieces; one by one they
 * cost about 570 draw calls a frame and stalled the page while the graphics card took them in.
 * The pieces still move freely: their positions go to the card as one small texture per frame.
 *
 * Add `mesh` to the scene itself, not to anything that moves. Call after placing every piece.
 */
export function fuse(root: THREE.Object3D, pieces: Piece[]) {
  root.updateMatrixWorld(true)
  const bins = new Map<string, { material: THREE.Material; cast: boolean; ids: number[] }>()
  pieces.forEach(({ at, material }, i) => {
    const key = material.uuid + at.castShadow
    const bin = bins.get(key) ?? { material, cast: at.castShadow, ids: [] }
    bin.ids.push(i)
    bins.set(key, bin)
  })

  const skeleton = new THREE.Skeleton(
    pieces.map((p) => p.at as THREE.Bone),
    pieces.map(() => new THREE.Matrix4()),
  )
  const mesh = new THREE.Group()
  for (const { material, cast, ids } of bins.values()) {
    let verts = 0
    let corners = 0
    for (const i of ids) {
      const g = pieces[i].geometry
      verts += g.attributes.position.count
      corners += g.index?.count ?? g.attributes.position.count
    }
    const position = new Float32Array(verts * 3)
    const normal = new Float32Array(verts * 3)
    const uv = new Float32Array(verts * 2)
    const piece = new Float32Array(verts)
    const index = new Uint32Array(corners)
    let v = 0
    let c = 0
    for (const i of ids) {
      const { at, geometry: g } = pieces[i]
      const n = g.attributes.position.count
      position.set(g.attributes.position.array, v * 3)
      normal.set(g.attributes.normal.array, v * 3)
      if (g.attributes.uv) uv.set(g.attributes.uv.array, v * 2)
      piece.fill(i, v, v + n)
      const from = g.index?.array
      const m = from?.length ?? n
      // The left wing is a mirror image: turn its triangles round, or they face inwards.
      const flip = at.matrixWorld.determinant() < 0
      for (let k = 0; k < m; k++) {
        const at3 = flip && k % 3 ? k + (k % 3 === 1 ? 1 : -1) : k
        index[c + k] = v + (from ? from[at3] : at3)
      }
      v += n
      c += m
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute("position", new THREE.BufferAttribute(position, 3))
    g.setAttribute("normal", new THREE.BufferAttribute(normal, 3))
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2))
    g.setAttribute("skinIndex", new THREE.BufferAttribute(piece, 1))
    g.setIndex(new THREE.BufferAttribute(index, 1))
    const part = new THREE.SkinnedMesh(g, material)
    part.bindMode = THREE.DetachedBindMode
    part.skeleton = skeleton
    part.castShadow = cast
    part.receiveShadow = true
    part.frustumCulled = false
    // Only used for sorting. Left out, three.js would measure every vertex of every piece.
    part.boundingSphere = new THREE.Sphere(undefined, 4)
    mesh.add(part)
  }

  return {
    mesh,
    dispose() {
      for (const m of mesh.children) (m as THREE.SkinnedMesh).geometry.dispose()
      skeleton.dispose()
    },
  }
}
