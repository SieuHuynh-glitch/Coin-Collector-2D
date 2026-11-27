# Roadmap: Coin Collector 2D

Dự án được chia thành **4 giai đoạn (Phase)** tuần tự, đi từ **lõi gameplay chơi được** → **đủ tính năng** → **trải nghiệm thư giãn** → **phát hành**.

---

## Phase 1: Khởi tạo & Core Loop (Playable Prototype)
- **Mục tiêu:** Dựng khung dự án HTML5 Canvas + JS/TS, thiết lập vòng lặp game (`requestAnimationFrame`) và cơ chế điều khiển vợt bắt xu bằng chuột.
- **Trạng thái sản phẩm sau Phase:** Mở được game trên trình duyệt, thấy khung màn chơi và di chuyển được vợt mượt mà theo con trỏ chuột.
- **Phụ thuộc:** Không (Phase khởi đầu, dựa trên `mission.md` và `spec-stack.md`).
- **Điều kiện chuyển sang Phase 2:**
  - Vòng lặp game chạy ổn định (60fps).
  - Vợt di chuyển mượt, không bị lệch tọa độ chuột so với khung Canvas.

---

## Phase 2: Gameplay Cốt lõi (Core Mechanics)
- **Mục tiêu:** Xây dựng hệ thống sinh xu theo màu sắc và phân loại (thường, to, đặc biệt), chướng ngại vật, kiểm tra va chạm (collision detection), hệ thống tính điểm và điều kiện thắng/thua.
- **Trạng thái sản phẩm sau Phase:** Chơi được trọn vẹn 1 ván game ở mức thô — bắt từng loại xu được cộng điểm tương ứng, gặp chướng ngại vật hoặc đạt mốc thắng/thua thì kết thúc ván.
- **Phụ thuộc:** **Phase 1** (cần có Canvas, game loop và vợt hoạt động trước).
- **Điều kiện chuyển sang Phase 3:**
  - Phân biệt rõ 3 loại xu (màu sắc, kích thước, điểm số).
  - Va chạm giữa vợt với xu/chướng ngại vật chính xác.
  - Logic thắng/thua hoạt động đúng, không bị kẹt hoặc lỗi tính điểm.

---

## Phase 3: Giao diện & Trải nghiệm Thư giãn (UI, Audio & Polish)
- **Mục tiêu:** Hoàn thiện giao diện cơ bản (màn hình Start, HUD điểm số & High Score, màn hình Thắng/Thua, nút Chơi lại), lưu High Score vào `localStorage`, thêm âm thanh nhặt xu/nhạc nền, và **hiệu ứng chữ động viên/cổ vũ** khi bắt trúng xu (kích thước chữ và hiệu ứng khác nhau tùy theo xu thường, xu to, xu đặc biệt).
- **Trạng thái sản phẩm sau Phase:** Bản **MVP hoàn chỉnh** — người chơi có thể tự vào chơi, xem điểm cao, nghe âm thanh thư giãn và bấm chơi lại liên tục.
- **Phụ thuộc:** **Phase 2** (cần có điểm số và trạng thái thắng/thua để gắn vào UI và âm thanh).
- **Điều kiện chuyển sang Phase 4:**
  - Luồng `Start → Play → Win/Lose → Replay` chạy trơn tru, không lỗi console.
  - High Score được lưu và giữ nguyên khi tải lại trang.
  - Âm thanh và hình ảnh tạo cảm giác dễ chịu, không gây rối mắt.

---

## Phase 4: Kiểm thử & Phát hành (Testing & Deployment)
- **Mục tiêu:** Kiểm thử trên các trình duyệt phổ biến (Chrome, Edge...), cân chỉnh lại tốc độ rơi/tỉ lệ xu cho cân bằng (dễ thở, đúng chất thư giãn) và deploy lên hosting tĩnh (GitHub Pages / Vercel / Netlify).
- **Trạng thái sản phẩm sau Phase:** Sản phẩm **Live trên web**, có đường dẫn công khai để gửi cho người dùng thật trải nghiệm.
- **Phụ thuộc:** **Phase 3** (chỉ test tổng thể và phát hành khi bản MVP đã hoàn chỉnh).
- **Điều kiện hoàn thành dự án:**
  - Không còn bug nghiêm trọng ảnh hưởng đến việc chơi game.
  - Link web hoạt động ổn định trên trình duyệt.
