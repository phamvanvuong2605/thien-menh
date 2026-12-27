# Tiếp quản · nhánh integration/hoi-tham-02

Ghi đè tệp này ở cuối mỗi phiên. Không nối thêm lịch sử. Quyết định và số đo: `docs/HOI-THAM-02.md`. Đối chiếu với Codex 02: `docs/HOI-THAM-02-1.md`. Vòng mới nhất, năm nhóm lỗi vận hành: `docs/HOI-THAM-02-2.md`.

**Trạng thái (27/12/2026):** đã xong 02.2 và tự kiểm. Chờ Codex kiểm lại (báo cáo 02.1 chưa thấy trên GitHub), Vương dùng thử. Chưa gộp main.

**Bản đồ mã**
- `game/doc-viec.js`: bảng `LEX` là các cụm, `scan` tìm, `parseLine` ghép nghĩa, `writeLine` viết ngược. Thêm cách nói mới: thêm ca vào `tests/doc-viec.test.js`, rồi thêm một dòng `LEX`. Cụm dài nhất thắng.
- `game/dong-ngay.js`: `planDay` tính lịch, `arrange` giữ thứ tự và kéo việc sắp trễ, `nextStep` chọn việc bây giờ, `reliefs` gỡ quá tải, `applyDay` là các thao tác `day*`.
- `ui/dong-ngay.js`, `ui/dong-ngay.css`: hiển thị. Nối ở `ui/app.js`, `ui/views.js`, `ui/journey.js`, `ui/world/panels.js`, `ui/world/scene.js`.
- `game/focus.js`, `ui/cultivation.js`: Bế quan và "Việc còn dang dở" (Codex 01). `focusTake` chuyển đồng hồ giữa các tab.
- `game/storage.js`: bản dự phòng đầu ngày, `backupTrouble` cho biết khi không giữ được. Cảnh báo vẽ ở `showBackupAlert` trong `ui/app.js`.

**Bất biến:** không cắt chữ người chơi gõ, vượt giới hạn thì báo và chặn (`inputError`); sửa, dời, xoá, hoàn tác luôn kèm `guard`; hạn và ngày bắt đầu không phụ thuộc thứ tự chữ; chỉ phiên đang chạy mới lấn giờ nghỉ; cuộc hẹn không tự đổi ngày; không giữ được bản dự phòng thì phải nói; lựa chọn của người chơi không bị đổi lặng lẽ; thức khuya không phải lời khuyên; lịch không được lưu; mọi thưởng đi qua `apply()`; không trách, không suy diễn.

**Kiểm tra:** `npm ci && npm test && npm run build && npm run check:build && npm run test:smoke`. Nhiều tab: `node tools/review-tabs.cjs`, `python tools/review-browser.py 4173` khi `npm run dev` đang chạy.
**Gói Windows:** `tools/windows/*` cùng `dist/` trong một thư mục, nén lại. Giữ cổng 4427 để dữ liệu dùng thử còn nguyên khi thay bản.

**Việc tiếp theo, theo thứ tự**
1. Ca hỏng Codex gửi ở `review/codex-hoi-tham-02`, và câu Vương thấy bị hiểu sai: thêm vào bài thử trước, rồi sửa.
2. Lặp hằng tháng, nếu bảy ngày dùng thật cho thấy cần.
3. Giảm thời gian tính lối gỡ khi một ngày có trên 60 việc (đang chừng 0,7 giây).
4. PR 33 và làng 26/12: chờ Vương quyết.
