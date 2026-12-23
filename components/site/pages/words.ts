"use client"

import { useLanguage } from "@/lib/i18n"
import { SITE } from "@/lib/site-variant"

/** Words of the inner pages, in both languages. Describes the work, never a result claim. */
const com = SITE === "com"

/** Per service: when a business needs it, and one line for each item of its list. */
type Detail = { when: string; items: string[] }

const vi = {
  services: {
    title: com ? ["Sáu bộ phận.", "Ráp theo", "bài toán của bạn."] : ["Sáu năng lực", "Một đội ngũ"],
    lead: "Chọn đúng phần doanh nghiệp đang cần, hoặc ghép nhiều phần thành một dự án. Cùng một đội ngũ làm từ đầu đến cuối.",
    parts: "Sơ đồ sáu nhóm dịch vụ",
    when: "Phù hợp khi",
    related: "Dự án liên quan",
    talk: "Trao đổi về nhóm này",
    mixTitle: ["Không dự án nào", "chỉ cần một dịch vụ."],
    mixLead: "Chọn bài toán gần với bạn nhất để xem những phần nào sẽ vào cuộc.",
    mixTalk: "Bắt đầu với bài toán này",
    details: {
      "branding-strategy": {
        when: "Doanh nghiệp chuẩn bị ra mắt, đổi hướng, hoặc mỗi kênh đang nói một giọng khác nhau.",
        items: [
          "Định vị, khách hàng mục tiêu và thông điệp chính.",
          "Logo, màu, chữ, hình ảnh và bộ quy chuẩn sử dụng.",
          "Làm mới nhận diện mà vẫn giữ điều khách hàng đang nhớ.",
          "Ý tưởng lớn dẫn dắt cả chiến dịch.",
        ],
      },
      "marketing-growth": {
        when: "Sản phẩm đã tốt và cần thêm khách hàng theo cách đo được.",
        items: [
          "Quảng cáo có mục tiêu, ngân sách và chỉ số rõ ràng.",
          "Kế hoạch nội dung và vận hành kênh mạng xã hội.",
          "Nhiều kênh phối hợp cho một mục tiêu bán hàng.",
          "Đường đi của khách, từ lần đầu nhìn thấy đến lúc quay lại.",
        ],
      },
      "media-creative": {
        when: "Thương hiệu cần hình ảnh, video và nội dung đều tay.",
        items: [
          "Hình ảnh chủ đạo dùng xuyên suốt chiến dịch.",
          "TVC, video ngắn và video sản phẩm, từ kịch bản đến hậu kỳ.",
          "Bài viết, hình và clip đúng định dạng từng kênh.",
          "Ghi hình, ghi âm và dựng từng tập.",
        ],
      },
      "website-digital": {
        when: "Website hiện tại chỉ để có, chưa giúp bán hàng hay vận hành.",
        items: [
          "Giới thiệu năng lực và tạo niềm tin với đối tác.",
          "Cửa hàng trực tuyến, giỏ hàng và quản lý đơn.",
          "Một trang cho một chiến dịch, một hành động.",
          "Công cụ riêng cho quy trình của doanh nghiệp.",
          "Số liệu vận hành trên một màn hình.",
        ],
      },
      "ai-automation": {
        when: "Đội ngũ đang mất nhiều giờ mỗi ngày cho việc lặp lại.",
        items: [
          "Trả lời, tư vấn và phân loại khách hàng mới.",
          "Giải đáp câu hỏi thường gặp, chuyển cho người thật khi cần.",
          "Tự cập nhật khách hàng, nhắc việc và theo dõi cơ hội.",
          "Đơn hàng tự đi qua từng bước xử lý.",
          "Báo cáo tự tổng hợp và gửi đúng giờ.",
        ],
      },
      "data-seo-analytics": {
        when: "Cần biết điều gì đang hiệu quả trước khi chi thêm.",
        items: [
          "Cấu trúc, nội dung và kỹ thuật để khách tìm thấy trên Google.",
          "Nội dung rõ ràng để các công cụ AI dễ trích dẫn.",
          "Đo hành vi và nguồn khách một cách tin cậy.",
          "Chỉ số quan trọng, cập nhật tự động.",
          "Thử nghiệm và cải thiện tỷ lệ chuyển đổi.",
        ],
      },
    } as Record<string, Detail>,
    problems: [
      { name: "Ra mắt thương hiệu", result: "Định vị, nhận diện, website và chiến dịch ra mắt đi cùng nhau." },
      { name: "Tăng trưởng bán hàng", result: "Hành trình khách hàng, nội dung, kênh bán và đo lường nối thành một hệ thống." },
      { name: "Xây website", result: "Kiến trúc trải nghiệm, giao diện, phát triển và đo lường trong một nền tảng." },
      { name: "Sản xuất chiến dịch", result: "Từ ý tưởng, sản xuất đến phân phối nội dung." },
      { name: "Tự động hóa quy trình", result: "AI xử lý, CRM đồng bộ, con người kiểm soát." },
    ],
  },
  about: {
    title: com ? ["Đội ngũ đứng sau", "cỗ máy."] : ["Người Việt", "giải bài toán Việt"],
    lead: "VietSolve là agency sáng tạo, công nghệ và truyền thông, đồng hành cùng doanh nghiệp Việt Nam trong hành trình xây dựng thương hiệu và tăng trưởng bền vững.",
    team: "Đội ngũ VietSolve tại văn phòng",
    statement: com
      ? "Chiến lược, sáng tạo và công nghệ ngồi chung một bàn, | cùng giải một bài toán."
      : "CHIẾN LƯỢC, SÁNG TẠO VÀ CÔNG NGHỆ NGỒI CHUNG MỘT BÀN, CÙNG GIẢI MỘT BÀI TOÁN.",
    valuesTitle: ["Ba giá trị", "trong mọi dự án."],
    values: [
      { name: "Trí tuệ", line: "Bắt đầu từ bài toán kinh doanh. Dữ liệu và tư duy chiến lược giúp xác định đúng việc cần làm." },
      { name: "Sáng tạo", line: "Biến chiến lược thành thương hiệu, nội dung và trải nghiệm được thiết kế kỹ." },
      { name: "Đổi mới", line: "Nhân hiệu quả lên bằng website, dữ liệu, AI và automation." },
    ],
    birdTitle: "Chim Lạc",
    birdLead:
      "Biểu tượng của VietSolve thể hiện tinh thần dân tộc và khát vọng bay cao vươn xa, nhưng vẫn giữ gìn bản sắc văn hóa Việt Nam. Đó cũng là tinh thần chúng tôi theo đuổi trong mọi dự án.",
    filmTitle: ["Phía sau", "mỗi sản phẩm."],
    rolesTitle: ["Một dự án,", "ai tham gia?"],
    rolesLead:
      "Đội ngũ nòng cốt của VietSolve dẫn dắt, chuyên gia phù hợp được ghép vào theo từng loại dự án.",
    roles: [
      { name: "Trưởng dự án", line: "Giữ brief, phạm vi, tiến độ và chất lượng của toàn dự án." },
      { name: "Chiến lược", line: "Định vị, insight khách hàng và hướng triển khai." },
      { name: "Sáng tạo", line: "Concept, nhận diện, nội dung và thiết kế." },
      { name: "Công nghệ", line: "Website, AI agent, automation và tích hợp dữ liệu." },
      { name: "Chuyên gia", line: "Tham gia theo từng loại dự án, đúng lúc cần." },
    ],
  },
  work: {
    title: com ? ["Dự án", "VietSolve", "đã làm."] : ["Dự án", "đã làm"],
    lead: "Website, chức năng và bộ nhận diện chúng tôi đã xây cho khách hàng. Hình trong trang là giao diện thật.",
    scope: "Phạm vi thực hiện",
    website: "Website",
    onPhone: "bản điện thoại",
    newTab: "mở trong thẻ mới",
    similar: "Trao đổi dự án tương tự",
    partners: com ? ["Những đối tác", "đang đồng hành."] : ["Đối tác", "đồng hành"],
  },
  contact: {
    title: com ? ["Kể bài toán.", "Chúng tôi ráp", "lời giải."] : ["Kể chúng tôi", "bài toán", "của bạn"],
    built: "phần brief đã ráp",
    parts: ["Thông tin liên hệ", "Loại dự án", "Nội dung cần tư vấn", "Đồng ý để liên hệ"],
    next: "Điều gì xảy ra tiếp theo?",
    draftTitle: "Email đã được soạn sẵn.",
    draftBody:
      "Ứng dụng email của bạn vừa mở với toàn bộ nội dung. Bấm Gửi trong đó để VietSolve nhận được. Nếu không thấy ứng dụng nào mở ra, hãy gửi trực tiếp tới",
    draftBack: "Quay lại biểu mẫu",
    address: "Văn phòng",
  },
  missing: {
    title: ["Trang này", "bay mất rồi."],
    lead: "Đường dẫn có thể đã thay đổi hoặc không còn tồn tại.",
    home: "Về trang chủ",
  },
  blog: {
    title: ["Góc nhìn", "VietSolve"],
    lead: "Bài viết đầu tiên đang được biên tập. Trong lúc chờ, bạn có thể xem các dự án VietSolve đã thực hiện.",
    work: "Xem dự án",
  },
  legal: { contents: "Mục lục", updated: "Cập nhật: 07/2026", note: "" },
}

const en: typeof vi = {
  services: {
    title: com ? ["Six parts.", "Assembled", "around your problem."] : ["Six skills", "One team"],
    lead: "Pick the part your business needs, or combine several into one project. The same team carries it from start to finish.",
    parts: "Diagram of the six service groups",
    when: "A good fit when",
    related: "Related project",
    talk: "Talk about this service",
    mixTitle: ["No project needs", "just one service."],
    mixLead: "Pick the problem closest to yours and see which parts come into play.",
    mixTalk: "Start with this problem",
    details: {
      "branding-strategy": {
        when: "You are about to launch, change direction, or every channel speaks in a different voice.",
        items: [
          "Positioning, target customers and key messages.",
          "Logo, colour, type, imagery and usage guidelines.",
          "A fresh identity that keeps what customers remember.",
          "The big idea that leads the whole campaign.",
        ],
      },
      "marketing-growth": {
        when: "The product is ready and you need more customers in a way you can measure.",
        items: [
          "Advertising with clear goals, budgets and metrics.",
          "Content planning and day-to-day channel management.",
          "Several channels working towards one sales goal.",
          "The customer's path, from first sight to coming back.",
        ],
      },
      "media-creative": {
        when: "Your brand needs a steady flow of images, video and content.",
        items: [
          "The lead image that carries through the campaign.",
          "TV spots, short clips and product films, from script to final cut.",
          "Posts, images and clips in the right format for each channel.",
          "Filming, recording and editing of every episode.",
        ],
      },
      "website-digital": {
        when: "Your current website is just there, and does not help you sell or operate.",
        items: [
          "Shows what you can do and builds trust with partners.",
          "Online store, cart and order management.",
          "One page for one campaign and one action.",
          "A tool built around the way your business works.",
          "Operating figures on a single screen.",
        ],
      },
      "ai-automation": {
        when: "Your team loses hours every day to repetitive work.",
        items: [
          "Answers, advises and sorts new customers.",
          "Handles common questions and hands over to a person when needed.",
          "Updates customer records, sends reminders and tracks deals.",
          "Orders move through each step on their own.",
          "Reports compiled and sent on time.",
        ],
      },
      "data-seo-analytics": {
        when: "You want to know what works before you spend more.",
        items: [
          "Structure, content and technology that get you found on Google.",
          "Clear content that AI tools can easily quote.",
          "Reliable tracking of behaviour and traffic sources.",
          "Key figures, updated automatically.",
          "Testing and improving the conversion rate.",
        ],
      },
    },
    problems: [
      { name: "Launch a brand", result: "Positioning, identity, website and launch campaign, moving together." },
      { name: "Grow sales", result: "Customer journey, content, sales channels and measurement in one system." },
      { name: "Build a website", result: "Experience, interface, development and measurement on one platform." },
      { name: "Produce a campaign", result: "From idea and production to distribution." },
      { name: "Automate a process", result: "AI does the work, the CRM stays in sync, people stay in control." },
    ],
  },
  about: {
    title: com ? ["The team behind", "the machine."] : ["Vietnamese minds", "Vietnamese problems"],
    lead: "VietSolve is a creative, technology and media agency that helps Vietnamese businesses build their brands and grow sustainably.",
    team: "The VietSolve team at the office",
    statement: com
      ? "Strategy, creativity and technology sit at one table, | solving one problem together."
      : "STRATEGY, CREATIVITY AND TECHNOLOGY AT ONE TABLE, SOLVING ONE PROBLEM TOGETHER.",
    valuesTitle: ["Three values", "in every project."],
    values: [
      { name: "Intelligence", line: "We start from the business problem. Data and strategic thinking point to the right work." },
      { name: "Creativity", line: "Strategy becomes a brand, content and experiences designed with care." },
      { name: "Innovation", line: "Websites, data, AI and automation multiply the effect." },
    ],
    birdTitle: "The Lạc bird",
    birdLead:
      "VietSolve's symbol stands for national spirit and the wish to fly high and far while keeping Vietnam's cultural identity. It is the same spirit we bring to every project.",
    filmTitle: ["Behind", "every piece of work."],
    rolesTitle: ["One project,", "who is on it?"],
    rolesLead: "VietSolve's core team leads. The right specialists join for each type of project.",
    roles: [
      { name: "Project lead", line: "Owns the brief, scope, schedule and quality of the whole project." },
      { name: "Strategy", line: "Positioning, customer insight and direction." },
      { name: "Creative", line: "Concept, identity, content and design." },
      { name: "Technology", line: "Websites, AI agents, automation and data integration." },
      { name: "Specialists", line: "Join by type of project, exactly when needed." },
    ],
  },
  work: {
    title: com ? ["Work", "VietSolve", "has delivered."] : ["Work", "delivered"],
    lead: "Websites, functions and brand systems we have built for clients. Every picture shows the real interface.",
    scope: "Scope of work",
    website: "Website of",
    onPhone: "on a phone",
    newTab: "opens in a new tab",
    similar: "Discuss a similar project",
    partners: com ? ["The partners", "we work with."] : ["Our", "partners"],
  },
  contact: {
    title: com ? ["Tell us the problem.", "We assemble", "the answer."] : ["Tell us", "your", "problem"],
    built: "parts of the brief in place",
    parts: ["Contact details", "Project type", "What you need", "Consent to contact"],
    next: "What happens next?",
    draftTitle: "Your email is ready to send.",
    draftBody:
      "Your email app has just opened with everything filled in. Press Send there so VietSolve receives it. If no app opened, write to us directly at",
    draftBack: "Back to the form",
    address: "Office",
  },
  missing: {
    title: ["This page", "has flown away."],
    lead: "The link may have changed or no longer exists.",
    home: "Back to the homepage",
  },
  blog: {
    title: ["VietSolve", "insights"],
    lead: "The first article is being edited. In the meantime, have a look at the projects VietSolve has delivered.",
    work: "View work",
  },
  legal: {
    contents: "Contents",
    updated: "Updated: July 2026",
    note: "This document is currently available in Vietnamese only.",
  },
}

/** Which service groups join for each entry of `problems`, and where its button leads. */
export const problemParts: { groups: string[]; service: string }[] = [
  { groups: ["branding-strategy", "marketing-growth", "media-creative", "website-digital"], service: "branding-strategy" },
  { groups: ["marketing-growth", "media-creative", "website-digital", "ai-automation", "data-seo-analytics"], service: "marketing-growth" },
  { groups: ["branding-strategy", "website-digital", "data-seo-analytics"], service: "website-digital" },
  { groups: ["branding-strategy", "marketing-growth", "media-creative"], service: "media-creative" },
  { groups: ["website-digital", "ai-automation", "data-seo-analytics"], service: "ai-automation" },
]

export function useWords() {
  const { lang } = useLanguage()
  return lang === "vi" ? vi : en
}
