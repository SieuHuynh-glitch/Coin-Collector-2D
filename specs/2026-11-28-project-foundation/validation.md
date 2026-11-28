# Kiểm thử & Nghiệm thu (Validation): Phase 1 – Project Foundation

## Tiêu chí nghiệm thu
1. **Dev Server:** Lệnh `npm run dev` khởi chạy Vite thành công, không có lỗi build hay runtime.
2. **Console:** Console trong DevTools trình duyệt có **0 lỗi (errors)** và **0 cảnh báo (warnings)** liên quan đến ứng dụng.
3. **Độ phân giải logic & Hệ tọa độ:** Thuộc tính `canvas.width` và `canvas.height` luôn cố định là **800×600**, không thay đổi khi resize cửa sổ trình duyệt.
4. **Hiển thị Responsive & Tỷ lệ 4:3:** Khi thay đổi kích thước cửa sổ trình duyệt (cửa sổ rộng/hẹp, phóng to/thu nhỏ, màn hình nhỏ hoặc lớn hơn `800×600`), Canvas tự động co giãn vừa vặn với không gian hiển thị, luôn giữ đúng tỷ lệ **4:3** và không bị méo hình hay xuất hiện thanh cuộn.
5. **Game Loop:** `requestAnimationFrame` chạy liên tục ở ~60fps, gọi `update(dt)` và `render(ctx)` mỗi khung hình.
6. **Hiển thị nền:** Canvas hiển thị nền màn chơi cơ bản mượt mà, không bị nhấp nháy hay lỗi hình ảnh.

## Danh sách kiểm tra trước khi Merge
- [ ] Đã kiểm tra và đạt toàn bộ tiêu chí nghiệm thu trên trình duyệt ở nhiều kích thước cửa sổ khác nhau.
- [ ] `npm run build` chạy thành công không có lỗi.
- [ ] Code sạch sẽ, rõ ràng và tuân thủ đúng [tech-stack.md](file:///g:/My Drive/GitHub/project/Coin-Collector-2D/specs/tech-stack.md).
