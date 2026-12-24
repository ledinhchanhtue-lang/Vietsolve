/**
 * Pictures of Viet Solve at work.
 *
 * All but prod-cooking.webp are ILLUSTRATIONS made with ChatGPT for the owner (24/12/2026), with the
 * new logo on the shirts. The people in them do not exist: seen from behind, never named, never
 * described as our staff, and every alt text starts with "Hình minh họa". Never caption one as a
 * client's result. Originals: ..\Hinh-moi-2026-12\ next to this repo.
 *
 * Sizes are those of the WebP files in public/images/company.
 */

export type CompanyPhoto = {
  src: string
  w: number
  h: number
  /** What the picture shows. */
  alt: string
  altEn: string
  caption: string
}

/** Our AI pictures are the `set-…` and `team-…` files. Vietnam's Decree 142/2026 (art. 18) wants visitors told. */
export const madeWithAi = (src: string) => /\/company\/(set|team)-/.test(src)
export const aiNote = {
  one: { vi: "Hình minh họa tạo bằng AI", en: "AI-generated illustration" },
  strip: {
    vi: "Các hình có áo Viet\u00a0Solve là hình minh họa tạo bằng AI.",
    en: "The pictures with Viet\u00a0Solve shirts are AI-generated illustrations.",
  },
}

/** On set: the strip on the About page. */
export const productionPhotos: CompanyPhoto[] = [
  {
    src: "/images/company/set-podcast.webp",
    w: 1024,
    h: 1536,
    alt: "Hình minh họa: quay podcast trong phòng thu",
    altEn: "Illustration: recording a podcast in the studio",
    caption: "Podcast",
  },
  {
    src: "/images/company/set-tvc.webp",
    w: 1254,
    h: 1254,
    alt: "Hình minh họa: ê-kíp quay TVC ngoài trời với máy quay và micro cần",
    altEn: "Illustration: a crew filming a TV spot outdoors with camera and boom",
    caption: "TVC ngoài trời",
  },
  {
    src: "/images/company/prod-cooking.webp",
    w: 900,
    h: 600,
    alt: "Ê-kíp Viet\u00a0Solve quay chương trình nấu ăn tại bối cảnh bếp",
    altEn: "Viet\u00a0Solve crew filming a cooking show on a kitchen set",
    caption: "Sản xuất nội dung",
  },
  {
    src: "/images/company/set-interview.webp",
    w: 1536,
    h: 1024,
    alt: "Hình minh họa: quay phỏng vấn trong phòng thu",
    altEn: "Illustration: filming an interview in the studio",
    caption: "Phỏng vấn",
  },
  {
    src: "/images/company/set-food.webp",
    w: 1536,
    h: 1024,
    alt: "Hình minh họa: chụp món ăn với đèn studio",
    altEn: "Illustration: photographing food under studio lights",
    caption: "Chụp món ăn",
  },
  {
    src: "/images/company/set-bag.webp",
    w: 1254,
    h: 1254,
    alt: "Hình minh họa: chụp túi xách trên phông trắng",
    altEn: "Illustration: photographing a handbag on a white backdrop",
    caption: "Chụp sản phẩm",
  },
  {
    src: "/images/company/set-studio.webp",
    w: 1024,
    h: 1536,
    alt: "Hình minh họa: hậu trường một buổi quay trong studio",
    altEn: "Illustration: behind the scenes of a studio shoot",
    caption: "Hậu trường",
  },
  {
    src: "/images/company/set-live.webp",
    w: 1254,
    h: 1254,
    alt: "Hình minh họa: chuẩn bị livestream tại văn phòng",
    altEn: "Illustration: setting up a livestream at the office",
    caption: "Livestream",
  },
]
