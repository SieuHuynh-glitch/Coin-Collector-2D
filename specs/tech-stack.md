# Tech Stack: Stress Smash

**Lựa chọn chính thức:** **Vanilla JavaScript + HTML + CSS + Canvas + Vite**

## 1. Core Game & Rendering
- **HTML5 Canvas API:** Vẽ toàn bộ nhân vật (gậy bóng chày + bàn tay nắm gậy), 3 cấp độ tác nhân gây stress, tác nhân tốt (Chủ nhật, Ngày lễ, Trà sữa) và hiệu ứng chữ động viên phong cách học đường đáng yêu.
- **Vanilla JavaScript (ES6+):** Xử lý vòng lặp game (`requestAnimationFrame`), điều khiển gậy bằng chuột (`mousemove`), vung gậy khi click (`mousedown`/`click`), sinh vật thể, kiểm tra va chạm (collision detection) và quản lý trạng thái ván chơi.

## 2. Giao diện người dùng (UI)
- **HTML5 & CSS3:** Xây dựng màn hình Start, HUD hiển thị điểm số / số mạng / High Score, màn hình Game Over và nút Chơi lại.

## 3. Âm thanh & Lưu trữ
- **HTML5 Audio / Web Audio API:** Phát hiệu ứng âm thanh khi vung gậy/đập trúng stress, đập nhầm tác nhân tốt và nhạc nền thư giãn.
- **Browser `localStorage`:** Lưu trữ điểm cao nhất (High Score) trực tiếp trên trình duyệt người dùng (không cần backend/database).

## 4. Công cụ phát triển & Phát hành (Dev & Deploy)
- **Build tool:** **Vite** (hỗ trợ dev server nhanh, HMR và build tối ưu cho sản phẩm web tĩnh).
- **Hosting:** **GitHub Pages / Vercel / Netlify** (deploy tĩnh, miễn phí, truy cập trực tiếp trên web).
