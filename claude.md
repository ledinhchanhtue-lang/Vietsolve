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
npm run dev
npm run build    # → out/
npx wrangler pages deploy out --project-name=vietsolve --branch=main --commit-dirty=true
```

## ⚠️ THEME TRẮNG — ĐỪNG ĐỔI SANG DARK
Website đã từng bị redesign thành dark AI-agency rồi **hoàn nguyên về theme trắng** (khôi phục từ commit `6a3c307`). Bản dark nằm ở branch `backup/dark-ai-redesign`.
- Nền trắng, font Inter (+ Pacifico cho chữ nhấn), màu đỏ nhận diện `red-600/700`.
- Header nổi bo tròn `navbar.tsx`, menu: **Trang chủ · Về chúng tôi · Dịch vụ · Case Study · Blog · Liên hệ** + VI/EN + CTA "Liên hệ ngay".
- **KHÔNG** dùng lại: obsidian bg, system-node graph, workflow canvas, chim Lạc data-constellation, menu "Năng lực/Hệ thống AI/Dự án".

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
  page.tsx           # Homepage (6 section)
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
  navbar.tsx animated-footer.tsx hero.tsx
  three-pillars.tsx innovative-services.tsx featured-projects.tsx
  how-we-work.tsx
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

## Homepage journey (6 section)
Hero → 3 trụ cột (Intelligent/Creative/Innovation) → Hệ sinh thái dịch vụ (6 nhóm) → Đối tác đồng hành (logo wall `featured-projects.tsx`) → Quy trình (3 bước) → Footer.
**AI/Automation** là 1 trong 6 nhóm dịch vụ — không có section AI riêng, không workflow demo trên homepage.

## ⚠️ CTA cuối trang = DUY NHẤT ở footer (toàn site)
Chủ website yêu cầu gom CTA về 1 chỗ. **Đã bỏ section "Final CTA" riêng ở MỌI trang** (Trang chủ, Dịch vụ, Case Study, About) vì nó là 1 dải tối chồng ngay trên footer (cũng tối) → lặp. `components/home-cta.tsx` đã xóa. CTA đóng trang giờ nằm ở **đầu `animated-footer.tsx`** (heading `t.homeCta.title` + body + 1 nút `PrimaryButton` → `/contact`), hiện trên mọi route. **Đừng thêm lại** section CTA riêng ở bất kỳ trang nào. Hero của từng trang vẫn được giữ CTA riêng (không phải "final CTA").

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
Segmented switch trong `navbar.tsx` (`LanguageToggle`): capsule trắng viền xám, **thumb đỏ trượt** bằng `translate-x` (compositor-only, tắt ở reduced-motion), 2 cell cố định `w-10` để thumb trượt đúng 1 slot, `aria-pressed` cho trạng thái. **Đừng đổi lại thành 2 ô đỏ đặc kiểu utility.**

## ⚠️ Services showcase — `components/service-showcase.tsx`
Desktop (lg+): rail 6 tab trái + stage phải, đúng semantics tablist/tab/tabpanel + phím mũi tên (roving tabindex). Mobile giữ card xếp chồng (vẫn mang `id` anchor). Deep-link `/services#<group.id>` tự chọn tab. **Đừng xóa card mobile** — anchor từ homepage phụ thuộc vào chúng.

## ⚠️ Contact = Project Brief Builder
Cột trái có **Live Project Preview** (đổi theo tile đã chọn — tái dùng `ServiceVisual`, ghi rõ "Interface demo"; chưa chọn → mosaic 4 dự án thật). Form có **Tóm tắt brief** + progress rail 4 điểm (thông tin liên hệ / loại dự án / nội dung / consent) — pure UI state, không gửi gì thêm.

## ⚠️ Hero homepage = Chim Lạc bay khỏi mặt trống đồng (22/12/2026)
Chủ website yêu cầu bỏ video nền ("nhìn xấu quá") và lấy logo làm nhân vật chính (tham khảo mgagency.vn). `components/tech/lac-flight.tsx`:
- **Mặt trống Đông Sơn** vẽ bằng SVG: sao 14 cánh đứng yên, vành hoa văn quay thuận 220s, đàn 10 chim nét viền bay **ngược chiều kim đồng hồ** 80s (đúng chiều trên trống thật).
- **Chim lớn = path logo thật**, tách 3 lớp bằng clip polygon (`BIRD_PARTS` trong `lib/lac-path.ts`), cánh xoay `rotate3d` quanh trục thân. Góc 0° = đúng logo. Trình tự: vẽ nét viền → đổ màu → đập cánh/lượn → cuộn trang thì bay lên góc phải. **Ở hero chim được tô đặc** (khác About: chỉ viền).
- 1 vòng rAF, dừng khi ra khỏi màn hình, không chạy ở reduced-motion. Test trong Browser pane đang ẩn thì rAF đứng yên → không phải lỗi.
- **Đừng thêm lại** video nền, 4 bảng "Interface demo", hay circuit trace vào hero: chúng tranh chỗ với chim.

## 🧪 3 mẫu trang chủ đang chờ chủ website chọn (22/12/2026)
Chủ website chê trang chủ hiện tại ("ko đẹp, chưa oke") và muốn xem mẫu trên localhost trước: hiện đại như mgagency.vn, **chỉ lấy effect của MG** (không lấy nội dung, không lấy font Inter Tight), giữ màu VietSolve, nhân vật chính là **chim sắt công nghệ**. Chưa deploy, chưa gắn tên miền.

| Route | Mẫu | Ý chính | Font |
|---|---|---|---|
| `/mau` | Trang so sánh 3 mẫu | noindex, không link từ site | |
| `/mau/1` | Đêm thép | Hero đen đỏ, chim lao tới, logo mở thành cổng vào trang trắng | Saira + Be Vietnam Pro |
| `/mau/2` | Tháo lắp | Nền trắng, chim tự ráp rồi tháo từng bộ phận = 6 nhóm dịch vụ | Archivo |
| `/mau/3` | Áp phích đỏ | Nền đỏ, chim toàn thép, chữ lớn, dịch vụ xếp chồng | Big Shoulders + Be Vietnam Pro |
| `/mau/chim` | Bàn thử chim | `?tone=dark (hoặc light, red)&chrome=1&ry=&rx=&flap=&explode=&size=` | |

- **Chim 3D** `components/mau/bird/`: three.js, hình khối và texture sinh bằng code (không có file model). `stage.tsx` là canvas cố định, chim bay giữa các `cues` theo cuộn trang. Trục: +X cánh phải, +Y lên, +Z mỏ.
- Thép đẹp hay không là do **phòng ánh sáng** `createStudio()`: mặt dưới cánh phản chiếu tấm đèn sàn, nên sàn phải trắng (từng để đỏ → chim đỏ lòm).
- Ánh phản chiếu đã **nướng sẵn** thành `public/images/studio/{dark,light,red}.webp` (`bird/studio.ts`). Sửa `createStudio()` thì phải nướng lại: mở `/mau/chim` ở dev, chạy `bakeStudio("dark")` trong console, lưu PNG thành WebP **lossless**. Lý do: lọc trong trình duyệt làm lần mở đầu đứng nhiều giây trên máy card Intel.
- Đừng bật lại `checkShaderErrors`: nó bắt trình duyệt biên dịch shader tuần tự (đo được 4,4 giây đứng hình).
- Chữ muốn nằm trên chim phải ở phần tử có `z-20`; khối `sticky` tự tạo stacking context nên `z-20` phải đặt trên chính khối sticky.
- `fx.tsx`: bộ effect dùng chung. Dùng `useCalm()`, **không** dùng `useReducedMotion()` của framer (lệch HTML server/client → lỗi hydration).
- Không đặt `clip-path` che 100% lên chính phần tử có `whileInView`: nó không bao giờ được tính là đã vào màn hình.
- **Logo đúng màu:** chim + VIET đỏ, SOLVE đen, 3 khe trắng trên đuôi. Dùng `components/mau/logo.tsx`; đừng vẽ thẳng `LOGO_TEXT_PATH` một màu (bản trace xếp nhầm 3 khe đuôi vào lớp chữ).
- Mẫu chưa có: menu mobile, bản tiếng Anh. Làm khi đã chọn mẫu.
- **Chọn xong:** áp style cho toàn site, xóa `app/mau`, 2 mẫu còn lại, `public/images/mau`, rồi cập nhật lại các mục theme/hero/font ở file này.

## ⚠️ Chuyển động theo cuộn trang
- `ui-kit/section-heading.tsx`: tiêu đề section homepage (eyebrow có chim `LacMark` + chữ trượt lên từng dòng, dòng cuối đỏ). Nội dung lấy từ `titleLines: [...]` trong i18n.
- `how-we-work.tsx`: đường nối chạy theo cuộn, chim bay ở đầu đường, bước nào tới thì sáng. Mobile là ray dọc. Không ghim trang.
- `navbar.tsx`: ẩn khi cuộn xuống (>400px), hiện khi cuộn lên hoặc khi focus bằng bàn phím. Menu đầy đủ từ `lg`, dưới đó là hamburger.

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
npx tsc --noEmit     # phải 0 lỗi — next.config có ignoreBuildErrors: true nên build KHÔNG bắt lỗi type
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
- **Hosting:** Cloudflare Pages, project `vietsolve` → https://vietsolve.pages.dev
- **vietsolve.vn** — 🟢 LIVE (zone `757478975aeea2fa2c4719e1181b606d`, NS adele/damian).
- **Email Lark GIỮ NGUYÊN:** MX×3 larksuite.com + SPF + verify TXT. **ĐỪNG ĐỘNG MX.**
- **vietsolve.com** — Mắt Bão đã gỡ khóa, chưa trỏ.
- **Sau deploy: purge cache** (dash → Caching → Purge Everything) — route mới có thể bị edge cache 404 lúc propagate.

## Email công ty
Lark Standard F3, org `LJKNZL57744`, admin `ujpwldb6q2it.jp.larksuite.com/admin`.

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
3. **`vietsolve.com` chưa trỏ** — Mắt Bão đã gỡ khóa, cần đổi zone + NS (có OTP).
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
