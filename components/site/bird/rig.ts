import * as THREE from "three"
import { buildBird, type SteelBird } from "./build"
import { createMaterials, type Livery, type StudioTone } from "./materials"
import { loadStudio, pause } from "./studio"

/** World units that fit the screen height at z = 0. */
export const VIEW = 5.2

/** A canvas with its light, its camera and the bird in it. */
export type Rig = {
  renderer: THREE.WebGLRenderer
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  key: THREE.DirectionalLight
  /** Moves the bird. */
  body: THREE.Group
  /** Canvas pixels per CSS pixel. Lowered once if this machine cannot keep up. */
  ratio: number
  /** Built, compiled and handed to the graphics card. */
  loaded: Promise<SteelBird>
  dispose: () => void
}

function makeRig(tone: StudioTone, livery: Livery): Rig {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  })
  const ratio = Math.min(devicePixelRatio, innerWidth < 768 ? 1.5 : 1.75)
  renderer.setPixelRatio(ratio)
  renderer.setClearColor(0, 0)
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = tone === "light" ? 1.02 : 1.1
  // Reading the shader log forces the browser to finish each compile in turn.
  renderer.debug.checkShaderErrors = false
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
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
  camera.position.z = VIEW / 2 / Math.tan(THREE.MathUtils.degToRad(13))

  const body = new THREE.Group()
  body.rotation.order = "YXZ"
  scene.add(body)

  let bird: SteelBird | undefined
  let env: THREE.Texture | null = null
  let gone = false
  const check = () => {
    if (gone) throw new Error("The bird is no longer needed")
  }
  // In steps with a breath in between, so the page keeps answering while the bird is made.
  const load = async () => {
    const room = loadStudio(tone).catch(() => null)
    await pause()
    check()
    const mat = createMaterials(livery)
    await pause()
    check()
    bird = buildBird(livery, tone === "light" ? 0.35 : 1, mat)
    // Turn around the chest, not around the tail.
    bird.root.position.set(0, 0.05, -0.05)
    body.add(bird.root)
    scene.add(bird.skin)
    scene.environment = env = await room
    if (gone) env?.dispose()
    check()
    await renderer.compileAsync(scene, camera)
    check()
    // Hand everything to the graphics card now, too small to be seen.
    body.scale.setScalar(1e-4)
    bird.setPose({ flap: 0, spread: 1, explode: 0, power: 1 }, 0)
    renderer.render(scene, camera)
    return bird
  }

  return {
    renderer,
    scene,
    camera,
    key,
    body,
    ratio,
    loaded: load(),
    dispose: () => {
      gone = true
      bird?.dispose()
      env?.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}

/* Making the bird takes a second or more on an ordinary laptop. All pages of a site show the same
   one, so the page that closes leaves it here and the next page goes on with it. */
let parked: { name: string; rig: Rig } | null = null

/** The bird of the previous page, or a new one. Throws when WebGL is not available. */
export function takeRig(tone: StudioTone, livery: Livery): Rig {
  const old = parked
  parked = null
  if (old?.name === `${tone} ${livery}` && !old.rig.renderer.getContext().isContextLost()) return old.rig
  old?.rig.dispose()
  return makeRig(tone, livery)
}

export function parkRig(tone: StudioTone, livery: Livery, rig: Rig) {
  rig.renderer.domElement.remove()
  rig.renderer.domElement.style.visibility = "visible"
  parked?.rig.dispose()
  parked = { name: `${tone} ${livery}`, rig }
}
