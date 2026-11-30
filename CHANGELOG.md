# Changelog

Tất cả các thay đổi đáng chú ý của dự án **Stress Smash** sẽ được ghi lại tại đây, tổng hợp theo ngày từ lịch sử Git commits.

## [2026-11-30]

### Added
- Thêm bộ 4 Agent Skills cho quy trình Spec-Driven Development (SDD): `feature-spec`, `project-replanning`, `mvp`, và `legacy-support` (`.agent/.skills/skills/sdd-skills/`).
- Thêm bộ 4 Core SDD Project Rules: `sdd-workflow.md`, `project-context.md`, `git-safety.md`, và `implementation-validation.md` (`.agent/rules/`).

## [2026-11-29]

### Added
- Hoàn thiện Phase 2 – Player Control: gậy bóng chày kèm bàn tay SVG nắm cán gậy (`src/player.js`), animation vung gậy khi click chuột trái, ẩn con trỏ chuột trong Canvas và thông báo nhắc nhở khi chuột ra ngoài Canvas.
- Tách module `src/background.js` (nền vở học đường pastel) và `src/input.js` (xử lý chuột & lọc nút chuột trái) từ `src/main.js`.
- Thêm bộ specs cho Phase 2 (`specs/2026-11-29-player-control/`).

### Changed
- Chuyển đổi chủ đề dự án từ **Coin Collector 2D** sang **Stress Smash** (phong cách học đường, nhí nhảnh, đáng yêu) và đồng bộ toàn bộ `mission.md`, `roadmap.md`, `tech-stack.md`, `package.json`, `index.html`.

## [2026-11-28]

### Added
- Khởi tạo dự án Vite + Vanilla JS (`package.json`, `index.html`, `src/main.js`, `src/style.css`) và cài đặt dependencies (`bc89b64`).
- Thêm tài liệu đặc tả cho Phase 1 – Project Foundation: `requirements.md`, `plan.md`, `validation.md` (`d180985`, `335be83`).

### Documentation
- Cập nhật tài liệu `roadmap.md` và hoàn thiện bộ specs cho Phase 1 (`7bd138c`, `61343b6`).

### Merged
- Merge pull request `#1` từ `SieuHuynh-glitch/feat/phase-1-project-foundation` (`f29b07f`).

## [2026-11-27]

### Documentation
- Khởi tạo bộ tài liệu nền tảng dự án: `mission.md`, `roadmap.md`, `tech-stack.md` (`2807e83`, `ab85c5f`).
