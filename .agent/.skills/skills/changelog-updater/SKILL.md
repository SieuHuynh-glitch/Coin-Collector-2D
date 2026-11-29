---
name: changelog-updater
description: Tự động tạo mới hoặc cập nhật tệp CHANGELOG.md dựa trên lịch sử Git commits, tổng hợp các thay đổi theo ngày. Sử dụng skill này bất cứ khi nào người dùng yêu cầu cập nhật changelog, tạo changelog, tổng hợp commit trước khi merge PR/nhánh, hoặc chuẩn bị phát hành.
---

# Changelog Updater

Skill này giúp tự động hóa việc tạo và cập nhật `CHANGELOG.md` từ lịch sử Git commits, tổng hợp rõ ràng theo ngày để con người chủ động rà soát trước khi merge.

## Quy trình thực hiện

1. **Kiểm tra `CHANGELOG.md` hiện tại**
   - Kiểm tra xem `CHANGELOG.md` đã tồn tại ở thư mục gốc của dự án hay chưa.
   - Nếu **chưa có**: lấy toàn bộ lịch sử commit gần đây để tạo mới `CHANGELOG.md`.
   - Nếu **đã có**: đọc phần đầu của `CHANGELOG.md` để xác định ngày/commit mới nhất đã được ghi nhận, tránh ghi trùng lặp.

2. **Thu thập Git commits**
   - Chạy lệnh lấy danh sách commit kèm ngày và hash ngắn:
     ```powershell
     git log --date=short --pretty=format:"%ad | %h | %s" -n 50
     ```
   - Nếu `CHANGELOG.md` đã có ngày cập nhật gần nhất (ví dụ `2026-11-28`), chỉ lọc các commit mới hơn hoặc chưa có trong `CHANGELOG.md` (có thể dùng `git log <last-commit-hash>..HEAD --date=short --pretty=format:"%ad | %h | %s"` nếu biết hash cuối).

3. **Phân loại & Tổng hợp theo ngày**
   - Nhóm các commit theo từng ngày (`## [YYYY-MM-DD]`), sắp xếp ngày mới nhất lên trên cùng.
   - Trong mỗi ngày, phân loại ngắn gọn theo tiền tố/ý nghĩa commit:
     - `### Added` (`feat:` hoặc tính năng mới)
     - `### Fixed` (`fix:` hoặc sửa lỗi)
     - `### Changed` (`refactor:`, `style:`, `perf:`, thay đổi hành vi)
     - `### Documentation` (`docs:`)
     - `### Chore` (`chore:`, `build:`, `ci:`)
     - `### Merged` (`Merge pull request ...`)
   - Gộp các commit trùng lặp hoặc cùng một mục đích thành một dòng súc tích, kèm mã hash ngắn ở cuối dòng (ví dụ: `(`bc89b64`)`).

4. **Ghi vào `CHANGELOG.md`**
   - Nếu tạo mới: dùng tiêu đề `# Changelog` và mô tả ngắn ở đầu file.
   - Nếu cập nhật: chèn mục ngày mới (hoặc bổ sung vào ngày hiện tại nếu cùng ngày) ngay dưới phần tiêu đề đầu file, giữ nguyên toàn bộ lịch sử cũ bên dưới.

5. **Kiểm tra lại trước khi merge**
   - Đảm bảo không có commit quan trọng nào bị sót và không bị trùng lặp hash.
   - Tóm tắt ngắn gọn cho người dùng những mục vừa được thêm vào `CHANGELOG.md` để xác nhận trước khi merge.
