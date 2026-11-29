# Roadmap: Stress Smash

Dự án được chia thành **7 Phase nhỏ, tập trung**, mỗi phase chỉ giải quyết **một nhóm chức năng chi tiết** và có tiêu chí kiểm tra rõ ràng trước khi chuyển sang bước tiếp theo.

---

## Phase 1 – Project Foundation
- **Xây dựng chức năng gì?**
  - Khởi tạo dự án (Vite + Vanilla JS + HTML + CSS).
  - Thiết lập khung HTML5 Canvas (`800×600`, tỷ lệ `4:3`, responsive) và Game Loop (`requestAnimationFrame`).
  - Hiển thị nền màn chơi **học đường đáng yêu, nhí nhảnh** (pastel tươi sáng / doodle học đường).
- **Để làm gì?**
  - Tạo nền tảng kỹ thuật ổn định để mọi đối tượng game (gậy bóng chày, tác nhân stress, tác nhân tốt, hiệu ứng) có thể vẽ và cập nhật liên tục, đảm bảo chuyển động mượt mà bằng `requestAnimationFrame` và `deltaTime`.
- **Output ra gì?**
  - Trang web chạy được trên trình duyệt, hiển thị khung Canvas màn chơi học đường với vòng lặp cập nhật liên tục.
- **Kiểm tra output & Điều kiện qua Phase 2:**
  - Mở dev server không có lỗi console.
  - Game Loop dùng `requestAnimationFrame` và tính `deltaTime` chạy liên tục, đảm bảo chuyển động mượt mà; kích thước Canvas hiển thị đúng tỷ lệ `4:3` trên màn hình.

---

## Phase 2 – Player Control
- **Xây dựng chức năng gì?**
  - Tạo đối tượng **gậy bóng chày** kèm hình ảnh **bàn tay (SVG) đang nắm gậy**.
  - Điều khiển gậy di chuyển theo tọa độ chuột (`mousemove`), ẩn con trỏ chuột mặc định trong Canvas (`cursor: none`).
  - **Click chuột để vung gậy đập** (animation vung gậy mượt mà).
  - Xử lý giới hạn di chuyển 4 biên để gậy không bị lọt ra ngoài mép Canvas và hiện thông báo nhắc nhở khi chuột ra ngoài vùng chơi.
- **Để làm gì?**
  - Đảm bảo cảm giác điều khiển và vung gậy đập mượt mà, trực quan, vui nhộn — yếu tố cốt lõi của trải nghiệm xả stress.
- **Output ra gì?**
  - Người chơi thấy bàn tay cầm gậy bóng chày di chuyển theo chuột trong phạm vi khung hình và vung gậy khi click chuột.
- **Kiểm tra output & Điều kiện qua Phase 3:**
  - Gậy bám sát vị trí chuột, animation vung gậy mượt khi click.
  - Khi đưa chuột ra sát 4 mép Canvas, gậy dừng đúng biên; khi chuột ra ngoài Canvas, hiện thông báo nhắc nhở.

---

## Phase 3 – Stress Target System
- **Xây dựng chức năng gì?**
  - Sinh các **tác nhân gây stress** ngẫu nhiên từ phía trên màn hình.
  - Phân loại theo **3 cấp độ stress** cho học sinh, sinh viên: **Nhẹ** (Thứ 2, Bài tập), **Vừa** (Deadline, Kiểm tra 15p), **Nặng** (Ôn thi cuối kì).
  - Xử lý chuyển động rơi xuống của từng cấp độ và dọn dẹp khi rơi khỏi màn hình.
- **Để làm gì?**
  - Tạo ra các mục tiêu xả stress đa dạng, gần gũi với học sinh/sinh viên, có nhịp độ rơi từ dễ chịu đến nhanh để người chơi hứng thú đập tan stress.
- **Output ra gì?**
  - Các tác nhân gây stress với tạo hình/nhãn và cấp độ khác nhau rơi đều đặn từ trên xuống.
- **Kiểm tra output & Điều kiện qua Phase 4:**
  - Cả 3 cấp độ stress (Nhẹ, Vừa, Nặng) đều xuất hiện đúng tạo hình, kích thước và tốc độ rơi hợp lý.
  - Bộ nhớ không bị phình to (vật thể rơi khỏi đáy màn hình được xóa khỏi danh sách).

---

## Phase 4 – Collision & Scoring
- **Xây dựng chức năng gì?**
  - Kiểm tra va chạm (collision detection) khi người chơi **vung gậy đập trúng** các tác nhân gây stress.
  - Xử lý hiệu ứng đập tan tác nhân stress (biến mất kèm hiệu ứng va chạm).
  - Cộng điểm tương ứng theo từng cấp độ stress (Nhẹ < Vừa < Nặng).
- **Để làm gì?**
  - Hoàn thiện vòng lặp phần thưởng cốt lõi: vung gậy đập trúng stress → ghi nhận điểm số.
- **Output ra gì?**
  - Khi click vung gậy trúng tác nhân stress, vật thể bị đập tan và điểm số hiện tại tăng lên đúng theo giá trị của cấp độ đó.
- **Kiểm tra output & Điều kiện qua Phase 5:**
  - Va chạm chính xác theo khung hình vung gậy và tác nhân stress.
  - Điểm cộng đúng với từng cấp độ (Nhẹ < Vừa < Nặng).

---

## Phase 5 – Game Rules
- **Xây dựng chức năng gì?**
  - Sinh **tác nhân tốt** (Chủ nhật, Ngày lễ, Trà sữa) rơi xen kẽ từ trên xuống.
  - Xử lý va chạm khi vung gậy **đập nhầm tác nhân tốt**: bị **trừ 1 mạng** (trong tổng số **3 mạng**).
  - Quản lý điều kiện thua (hết 3 mạng → kết thúc ván chơi) và trạng thái ván chơi (`START`, `PLAYING`, `GAME_OVER`).
- **Để làm gì?**
  - Tạo thử thách nhẹ nhàng, tinh nghịch (tránh đập nhầm ngày nghỉ/trà sữa), đúng với định hướng giải trí trong `mission.md`.
- **Output ra gì?**
  - Ván chơi có tác nhân tốt rơi xen kẽ tác nhân stress, có bộ đếm 3 mạng, và tự động chuyển sang trạng thái thua khi mất hết 3 mạng.
- **Kiểm tra output & Điều kiện qua Phase 6:**
  - Đập nhầm 1 tác nhân tốt trừ đúng 1 mạng (từ 3 → 2 → 1 → 0).
  - Khi mạng về 0, game dừng sinh vật thể và chuyển sang trạng thái `GAME_OVER`.

---

## Phase 6 – UI & Feedback
- **Xây dựng chức năng gì?**
  - Giao diện Start Screen, HUD hiển thị điểm số & số mạng còn lại, và màn hình Game Over theo phong cách học đường đáng yêu.
  - Hiệu ứng chữ động viên/cổ vũ nhí nhảnh khi đập trúng stress (kích thước chữ và hiệu ứng khác nhau tùy theo cấp độ Nhẹ, Vừa, Nặng).
  - Âm thanh vung gậy/đập trúng stress, âm thanh đập nhầm tác nhân tốt và nhạc nền thư giãn vui tươi.
- **Để làm gì?**
  - Mang lại trải nghiệm thư giãn, khích lệ tinh thần học sinh/sinh viên đúng với **Purpose** của sản phẩm.
- **Output ra gì?**
  - Game có đầy đủ giao diện, chữ khen ngợi bay lên khi đập stress, và âm thanh/nhạc nền dễ chịu.
- **Kiểm tra output & Điều kiện qua Phase 7:**
  - Toàn bộ chữ động viên hiển thị rõ ràng, không che mất tầm nhìn, khác biệt rõ giữa 3 cấp độ.
  - Âm thanh phát đúng thời điểm, không bị rè hay chồng chéo khó chịu.

---

## Phase 7 – MVP & Release
- **Xây dựng chức năng gì?**
  - Lưu và hiển thị **High Score** bằng `localStorage`, cùng nút **Chơi lại (Replay)** mượt mà.
  - Kiểm thử toàn bộ luồng chơi trên các trình duyệt phổ biến (Chrome, Edge...) và cân chỉnh tốc độ rơi/tỉ lệ tác nhân stress – tác nhân tốt.
  - Build và deploy lên hosting tĩnh (GitHub Pages / Vercel / Netlify).
- **Để làm gì?**
  - Đưa sản phẩm hoàn chỉnh đến tay người dùng thật trên web.
- **Output ra gì?**
  - Bản MVP hoàn chỉnh chạy ổn định trên đường dẫn web công khai.
- **Kiểm tra output (Hoàn thành dự án):**
  - Luồng `Start → Play → Game Over → Replay` chạy trơn tru, High Score lưu được sau khi tải lại trang.
  - Không còn lỗi console, link web truy cập được công khai.
