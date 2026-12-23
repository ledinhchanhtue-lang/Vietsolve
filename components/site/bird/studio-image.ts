import type { StudioTone } from "./materials"

/** The baked reflections. Kept apart from studio.ts, so a page can ask for the picture early
    without loading three.js. */
export const studioImage = (tone: StudioTone) => `/images/studio/${tone}.webp`
