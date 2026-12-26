"use client"

import { useLanguage } from "@/lib/i18n"

/**
 * Words of the inner pages, in both languages. Describes the work, never a result claim.
 * Page titles here belong to .com; the wall-size words of .vn are in vn/wall.ts.
 */
/** Per service: when a business needs it, and one line for each item of its list. */
type Detail = { when: string; items: string[] }

const vi = {
  services: {
    title: ["Sáu bộ phận.", "Ráp theo", "bài toán của bạn."],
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
      "ai-agents": {
        when: "Đội ngũ đang mất nhiều giờ mỗi ngày để trả lời những câu hỏi giống nhau.",
        items: [
          "Trả lời, tư vấn và phân loại khách hàng mới.",
          "Giải đáp câu hỏi thường gặp, chuyển cho người thật khi cần.",
        ],
      },
      "data-seo-analytics": {
        when: "Cần biết điều gì đang hiệu quả trước khi chi thêm.",
        items: [
          "Cấu trúc, nội dung và kỹ thuật để khách tìm thấy trên Google.",
          "Nội dung rõ ràng để các công cụ AI dễ trích dẫn.",
          "Đo hành vi và nguồn khách một cách tin cậy.",
          "Chỉ số quan trọng, luôn mới nhất.",
          "Thử nghiệm và cải thiện tỷ lệ chuyển đổi.",
        ],
      },
    } as Record<string, Detail>,
    problems: [
      { name: "Ra mắt thương hiệu", result: "Định vị, nhận diện, website và chiến dịch ra mắt đi cùng nhau." },
      { name: "Tăng trưởng bán hàng", result: "Hành trình khách hàng, nội dung, kênh bán và đo lường nối thành một hệ thống." },
      { name: "Xây website", result: "Kiến trúc trải nghiệm, giao diện, phát triển và đo lường trong một nền tảng." },
      { name: "Sản xuất chiến dịch", result: "Từ ý tưởng, sản xuất đến phân phối nội dung." },
      { name: "Triển khai AI Agent", result: "AI Agent tiếp khách, trả lời và tư vấn. Con người kiểm soát." },
    ],
  },
  about: {
    title: ["Đội ngũ đứng sau", "cỗ máy."],
    lead: "Viet\u00a0Solve là agency truyền thông và công nghệ. Chúng tôi làm chiến lược và sáng tạo cho thương hiệu, xây hệ thống phần mềm theo cách doanh nghiệp vận hành, và cùng bạn sắp xếp quy trình làm việc cho gọn, dễ theo.",
    team: "Hình minh họa: ê-kíp làm việc quanh bàn dựng phim, áo in logo Viet\u00a0Solve",
    statement: "Chiến lược, sáng tạo, phần mềm và quy trình, | do cùng một đội làm.",
    valuesTitle: ["Ba giá trị", "cốt lõi."],
    values: [
      { name: "Sáng tạo", line: "Chiến lược đi trước, sáng tạo theo sau. Nhận diện, nội dung và hình ảnh đều bám theo một định hướng đã thống nhất với bạn." },
      { name: "Đổi mới", line: "Website, phần mềm quản lý và AI Agent được làm theo cách doanh nghiệp đang vận hành, để đội ngũ dùng được trong việc hằng ngày." },
      { name: "Trí tuệ", line: "Quy trình được viết ra rõ ràng: việc nào, ai làm, khi nào xong. Người mới dễ nắm, người cũ dễ bàn giao." },
    ],
    birdTitle: "Chim Lạc",
    birdLead:
      "Biểu tượng của Viet\u00a0Solve thể hiện tinh thần dân tộc và khát vọng bay cao vươn xa, nhưng vẫn giữ gìn bản sắc văn hóa Việt Nam. Đó cũng là tinh thần chúng tôi theo đuổi trong mọi dự án.",
    filmTitle: ["Phía sau", "mỗi sản phẩm."],
    rolesTitle: ["Một dự án,", "ai tham gia?"],
    rolesLead:
      "Đội ngũ nòng cốt của Viet\u00a0Solve dẫn dắt, chuyên gia phù hợp được ghép vào theo từng loại dự án.",
    roles: [
      { name: "Trưởng dự án", line: "Giữ phạm vi, tiến độ, chất lượng và quy trình làm việc của toàn dự án." },
      { name: "Chiến lược", line: "Định vị, insight khách hàng và hướng triển khai." },
      { name: "Sáng tạo", line: "Concept, nhận diện, nội dung và thiết kế." },
      { name: "Công nghệ", line: "Website, phần mềm quản lý, AI Agent và tích hợp dữ liệu." },
      { name: "Chuyên gia", line: "Tham gia theo từng loại dự án, đúng lúc cần." },
    ],
  },
  work: {
    title: ["Dự án", "Viet\u00a0Solve", "đã làm."],
    lead: "Website, phần mềm, video và bộ nhận diện chúng tôi đã làm cho khách hàng. Hình và clip trong trang quay từ sản phẩm thật.",
    scope: "Phạm vi thực hiện",
    website: "Website",
    onPhone: "bản điện thoại",
    newTab: "mở trong thẻ mới",
    open: "Mở website",
    pause: "Dừng hình động",
    play: "Chạy hình động",
    watch: "Xem video, có tiếng",
    similar: "Trao đổi dự án tương tự",
    partners: ["Những đối tác", "đang đồng hành."],
  },
  contact: {
    title: ["Kể bài toán.", "Chúng tôi ráp", "lời giải."],
    built: "phần brief đã ráp",
    parts: ["Thông tin liên hệ", "Loại dự án", "Nội dung cần tư vấn", "Đồng ý để liên hệ"],
    next: "Điều gì xảy ra tiếp theo?",
    draftTitle: "Email đã được soạn sẵn.",
    draftBody:
      "Ứng dụng email của bạn vừa mở với toàn bộ nội dung. Bấm Gửi trong đó để Viet\u00a0Solve nhận được. Nếu không thấy ứng dụng nào mở ra, hãy gửi trực tiếp tới",
    draftBack: "Quay lại biểu mẫu",
    address: "Văn phòng",
  },
  missing: {
    title: ["Trang này", "bay mất rồi."],
    lead: "Đường dẫn có thể đã thay đổi hoặc không còn tồn tại.",
    home: "Về trang chủ",
  },
  blog: {
    title: ["Góc nhìn", "Viet\u00a0Solve"],
    lead: "Bài viết đầu tiên đang được biên tập. Trong lúc chờ, bạn có thể xem các dự án Viet\u00a0Solve đã thực hiện.",
    work: "Xem dự án",
    name: "Trung tâm kiến thức",
    intro: "Những cập nhật mới về công nghệ và AI trên thế giới: có gì mới, doanh nghiệp ứng dụng được vào việc nào và cần lưu ý gì trước khi dùng. Mỗi bài đều ghi nguồn và ngày cập nhật.",
    path: "Vị trí trang",
    contents: "Trong bài",
    minutes: "phút đọc",
    draft: "Bản nháp, chưa đăng",
    note: "",
    project: "Dự án tham khảo",
    service: "Dịch vụ liên quan",
    next: "Đọc tiếp",
  },
  legal: { contents: "Mục lục", updated: "Cập nhật: 07/2026", note: "" },
}

const en: typeof vi = {
  services: {
    title: ["Six parts.", "Assembled", "around your problem."],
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
      "ai-agents": {
        when: "Your team loses hours every day answering the same questions.",
        items: [
          "Answers, advises and sorts new customers.",
          "Handles common questions and hands over to a person when needed.",
        ],
      },
      "data-seo-analytics": {
        when: "You want to know what works before you spend more.",
        items: [
          "Structure, content and technology that get you found on Google.",
          "Clear content that AI tools can easily quote.",
          "Reliable tracking of behaviour and traffic sources.",
          "Key figures, always up to date.",
          "Testing and improving the conversion rate.",
        ],
      },
    },
    problems: [
      { name: "Launch a brand", result: "Positioning, identity, website and launch campaign, moving together." },
      { name: "Grow sales", result: "Customer journey, content, sales channels and measurement in one system." },
      { name: "Build a website", result: "Experience, interface, development and measurement on one platform." },
      { name: "Produce a campaign", result: "From idea and production to distribution." },
      { name: "Deploy an AI agent", result: "The agent welcomes, answers and advises customers. People stay in control." },
    ],
  },
  about: {
    title: ["The team behind", "the machine."],
    lead: "Viet\u00a0Solve is a media and technology agency. We handle strategy and creative work for brands, build software around the way a business runs, and help teams set up clear, easy-to-follow processes.",
    team: "Illustration: a crew at the editing desk, wearing Viet\u00a0Solve shirts",
    statement: "Strategy, creative work, software and process, | handled by one team.",
    valuesTitle: ["Three", "core values."],
    values: [
      { name: "Creativity", line: "Strategy comes first, creative work follows. Identity, content and images all keep to a direction agreed with you." },
      { name: "Innovation", line: "Websites, management software and AI agents are built around the way your business runs, so the team can use them every day." },
      { name: "Intelligence", line: "Processes are written down clearly: what to do, who does it, and when it is done. Easy to learn, easy to hand over." },
    ],
    birdTitle: "The Lạc bird",
    birdLead:
      "Viet\u00a0Solve's symbol stands for national spirit and the wish to fly high and far while keeping Vietnam's cultural identity. It is the same spirit we bring to every project.",
    filmTitle: ["Behind", "every piece of work."],
    rolesTitle: ["One project,", "who is on it?"],
    rolesLead: "Viet\u00a0Solve's core team leads. The right specialists join for each type of project.",
    roles: [
      { name: "Project lead", line: "Owns the scope, schedule, quality and working process of the whole project." },
      { name: "Strategy", line: "Positioning, customer insight and direction." },
      { name: "Creative", line: "Concept, identity, content and design." },
      { name: "Technology", line: "Websites, management software, AI agents and data integration." },
      { name: "Specialists", line: "Join by type of project, exactly when needed." },
    ],
  },
  work: {
    title: ["Work", "Viet\u00a0Solve", "has delivered."],
    lead: "Websites, software, videos and brand systems we have made for clients. Every picture and clip comes from the real product.",
    scope: "Scope of work",
    website: "Website of",
    onPhone: "on a phone",
    newTab: "opens in a new tab",
    open: "Open the website",
    pause: "Pause the animation",
    play: "Play the animation",
    watch: "Watch the video, with sound",
    similar: "Discuss a similar project",
    partners: ["The partners", "we work with."],
  },
  contact: {
    title: ["Tell us the problem.", "We assemble", "the answer."],
    built: "parts of the brief in place",
    parts: ["Contact details", "Project type", "What you need", "Consent to contact"],
    next: "What happens next?",
    draftTitle: "Your email is ready to send.",
    draftBody:
      "Your email app has just opened with everything filled in. Press Send there so Viet\u00a0Solve receives it. If no app opened, write to us directly at",
    draftBack: "Back to the form",
    address: "Office",
  },
  missing: {
    title: ["This page", "has flown away."],
    lead: "The link may have changed or no longer exists.",
    home: "Back to the homepage",
  },
  blog: {
    title: ["Viet\u00a0Solve", "insights"],
    lead: "The first article is being edited. In the meantime, have a look at the projects Viet\u00a0Solve has delivered.",
    work: "View work",
    name: "Insights",
    intro: "What is new in technology and AI around the world: what changed, where a business can use it, and what to check first. Every article names its sources and its date.",
    path: "Breadcrumb",
    contents: "In this article",
    minutes: "min read",
    draft: "Draft, not published",
    note: "This article is in Vietnamese.",
    project: "Related project",
    service: "Related service",
    next: "Read next",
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
  { groups: ["marketing-growth", "media-creative", "website-digital", "ai-agents", "data-seo-analytics"], service: "marketing-growth" },
  { groups: ["branding-strategy", "website-digital", "data-seo-analytics"], service: "website-digital" },
  { groups: ["branding-strategy", "marketing-growth", "media-creative"], service: "media-creative" },
  { groups: ["website-digital", "ai-agents", "data-seo-analytics"], service: "ai-agents" },
]

/** A client's own domain is worth showing; a deep or temporary link is not (undefined). */
export const siteLabel = (url: string) => {
  const u = new URL(url)
  return u.pathname === "/" ? u.hostname : undefined
}

export function useWords() {
  const { lang } = useLanguage()
  return lang === "vi" ? vi : en
}
