# Kiểm thử & Nghiệm thu (Validation): Phase 1 – Project Foundation

## Tiêu chí nghiệm thu
1. **Dev Server:** Lệnh `npm run dev` khởi chạy Vite thành công, không có lỗi build hay runtime.
2. **Console:** Console trong DevTools trình duyệt không có lỗi (0 errors) liên quan đến ứng dụng; các cảnh báo (warnings) nếu có cần được xem xét và xử lý nếu ảnh hưởng đến hoạt động hoặc trải nghiệm.
3. **Độ phân giải logic & Hệ tọa độ:** Thuộc tính `canvas.width` và `canvas.height` luôn cố định là **800×600**, không thay đổi khi resize cửa sổ trình duyệt.
4. **Hiển thị Responsive & Tỷ lệ 4:3:** Khi thay đổi kích thước cửa sổ trình duyệt (cửa sổ rộng/hẹp, phóng to/thu nhỏ, màn hình nhỏ hoặc lớn hơn `800×600`), Canvas tự động co giãn vừa vặn với không gian hiển thị, luôn giữ đúng tỷ lệ **4:3** và không bị méo hình hay xuất hiện thanh cuộn.
5. **Game Loop:** `requestAnimationFrame` chạy liên tục và ổn định, tính `deltaTime` chính xác và gọi `update(dt)` cùng `render(ctx)` mỗi khung hình để đảm bảo chuyển động mượt mà.
6. **Hiển thị nền:** Canvas hiển thị nền màn chơi **học đường đáng yêu, nhí nhảnh** mượt mà, không bị nhấp nháy hay lỗi hình ảnh.

## Danh sách kiểm tra trước khi Merge
- [x] Đã kiểm tra và đạt toàn bộ tiêu chí nghiệm thu trên trình duyệt ở nhiều kích thước cửa sổ khác nhau.
- [x] `npm run build` chạy thành công không có lỗi.
- [x] Code sạch sẽ, rõ ràng và tuân thủ đúng [tech-stack.md](../tech-stack.md).
