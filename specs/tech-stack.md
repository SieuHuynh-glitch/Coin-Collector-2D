# Tech Stack: Coin Collector 2D

**Lựa chọn chính thức:** **Vanilla JavaScript + HTML + CSS + Canvas + Vite**

## 1. Core Game & Rendering
- **HTML5 Canvas API:** Vẽ toàn bộ nhân vật (vợt bắt xu), các loại xu (thường, to, đặc biệt), chướng ngại vật (bom) và hiệu ứng chữ động viên.
- **Vanilla JavaScript (ES6+):** Xử lý vòng lặp game (`requestAnimationFrame`), điều khiển vợt bằng chuột (`mousemove`), sinh xu/bom, kiểm tra va chạm (collision detection) và quản lý trạng thái ván chơi.

## 2. Giao diện người dùng (UI)
- **HTML5 & CSS3:** Xây dựng màn hình Start, HUD hiển thị điểm số / số mạng / High Score, màn hình Game Over và nút Chơi lại.

## 3. Âm thanh & Lưu trữ
- **HTML5 Audio / Web Audio API:** Phát hiệu ứng âm thanh khi nhặt xu, chạm bom và nhạc nền thư giãn.
- **Browser `localStorage`:** Lưu trữ điểm cao nhất (High Score) trực tiếp trên trình duyệt người dùng (không cần backend/database).

## 4. Công cụ phát triển & Phát hành (Dev & Deploy)
- **Build tool:** **Vite** (hỗ trợ dev server nhanh, HMR và build tối ưu cho sản phẩm web tĩnh).
- **Hosting:** **GitHub Pages / Vercel / Netlify** (deploy tĩnh, miễn phí, truy cập trực tiếp trên web).
