# Yêu cầu (Requirements): Phase 1 – Project Foundation

## Bối cảnh
Đây là **Phase 1** của dự án **Stress Smash** (theo [roadmap.md](../roadmap.md)).
Mục tiêu là tạo nền tảng kỹ thuật ổn định — Vite, Vanilla JS, HTML5 Canvas và vòng lặp `requestAnimationFrame` — để mọi đối tượng game ở các phase tiếp theo (gậy bóng chày, tác nhân gây stress, tác nhân tốt, chữ động viên) có thể vẽ và cập nhật mượt mà.

## Phạm vi (Scope)

### Bao gồm (In Scope)
- Khởi tạo dự án bằng **Vite + Vanilla JavaScript (ES6+) + HTML5 + CSS3** (theo [tech-stack.md](../tech-stack.md)).
- Thẻ HTML5 `<canvas>` có **độ phân giải logic cố định 800×600** (tỷ lệ khung hình **4:3**).
- Cơ chế hiển thị **responsive**: Canvas tự động co giãn theo không gian hiển thị của cửa sổ trình duyệt, luôn giữ đúng tỷ lệ **4:3** và không làm méo hình khi thay đổi kích thước cửa sổ.
- Hệ tọa độ logic của game luôn giữ cố định ở **800×600**, không thay đổi theo kích thước hiển thị trên màn hình.
- Vòng lặp Game Loop dùng `requestAnimationFrame`, có tính `deltaTime` và tách riêng `update(dt)` / `render(ctx)`.
- Vẽ nền màn chơi phong cách **học đường đáng yêu, nhí nhảnh** (pastel tươi sáng, họa tiết vở kẻ ngang/bảng lớp/doodle nhẹ nhàng) trên Canvas.

### Không bao gồm (Out of Scope)
- Gậy bóng chày và điều khiển chuột (Phase 2).
- Sinh tác nhân gây stress 3 cấp độ (Phase 3).
- Kiểm tra va chạm khi vung gậy và tính điểm (Phase 4).
- Tác nhân tốt (Chủ nhật, Ngày lễ, Trà sữa), số mạng và các trạng thái ván chơi (`START`, `PLAYING`, `GAME_OVER`) (Phase 5).
- Giao diện Start/Game Over, chữ động viên, âm thanh và lưu High Score bằng `localStorage` (Phase 6–7).

## Quyết định kỹ thuật
- **Độ phân giải logic & Hệ tọa độ:** Cố định `800×600` (tỷ lệ `4:3`). Mọi logic vẽ và tính toán tọa độ trong game luôn dựa trên không gian `800×600`.
- **Hiển thị Responsive:** Canvas tự động co giãn (scale) vừa vặn với cửa sổ trình duyệt nhưng luôn giữ nguyên tỷ lệ `4:3` (không kéo giãn/méo hình), căn giữa trong viewport.
- **Tech Stack:** Thuần Vanilla JS + HTML + CSS + HTML5 Canvas + Vite, không dùng game engine hay framework ngoài.
