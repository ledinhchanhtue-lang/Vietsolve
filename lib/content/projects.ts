/**
 * Selected work.
 *
 * RULES ENFORCED HERE:
 *  1. Only work delivered for real clients appears in this file.
 *  2. NO fabricated result metrics. A project is described by WHAT WAS BUILT. A verified number may
 *     go into `metrics`, WITH its source.
 *  3. Pictures show OUR work, never the client's own banners or campaign photos (owner, 23/12/2026):
 *     screens of the website we built and its functions, or pages of the design system we made.
 *     Never show customer data, revenue or other internal figures. The Chan Roast portal is shown at the
 *     owner's request (23/12/2026, more of it from 26/12/2026): only sample data, with every figure and staff
 *     name covered. See the notes on Chan Roast in claude.md before adding a picture.
 *
 *  Pictures live in /public/images/work/<folder>/: page.webp (long capture of the website, 1280 wide),
 *  phone.webp (390 × 844 at 560 wide), 1…6.webp (one function each, 1000 × 625).
 *  Clips are short silent loops (.mp4) with a still picture of the same name (.webp).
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
  /** Silent loop shown in place of `src`, which stays as its still picture. */
  clip?: string
}

/** A part of a system: the reader picks a task and watches it on the laptop. */
export type Tour = { title: Bilingual; note?: Bilingual; steps: Screen[] }

/** Lessons made for the client's staff. The excerpt has a voice, so it plays only when asked to. */
export type Training = {
  title: Bilingual
  lead: Bilingual
  src: string
  clip: string
  caption: Bilingual
  groups: { who: Bilingual; topics: Bilingual<string[]> }[]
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
  /** The website we built. `url` only when the public can open it. `clip` plays in place of `page`. */
  site: { page: string; w: number; h: number; phone: string; url?: string; clip?: string }
  tours?: Tour[]
  training?: Training
  screens: Screen[]
  /** Verified outcomes only. Empty is the correct default. */
  metrics: VerifiedMetric[]
}

const dir = "/images/work"

/** In the order the pages show them (owner, 26/12/2026): Chan Roast first, MJade last. */
export const projects: Project[] = [
  {
    slug: "chan-roast",
    name: "Chan Roast",
    industry: { vi: "Nhà hàng", en: "Restaurant" },
    services: ["marketing-growth", "media-creative", "website-digital", "ai-agents"],
    year: "2026",
    summary: {
      vi: "Trọn gói cho một nhà hàng: ERP vận hành quán, AI Agent trả lời khách và hỗ trợ quản lý, website, menu QR, mạng xã hội và video marketing.",
      en: "Everything for one restaurant: the ERP that runs the floor, AI Agents for guests and managers, website, QR menu, social media and marketing videos.",
    },
    deliverables: {
      vi: [
        "ERP vận hành nhà hàng",
        "AI Agent trả lời khách và trợ lý quản lý",
        "Video training cho nhân viên",
        "Website và menu QR ba thứ tiếng",
        "Vận hành mạng xã hội, video marketing",
      ],
      en: [
        "Restaurant ERP",
        "AI Agents for guests and managers",
        "Training videos for the staff",
        "Website and QR menu in three languages",
        "Social media and marketing videos",
      ],
    },
    cover: `${dir}/chan-roast/phone.webp`,
    site: {
      page: `${dir}/chan-roast/page.webp`,
      w: 1280,
      h: 4122,
      phone: `${dir}/chan-roast/phone.webp`,
      url: "https://chanroast.vn",
    },
    tours: [
      {
        title: { vi: "AI Agent làm được gì", en: "What the AI Agents do" },
        note: {
          vi: "Giao diện thật của hệ thống, dữ liệu mẫu. Số liệu của quán đã che.",
          en: "The real interface with sample data. The restaurant's figures are covered.",
        },
        steps: [
          {
            src: `${dir}/chan-roast/ai-tra-loi.webp`,
            clip: `${dir}/chan-roast/ai-tra-loi.mp4`,
            name: { vi: "Trả lời khách nhắn tin", en: "Answer guests' messages" },
            line: {
              vi: "Khách hỏi giá, giờ mở cửa hay đặt bàn, AI Agent soạn câu trả lời theo thực đơn và thông tin của quán. Việc cần người quyết thì báo nhân viên xử lý.",
              en: "Guests ask about prices, opening hours or a table. The AI Agent drafts the reply from the menu and the restaurant's own information, and calls in the staff when a person has to decide.",
            },
          },
          {
            src: `${dir}/chan-roast/ai-tro-ly.webp`,
            clip: `${dir}/chan-roast/ai-tro-ly.mp4`,
            name: { vi: "Nhận việc, lập kế hoạch", en: "Take a job, plan it" },
            line: {
              vi: "Quản lý nhắn một câu như đang nói chuyện. Trợ lý soạn kế hoạch từng bước, chờ duyệt rồi mới ghi vào hệ thống.",
              en: "The manager writes one plain sentence. The assistant plans it step by step and saves nothing until the plan is approved.",
            },
          },
          {
            src: `${dir}/chan-roast/hop-thu.webp`,
            name: { vi: "Thống kê hộp thư", en: "Inbox report" },
            line: {
              vi: "Khách nhắn từ quảng cáo, bình luận hay bài viết, quán trả lời nhanh hay chậm, bao nhiêu người chốt ngay trong chat.",
              en: "Which ad, comment or post brought each guest, how fast the restaurant replied, and how many ordered in the chat.",
            },
          },
        ],
      },
      {
        title: { vi: "ERP chạy cả quán", en: "One ERP for the whole floor" },
        note: {
          vi: "Trích từ bộ video training của quán, dùng dữ liệu mẫu.",
          en: "From the restaurant's training videos, with sample data.",
        },
        steps: [
          {
            src: `${dir}/chan-roast/erp-order.webp`,
            clip: `${dir}/chan-roast/erp-order.mp4`,
            name: { vi: "Order tại bàn", en: "Order at the table" },
            line: {
              vi: "Nhân viên chọn bàn trên sơ đồ, chọn món, ghi chú cho bếp. Khách gọi thêm bằng mã QR, nhân viên duyệt rồi bếp mới làm.",
              en: "Staff pick a table on the plan, choose dishes and leave notes for the kitchen. Guests add more with a QR code, and staff approve it first.",
            },
          },
          {
            src: `${dir}/chan-roast/erp-bep.webp`,
            clip: `${dir}/chan-roast/erp-bep.mp4`,
            name: { vi: "Màn hình bếp", en: "Kitchen screen" },
            line: {
              vi: "Ghi chú dị ứng tô đỏ ngay trên phiếu. Bếp bấm xong món nào, phục vụ thấy món đó để mang ra.",
              en: "Allergy notes stand out in red on the ticket. As the kitchen finishes a dish, the waiters see it and take it out.",
            },
          },
          {
            src: `${dir}/chan-roast/erp-dat-ban.webp`,
            clip: `${dir}/chan-roast/erp-dat-ban.mp4`,
            name: { vi: "Đặt bàn", en: "Table bookings" },
            line: {
              vi: "Khách đặt trên điện thoại, hệ thống chọn sẵn bàn hợp với số người. Quán nhận thông báo rồi xác nhận.",
              en: "Guests book on their phone and the system suggests the table that fits. The restaurant gets a notice and confirms.",
            },
          },
          {
            src: `${dir}/chan-roast/erp-kho.webp`,
            clip: `${dir}/chan-roast/erp-kho.mp4`,
            name: { vi: "Nhập kho bằng ảnh hóa đơn", en: "Stock in from a photo" },
            line: {
              vi: "Chụp hóa đơn, AI đọc từng dòng hàng. Nhân viên kiểm lại rồi bấm nhập, tồn kho cập nhật theo.",
              en: "Take a photo of the invoice and AI reads each line. Staff check it, press save, and the stock is up to date.",
            },
          },
        ],
      },
    ],
    training: {
      title: { vi: "Training cho nhân viên", en: "Training for the staff" },
      lead: {
        vi: "Hệ thống xong thì nhân viên học cách dùng. Bộ 13 video chia theo vai trò, mỗi video chưa tới hai phút, có giọng đọc và phụ đề.",
        en: "Once the system is ready, the staff learn to use it: 13 videos sorted by role, each under two minutes, with a voice-over and captions.",
      },
      src: `${dir}/chan-roast/training.webp`,
      clip: `${dir}/chan-roast/training.mp4`,
      caption: { vi: "Trích video training Màn Bếp, có giọng đọc.", en: "From the kitchen screen lesson, with a Vietnamese voice." },
      groups: [
        {
          who: { vi: "Mọi người", en: "Everyone" },
          topics: { vi: ["Đăng nhập và bật thông báo"], en: ["Signing in and notifications"] },
        },
        {
          who: { vi: "Phục vụ, thu ngân", en: "Waiters, cashiers" },
          topics: {
            vi: ["Order tại bàn", "Mã QR chung", "Đơn hàng", "Đặt bàn"],
            en: ["Table orders", "Shared QR code", "Takeaway orders", "Bookings"],
          },
        },
        {
          who: { vi: "Bếp", en: "Kitchen" },
          topics: {
            vi: ["Màn Bếp", "Món trong ngày", "Sản xuất", "Công thức và đào tạo"],
            en: ["Kitchen screen", "Dishes of the day", "Production", "Recipes and lessons"],
          },
        },
        {
          who: { vi: "Quản lý", en: "Managers" },
          topics: {
            vi: ["Kho hàng", "Phân công việc", "KPI, giá vốn, set món", "Tổng quan và Trợ lý AI"],
            en: ["Stock", "Assigning work", "KPI, food cost, set menus", "Overview and AI assistant"],
          },
        },
      ],
    },
    screens: [
      {
        src: `${dir}/chan-roast/video.webp`,
        clip: `${dir}/chan-roast/video.mp4`,
        phone: true,
        name: { vi: "Video marketing", en: "Marketing videos" },
        line: {
          vi: "Quay tại bếp và trong quán, dựng khổ dọc cho mạng xã hội và quảng cáo.",
          en: "Filmed in the kitchen and the dining room, cut vertically for social media and ads.",
        },
      },
      {
        src: `${dir}/chan-roast/6.webp`,
        name: { vi: "Hình ảnh mạng xã hội", en: "Social media visuals" },
        line: {
          vi: "Ảnh bìa Facebook vẽ mặt cắt quán theo đúng mặt bằng thật.",
          en: "Facebook cover: a cutaway drawing that follows the real floor plan.",
        },
      },
      {
        src: `${dir}/chan-roast/4.webp`,
        name: { vi: "Sơ đồ bàn 3D", en: "3D floor plan" },
        line: {
          vi: "Phần mềm quản lý nhà hàng: nhận đặt bàn trên mô hình quán, bấm vào bàn để xem lịch của bàn đó.",
          en: "Restaurant software: take bookings on a model of the room, click a table to see its schedule.",
        },
      },
      {
        src: `${dir}/chan-roast/5.webp`,
        name: { vi: "Soạn menu", en: "Menu editor" },
        line: {
          vi: "Phần mềm quản lý nhà hàng: sửa món và giá một lần, xuất ảnh 4K cho TV và bản in A3.",
          en: "Restaurant software: edit dishes and prices once, export a 4K picture for the TV and an A3 print.",
        },
      },
      {
        src: `${dir}/chan-roast/1.webp`,
        name: { vi: "Thực đơn ba thứ tiếng", en: "Menu in three languages" },
        line: {
          vi: "Khách đổi giữa tiếng Việt, Anh và Trung ngay trên thanh menu.",
          en: "Guests switch between Vietnamese, English and Chinese in the menu bar.",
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
    slug: "nam-hai-furniture",
    name: "Nam Hải Furniture",
    industry: { vi: "Sản xuất & Nội thất", en: "Manufacturing & Furniture" },
    services: ["website-digital"],
    year: "2025",
    summary: {
      vi: "Website 3D cho xưởng nội thất gỗ xuất khẩu: khách xoay mẫu ghế ngay trên màn hình, đi qua nhà máy bằng tay cuộn rồi gửi yêu cầu báo giá.",
      en: "A 3D website for a solid-wood furniture exporter: buyers turn a chair on screen, scroll through the factory and send a quotation request.",
    },
    deliverables: {
      vi: ["Website 3D", "Mẫu ghế xoay 360 độ", "Phim nhà máy theo thao tác cuộn", "Biểu mẫu báo giá"],
      en: ["3D website", "Chair that turns 360 degrees", "Scroll-driven factory film", "Quotation form"],
    },
    cover: `${dir}/nam-hai/phone.webp`,
    site: {
      page: `${dir}/nam-hai/chair.webp`,
      w: 1200,
      h: 648,
      phone: `${dir}/nam-hai/phone.webp`,
      clip: `${dir}/nam-hai/chair.mp4`,
    },
    screens: [
      {
        src: `${dir}/nam-hai/film.webp`,
        clip: `${dir}/nam-hai/film.mp4`,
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
    slug: "2phong",
    name: "2Phong",
    industry: { vi: "Nông nghiệp & Bán lẻ", en: "Agriculture & Retail" },
    services: ["website-digital", "branding-strategy", "marketing-growth", "media-creative"],
    year: "2026",
    summary: {
      vi: "Website giới thiệu phân bón theo từng loại cây trồng, cùng bộ quy chuẩn nhận diện và hệ thống kênh bán lẻ.",
      en: "A website that presents fertilisers by crop, together with brand guidelines and a retail channel system.",
    },
    deliverables: {
      vi: ["Website thương hiệu", "Bộ quy chuẩn nhận diện", "Chuẩn hóa Fanpage, TikTok, Shopee", "Sản xuất nội dung và quảng cáo"],
      en: ["Brand website", "Brand guidelines", "Facebook, TikTok and Shopee set-up", "Content production and advertising"],
    },
    cover: `${dir}/2phong/phone.webp`,
    site: {
      page: `${dir}/2phong/page.webp`,
      w: 1280,
      h: 4371,
      phone: `${dir}/2phong/phone.webp`,
      url: "https://2phong-web-ban-3.vercel.app/gioi-thieu.html",
    },
    screens: [
      {
        src: `${dir}/2phong/1.webp`,
        name: { vi: "Sản phẩm theo cây trồng", en: "Products by crop" },
        line: {
          vi: "Kéo ngang để xoay kệ, lọc theo lúa, cây ăn trái, cà phê và tiêu.",
          en: "Drag to turn the shelf, filter by rice, fruit trees, coffee and pepper.",
        },
      },
      {
        src: `${dir}/2phong/2.webp`,
        name: { vi: "Bản tin hoạt động", en: "News from the field" },
        line: {
          vi: "Hội thảo, mô hình và tập huấn cùng nông dân, trình bày như một tờ báo.",
          en: "Workshops, trial fields and training with farmers, laid out like a newspaper.",
        },
      },
      {
        src: `${dir}/brand-guide.webp`,
        name: { vi: "Bộ quy chuẩn nhận diện", en: "Brand guidelines" },
        line: {
          vi: "Logo, bảng màu, phông chữ và lưới ảnh bìa cho từng kênh.",
          en: "Logo, colours, typeface and cover grids for each channel.",
        },
      },
    ],
    metrics: [],
  },
  {
    // vokaya.vn still asks visitors to sign in (23/12/2026), so there is no `url` yet.
    slug: "vokaya",
    name: "Vokaya",
    industry: { vi: "Livestream & Creator", en: "Livestream & Creators" },
    services: ["website-digital"],
    year: "2026",
    summary: {
      vi: "Website song ngữ cho mạng lưới livestream Vokaya: tuyển creator và nhận yêu cầu hợp tác từ thương hiệu.",
      en: "A bilingual website for the Vokaya livestream network: recruits creators and takes partnership requests from brands.",
    },
    deliverables: {
      vi: ["Website song ngữ Việt, Anh", "Trang riêng cho creator", "Trang riêng cho thương hiệu", "Biểu mẫu ứng tuyển và hợp tác"],
      en: ["Website in Vietnamese and English", "Pages for creators", "Pages for brands", "Application and partnership forms"],
    },
    cover: `${dir}/vokaya/phone.webp`,
    site: { page: `${dir}/vokaya/page.webp`, w: 1280, h: 2158, phone: `${dir}/vokaya/phone.webp` },
    screens: [
      {
        src: `${dir}/vokaya/1.webp`,
        name: { vi: "Mô hình vận hành", en: "Operating model" },
        line: {
          vi: "Ba mảng kinh doanh đặt cạnh nhau, đọc một lần là hiểu.",
          en: "Three business lines side by side, clear at a glance.",
        },
      },
      {
        src: `${dir}/vokaya/2.webp`,
        name: { vi: "Chương trình creator", en: "Creator programmes" },
        line: {
          vi: "Sáu lộ trình kèm kỹ năng cần có và cách tạo thu nhập.",
          en: "Six paths with the skills each one needs and how it earns.",
        },
      },
      {
        src: `${dir}/vokaya/3.webp`,
        name: { vi: "Biểu mẫu hai chiều", en: "Two-way form" },
        line: {
          vi: "Một chỗ cho creator ứng tuyển và thương hiệu gửi yêu cầu hợp tác.",
          en: "One place for creators to apply and for brands to ask for a partnership.",
        },
      },
    ],
    metrics: [],
  },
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
]
