/**
 * Selected work.
 *
 * RULES ENFORCED HERE:
 *  1. Only work delivered for real clients appears in this file.
 *  2. NO fabricated result metrics. A project is described by WHAT WAS BUILT. A verified number may
 *     go into `metrics`, WITH its source.
 *  3. Pictures show OUR work, never the client's own banners or campaign photos (owner, 23/12/2026):
 *     screens of the website we built and its functions, or pages of the design system we made.
 *     Never show admin screens, customer data or internal figures.
 *
 *  Pictures live in /public/images/work/<folder>/: page.webp (long capture of the website, 1280 wide),
 *  phone.webp (390 × 844 at 560 wide), 1…3.webp (one function each, 1440 × 900 at 1000 wide).
 */

/** Bilingual string pair. */
export type Bilingual<T = string> = { vi: T; en: T }

export type VerifiedMetric = {
  label: Bilingual
  value: string
  /** Where this number comes from. A metric with no source must not be added. */
  source: string
}

/** One function of the website, or one page of a design system. */
export type Screen = {
  src: string
  name: Bilingual
  line: Bilingual
  /** A phone screen instead of a desktop one. */
  phone?: boolean
}

export type Project = {
  slug: string
  /** Client or project name — real names only. */
  name: string
  industry: Bilingual
  /** Service groups this project used, by id in lib/content/services.ts. */
  services: string[]
  year: string
  /** One line describing what was delivered. Not a results claim. */
  summary: Bilingual
  /** Concrete deliverables. Factual. */
  deliverables: Bilingual<string[]>
  /** Tall picture for the opening of the Case Study page. */
  cover: string
  /** The website we built. `url` only when the public can open it. */
  site?: { page: string; w: number; h: number; phone: string; url?: string }
  screens: Screen[]
  /** Verified outcomes only. Empty is the correct default. */
  metrics: VerifiedMetric[]
}

const dir = "/images/work"

export const projects: Project[] = [
  {
    slug: "jade",
    name: "MJade",
    industry: { vi: "Trang sức & Lifestyle", en: "Jewellery & Lifestyle" },
    services: ["branding-strategy", "website-digital"],
    year: "2026",
    summary: {
      vi: "Website bán trang sức ngọc phỉ thúy: khách xem bộ sưu tập, đọc giấy kiểm định và đặt lịch xem ngọc.",
      en: "A jade jewellery store online: customers browse the collection, read the certificates and book a viewing.",
    },
    deliverables: {
      vi: ["Website bán hàng", "Chiến lược thương hiệu", "Nhận diện thương hiệu", "Định hướng sáng tạo"],
      en: ["Online store", "Brand strategy", "Brand identity", "Creative direction"],
    },
    cover: `${dir}/mjade/phone.webp`,
    site: { page: `${dir}/mjade/page.webp`, w: 1280, h: 2916, phone: `${dir}/mjade/phone.webp` },
    screens: [
      {
        src: `${dir}/mjade/1.webp`,
        name: { vi: "Bộ sưu tập có bộ lọc", en: "Collection with filters" },
        line: {
          vi: "Lọc theo loại, màu ngọc, khoảng giá, chất liệu và tình trạng còn hàng.",
          en: "Filter by type, jade colour, price range, material and availability.",
        },
      },
      {
        src: `${dir}/mjade/2.webp`,
        name: { vi: "Trang sản phẩm", en: "Product page" },
        line: {
          vi: "Giá, mã sản phẩm, thông tin viên ngọc, nút đặt lịch xem và nút mua hàng.",
          en: "Price, product code, details of the stone, book a viewing or buy.",
        },
      },
      {
        src: `${dir}/mjade/3.webp`,
        name: { vi: "Trang kiểm định", en: "Certification page" },
        line: {
          vi: "Giải thích từng mục trên giấy kiểm định để khách yên tâm trước khi mua.",
          en: "Explains every item on the certificate, so customers can buy with confidence.",
        },
      },
    ],
    metrics: [],
  },
  {
    slug: "nam-hai-furniture",
    name: "Nam Hải Furniture",
    industry: { vi: "Sản xuất & Nội thất", en: "Manufacturing & Furniture" },
    services: ["website-digital"],
    year: "2025",
    summary: {
      vi: "Website tiếng Anh giới thiệu năng lực sản xuất nội thất gỗ và nhận yêu cầu báo giá từ khách quốc tế.",
      en: "An English website that presents solid-wood manufacturing capability and takes quotation requests from buyers abroad.",
    },
    deliverables: {
      vi: ["Website doanh nghiệp", "Phim nhà máy theo thao tác cuộn", "Danh mục sản phẩm", "Biểu mẫu báo giá"],
      en: ["Corporate website", "Scroll-driven factory film", "Product catalogue", "Quotation form"],
    },
    cover: `${dir}/nam-hai/phone.webp`,
    site: { page: `${dir}/nam-hai/page.webp`, w: 1280, h: 3760, phone: `${dir}/nam-hai/phone.webp` },
    screens: [
      {
        src: `${dir}/nam-hai/1.webp`,
        name: { vi: "Phim chạy theo tay cuộn", en: "Film that follows the scroll" },
        line: {
          vi: "Tám cảnh dẫn khách đi qua nhà máy, từ cổng vào đến khâu xuất hàng.",
          en: "Eight scenes walk the buyer through the factory, from the gate to export.",
        },
      },
      {
        src: `${dir}/nam-hai/2.webp`,
        name: { vi: "Danh mục sản phẩm", en: "Product catalogue" },
        line: {
          vi: "Bốn nhóm bàn, ghế, tủ, giường. Bấm vào từng món để xem chất liệu và thời gian giao.",
          en: "Tables, chairs, cabinets and beds. Open any piece for material and lead time.",
        },
      },
      {
        src: `${dir}/nam-hai/3.webp`,
        name: { vi: "Yêu cầu báo giá", en: "Quotation request" },
        line: {
          vi: "Khách gửi loại hàng, số lượng và thời gian cần trong một biểu mẫu.",
          en: "Buyers send category, volume and timeline in one form.",
        },
      },
    ],
    metrics: [],
  },
  {
    slug: "chan-roast",
    name: "Chan Roast",
    industry: { vi: "Nhà hàng", en: "Restaurant" },
    services: ["website-digital"],
    year: "2026",
    summary: {
      vi: "Website giới thiệu nhà hàng và menu mở bằng mã QR tại bàn, bằng ba thứ tiếng.",
      en: "A restaurant website and a menu that opens from a QR code at the table, in three languages.",
    },
    deliverables: {
      vi: ["Website nhà hàng", "Menu QR tại bàn", "Ba ngôn ngữ Việt, Anh, Trung", "Đặt bàn và chỉ đường"],
      en: ["Restaurant website", "QR menu at the table", "Vietnamese, English, Chinese", "Booking and directions"],
    },
    cover: `${dir}/chan-roast/phone.webp`,
    site: {
      page: `${dir}/chan-roast/page.webp`,
      w: 1280,
      h: 4122,
      phone: `${dir}/chan-roast/phone.webp`,
      url: "https://chanroast.vn",
    },
    screens: [
      {
        src: `${dir}/chan-roast/1.webp`,
        name: { vi: "Thực đơn ba thứ tiếng", en: "Menu in three languages" },
        line: {
          vi: "Khách đổi giữa tiếng Việt, Anh và Trung ngay trên thanh menu.",
          en: "Guests switch between Vietnamese, English and Chinese in the menu bar.",
        },
      },
      {
        src: `${dir}/chan-roast/2.webp`,
        name: { vi: "Đặt bàn và chỉ đường", en: "Booking and directions" },
        line: {
          vi: "Địa chỉ, giờ mở cửa, hotline và bản đồ nằm cùng một chỗ.",
          en: "Address, opening hours, hotline and map in one place.",
        },
      },
      {
        src: `${dir}/chan-roast/3.webp`,
        phone: true,
        name: { vi: "Menu mở bằng mã QR", en: "Menu from a QR code" },
        line: {
          vi: "Khách quét mã tại bàn để xem món và khuyến mãi, không cần cài ứng dụng.",
          en: "Guests scan the code at the table to see dishes and offers. No app needed.",
        },
      },
    ],
    metrics: [],
  },
  {
    slug: "2phong",
    name: "2Phong",
    industry: { vi: "Nông nghiệp & Bán lẻ", en: "Agriculture & Retail" },
    services: ["branding-strategy", "marketing-growth", "media-creative"],
    year: "2026",
    summary: {
      vi: "Bộ quy chuẩn nhận diện và hệ thống kênh bán lẻ cho thương hiệu phân bón 2Phong.",
      en: "Brand guidelines and a retail channel system for the 2Phong fertiliser brand.",
    },
    deliverables: {
      vi: [
        "Bộ quy chuẩn nhận diện",
        "Chuẩn hóa Fanpage, TikTok, Shopee",
        "Sản xuất nội dung và lịch đăng",
        "Quảng cáo và chân dung khách hàng",
      ],
      en: [
        "Brand guidelines",
        "Facebook, TikTok and Shopee set-up",
        "Content production and calendar",
        "Advertising and customer persona",
      ],
    },
    cover: `${dir}/2phong/page-1.webp`,
    screens: [
      {
        src: `${dir}/2phong/page-3.webp`,
        name: { vi: "Logo", en: "Logo" },
        line: { vi: "Ba phiên bản theo kích thước và vùng an toàn.", en: "Three versions by size, and the clear space." },
      },
      {
        src: `${dir}/2phong/page-4.webp`,
        name: { vi: "Bảng màu", en: "Colour palette" },
        line: { vi: "Sáu màu, mã màu và tỷ lệ sử dụng.", en: "Six colours, their codes and proportions." },
      },
      {
        src: `${dir}/2phong/page-5.webp`,
        name: { vi: "Phông chữ", en: "Typeface" },
        line: { vi: "Cấp bậc chữ và quy định về dấu tiếng Việt.", en: "Type levels and rules for Vietnamese accents." },
      },
      {
        src: `${dir}/2phong/page-6.webp`,
        name: { vi: "Ảnh bìa TikTok", en: "TikTok covers" },
        line: { vi: "Lưới bố cục và vùng không được đặt chữ.", en: "Layout grid and the areas to keep free of text." },
      },
    ],
    metrics: [],
  },
]
