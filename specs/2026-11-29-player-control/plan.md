# Kế hoạch (Plan): Phase 2 – Player Control

## 1. Thiết kế & Khởi tạo Module Gậy Bóng Chày (`src/player.js`)
1.1. Tạo/cập nhật file `src/player.js` định nghĩa lớp `Player` (gậy bóng chày) với các thuộc tính vị trí (`x`, `y`), kích thước (`width`, `height`), trạng thái vung gậy (`isSwinging`, `swingProgress`/`swingAngle`) và vị trí khởi tạo mặc định.
1.2. Thiết kế hàm `render(ctx)` để vẽ **gậy bóng chày** phong cách nhí nhảnh, đáng yêu kèm hình ảnh **bàn tay (SVG) đang nắm lấy cán gậy** và hiệu ứng vệt vung khi đang đập.
1.3. Cấu hình `cursor: none` trên thẻ `<canvas>` trong `src/style.css` để ẩn con trỏ chuột mặc định khi ở trong màn chơi.

## 2. Điều khiển Chuột, Vung Gậy & Giới hạn Biên
2.1. Lắng nghe sự kiện `mousemove` trên `window` và quy đổi tọa độ chuột từ CSS/viewport sang hệ tọa độ logic `800×600` dựa trên `canvas.getBoundingClientRect()`.
2.2. Lắng nghe sự kiện `mousedown` (hoặc `click`) trên `<canvas>` để kích hoạt `player.swing()`, cập nhật góc xoay animation vung gậy trong `update(dt)`.
2.3. Áp dụng giới hạn biên (clamp) cho cả 4 cạnh (trái, phải, trên, dưới) sao cho toàn bộ khung hình của gậy luôn nằm trong `[0, 800]` × `[0, 600]`.
2.4. Lắng nghe sự kiện `mouseleave` và `mouseenter` trên `<canvas>` để theo dõi khi chuột ra ngoài vùng chơi và vẽ lớp phủ mờ nhẹ kèm dòng chữ nhắc nhở `"Hãy di chuột vào màn hình chơi để tiếp tục >.<!"`.

## 3. Tích hợp vào Game Loop (`src/main.js`) & Kiểm thử
3.1. Import và khởi tạo `Player` trong `src/main.js`, gắn vào `update(dt)` và `render(ctx)` của Game Loop.
3.2. Chạy `npm run dev` và kiểm tra trực tiếp trên trình duyệt: di chuyển chuột tự do (X/Y), click vung gậy, thử resize cửa sổ trình duyệt, kiểm tra giới hạn 4 mép Canvas, thông báo khi chuột ra ngoài và đảm bảo console không có lỗi.
