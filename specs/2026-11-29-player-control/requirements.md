# Yêu cầu (Requirements): Phase 2 – Player Control

## Bối cảnh
Đây là **Phase 2** của dự án **Stress Smash** (theo [roadmap.md](../roadmap.md)), tiếp nối nền tảng Canvas `800×600` và Game Loop đã hoàn thành ở Phase 1.
Mục tiêu là tạo ra đối tượng **gậy bóng chày** kèm cơ chế điều khiển bằng chuột mượt mà và **animation vung gậy khi click chuột**, làm tiền đề cho việc đập các tác nhân gây stress ở các phase sau.

## Phạm vi (Scope)

### Bao gồm (In Scope)
- Tạo đối tượng **gậy bóng chày** phong cách nhí nhảnh, đáng yêu hiển thị trên Canvas `800×600`.
- Điều khiển gậy di chuyển tự do cả **ngang và dọc (trục X và Y)** trong toàn bộ không gian Canvas theo tọa độ con trỏ chuột (`mousemove`).
- **Click chuột để vung gậy đập:** Khi người chơi click chuột (`mousedown`/`click`), gậy thực hiện animation vung gậy mượt mà (xoay góc vung + hiệu ứng vệt vung nhẹ) rồi trở về tư thế sẵn sàng.
- Quy đổi chính xác tọa độ chuột từ màn hình (viewport/CSS) sang hệ tọa độ logic `800×600` của Canvas (kể cả khi cửa sổ trình duyệt bị resize).
- Xử lý giới hạn biên (clamp) trên cả 4 cạnh (trái, phải, trên, dưới) để gậy luôn nằm trọn trong phạm vi Canvas `800×600`, không bị lọt ra ngoài mép.
- **Ẩn con trỏ chuột mặc định** khi di chuyển trong vùng Canvas (`cursor: none`) và hiển thị **bàn tay (SVG) đang nắm cán gậy bóng chày**.
- **Nhắc nhở khi chuột ra ngoài Canvas:** Khi người chơi di chuột ra ngoài vùng Canvas, hiển thị lớp phủ pastel nhẹ giữa màn hình với dòng chữ `"Hãy di chuột vào màn hình chơi để tiếp tục >.<!"` và tự động ẩn khi chuột quay lại. (Ở Phase 2 chưa có vật thể rơi; từ Phase 3–5 trở đi, khi chuột ra ngoài Canvas sẽ **tạm dừng (pause)** sinh và rơi vật thể để người chơi không bị mất mạng oan).

### Không bao gồm (Out of Scope)
- Sinh tác nhân gây stress 3 cấp độ (Phase 3).
- Kiểm tra va chạm (collision detection) và tính điểm (Phase 4).
- Tác nhân tốt (Chủ nhật, Ngày lễ, Trà sữa), số mạng và trạng thái ván chơi (`START`, `PLAYING`, `GAME_OVER`) (Phase 5).
- Giao diện Start/Game Over, chữ động viên và âm thanh (Phase 6–7).

## Quyết định kỹ thuật
- **Cơ chế di chuyển & tấn công:** Gậy di chuyển tự do theo cả trục X và Y trong toàn bộ Canvas `800×600`, bám sát tâm vị trí con trỏ chuột; click chuột để kích hoạt animation vung gậy đập.
- **Hiển thị đối tượng:** Vẽ **gậy bóng chày** phong cách hoạt hình đáng yêu (thân gậy gỗ/pastel bo tròn, băng quấn tay cầm nổi bật) kèm **bàn tay SVG** nắm lấy cán gậy bằng HTML5 Canvas 2D API.
- **Kiến trúc code:** Tách logic đối tượng người chơi thành module riêng (`src/player.js`) với các phương thức `update(dt)`, `render(ctx)`, `swing()` để dễ tích hợp vào Game Loop và mở rộng ở Phase 4–5.
- **Tech Stack:** Thuần Vanilla JS + HTML5 Canvas API (theo [tech-stack.md](../tech-stack.md)).
