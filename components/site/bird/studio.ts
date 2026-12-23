import * as THREE from "three"
import { createStudio, type StudioTone } from "./materials"

/**
 * The studio reflections, baked to a small image.
 *
 * Filtering them in the browser compiles the heaviest shaders of the page and
 * froze the first visit for seconds on office laptops. So the filtering is done
 * once on the bench (/chim, window.bakeStudio) and shipped as one lossless
 * WebP per tone: 6 cube faces side by side, the roughness levels below each
 * other. Change createStudio() → bake again.
 */
const SIZE = 256
const LEVELS = [256, 128, 64, 32, 16, 8]
const MAX = 8 // brightest value kept; stored as its square root in 8 bits
const row = (level: number) => LEVELS.slice(0, level).reduce((a, b) => a + b, 0)

/** Lets the browser draw and react to clicks between two pieces of work. */
export const pause = () => new Promise<void>((r) => setTimeout(r))

export const studioImage = (tone: StudioTone) => `/images/studio/${tone}.webp`

export async function loadStudio(tone: StudioTone) {
  const img = new Image()
  img.src = studioImage(tone)
  await img.decode()
  const el = document.createElement("canvas")
  el.width = img.width
  el.height = img.height
  const c = el.getContext("2d", { willReadFrequently: true })!
  c.drawImage(img, 0, 0)

  const half = new Uint16Array(256)
  for (let i = 0; i < 256; i++) half[i] = THREE.DataUtils.toHalfFloat((i / 255) ** 2 * MAX)
  const one = THREE.DataUtils.toHalfFloat(1)

  const face = (f: number) => ({
    width: SIZE,
    height: SIZE,
    format: THREE.RGBAFormat,
    mipmaps: LEVELS.map((s, l) => {
      const px = c.getImageData(f * SIZE, row(l), s, s).data
      const data = new Uint16Array(s * s * 4)
      for (let i = 0; i < data.length; i += 4) {
        data[i] = half[px[i]]
        data[i + 1] = half[px[i + 1]]
        data[i + 2] = half[px[i + 2]]
        data[i + 3] = one
      }
      return { data, width: s, height: s }
    }),
  })
  const faces = []
  for (let f = 0; f < 6; f++) {
    faces.push(face(f))
    await pause()
  }
  // three.js accepts ready-made roughness levels only through this class.
  const texture = new THREE.CompressedCubeTexture(
    faces as unknown as THREE.CompressedTexture[],
    THREE.RGBAFormat as unknown as THREE.CompressedPixelFormat,
    THREE.HalfFloatType,
  )
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.generateMipmaps = false
  ;(texture as unknown as { isPMREMTexture: boolean }).isPMREMTexture = true
  texture.needsUpdate = true
  return texture
}

/** Bench only: filter the studio once and return it as a PNG data URL. */
export function bakeStudio(tone: StudioTone) {
  const renderer = new THREE.WebGLRenderer()
  const target = new THREE.PMREMGenerator(renderer).fromScene(createStudio(tone), 0.015)
  const gl = renderer.getContext() as WebGL2RenderingContext
  const tex = (renderer.properties.get(target.texture) as { __webglTexture: WebGLTexture }).__webglTexture
  const el = document.createElement("canvas")
  el.width = SIZE * 6
  el.height = row(LEVELS.length)
  const c = el.getContext("2d")!
  c.fillRect(0, 0, el.width, el.height)
  const fb = gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
  for (let f = 0; f < 6; f++)
    LEVELS.forEach((s, l) => {
      // Loaded cube maps are read mirrored in x: swap the ±X faces and flip each row.
      const from = f < 2 ? 1 - f : f
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_CUBE_MAP_POSITIVE_X + from,
        tex,
        l,
      )
      const px = new Float32Array(s * s * 4)
      gl.readPixels(0, 0, s, s, gl.RGBA, gl.FLOAT, px)
      const out = c.createImageData(s, s)
      for (let y = 0; y < s; y++)
        for (let x = 0; x < s; x++) {
          const a = (y * s + x) * 4
          const b = (y * s + (s - 1 - x)) * 4
          for (let k = 0; k < 3; k++)
            out.data[a + k] = Math.round(Math.sqrt(Math.min(MAX, Math.max(0, px[b + k])) / MAX) * 255)
          out.data[a + 3] = 255
        }
      c.putImageData(out, f * SIZE, row(l))
    })
  renderer.dispose()
  return el.toDataURL("image/png")
}
