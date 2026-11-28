# Roadmap: Coin Collector 2D

Dự án được chia thành **7 Phase nhỏ, tập trung**, mỗi phase chỉ giải quyết **một nhóm chức năng chi tiết** và có tiêu chí kiểm tra rõ ràng trước khi chuyển sang bước tiếp theo.

---

## Phase 1 – Project Foundation
- **Xây dựng chức năng gì?**
  - Khởi tạo dự án (Vite + Vanilla JS + HTML + CSS).
  - Thiết lập khung HTML5 Canvas và Game Loop (`requestAnimationFrame`).
  - Hiển thị nền màn chơi cơ bản.
- **Để làm gì?**
  - Tạo nền tảng kỹ thuật ổn định để mọi đối tượng game (vợt, xu, bom, hiệu ứng) có thể vẽ và cập nhật liên tục, đảm bảo chuyển động mượt mà bằng `requestAnimationFrame` và `deltaTime`.
- **Output ra gì?**
  - Trang web chạy được trên trình duyệt, hiển thị khung Canvas màn chơi với vòng lặp cập nhật liên tục.
- **Kiểm tra output & Điều kiện qua Phase 2:**
  - Mở dev server không có lỗi console.
  - Game Loop dùng `requestAnimationFrame` và tính `deltaTime` chạy liên tục, đảm bảo chuyển động mượt mà; kích thước Canvas hiển thị đúng trên màn hình.

---

## Phase 2 – Player Control
- **Xây dựng chức năng gì?**
  - Tạo đối tượng vợt bắt xu.
  - Điều khiển vợt di chuyển theo tọa độ chuột (`mousemove`).
  - Xử lý giới hạn di chuyển để vợt không bị lọt ra ngoài mép Canvas.
- **Để làm gì?**
  - Đảm bảo cảm giác điều khiển mượt mà, trực quan bằng một tay — yếu tố cốt lõi của trải nghiệm thư giãn.
- **Output ra gì?**
  - Người chơi thấy chiếc vợt trên màn chơi và di chuyển nó mượt mà theo con trỏ chuột trong phạm vi khung hình.
- **Kiểm tra output & Điều kiện qua Phase 3:**
  - Vợt bám sát vị trí chuột, không bị giật hay lệch tọa độ.
  - Khi đưa chuột ra sát mép trái/phải, vợt dừng đúng biên và không biến mất khỏi Canvas.

---

## Phase 3 – Coin System
- **Xây dựng chức năng gì?**
  - Sinh xu ngẫu nhiên từ phía trên màn hình.
  - Phân loại xu theo màu sắc và hạng: **xu thường**, **xu to**, **xu đặc biệt**.
  - Xử lý chuyển động rơi xuống của từng loại xu và dọn dẹp xu khi rơi khỏi màn hình.
- **Để làm gì?**
  - Tạo ra đối tượng thu thập đa dạng, có nhịp độ rơi dễ chịu để người chơi hứng thú săn xu.
- **Output ra gì?**
  - Các đồng xu với màu sắc và kích thước khác nhau rơi đều đặn từ trên xuống.
- **Kiểm tra output & Điều kiện qua Phase 4:**
  - Cả 3 loại xu (thường, to, đặc biệt) đều xuất hiện đúng màu sắc, kích thước và tốc độ rơi hợp lý.
  - Bộ nhớ không bị phình to (xu rơi khỏi đáy màn hình được xóa khỏi danh sách).

---

## Phase 4 – Collision & Scoring
- **Xây dựng chức năng gì?**
  - Kiểm tra va chạm (collision detection) giữa vợt và các đồng xu.
  - Xử lý thu thập xu (xu biến mất khi chạm vợt).
  - Cộng điểm tương ứng theo từng loại xu (thường, to, đặc biệt).
- **Để làm gì?**
  - Hoàn thiện vòng lặp phần thưởng cốt lõi: bắt trúng xu → ghi nhận điểm số.
- **Output ra gì?**
  - Khi vợt chạm xu, xu biến mất và điểm số hiện tại tăng lên đúng theo giá trị của loại xu đó.
- **Kiểm tra output & Điều kiện qua Phase 5:**
  - Va chạm chính xác theo khung hình của vợt và xu.
  - Điểm cộng đúng với từng loại xu (xu thường < xu to < xu đặc biệt).

---

## Phase 5 – Game Rules
- **Xây dựng chức năng gì?**
  - Sinh chướng ngại vật là **các quả bom** rơi xuống.
  - Xử lý va chạm giữa vợt và bom: bắt trúng bom sẽ **giảm 1 mạng** (trong tổng số **3 mạng**).
  - Quản lý điều kiện thua (hết 3 mạng → kết thúc ván chơi) và trạng thái ván chơi (`START`, `PLAYING`, `GAME_OVER`).
- **Để làm gì?**
  - Tạo thử thách nhẹ nhàng cho game, đúng với định hướng "chơi đến khi thua" trong `mission.md`.
- **Output ra gì?**
  - Ván chơi có bom rơi xen kẽ xu, có bộ đếm 3 mạng, và tự động chuyển sang trạng thái thua khi mất hết 3 mạng.
- **Kiểm tra output & Điều kiện qua Phase 6:**
  - Chạm 1 quả bom trừ đúng 1 mạng (từ 3 → 2 → 1 → 0).
  - Khi mạng về 0, game dừng sinh xu/bom và chuyển sang trạng thái `GAME_OVER`.

---

## Phase 6 – UI & Feedback
- **Xây dựng chức năng gì?**
  - Giao diện Start Screen, HUD hiển thị điểm số & số mạng còn lại, và màn hình Game Over.
  - Hiệu ứng chữ động viên/cổ vũ khi bắt trúng xu (kích thước chữ và hiệu ứng khác nhau tùy theo xu thường, xu to, xu đặc biệt).
  - Âm thanh nhặt xu, âm thanh chạm bom và nhạc nền thư giãn nhẹ nhàng.
- **Để làm gì?**
  - Mang lại trải nghiệm thư giãn, khích lệ tinh thần người chơi đúng với **Purpose** của sản phẩm.
- **Output ra gì?**
  - Game có đầy đủ giao diện, chữ khen ngợi bay lên khi ăn xu, và âm thanh/nhạc nền dễ chịu.
- **Kiểm tra output & Điều kiện qua Phase 7:**
  - Toàn bộ chữ động viên hiển thị rõ ràng, không che mất tầm nhìn, khác biệt rõ giữa 3 loại xu.
  - Âm thanh phát đúng thời điểm, không bị rè hay chồng chéo khó chịu.

---

## Phase 7 – MVP & Release
- **Xây dựng chức năng gì?**
  - Lưu và hiển thị **High Score** bằng `localStorage`, cùng nút **Chơi lại (Replay)** mượt mà.
  - Kiểm thử toàn bộ luồng chơi trên các trình duyệt phổ biến (Chrome, Edge...) và cân chỉnh tốc độ rơi/tỉ lệ bom-xu.
  - Build và deploy lên hosting tĩnh (GitHub Pages / Vercel / Netlify).
- **Để làm gì?**
  - Đưa sản phẩm hoàn chỉnh đến tay người dùng thật trên web.
- **Output ra gì?**
  - Bản MVP hoàn chỉnh chạy ổn định trên đường dẫn web công khai.
- **Kiểm tra output (Hoàn thành dự án):**
  - Luồng `Start → Play → Game Over → Replay` chạy trơn tru, High Score lưu được sau khi tải lại trang.
  - Không còn lỗi console, link web truy cập được công khai.
