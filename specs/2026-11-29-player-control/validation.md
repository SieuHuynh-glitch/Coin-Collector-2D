# Kiểm thử & Nghiệm thu (Validation): Phase 2 – Player Control

## Tiêu chí nghiệm thu
1. **Hiển thị gậy bóng chày:** Gậy bóng chày phong cách nhí nhảnh, đáng yêu hiển thị rõ ràng trên Canvas `800×600`, không bị nhấp nháy hay vỡ hình.
2. **Điều khiển mượt mà (X & Y):** Gậy di chuyển tự do theo cả trục ngang và dọc, bám sát vị trí con trỏ chuột khi rê chuột trên Canvas, không bị giật hay lệch tọa độ.
3. **Animation vung gậy:** Khi click chuột trong Canvas, gậy thực hiện động tác vung gậy mượt mà và trở lại tư thế sẵn sàng.
4. **Chính xác khi Resize:** Khi thay đổi kích thước cửa sổ trình duyệt (Canvas co giãn theo tỷ lệ `4:3`), tọa độ chuột quy đổi sang hệ `800×600` vẫn khớp chính xác với vị trí gậy.
5. **Giới hạn 4 biên:** Khi đưa chuột ra sát hoặc vượt ra ngoài 4 mép (trái, phải, trên, dưới) của Canvas, gậy dừng đúng biên và không bị biến mất hoặc cắt mất một phần khỏi khung hình.
6. **Con trỏ & Bàn tay nắm gậy:** Con trỏ chuột mặc định bị ẩn khi ở trong Canvas; bàn tay (SVG) hiển thị đúng vị trí nắm lấy cán gậy.
7. **Nhắc nhở khi chuột ra ngoài:** Khi đưa chuột ra ngoài Canvas, lớp phủ mờ nhẹ cùng dòng chữ `"Hãy di chuột vào màn hình chơi để tiếp tục >.<!"` xuất hiện rõ ràng và tự biến mất ngay khi chuột quay lại Canvas.
8. **Console & Build:** Console trình duyệt không có lỗi (0 errors) và lệnh `npm run build` chạy thành công.

## Danh sách kiểm tra trước khi Merge
- [ ] Đã kiểm tra thủ công trên trình duyệt (di chuột tự do X/Y, click vung gậy, chạm 4 biên, resize cửa sổ) và đạt toàn bộ tiêu chí nghiệm thu.
- [ ] Đã kiểm tra ẩn con trỏ chuột trong Canvas và bàn tay SVG hiển thị đúng vị trí nắm cán gậy.
- [ ] Đã kiểm tra thông báo `"Hãy di chuột vào màn hình chơi để tiếp tục >.<!"` hiện khi chuột ra ngoài Canvas và tự ẩn khi quay lại.
- [ ] Console trình duyệt sạch (0 errors).
- [ ] `npm run build` chạy thành công không có lỗi.
- [ ] Code tách module `src/player.js` sạch sẽ, tuân thủ [tech-stack.md](../tech-stack.md).
