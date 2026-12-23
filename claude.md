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
| Thanh menu, chân trang của trang trong | trắng | đỏ |

- `NEXT_PUBLIC_SITE=com|vn` chọn bản build (`lib/site-variant.ts`, mặc định `vn`). `siteConfig.url`, sitemap, canonical tự đổi theo. Email vẫn là `contact@vietsolve.vn`.
- File khác nhau giữa hai web nằm ở `components/site/com/` và `components/site/vn/`, import bằng `@site/…` (`paths` trong `tsconfig.json` = vn, `tsconfig.com.json` = com; `next.config.mjs` chọn file theo `NEXT_PUBLIC_SITE`. **Đừng** thay bằng alias webpack: `paths` thắng alias, bản .com sẽ ra trang chủ .vn).
- Dùng chung: `components/site/chrome.tsx` (menu, menu điện thoại, chân trang), `copy.ts` (câu chữ VI/EN của trang chủ), `fx.tsx` (effect), `logo.tsx`, `bird/`. Các trang trong (About, Services…) dùng chung 100%.
- **Màu:** đỏ `#db0004`, trắng, charcoal `#15161a`. `red-600` của Tailwind đã được đổi thành đúng đỏ này.
- Tham khảo mgagency.vn **chỉ về effect**, không lấy nội dung, không lấy font Inter Tight.
- Bản dark cũ ở branch `backup/dark-ai-redesign`. Trang chủ trước đó (trống đồng SVG): commit `4ca0487`.

## ⚠️ Ảnh doanh nghiệp THẬT — `public/images/company/` (22/07/2026)
14 ảnh WebP thật do chủ website cấp (đội ngũ + ê-kíp sản xuất: podcast, TVC, nấu ăn, chụp sản phẩm, dựng phim, hậu trường). Metadata ở `lib/content/company-media.ts`, hiển thị qua `components/company/production-gallery.tsx`.
- **Được dùng:** ảnh team + ê-kíp sản xuất thật của VietSolve (bằng chứng năng lực media/creative). Đặt tại: Homepage `ProductionBand`, About section đội ngũ (banner team-hero + 3 ảnh), Services → Media & Creative stage.
- **KHÔNG:** caption ảnh là "kết quả dự án khách hàng" cụ thể. Đây là năng lực/quy trình của VietSolve, không phải outcome. Alt text mô tả đúng cảnh.
- Tối ưu bằng ffmpeg libwebp (max ~1600w, q80). Muốn thêm ảnh: convert WebP, thêm vào company-media.ts.

## ⚠️ KHÔNG BAO GIỜ RENDER DỮ LIỆU GIẢ
Đã xóa sạch: badge Google Partner/BBB A+ · SĐT `+1 (555) 123-4567`, `0909.xxx.xxx` · 2 địa chỉ mâu thuẫn (Tôn Đức Thắng / Saigon Centre-Lê Lợi) · map giả · ROI calculator USD · dashboard số liệu giả (+23%, 15.2K, 9/10, #1) · 9 blog giả · 6 case giả + metric bịa · bảng giá Start/Grow/Scale · tên khách hàng gán sai (Rabity/Nordic/Ladipage) · `motionmedia.com` · form giả setTimeout.

**Cơ chế chặn:**
- `lib/site-config.ts` — contact có cờ `verified`; UI **chỉ render khi `verified === true`**. Điền giá trị thật rồi đổi cờ → section tự hiện.
- `lib/content/projects.ts` — `metrics: []` mặc định, chỉ thêm khi có `source`. `image: null` → tự sinh visual thương hiệu.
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
    projects.ts      # 3 dự án thật
    insights.ts      # rỗng (Blog empty state)
components/
  ui-kit/button.tsx  # ⭐ 4 loại button duy nhất của cả site
  tech/              # ⭐ lớp hiệu ứng công nghệ (backdrop, layer, hero, logo LED, divider)
  project-visual.tsx # visual sinh theo slug khi dự án chưa có ảnh thật
  site/              # ⭐ khung + trang chủ của 2 website (com/, vn/, bird/)
  solutions-page.tsx (services) about-page.tsx case-studies-page.tsx
  contact-page.tsx blog-page.tsx legal-page.tsx
  ui/ (shadcn)
```

## ⚠️ About = 6 section cố định
Hero (copy + visual 45/55, có CTA hero riêng) → VietSolve là ai (manifesto + 3 statement typography) → Giá trị cốt lõi (1 lần duy nhất) → **Chim Lạc signature** → Hệ sinh thái năng lực (constellation) → Đội ngũ (diagram SVG). **Final CTA đã bỏ** — CTA đóng trang nằm chung ở footer (xem mục CTA cuối trang). **Đừng thêm lại**: section Final CTA, 3 intro card trùng ý, sidebar "Định vị"/"Giá trị cốt lõi" mini, danh sách 01–07. Mỗi ý đúng 1 lần.

## ⚠️ /services = Interactive Creative Studio (hoàn thiện 22/07/2026)
Cấu trúc CỐ ĐỊNH: Hero (copy 42% + **Creative Control Desk** 58%, 6 panel artifact lắp ráp tuần tự, có CTA hero riêng) → **Service Studio** → **Cross-capability Project Builder** (`services/capability-stack.tsx`) → Quy trình 3 bước. **Final CTA riêng đã bỏ** — CTA đóng trang nằm chung ở footer (xem mục CTA cuối trang). Section 3 trụ cột đã bỏ (trùng homepage) — 3 giá trị là 1 dòng trong hero.

**Service Studio** (`components/services/service-studio.tsx` + `stages.tsx`):
- **CHỈ MOUNT MỘT CÂY** (P0): `useIsDesktop()` hydration-safe → desktop = tab click (nav|stage|output, 3 cột), mobile/SSR = accordion. **KHÔNG bao giờ render cả hai rồi ẩn bằng CSS** (bản cũ làm vậy → mọi heading bị lặp trong DOM). Không còn scroll-jack 528vh.
- 6 Product Stage TƯƠNG TÁC riêng trong `stages.tsx`: Brand System Table (logo THẬT + variations, chip Strategy/Identity/Application) · Campaign Command Board (journey→channel) · Production Suite (storyboard→playhead nhảy theo clip) · Product Experience Lab (sitemap→browser, toggle desktop/mobile) · Live Workflow Console (nút Chạy demo/Chạy lại, 6 bước, human-in-the-loop) · Search & Insight Lab (cluster→SERP→đề xuất). **Đừng quay lại 6 card giống nhau.**
- Mobile: accordion, item mang `id` group. Deep-link + **hashchange** đều preselect (hash-only nav không remount!).
- Không số liệu giả — mọi stage ghi "Interface demo" (Brand ghi "Brand system demo — VietSolve").

## ⚠️ Services studio cột phải
Rail 6 tab · stage canvas · cột phải (Deliverables + Dự án liên quan + CTA). **Dự án liên quan map bằng field `capability` THẬT trong projects.ts** (GROUP_CAPABILITY trong service-showcase.tsx) — không có match thì ẩn block, tuyệt đối không gán bừa dự án cho nhóm dịch vụ.

## ⚠️ Project Builder /services = `services/capability-stack.tsx`
5 bài toán → mỗi bài toán ráp 5 module, **mỗi module có Glyph SVG mini riêng** (không phải pill chữ) + LED rail + **output preview trực quan** riêng (brand-kit/growth-system/product/campaign-wall/automation) + CTA `?service=` đúng (5 CTA khác nhau). Đừng rút gọn về danh sách chữ.

## ⚠️ CTA cuối trang = DUY NHẤT ở footer (toàn site)
Chủ website yêu cầu gom CTA về 1 chỗ. CTA đóng trang nằm ở đầu `SiteFooter`, hiện trên mọi trang trong. Hai trang chủ có cảnh liên hệ riêng với chim nên truyền `cta={false}`. **Đừng thêm lại** section CTA riêng ở bất kỳ trang nào. Hero của từng trang vẫn được giữ CTA riêng.

## 6 nhóm dịch vụ (`lib/content/services.ts`)
Branding & Strategy · Marketing & Growth · Media & Creative · Website & Digital Products · AI Agents & Automation · Data, SEO & Analytics.
Homepage: tên + 1 câu + 3 highlight + link. `/services`: danh sách đầy đủ + anchor `#id`.

## ⚠️ Icon system — dùng `components/ui-kit/icon-tile.tsx`
**Mọi icon trên site đi qua `<IconTile icon={X} size="sm|md|lg" tone="light|dark" />`.** Một size ramp (40/48/56px), stroke 1.5, khung hairline, corner accent, hover đỏ + bloom.
- **Đừng** render `<Icon className="h-9 w-9" />` trần, **đừng** bọc icon trong ô gradient đỏ đặc.
- Đặt IconTile trong `.group` → nó sáng theo card.

**Ngôn ngữ icon (lucide) — đã bỏ hết cliché.** `Brain` `Cpu` `Rocket` `Lightbulb` `Sparkles` `Zap` `Users` đều đã gỡ khỏi codebase, đừng đưa lại:

| Ngữ cảnh | Icon |
|---|---|
| 3 trụ cột | `Radar` · `Shapes` · `Waypoints` |
| Quy trình 3 bước | `Search` · `PenTool` · `Route` |
| 6 nhóm dịch vụ | `Compass` `TrendingUp` `Clapperboard` `AppWindow` `Workflow` `BarChart3` |
| About | `Handshake` · `Layers` · `Sparkle` · `Boxes` · `Compass` |

## ⚠️ Visual support — đừng để trang chỉ có chữ + box
| Component | Dùng ở đâu |
|---|---|
| `service-visual.tsx` | 6 composition SVG riêng cho 6 nhóm dịch vụ (homepage + /services). Key theo `group.id` — **thêm nhóm mới phải thêm composition**, không sẽ render rỗng. |
| `project-visual.tsx` | Thumbnail dự án: có ảnh thật → **full-bleed cover** (`object-center`) + scrim + chip tên dự án (ảnh dự án là ảnh thương hiệu/chiến dịch, KHÔNG phải screenshot → đã bỏ khung browser chrome); chưa có → visual sinh theo slug |
| `lac-signature.tsx` + `about-hero-visual.tsx` | **NGUYÊN LOGO** trace từ PNG (`lib/lac-path.ts`, potrace): chim 2 subpath + wordmark 12 subpath, tách 2 layer. **CHỈ VIỀN — không bao giờ tô fill** (chủ website yêu cầu: tô vào mất chất công nghệ). Chim vẽ viền đỏ trước, chữ vẽ charcoal sau. Logo đổi → trace lại, không sửa path tay. |
| `value-workbench.tsx` | 3 giá trị = tablist 3 tab + stage canvas (creative/strategy/workflow). Đừng quay lại 3 card icon giống nhau. |
| `project-builder.tsx` | Hệ sinh thái năng lực = chọn bài toán → module sáng theo LED rail. Mapping module theo quy trình, không phải claim kết quả. |
| `project-room.tsx` | Đội ngũ = 5 workstation, hover/focus sáng connector về Project Lead. Chỉ role, không tên người. |
| `pillar-visual.tsx` | 3 micro-drawing giá trị cốt lõi (dùng chung homepage + About) |

## ⚠️ Language switcher VI/EN
`LanguageSwitch` trong `components/site/chrome.tsx`: capsule viền, **thumb trượt** bằng `translate-x`, tự lấy màu của nền đang đứng, 2 cell cố định `w-10`, `aria-pressed`. **Đừng đổi thành 2 ô đỏ đặc kiểu utility.** Cả hai web hiện mở mặc định tiếng Việt.

## ⚠️ Services showcase — `components/service-showcase.tsx`
Desktop (lg+): rail 6 tab trái + stage phải, đúng semantics tablist/tab/tabpanel + phím mũi tên (roving tabindex). Mobile giữ card xếp chồng (vẫn mang `id` anchor). Deep-link `/services#<group.id>` tự chọn tab. **Đừng xóa card mobile** — anchor từ homepage phụ thuộc vào chúng.

## ⚠️ Contact = Project Brief Builder
Cột trái có **Live Project Preview** (đổi theo tile đã chọn — tái dùng `ServiceVisual`, ghi rõ "Interface demo"; chưa chọn → mosaic 4 dự án thật). Form có **Tóm tắt brief** + progress rail 4 điểm (thông tin liên hệ / loại dự án / nội dung / consent) — pure UI state, không gửi gì thêm.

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
- **Logo đúng màu:** chim + VIET đỏ, SOLVE đen, 3 khe trắng trên đuôi. Dùng `components/site/logo.tsx`; đừng vẽ thẳng `LOGO_TEXT_PATH` một màu (bản trace xếp nhầm 3 khe đuôi vào lớp chữ).

## ⚠️ Thanh menu — `SiteHeader` trong `components/site/chrome.tsx`
Trang chủ dùng `<SiteHeader overlay />`: đổi màu theo `data-tone` của section bên dưới. **Đúng như mẫu chủ website đã chốt (23/12/2026):** logo trần, không ô trắng phía sau; .vn menu chữ trần với một gạch mảnh bên dưới, .com menu nằm trong viên trắng. Menu luôn ở **giữa trang** (lưới 1fr auto 1fr). Ở .vn có dải cùng màu nền, mờ dần ở mép dưới, để chữ lớn và chim trượt xuống dưới thanh menu thay vì đè lên chữ. **Đừng thêm lại ô trắng cho logo hay menu .vn.** Trang trong có nền đặc. Ẩn khi cuộn xuống (>400px), hiện khi cuộn lên hoặc khi focus bằng bàn phím. Menu đầy đủ từ `lg`, dưới đó là menu toàn màn hình (Esc để đóng, giữ focus bên trong).

## ⚠️ Contact query param
`?service=<id>` nhận mọi `group.id` thật (kể cả `data-seo-analytics` → map về Marketing & Growth vì form không có option Data riêng), auto-select tile + scroll tới `#contact-form`. Thêm nhóm dịch vụ mới thì phải thêm mapping trong `contact-page.tsx`.

## ⚠️ Pseudo-3D depth — dùng đúng pattern này
- **Offset plate**: `<span aria-hidden className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border border-red-100/80 bg-gradient-to-br from-red-50/70 to-gray-50" />` đặt TRƯỚC card trong 1 wrapper `relative` (form Contact, featured project, visual Blog). Không nghiêng xoay liên tục, không 3D nặng.

## ⚠️ Button system — dùng `components/ui-kit/button.tsx`
4 loại: `PrimaryButton` (đỏ đặc, 48px, light sweep + glow) · `SecondaryButton` (viền, wipe đỏ nhạt) · `TextLink` (underline chạy trái→phải) · `IconButton` (44×44 + `aria-label`).
Loại thứ 5 cho form: **`components/ui-kit/chip.tsx`** — `SelectableChip` (radio, selected có inner glow + badge check) và `Tag` (pill read-only cho deliverable/highlight).
- **Đừng dùng lại `animated-button.tsx`** cho CTA mới — nó từng co lại thành hộp 20px và nhận `variant="slim"` không tồn tại.
- Mọi tap target đứng riêng phải ≥ 44px (WCAG 2.5.8). Link nằm giữa câu văn được miễn.

## ⚠️ Tech effect system — `components/tech/`
Lớp hiệu ứng công nghệ dùng chung cho cả site. **Đừng tự chế pattern riêng cho từng section.**

| File | Vai trò |
|---|---|
| `tech-backdrop.tsx` | Nền tĩnh toàn site (grid + aura + circuit). **Thay cho** `animated-background/background-paths/background-stripes` đã xóa |
| `tech-layer.tsx` | Bọc mọi lớp trang trí có animation; IntersectionObserver bật/tắt `data-tech-active` → CSS pause khi ngoài viewport |
| `hero-tech.tsx` | Nền hero: grid L2 + 1 quầng đỏ, mờ dần ở đáy |
| `lac-flight.tsx` | Trống đồng + chim Lạc bay ở hero |
| `lac-mark.tsx` | Chim Lạc dạng icon nhỏ (`currentColor`) |
| `led-logo.tsx` | Logo + dải sáng LED (mask bằng chính file PNG → sáng chạy theo contour chim Lạc) |
| `tech-divider.tsx` | Divider có đèn chạy + node pulse |

**Pattern 3 cấp** (class trong `globals.css`, tiền tố `vs-`):
- `.vs-grid-1` subtle — section nhiều chữ
- `.vs-grid-2` medium — hero, services, contact, case hero
- `.vs-grid-3` accent — CTA, hover card, footer

**Luôn kèm mask** (`.vs-mask-center` / `-corner` / `-up` / `-down`) để pattern không chạy dưới chữ.

**Quy tắc bắt buộc:**
- Mọi animation lặp phải có class `.vs-anim` → mới pause được khi ngoài viewport và tắt được ở `prefers-reduced-motion`.
- Layer chỉ desktop thì thêm `.vs-desktop`.
- Neon chỉ ở hover / active / line / 1 từ trong heading. **Không** glow thường trực cả box.
- Tỷ lệ màu: ~85% trắng/charcoal, ~12% đỏ brand, ≤3% cyan.
- `.vs-dash` (stroke-dashoffset) **tắt trên mobile** — nó repaint SVG mỗi frame, không chạy trên compositor.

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
- `app/icon.png` + `app/apple-icon.png` — chim Lạc đỏ cắt từ logo chính thức (file convention của Next, **đừng** thêm block `icons` vào `layout.tsx`).
- `public/og.png` — og:image + twitter:image.

## Trang Liên hệ — điểm chạm tư vấn, không phải form suông
`components/contact-page.tsx` — 2 cột 42/58: trái là hướng dẫn viết brief + timeline phản hồi, phải là form trong card nổi.
- **Gửi thật:** có `NEXT_PUBLIC_CONTACT_ENDPOINT` → POST; không có → mở mailto soạn sẵn tới email verified. Field: name, email, phone, company, interest (6 nhóm), budget, timeline, message, consent.
- Validate xong **không reset** dữ liệu; focus tự nhảy về field lỗi đầu tiên (`setTimeout` 0 để chờ DOM) và scroll vào giữa màn hình.
- `role="radiogroup"` + `aria-required/invalid/describedby`, lỗi dùng `role="alert"`.
- `?service=<id>` từ trang Dịch vụ tự chọn sẵn nhóm quan tâm (useEffect chỉ chạy lúc mount).
→ **Nên làm:** tạo Cloudflare Pages Function / Formspree rồi set `NEXT_PUBLIC_CONTACT_ENDPOINT`.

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
4. **Modal case-study chưa verify bằng click thật** — `requestAnimationFrame` không chạy trong browser điều khiển qua CDP. Fix phòng thủ đã vào (bỏ `AnimatePresence` vì exit animation giữ overlay vô hình nuốt mọi click), cần click thử trên máy thật.

---

## 📋 CẦN CHỦ WEBSITE CUNG CẤP
| Mục | Ở đâu | Ghi chú |
|---|---|---|
| Xác nhận `contact@vietsolve.vn` có người đọc | `site-config.ts` | Đang render ở footer + contact |
| Hotline thật | `site-config.ts` → `contact.phone` | Chưa hiện |
| ~~Địa chỉ thật~~ | `site-config.ts` → `contact.address` | ✅ 655 Đường Điện Biên Phủ, P. Thạnh Mỹ Tây, TP.HCM (theo giấy ĐKDN 21/12/2026). Hiện ở footer, trang Liên hệ, schema.org |
| Link social thật | `site-config.ts` → `social` | Chưa hiện |
| Ảnh dự án | `/public/images/work/` → `projects.ts` `image` | ✅ 2Phong · Nam Hải · MJade đã có ảnh thật (cover full-bleed). Các dự án mới vẫn dùng visual sinh tự động tới khi có ảnh |
| Số liệu kết quả + nguồn | `projects.ts` → `metrics` | Đang rỗng |
| Bài viết thật | `insights.ts` | Blog ẩn khỏi nav + noindex |
| Team thật | — | Chưa tạo (không dùng người giả) |
| Endpoint form | `NEXT_PUBLIC_CONTACT_ENDPOINT` | Đang fallback mailto |
