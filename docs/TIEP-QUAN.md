# Tiếp quản · nhánh integration/hoi-tham-02

Ghi đè tệp này ở cuối mỗi phiên. Không nối thêm lịch sử. Quyết định, số đo và phần việc của Codex: `docs/HOI-THAM-02.md`.

**Trạng thái (27/12/2026):** bản bảy ngày đã xong và tự kiểm. Chờ Codex kiểm định, Vương dùng thử. Chưa gộp main.

**Bản đồ mã**
- `game/doc-viec.js`: bảng `LEX` là các cụm, `scan` tìm, `parseLine` ghép nghĩa, `writeLine` viết ngược. Thêm cách nói mới: thêm ca vào `tests/doc-viec.test.js`, rồi thêm một dòng `LEX`. Cụm dài nhất thắng.
- `game/dong-ngay.js`: `planDay` tính lịch, `arrange` giữ thứ tự và kéo việc sắp trễ, `nextStep` chọn việc bây giờ, `reliefs` gỡ quá tải, `applyDay` là các thao tác `day*`.
- `ui/dong-ngay.js`, `ui/dong-ngay.css`: hiển thị. Nối ở `ui/app.js`, `ui/views.js`, `ui/journey.js`, `ui/world/panels.js`, `ui/world/scene.js`.
- `game/focus.js`, `ui/cultivation.js`: Bế quan và "Việc còn dang dở" (Codex 01).

**Bất biến:** hạn không phụ thuộc thứ tự chữ; lựa chọn của người chơi không bị đổi lặng lẽ; thức khuya không phải lời khuyên; lịch không được lưu; mọi thưởng đi qua `apply()`; không trách, không suy diễn.

**Kiểm tra:** `npm ci && npm test && npm run build && npm run check:build && npm run test:smoke`.
**Gói Windows:** `tools/windows/*` cùng `dist/` trong một thư mục, nén lại. Giữ cổng 4427 để dữ liệu dùng thử còn nguyên khi thay bản.

**Việc tiếp theo, theo thứ tự**
1. Ca hỏng Codex gửi ở `review/codex-hoi-tham-02`, và câu Vương thấy bị hiểu sai: thêm vào bài thử trước, rồi sửa.
2. Lặp hằng tháng, nếu bảy ngày dùng thật cho thấy cần.
3. Giảm thời gian tính lối gỡ khi một ngày có trên 60 việc (đang chừng 0,7 giây).
4. PR 33 và làng 26/12: chờ Vương quyết.
