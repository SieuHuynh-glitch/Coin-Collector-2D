# Kế hoạch (Plan): Phase 1 – Project Foundation

## 1. Khởi tạo Vite & Cấu trúc Dự án
1.1. Khởi tạo dự án Vanilla JavaScript với Vite (`package.json`, `vite.config.js` nếu cần, `index.html`, `src/main.js`, `src/style.css`).
1.2. Cấu hình `index.html` với tiêu đề trang rõ ràng ("Stress Smash") và thẻ `<canvas>` căn giữa.
1.3. Thêm CSS cơ bản trong `src/style.css` để căn giữa Canvas trên màn hình với nền tối/trung tính dịu mắt, không có thanh cuộn, và thiết lập cơ chế responsive giữ nguyên tỷ lệ `4:3` (ví dụ: `aspect-ratio: 4 / 3`, `max-width: 100vw`, `max-height: 100vh` hoặc tính toán kích thước hiển thị phù hợp).

## 2. HTML5 Canvas & Vòng lặp Game (Game Loop)
2.1. Thiết lập Canvas với độ phân giải logic cố định `800×600` (`canvas.width = 800`, `canvas.height = 600`) và lấy context `2d` trong `src/main.js` (hoặc module `src/game.js`).
2.2. Đảm bảo cơ chế co giãn hiển thị (CSS/viewport scaling) không làm thay đổi `canvas.width` / `canvas.height` hay hệ tọa độ logic `800×600` của game.
2.3. Xây dựng Game Loop dùng `requestAnimationFrame` kết hợp tính `deltaTime` để đảm bảo chuyển động mượt mà theo thời gian thực.
2.4. Tách rõ hai hàm vòng đời `update(dt)` và `render(ctx)` để các phase sau (gậy bóng chày, tác nhân stress, tác nhân tốt, UI) có thể tích hợp dễ dàng.

## 3. Nền màn chơi cơ bản & Kiểm thử
3.1. Vẽ nền 2D phong cách **học đường đáng yêu, nhí nhảnh** (pastel tươi sáng, họa tiết vở/doodle học đường nhẹ nhàng) trên khung Canvas `800×600` bên trong `render(ctx)`.
3.2. Chạy dev server của Vite và kiểm tra trên trình duyệt ở nhiều kích thước cửa sổ khác nhau: Canvas tự co giãn giữ đúng tỷ lệ `4:3`, không méo hình, hệ tọa độ logic vẫn là `800×600`, `requestAnimationFrame` / `deltaTime` / `update(dt)` / `render(ctx)` hoạt động chính xác cho trải nghiệm mượt mà, và console trình duyệt không có lỗi ứng dụng.
