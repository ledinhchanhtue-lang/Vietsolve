import { TechLayer } from "@/components/tech/tech-layer"

/**
 * Hero backdrop — grid (level 2) and one warm bloom behind the drum.
 *
 * Deliberately quiet: the flying Lạc bird (lac-flight.tsx) is the one moving
 * thing in the hero. The circuit traces and the four demo panels that used to
 * live here competed with it and were removed together with the video.
 */
export function HeroTech() {
  return (
    /* Fades out at the bottom so the hero melts into the white section below */
    <TechLayer className="[mask-image:linear-gradient(to_bottom,#000_62%,transparent)]">
      <div className="absolute inset-0 bg-[radial-gradient(44rem_38rem_at_78%_46%,rgb(220_38_38/0.09),transparent_70%)]" />
      <div className="absolute inset-0 vs-grid-2 vs-mask-center opacity-60" />
    </TechLayer>
  )
}
