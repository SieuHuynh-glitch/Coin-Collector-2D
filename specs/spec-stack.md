# Tech Stack: Coin Collector 2D

## 1. Core Game & Rendering
- **HTML5 Canvas API:** Vẽ toàn bộ nhân vật (vợt bắt xu), các loại xu (thường, to, đặc biệt), chướng ngại vật và hiệu ứng chuyển động 2D.
- **JavaScript (ES6+) / TypeScript:** Xử lý vòng lặp game (`requestAnimationFrame`), điều khiển vợt bằng chuột (`mousemove`), sinh xu/chướng ngại vật, kiểm tra va chạm (collision detection) và logic thắng/thua.

## 2. Giao diện người dùng (UI)
- **HTML5 & CSS3:** Xây dựng màn hình Start, HUD hiển thị điểm số / High Score, màn hình kết thúc (Thắng / Thua) và nút Chơi lại.

## 3. Âm thanh & Lưu trữ
- **HTML5 Audio / Web Audio API:** Phát hiệu ứng âm thanh khi nhặt xu, va chạm và nhạc nền thư giãn.
- **Browser `localStorage`:** Lưu trữ điểm cao nhất (High Score) trực tiếp trên trình duyệt người dùng (không cần backend/database).

## 4. Công cụ phát triển & Phát hành (Dev & Deploy)
- **Build tool:** Vite (nếu dùng TypeScript) hoặc chạy trực tiếp qua `index.html` (nếu dùng Vanilla JS).
- **Hosting:** GitHub Pages / Vercel / Netlify (deploy tĩnh, miễn phí, truy cập trực tiếp trên web).
