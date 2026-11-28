# Yêu cầu (Requirements): Phase 1 – Project Foundation

## Bối cảnh
Đây là **Phase 1** của dự án **Coin Collector 2D** (theo [roadmap.md](file:///g:/My Drive/GitHub/project/Coin-Collector-2D/specs/roadmap.md)).
Mục tiêu là tạo nền tảng kỹ thuật ổn định — Vite, Vanilla JS, HTML5 Canvas và vòng lặp `requestAnimationFrame` — để mọi đối tượng game ở các phase tiếp theo (vợt, xu, bom, chữ động viên) có thể vẽ và cập nhật liên tục ở 60fps.

## Phạm vi (Scope)

### Bao gồm (In Scope)
- Khởi tạo dự án bằng **Vite + Vanilla JavaScript (ES6+) + HTML5 + CSS3** (theo [tech-stack.md](file:///g:/My Drive/GitHub/project/Coin-Collector-2D/specs/tech-stack.md)).
- Thẻ HTML5 `<canvas>` với kích thước **800×600** (màn hình ngang desktop cổ điển).
- Vòng lặp Game Loop dùng `requestAnimationFrame`, có tính `deltaTime` và tách riêng `update(dt)` / `render(ctx)`.
- Vẽ nền màn chơi cơ bản, dịu mắt trên Canvas.

### Không bao gồm (Out of Scope)
- Vợt bắt xu và điều khiển chuột (Phase 2).
- Sinh xu và phân loại xu (Phase 3).
- Kiểm tra va chạm và tính điểm (Phase 4).
- Bom, số mạng và các trạng thái ván chơi (`START`, `PLAYING`, `GAME_OVER`) (Phase 5).
- Giao diện Start/Game Over, chữ động viên, âm thanh và lưu High Score bằng `localStorage` (Phase 6–7).

## Quyết định kỹ thuật
- **Kích thước Canvas:** `800x600` (màn hình ngang desktop), căn giữa trong khung trình duyệt.
- **Tech Stack:** Thuần Vanilla JS + HTML + CSS + HTML5 Canvas + Vite, không dùng game engine hay framework ngoài.
