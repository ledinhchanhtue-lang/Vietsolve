# VietSolve — Website

## Định vị
**VietSolve — Agency Sáng tạo & Công nghệ.** Không phải công ty AI thuần túy.
Kết hợp: Branding · Strategy · Marketing · Growth · Media · Creative · Website · Digital Products · AI · Automation.
AI/Automation là năng lực nổi bật mới, **không lấn át** Branding/Marketing/Media.

## Repository
- **Fork đang push:** https://github.com/ledinhchanhtue-lang/Vietsolve — branch `local-update`
- **Backup bản dark cũ:** branch `backup/dark-ai-redesign` (đừng xóa)
- **Local:** `D:\Công việc\Viet Solve\Vietsolve`

## Tech stack
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind 3 · framer-motion · static export (`output: 'export'`).
```bash
npm install
npm run dev         # .vn  → localhost:3000
npm run dev:com     # .com → localhost:3000 (chạy 1 bản mỗi lần, máy 8GB RAM)
npm run build       # cả hai → out-vn/ và out-com/ (hoặc build:vn, build:com)
npm run preview     # xem bản đã build: .com → localhost:3001, .vn → localhost:3002
# Deploy (chỉ khi chủ website bảo). Mỗi website một dự án Pages, đừng đưa nhầm:
npx wrangler pages deploy out-vn  --project-name=vietsolve     --branch=main --commit-dirty=true
npx wrangler pages deploy out-com --project-name=vietsolve-com --branch=main --commit-dirty=true
```
Token wrangler trên máy này đã hết hạn (12/2026). Cách khác: nén **nội dung** `out-vn/` hoặc `out-com/` thành zip rồi tải lên ở dash → Workers & Pages → dự án → Create deployment.

## ⭐ MỘT CODE, HAI WEBSITE (chủ website chốt 22/12/2026)
| | **vietsolve.com** | **vietsolve.vn** |
|---|---|---|
| Trang chủ | "Tháo lắp": xưởng trắng, chim tự ráp rồi tháo từng bộ phận = 6 nhóm dịch vụ | "Áp phích đỏ": nền đỏ, chữ rất lớn, dịch vụ xếp chồng |
| Chim | Thép + men đỏ, cổ ngắn (`livery="brand"`) | Chim Lạc khắc hoa văn trống đồng, cổ chữ S, mỏ và mào dài, mặt trống sáng ở khớp vai (`livery="lac"`) |
| Font | Archivo | Big Shoulders (tiêu đề) + Be Vietnam Pro |
| Trang trong: mở đầu, chân trang | trắng | đỏ |

- `NEXT_PUBLIC_SITE=com|vn` chọn bản build (`lib/site-variant.ts`, mặc định `vn`). `siteConfig.url`, sitemap, canonical tự đổi theo. Email vẫn là `contact@vietsolve.vn`.
- File khác nhau giữa hai web nằm ở `components/site/com/` và `components/site/vn/`, import bằng `@site/…` (`paths` trong `tsconfig.json` = vn, `tsconfig.com.json` = com; `next.config.mjs` chọn file theo `NEXT_PUBLIC_SITE`. **Đừng** thay bằng alias webpack: `paths` thắng alias, bản .com sẽ ra trang chủ .vn).
- Dùng chung: `components/site/chrome.tsx` (menu, menu điện thoại, chân trang), `copy.ts` (câu chữ VI/EN của trang chủ), `fx.tsx` (effect), `logo.tsx`, `bird/`, `pages/` (các trang trong).
- **Màu:** đỏ `#db0004`, trắng, charcoal `#15161a`. `red-600` của Tailwind đã được đổi thành đúng đỏ này.
- Tham khảo mgagency.vn **chỉ về effect**, không lấy nội dung, không lấy font Inter Tight.
- Bản dark cũ ở branch `backup/dark-ai-redesign`. Trang chủ trước đó (trống đồng SVG): commit `4ca0487`.

## ⚠️ Ảnh doanh nghiệp THẬT — `public/images/company/` (22/07/2026)
14 ảnh WebP thật do chủ website cấp (đội ngũ + ê-kíp sản xuất: podcast, TVC, nấu ăn, chụp sản phẩm, dựng phim, hậu trường). Metadata (alt VI/EN) ở `lib/content/company-media.ts`.
- ⚠️ `cap-data`, `cap-editor`, `team-editor-company` có **dấu sao 4 cánh của Gemini** ở góc phải dưới, tức là ảnh AI. Đã ngừng dùng (23/12/2026). Đừng cắt dấu đi để dùng lại.
- **Được dùng:** ảnh team + ê-kíp sản xuất thật của VietSolve (bằng chứng năng lực media/creative).
- **KHÔNG:** caption ảnh là "kết quả dự án khách hàng" cụ thể. Đây là năng lực/quy trình của VietSolve, không phải outcome. Alt text mô tả đúng cảnh.
- Tối ưu bằng ffmpeg libwebp (max ~1600w, q80). Muốn thêm ảnh: convert WebP, thêm vào company-media.ts.

## ⚠️ KHÔNG BAO GIỜ RENDER DỮ LIỆU GIẢ
Đã xóa sạch: badge Google Partner/BBB A+ · SĐT `+1 (555) 123-4567`, `0909.xxx.xxx` · 2 địa chỉ mâu thuẫn (Tôn Đức Thắng / Saigon Centre-Lê Lợi) · map giả · ROI calculator USD · dashboard số liệu giả (+23%, 15.2K, 9/10, #1) · 9 blog giả · 6 case giả + metric bịa · bảng giá Start/Grow/Scale · tên khách hàng gán sai (Rabity/Nordic/Ladipage) · `motionmedia.com` · form giả setTimeout.

**Cơ chế chặn:**
- `lib/site-config.ts` — contact có cờ `verified`; UI **chỉ render khi `verified === true`**. Điền giá trị thật rồi đổi cờ → section tự hiện.
- `lib/content/projects.ts` — `metrics: []` mặc định, chỉ thêm khi có `source`.
- `lib/content/insights.ts` — rỗng; Blog ẩn khỏi nav + noindex tới khi có bài (`published: true`, tác giả + ngày thật).

## Cấu trúc
```
app/
  page.tsx           # Trang chủ: lấy @site/home theo NEXT_PUBLIC_SITE
  services/ case-studies/ about/ blog/ contact/ privacy/ terms/
  sitemap.ts robots.ts not-found.tsx layout.tsx
lib/
  site-config.ts     # ⭐ nguồn contact (cờ verified)
  i18n.tsx           # VI/EN (translations.vi / .en, as const)
  content/
    services.ts      # ⭐ 6 nhóm dịch vụ (homepage + /services dùng chung)
    projects.ts      # 4 dự án thật, kèm ảnh chụp website
    insights.ts      # rỗng (Blog empty state)
components/
  site/              # ⭐ toàn bộ giao diện: com/, vn/ (trang chủ), pages/ (trang trong), bird/, chrome, fx
  ui/                # shadcn, hiện chưa trang nào dùng
```

## ⭐ Trang trong — `components/site/pages/` (làm lại 23/12/2026)
Chủ website yêu cầu trang trong phải chuyên nghiệp như trang chủ. Hai web dùng chung nội dung, khác hình thức: .com xưởng trắng bo góc, .vn áp phích đỏ vuông góc, chữ Big Shoulders rất lớn.

| File | Trang |
|---|---|
| `kit.tsx` | `Page` (khung menu + chân trang), `PageBird`, `Title` (H1), `Follow`, `Photo`, `Blueprint`, `HERO`, `com` |
| `words.ts` | **Toàn bộ câu chữ VI/EN** của trang trong. Thêm chữ thì thêm cả hai thứ tiếng |
| `about.tsx` | Mở đầu → ảnh đội ngũ mở rộng → câu tuyên ngôn → 3 giá trị → Chim Lạc (nét vẽ chạy theo cuộn, **chỉ viền, không tô**) → ảnh hậu trường → 5 vai trò |
| `services.tsx` | Chim tháo rời, mỗi bộ phận nối dây tới 1 trong 6 dịch vụ → 6 dịch vụ (ảnh ghim, chữ chạy) → chọn bài toán → quy trình 3 bước |
| `work.tsx` | Case Study: xem mục dưới |
| `contact.tsx` | **Chim ráp lại theo brief**: 4 phần điền xong thì chim nguyên vẹn. Giữ toàn bộ kiểm tra dữ liệu |
| `legal.tsx` `simple.tsx` | Bảo mật, điều khoản (bản tiếng Việt là bản chính) · Blog, 404 |

- Cỡ chữ dùng class `s-h1 s-h2 s-h3 s-word s-pick` trong `site.css`, đã chỉnh dòng cho dấu tiếng Việt chồng và chữ có đuôi. Đừng tự đặt `leading-none`.
- Link sâu: `/services#<group.id>`, `/case-studies#<slug>`, `/contact?service=<group.id>` (nhận cả 6 id thật và tên cũ trong `alias`).
- Các component cũ (about-page, solutions-page, contact-page, ui-kit/, tech/…) đã gỡ. Lấy lại: commit `ff78516`. **Đừng đưa lại** thẻ xám nhạt, lưới nền, chữ mono, "Interface demo".

## ⭐ Dự án khách hàng = CHO XEM THỨ MÌNH LÀM (chủ website, 23/12/2026)
**Không dùng banner, ảnh chiến dịch, ảnh người mẫu của khách.** Chỉ dùng ảnh chụp website mình đã xây, từng chức năng, hoặc trang quy chuẩn nhận diện mình làm. Dữ liệu: `lib/content/projects.ts`.

| Dự án | Nguồn để chụp lại (chỉ đọc, đừng sửa dự án của khách) |
|---|---|
| MJade | `D:\Công việc\MJade`, `next start -p 3010` trên bản build có sẵn |
| Nam Hải | `D:\Công việc\AIECOS\Nam Hai 3\namhai-website`, máy chủ tĩnh có hỗ trợ Range (video) |
| Chan Roast | `D:\Công việc\Nhà hàng`, `node tools/dev-server.js 5173 --stub` (đừng chụp trên web thật: `/qr1` có ghi nhận lượt quét) |
| 2Phong | `D:\Công việc\2Phong\Quy-chuan-nhan-dien-2Phong.pdf` |

- Mỗi web: `page.webp` (ảnh dài, rộng 1280), `phone.webp` (560), `1–3.webp` (mỗi ảnh một chức năng, 1000). Đổi ảnh dài thì sửa `w`, `h` trong `projects.ts`.
- Không chụp trang quản trị, dữ liệu khách hàng, số liệu nội bộ. `url` chỉ điền khi người ngoài mở được (hiện chỉ chanroast.vn).
- Ảnh ghép cho trang Dịch vụ: `work/websites.webp` (Website), `work/brand-guide.webp` (Branding).

## Gửi biểu mẫu liên hệ
Có `NEXT_PUBLIC_CONTACT_ENDPOINT` thì POST; không có thì mở ứng dụng email soạn sẵn, và trang nói rõ "email đã soạn sẵn, bấm Gửi", **không** nói "đã nhận được". Lỗi thì không mất chữ đã nhập. → **Nên làm:** tạo endpoint thật.

## ⚠️ CTA cuối trang = DUY NHẤT ở footer (toàn site)
Chủ website yêu cầu gom CTA về 1 chỗ. CTA đóng trang nằm ở đầu `SiteFooter`, hiện trên mọi trang trong. Hai trang chủ có cảnh liên hệ riêng với chim nên truyền `cta={false}`. **Đừng thêm lại** section CTA riêng ở bất kỳ trang nào. Hero của từng trang vẫn được giữ CTA riêng.

## 6 nhóm dịch vụ (`lib/content/services.ts`)
Branding & Strategy · Marketing & Growth · Media & Creative · Website & Digital Products · AI Agents & Automation · Data, SEO & Analytics.
Homepage: tên + 1 câu + 3 highlight + link. `/services`: danh sách đầy đủ + anchor `#id`.

## ⚠️ Language switcher VI/EN
`LanguageSwitch` trong `components/site/chrome.tsx`: capsule viền, **thumb trượt** bằng `translate-x`, tự lấy màu của nền đang đứng, 2 cell cố định `w-10`, `aria-pressed`. **Đừng đổi thành 2 ô đỏ đặc kiểu utility.** Cả hai web hiện mở mặc định tiếng Việt.

## ⚠️ Chim 3D — `components/site/bird/`
three.js, hình khối và texture sinh bằng code (không có file model). `stage.tsx` là canvas cố định, chim bay giữa các `cues` theo cuộn trang. Trục: +X cánh phải, +Y lên, +Z mỏ.
- **Bàn thử:** `/chim?tone=red&lac=1&ry=&rx=&flap=&explode=&size=` — chỉ có khi chạy dev (`page.dev.tsx`), không vào bản build.
- Chim .vn lấy **tinh thần** chim Lạc trong MV "Come My Way" (mỏ dài, mào hất sau, cổ chữ S), **không chép**: không chất gỗ, không kiểu chạm của họ, không cho người đứng lên chim (MV bị phản đối vì chi tiết đó).
- **Màn mở đầu .vn (chủ website chốt 22/12/2026):** "DOANH NGHIỆP VIỆT" một dòng **ở giữa, nằm SAU chim**; "CẤT CÁNH" nằm TRƯỚC chim, có khe hở cho thân chim; mặt trống lọt đúng khe (`plan(gap)` riêng cho VI và EN). **Đừng đẩy chữ sang một bên để né chim.**
- **Thứ tự cue = thứ tự cuộn.** Vị trí thật là `at × cao section − view × cao màn hình`. Từng đặt nhầm: chim bay ra ngoài, quay lại rồi bay ra lần nữa.
- Chim không dừng ở mỗi cue: `chart()` + `between()` nội suy monotone cubic. Đừng quay lại ease từng đoạn.
- Khi chim nguyên vẹn (`explode` 0), `fuse.ts` gộp mảnh theo khớp + vật liệu: 572 → 162 lượt vẽ. Chi tiết nào tự chuyển động thì cho vào `keep`.
- Đừng dùng `box-shadow` mờ cho tấm lớn (tấm dịch vụ .vn): đo được 80–100 ms đứng hình khi cuộn. Dùng dải gradient.
- Thép đẹp hay không là do **phòng ánh sáng** `createStudio()`: mặt dưới cánh phản chiếu tấm đèn sàn, nên sàn phải trắng.
- Ánh phản chiếu đã **nướng sẵn** thành `public/images/studio/{dark,light,red}.webp` (`bird/studio.ts`). Sửa `createStudio()` thì phải nướng lại: mở `/chim` ở dev, chạy `bakeStudio("red")` trong console, lưu PNG thành WebP **lossless**.
- Đừng bật lại `checkShaderErrors`: nó bắt trình duyệt biên dịch shader tuần tự (đo được 4,4 giây đứng hình).
- Chữ muốn nằm trên chim phải ở phần tử có `z-20`; khối `sticky` tự tạo stacking context nên `z-20` phải đặt trên chính khối sticky.
- Dùng `useCalm()`, **không** dùng `useReducedMotion()` của framer (lệch HTML server/client → lỗi hydration).
- Không đặt `clip-path` che 100% lên chính phần tử có `whileInView`: nó không bao giờ được tính là đã vào màn hình.

## ⭐ Logo (chủ website chốt 23/12/2026)
Logo ngang: chữ V = chim Lạc đầu búa vuông, chữ O = mặt trống sao 9 cánh, E trong VIET là E thường, E cuối ba vạch. Chim + mặt trống đỏ `#db0004`, chữ `#15161a`; trên nền đỏ hoặc tối thì **toàn bộ trắng** (`mono`).
- **Bộ file gốc và sách hướng dẫn:** `D:\Công việc\Viet Solve\VietSolve-Brandkit\` (ngoài repo). Đổi logo thì lấy từ đó, đừng sửa path bằng tay.
- Trên web luôn dùng `<Logo />` trong `components/site/logo.tsx` (path ở `lib/lac-path.ts`). Rộng tối thiểu 120px; nhỏ hơn thì dùng riêng con chim.
- Ở thanh menu logo được nâng lên vài px: mỏ chim nhô cao hơn chữ, nên phải căn theo hàng chữ chứ không theo khung.
- Chim 3D là hình riêng của trang web, không phải logo. Logo cũ (hai dòng VIET / SOLVE): commit `2dd0b97`.

## ⚠️ Thanh menu — `SiteHeader` trong `components/site/chrome.tsx`
Trang chủ dùng `<SiteHeader overlay />`: đổi màu theo `data-tone` của section bên dưới. **Đúng như mẫu chủ website đã chốt (23/12/2026):** logo trần, không ô trắng phía sau; .vn menu chữ trần với một gạch mảnh bên dưới, .com menu nằm trong viên trắng. Menu luôn ở **giữa trang** (lưới 1fr auto 1fr). Ở .vn có dải cùng màu nền, mờ dần ở mép dưới, để chữ lớn và chim trượt xuống dưới thanh menu thay vì đè lên chữ. **Đừng thêm lại ô trắng cho logo hay menu .vn.** Trang trong dùng `<SiteHeader overlay inner />`: như trang chủ, .com thêm dải nền mờ khi đã cuộn. Ẩn khi cuộn xuống (>400px), hiện khi cuộn lên hoặc khi focus bằng bàn phím. Menu đầy đủ từ `lg`, dưới đó là menu toàn màn hình (Esc để đóng, giữ focus bên trong).

## ⚠️ Mobile: đừng animate `x` trên element full-width
`initial={{ x: 20 }}` của framer-motion đẩy document rộng thêm 20px trước khi `whileInView` chạy → cả trang kéo ngang được ở 375px. Dùng `y` thay cho `x`. `globals.css` có `overflow-x: clip` làm lưới an toàn.

## ⚠️ QUY TRÌNH BẮT BUỘC: commit + push sau MỖI vòng thay đổi
Chủ website yêu cầu (22/07/2026): **tự lưu CLAUDE.md và cập nhật GitHub liên tục, không chờ nhắc.**
- Xong một vòng việc → `git add -A && git commit && git push fork HEAD:local-update` ngay.
- Có **Stop hook** ở `../.claude/settings.json` (thư mục cha) làm lưới an toàn: tự commit "chore: autosave" + push mọi thay đổi còn sót khi kết thúc lượt.
- Không force push. Không xóa lịch sử.

## Kiểm tra trước khi deploy
```bash
npx tsc --noEmit                        # .vn, phải 0 lỗi
npx tsc --noEmit -p tsconfig.com.json   # .com, phải 0 lỗi
# — next.config có ignoreBuildErrors: true nên build KHÔNG bắt lỗi type
npm run build
```

## Asset
- Video nền hero cũ (`public/videos/hero-bg.mp4`, drone footage thật, ~9.6MB) đã gỡ 22/12/2026. Lấy lại: `git checkout cc3788c -- public/videos`.
- `app/icon.png` + `app/apple-icon.png` — chim Lạc trắng trên nền đỏ, `icon.png` là bản rút gọn hai lông cánh để rõ ở 16px (file convention của Next, **đừng** thêm block `icons` vào `layout.tsx`).
- `public/og.png` — og:image + twitter:image, dùng chung cho hai web nên không ghi tên miền.
- `public/images/logo-vietsolve-official.png` — logo trên nền trắng vuông, cho schema.org (Google).

## SEO
Metadata + canonical riêng từng trang. Homepage title "VietSolve — Creative, Technology & Growth Agency". Organization schema (chỉ dữ liệu verified). sitemap/robots có `dynamic="force-static"`. 1 H1/trang.

## Hạ tầng
- **Hosting:** Cloudflare Pages, 2 dự án: `vietsolve` → https://vietsolve.pages.dev (.vn) · `vietsolve-com` → https://vietsolve-com.pages.dev (.com). Cả hai đã lên bản mới ngày 22/12/2026.
- 🟢 **vietsolve.vn và vietsolve.com đều LIVE từ 22/12/2026**, cả `@` và `www`, HTTPS tự động.
- **Tên miền:** đăng ký tại **iNET** (22/12/2026 → 22/12/2027), nameserver `adele.ns.cloudflare.com` + `damian.ns.cloudflare.com`, zone Cloudflare gói Free. Đổi nameserver ở iNET cần chủ tài khoản tự xác thực lại.
- Máy nào còn thấy trang "Thiết kế bởi OneSite.vn" là do mạng đó còn nhớ nameserver cũ (tối đa 12 giờ với .vn, 2 ngày với .com tính từ 22/12/2026). Kiểm tra thật: `nslookup vietsolve.vn 1.1.1.1`.
- **Email: Oxmail của iNET**, không còn Lark. Mỗi tên miền 5 bản ghi: MX `gw.oxmail.vn`, `mail` (DNS only), SPF, DMARC, DKIM. **ĐỪNG ĐỘNG.** Bản gốc và cách quay lại: `docs/dns-2026-12-22.md`.
- **Sau deploy: purge cache** (dash → Caching → Purge Everything) — route mới có thể bị edge cache 404 lúc propagate.

## Email công ty
- Hiện tại: gói dùng thử Oxmail Ox-1 ở iNET cho cả hai tên miền, **chưa tạo hộp thư nào (0/1)** tính tới 22/12/2026, nên `contact@vietsolve.vn` trên web chưa nhận được thư.
- Trước đây: Lark Standard F3, org `LJKNZL57744`, admin `ujpwldb6q2it.jp.larksuite.com/admin`. Bản ghi MX của Lark không còn trong DNS.

## Baseline QA (đo thật trên vietsolve.vn, 375×812 — 2026-07-21)
| Chỉ số | Giá trị |
|---|---|
| URL trả 200 | 13/13 (8 trang + og.png, hero-bg.mp4, icon.png, sitemap.xml, robots.txt) |
| Link `href="#"` | 0 |
| Tap target < 44px | 0 |
| Kéo ngang mobile | không (`scrollWidth 375 = clientWidth 375`) |
| `npx tsc --noEmit` | 0 lỗi |
| TTFB / DOMContentLoaded / Load | 419ms / 891ms / 1.625s |
| Transfer / request | 455 KB / 23 |
| Ảnh thiếu `alt` | 0 |

**Chưa từng chạy Lighthouse** — số trên là Navigation Timing API. Muốn điểm chính thức thì chạy PageSpeed Insights.

## 🔧 NỢ KỸ THUẬT — việc còn lại
1. **`next.config.mjs` vẫn bật `ignoreBuildErrors: true` + `ignoreDuringBuilds: true`.** Chính nó đã che 2 lỗi type thật (`variant="slim"` ở hero, union type i18n). Giờ tsc đã sạch → **nên tắt** để build tự bắt lỗi. Chờ chủ website quyết vì đổi hành vi build.
2. **Form vẫn fallback mailto** tới khi có endpoint.
3. **Hai website dùng chung nội dung trang trong** (About, Services, Case Study, Contact). Google có thể coi là trùng lặp và chỉ xếp hạng một bên.

---

## 📋 CẦN CHỦ WEBSITE CUNG CẤP
| Mục | Ở đâu | Ghi chú |
|---|---|---|
| Xác nhận `contact@vietsolve.vn` có người đọc | `site-config.ts` | Đang render ở footer + contact |
| Hotline thật | `site-config.ts` → `contact.phone` | Chưa hiện |
| ~~Địa chỉ thật~~ | `site-config.ts` → `contact.address` | ✅ 655 Đường Điện Biên Phủ, P. Thạnh Mỹ Tây, TP.HCM (theo giấy ĐKDN 21/12/2026). Hiện ở footer, trang Liên hệ, schema.org |
| Link social thật | `site-config.ts` → `social` | Chưa hiện |
| Ảnh dự án | `/public/images/work/` | ✅ Ảnh chụp website MJade, Nam Hải, Chan Roast và quy chuẩn 2Phong |
| Số liệu kết quả + nguồn | `projects.ts` → `metrics` | Đang rỗng |
| Bài viết thật | `insights.ts` | Blog ẩn khỏi nav + noindex |
| Team thật | — | Chưa tạo (không dùng người giả) |
| Endpoint form | `NEXT_PUBLIC_CONTACT_ENDPOINT` | Đang fallback mailto |
