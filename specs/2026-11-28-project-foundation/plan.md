# Kế hoạch (Plan): Phase 1 – Project Foundation

## 1. Khởi tạo Vite & Cấu trúc Dự án
1.1. Khởi tạo dự án Vanilla JavaScript với Vite (`package.json`, `vite.config.js` nếu cần, `index.html`, `src/main.js`, `src/style.css`).
1.2. Cấu hình `index.html` với tiêu đề trang rõ ràng ("Coin Collector 2D") và thẻ `<canvas>` căn giữa.
1.3. Thêm CSS cơ bản trong `src/style.css` để căn giữa Canvas trên màn hình với nền tối/trung tính dịu mắt và không có thanh cuộn.

## 2. HTML5 Canvas & Vòng lặp Game (Game Loop)
2.1. Thiết lập Canvas context (`2d`) với độ phân giải logic `800x600` trong `src/main.js` (hoặc module `src/game.js`).
2.2. Xây dựng Game Loop dùng `requestAnimationFrame` kết hợp tính `deltaTime` để đảm bảo cập nhật mượt mà ở 60fps.
2.3. Tách rõ hai hàm vòng đời `update(dt)` và `render(ctx)` để các phase sau (vợt, xu, bom, UI) có thể tích hợp dễ dàng.

## 3. Nền màn chơi cơ bản & Kiểm thử
3.1. Vẽ nền 2D thư giãn, sạch sẽ trên khung Canvas `800x600` (ví dụ: nền trời gradient dịu mắt) bên trong `render(ctx)`.
3.2. Chạy dev server của Vite và kiểm tra trên trình duyệt: Canvas hiển thị đúng kích thước `800x600`, Game Loop chạy ổn định ở 60fps, và console trình duyệt không có lỗi.
