# NOIRÉ — The Art of Fashion

Website thời trang 3D phong cách điện ảnh Hollywood.
React + Vite · Three.js · GSAP ScrollTrigger · Lenis.

## Chạy

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # xuất ra dist/ (deploy tĩnh: Netlify, Vercel, Render Static...)
```

## Cấu trúc

| Scene | File | Hiệu ứng chính |
|---|---|---|
| 01 Intro | `src/scenes/Intro.jsx`, `src/three/studio.js` | Studio 3D, spotlight thể tích, camera dolly theo cuộn, fade đen |
| 02 Collection | `src/scenes/Collection.jsx` | Pin, ảnh mở từ tâm, parallax chiều sâu, chữ mask reveal |
| 03 Runway + Reel | `src/scenes/Runway.jsx` | Sàn diễn CSS 3D, đèn đổi màu, flash; cuộn ngang dạng cuộn phim |
| 04 Showcase | `src/scenes/Showcase.jsx` | Xoay 3D theo chuột, vệt sáng hover, chuyển ảnh clip-path |
| 05 Brand Story | `src/scenes/Story.jsx` | Nền Ken Burns, từng dòng chữ hiện ra |
| 06 Gallery | `src/scenes/Gallery.jsx` | Lưới bất đối xứng, reveal từ nhiều cạnh, lightbox zoom (FLIP) |
| 07 Footer | `src/scenes/Footer.jsx` | Đăng ký nhận tin (demo lưu localStorage) |

Lớp chung: `src/components/Chrome.jsx` (thanh tiến trình, timecode, tên cảnh, grain, con trỏ),
`src/lib/motion.js` (Lenis + ScrollTrigger, kiểm tra thiết bị yếu).

Nội dung (ảnh, sản phẩm, giá) nằm trong `src/data.js`. Ảnh hiện lấy từ Unsplash — thay bằng ảnh chiến dịch thật.

## Hiệu năng & trợ năng
- Three.js tải lười (chunk riêng), chỉ render khi đang ở cảnh Intro.
- Thiết bị yếu / không có WebGL / bật Save-Data → thay studio 3D bằng ảnh tĩnh.
- `prefers-reduced-motion`: tắt Lenis, pin và hiệu ứng; nội dung hiển thị tĩnh đầy đủ.
- Ảnh có `srcset`, `loading="lazy"`.

## Không có database
Đây là website tĩnh. Form đăng ký chỉ lưu vào localStorage của trình duyệt; khi cần lưu thật,
nối vào backend tại `submit()` trong `src/scenes/Footer.jsx`.
