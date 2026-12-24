# Bộ nhận diện VietSolve

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="01-Logo/vietsolve-logo-trang-1200px.png">
  <img alt="Logo VietSolve" src="01-Logo/vietsolve-logo-mau-1200px.png" width="640">
</picture>

Phiên bản 1.0, tháng 12/2026. Cách dùng logo, màu và font có trong [sách hướng dẫn](VietSolve-Huong-dan-thuong-hieu.pdf).

| Thư mục | Có gì |
|---|---|
| [01-Logo](01-Logo) | Logo ngang và logo hai hàng: PDF (CMYK, để in), SVG, PNG |
| [02-Bieu-tuong](02-Bieu-tuong) | Chim Lạc đứng một mình, icon app |
| [03-Favicon](03-Favicon) | Icon tab trình duyệt |
| [04-Hoa-tiet](04-Hoa-tiet) | Mặt trống và hoạ tiết lặp |
| [05-Mockup](05-Mockup) | Hình minh hoạ: áo, biển hiệu, danh thiếp, website |
| [06-Social](06-Social) | Ảnh đại diện và ảnh bìa Facebook, YouTube, LinkedIn, X, Zalo OA |

**Màu:** đỏ `#DB0004`, đen than `#15161A`, trắng `#FFFFFF`. **Font:** Archivo cho tiêu đề, Be Vietnam Pro cho nội dung.

## Thiết kế đang dùng trên website

| Thứ | Nằm ở |
|---|---|
| Logo đầu trang và cuối trang | [`components/site/logo.tsx`](../components/site/logo.tsx) |
| Logo tự vẽ lúc mở trang | [`components/site/drawn-logo.tsx`](../components/site/drawn-logo.tsx) |
| Hình chim Lạc của logo | [`lib/lac-path.ts`](../lib/lac-path.ts) |
| Chim máy 3D | [`components/site/bird`](../components/site/bird) |
| Icon tab trình duyệt | [`app/icon.png`](../app/icon.png), [`app/apple-icon.png`](../app/apple-icon.png) |
| Ảnh hiện khi chia sẻ link | [`public/share`](../public/share), [`public/og.png`](../public/og.png) |
| Logo cho Google và công cụ tìm kiếm | [`public/images/logo-vietsolve-official.png`](../public/images/logo-vietsolve-official.png) |

Thư mục này không được đưa lên web. Sửa file ở đây không làm website đổi.
