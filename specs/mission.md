# Mission: Stress Smash

## 1. Vision (Tạo ra sản phẩm gì?)
- Xây dựng **Stress Smash**, một tựa game 2D giải trí chạy trực tiếp trên trình duyệt web (không cần cài đặt), nơi người chơi cầm gậy bóng chày đập tan các tác nhân gây stress học đường với phong cách nhí nhảnh, tinh nghịch, đáng yêu.

## 2. Purpose (Tại sao chúng ta xây dựng nó?)
- Giúp học sinh, sinh viên thư giãn, giải tỏa căng thẳng từ việc học tập/thi cử và lấy lại tinh thần tích cực sau những giờ học mệt mỏi.

## 3. Target Audience (Ai sẽ sử dụng sản phẩm?)
- Học sinh, sinh viên yêu thích trò chơi 2D đơn giản, hài hước, nhí nhảnh và cần giải trí nhanh.

## 4. Scope (Dự án bao gồm và không bao gồm những gì?)

### Bao gồm (In Scope)
- **Điều khiển:** Cầm gậy bóng chày di chuyển theo chuột (`mousemove`), **click chuột để vung gậy đập** (kèm animation vung gậy và hiệu ứng va chạm).
- **Hệ thống tác nhân gây stress (3 cấp độ):**
  - **Nhẹ:** Thứ 2, Bài tập.
  - **Vừa:** Deadline, Kiểm tra 15p.
  - **Nặng:** Ôn thi cuối kì.
- **Hệ thống tính điểm:** Cộng điểm tăng dần theo cấp độ stress đập trúng.
- **Hiệu ứng chữ động viên (Encouragement Feedback):** Khi đập trúng tác nhân stress sẽ hiện chữ khen ngợi, cổ vũ tinh thần nhí nhảnh; kích thước chữ và hiệu ứng hiển thị thay đổi theo từng cấp độ stress (Nhẹ, Vừa, Nặng).
- **Tác nhân tốt (Chướng ngại vật cần tránh):** Chủ nhật, Ngày lễ, Trà sữa — tuyệt đối không đập vào; nếu **đập nhầm** sẽ bị **trừ 1 mạng** trong tổng số **3 mạng**.
- **Điều kiện thua:** Quy tắc rõ ràng để kết thúc ván chơi, người chơi có 3 mạng, nếu hết 3 mạng sẽ thua.
- **Giao diện cơ bản:** Màn hình chơi game phong cách học đường đáng yêu, hiển thị điểm số, số mạng, bắt đầu và kết thúc/chơi lại.
- **Âm thanh và nhạc nền thư giãn:** Âm thanh vung gậy/đập trúng stress, âm thanh đập nhầm tác nhân tốt và nhạc nền nhẹ nhàng, vui tươi.

### Không bao gồm (Out of Scope)
- Không có nhiều màn chơi (chỉ tập trung vào 1 màn chơi duy nhất).
- Không có chế độ nhiều người chơi (Multiplayer).
