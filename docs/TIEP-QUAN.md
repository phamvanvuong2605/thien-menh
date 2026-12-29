# Tiếp quản · nhánh integration/02-3

Ghi đè tệp này ở cuối mỗi phiên. Không nối thêm lịch sử. Quyết định và số đo của Dòng ngày: `docs/HOI-THAM-02.md`, `docs/HOI-THAM-02-1.md`, `docs/HOI-THAM-02-2.md`. Vòng mới nhất: `docs/KHAI-NGUYEN-01.md`.

**Trạng thái (28/12/2026):** `integration/hoi-tham-02` @ `49f1ba3` là bản Vương đang dùng thử bảy ngày, **không đẩy gì lên đó**. `integration/02-3` là nền chung. C-01, C-02, C-03 nằm ở nhánh `claude/pensive-brown-4mxjs7`, PR nháp vào `integration/02-3`, Codex chặn lần hai tại `dce037c`; Vương đã cho chuyển bản lưu sang IndexedDB, bản sửa **chờ Codex kiểm lại**. Chưa có kết luận ấy thì không đóng gói thay bản đang dùng. Main chưa đổi. Sổ phát triển: `SO_PHAT_TRIEN.md`.

**Giao việc:** `docs/giao-viec/README.md`. **Thứ tự làm:** `docs/THU-TU-PHAT-TRIEN.md`.

**Bản đồ mã**
- `game/doc-viec.js`: bảng `LEX` là các cụm, `scan` tìm, `parseLine` ghép nghĩa, `writeLine` viết ngược. Thêm cách nói mới: thêm ca vào `tests/cau-doi-chung.test.js`, có cả câu dễ nhầm ngược, rồi thêm một dòng `LEX`. Cụm dài nhất thắng.
- `game/dong-ngay.js`: `planDay` tính lịch, `arrange` giữ thứ tự và kéo việc sắp trễ, `nextStep` chọn việc bây giờ, `reliefs` gỡ quá tải, `applyDay` là các thao tác `day*`.
- Vòng ngày: `nextDayPlan`, `dayReview`, `leftToday`, `warmUp` trong `game/dong-ngay.js`; `tomorrowView`, `closingMarkup` trong `ui/dong-ngay.js`. Đi thử trọn ngày: `node tools/review-day.mjs 390 844`, đặt `ANH=thư-mục` để lưu ảnh. **Xem ảnh**, hai lời khuyên sai gần nhất đều lọt qua mọi bài kiểm.
- `ui/dong-ngay.js`, `ui/dong-ngay.css`: hiển thị. Nối ở `ui/app.js`, `ui/views.js`, `ui/journey.js`, `ui/world/panels.js`, `ui/world/scene.js`.
- `game/focus.js`, `ui/cultivation.js`: Bế quan và "Việc còn dang dở" (Codex 01). `focusTake` chuyển đồng hồ giữa các tab.
- `tests/cau-gemini.json` là bộ khóa của Gemini: không sửa đáp án, câu đã đọc đúng thì chỉ gỡ `dang_sai`.
- `game/storage.js`: bản dự phòng đầu ngày, `backupTrouble` cho biết khi không giữ được. `restore` là giao dịch có `rollback`, `copies` liệt kê các bản còn đọc được. Cảnh báo vẽ ở `showBackupAlert` trong `ui/app.js`.

**Bất biến:** mọi đọc-sửa-ghi bản lưu đi qua `kho.write` (`game/kho-luu.js`), hàm truyền vào phải đồng bộ và không có tác dụng nào ngoài bản nháp vì có thể chạy lại; đổi luật ghi thì tăng `PROTOCOL`; các ô `localStorage` cũ chỉ được đọc; không xóa hay ghi đè ô đang giữ bản duy nhất của một tiến trình; `write` luôn nhận `from` là trạng thái đã đọc; nhãn "được phép bỏ" chỉ gắn cho nội dung đến từ ngoài; không khuyên dời việc đang mời làm; việc không tự lăn sang ngày sau; phút chỉ ghi khi có xác nhận; một ô dự phòng chỉ được nhường khi nó không có nhân vật hoặc ô khác giữ bản đã được ghi nhận là đi tiếp từ nó (`expendable`, `holds`; nguồn gốc ghi lúc lưu, không đoán từ nhật ký), khôi phục hoặc xong hẳn hoặc không đổi gì; không cắt chữ người chơi gõ, vượt giới hạn thì báo và chặn (`inputError`); sửa, dời, xoá, hoàn tác luôn kèm `guard`; hạn và ngày bắt đầu không phụ thuộc thứ tự chữ; chỉ phiên đang chạy mới lấn giờ nghỉ; cuộc hẹn không tự đổi ngày; không giữ được bản dự phòng thì phải nói; lựa chọn của người chơi không bị đổi lặng lẽ; thức khuya không phải lời khuyên; lịch không được lưu; mọi thưởng đi qua `apply()`; không trách, không suy diễn.

**Kiểm tra:** `npm ci`, rồi `npm run verify` khi đang làm và `npm run verify -- --day-du` trước khi giao. Đổi nguồn thì `npm run build` trước. Chi tiết ở `docs/HOI-THAM-02-3.md`.
**Gói Windows:** `tools/windows/*` cùng `dist/` trong một thư mục, nén lại. Giữ cổng 4427 để dữ liệu dùng thử còn nguyên khi thay bản.

**Việc tiếp theo, theo thứ tự**
1. Codex kiểm lại #65 trên SHA mới của PR. Có phát hiện thì sửa ở nhánh này.
2. Vương dùng gói thử riêng (cổng 4428). Câu hoặc gợi ý sai: thêm vào bài thử trước, rồi sửa.
3. Rải việc nhiều ngày vào các ngày trước hạn. Hiện mới nói mỗi ngày cần bao nhiêu.
4. Cần quyết định kiến trúc: giờ bắt đầu ngày, phiên dài hơn 2 giờ, lặp hằng tháng, nhắc khi đóng trình duyệt.
5. Nhận PR 67 (thoại Đào) và PR 68 (đi lại thôn). Phần Luyện Khí của PR 70 chờ Vương.
