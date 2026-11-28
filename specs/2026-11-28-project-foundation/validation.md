# Kiểm thử & Nghiệm thu (Validation): Phase 1 – Project Foundation

## Tiêu chí nghiệm thu
1. **Dev Server:** Lệnh `npm run dev` khởi chạy Vite thành công, không có lỗi build hay runtime.
2. **Console:** Console trong DevTools trình duyệt có **0 lỗi (errors)** và **0 cảnh báo (warnings)** liên quan đến ứng dụng.
3. **Kích thước Canvas:** Thẻ `<canvas>` hiển thị trên màn hình đúng kích thước **800×600** pixel, căn giữa gọn gàng.
4. **Game Loop:** `requestAnimationFrame` chạy liên tục ở ~60fps, gọi `update(dt)` và `render(ctx)` mỗi khung hình.
5. **Hiển thị:** Canvas hiển thị nền màn chơi cơ bản mượt mà, không bị nhấp nháy hay lỗi hình ảnh.

## Danh sách kiểm tra trước khi Merge
- [ ] Đã kiểm tra và đạt toàn bộ tiêu chí nghiệm thu trên trình duyệt.
- [ ] `npm run build` chạy thành công không có lỗi.
- [ ] Code sạch sẽ, rõ ràng và tuân thủ đúng [tech-stack.md](file:///g:/My Drive/GitHub/project/Coin-Collector-2D/specs/tech-stack.md).
