import type { Metadata } from "next"
import { siteConfig } from "./site-config"
import { SITE } from "./site-variant"

type Cover = "home" | "services" | "case-studies" | "about" | "contact"

/**
 * The card shown when a page is shared on Zalo, Facebook, LinkedIn…
 * Pictures: public/share/<vn|com>-<cover>-2.jpg, 1200 × 630, in English (owner, 23/12/2026).
 *
 * Zalo and Facebook remember a picture by its address. Give a changed picture a new file name,
 * otherwise people keep seeing the old one.
 */
export function share(path: string, title: string, description: string, cover: Cover = "home") {
  const image = {
    url: `/share/${SITE}-${cover}-2.jpg`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: `${siteConfig.name}, ${siteConfig.positioning.en}`,
  }
  return {
    openGraph: {
      type: "website",
      locale: "vi_VN",
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  } satisfies Metadata
}
