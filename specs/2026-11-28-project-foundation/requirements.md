# Yêu cầu (Requirements): Phase 1 – Project Foundation

## Bối cảnh
Đây là **Phase 1** của dự án **Coin Collector 2D** (theo [roadmap.md](file:///g:/My Drive/GitHub/project/Coin-Collector-2D/specs/roadmap.md)).
Mục tiêu là tạo nền tảng kỹ thuật ổn định — Vite, Vanilla JS, HTML5 Canvas và vòng lặp `requestAnimationFrame` — để mọi đối tượng game ở các phase tiếp theo (vợt, xu, bom, chữ động viên) có thể vẽ và cập nhật liên tục ở 60fps.

## Phạm vi (Scope)

### Bao gồm (In Scope)
- Khởi tạo dự án bằng **Vite + Vanilla JavaScript (ES6+) + HTML5 + CSS3** (theo [tech-stack.md](file:///g:/My Drive/GitHub/project/Coin-Collector-2D/specs/tech-stack.md)).
- Thẻ HTML5 `<canvas>` có **độ phân giải logic cố định 800×600** (tỷ lệ khung hình **4:3**).
- Cơ chế hiển thị **responsive**: Canvas tự động co giãn theo không gian hiển thị của cửa sổ trình duyệt, luôn giữ đúng tỷ lệ **4:3** và không làm méo hình khi thay đổi kích thước cửa sổ.
- Hệ tọa độ logic của game luôn giữ cố định ở **800×600**, không thay đổi theo kích thước hiển thị trên màn hình.
- Vòng lặp Game Loop dùng `requestAnimationFrame`, có tính `deltaTime` và tách riêng `update(dt)` / `render(ctx)`.
- Vẽ nền màn chơi cơ bản, dịu mắt trên Canvas.

### Không bao gồm (Out of Scope)
- Vợt bắt xu và điều khiển chuột (Phase 2).
- Sinh xu và phân loại xu (Phase 3).
- Kiểm tra va chạm và tính điểm (Phase 4).
- Bom, số mạng và các trạng thái ván chơi (`START`, `PLAYING`, `GAME_OVER`) (Phase 5).
- Giao diện Start/Game Over, chữ động viên, âm thanh và lưu High Score bằng `localStorage` (Phase 6–7).

## Quyết định kỹ thuật
- **Độ phân giải logic & Hệ tọa độ:** Cố định `800×600` (tỷ lệ `4:3`). Mọi logic vẽ và tính toán tọa độ trong game luôn dựa trên không gian `800×600`.
- **Hiển thị Responsive:** Canvas tự động co giãn (scale) vừa vặn với cửa sổ trình duyệt nhưng luôn giữ nguyên tỷ lệ `4:3` (không kéo giãn/méo hình), căn giữa trong viewport.
- **Tech Stack:** Thuần Vanilla JS + HTML + CSS + HTML5 Canvas + Vite, không dùng game engine hay framework ngoài.
