# Vòng một · Mở rộng và nhất quán với Thiên Mệnh

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

**PHÁN QUYẾT: CHƯA ĐẠT.** Không có P0, có 7 P1. Phần giao diện tôi chỉ đọc mã, không mở trình duyệt.

**Thử thật "một tệp và một dòng"** (bản chép, thêm "Rùa Đá"):
- Lõi đúng: rùa chạy, lưu và nạp được, 78/78 bài vẫn đạt.
- Trò chơi thì sai: rùa vô hình, câm, không thành khát vọng, mốc mất khỏi "chuyện hôm nay".
- Phải sửa thêm: `hanh-trinh.js` 4 chỗ (VONG, `chan`, `viecToi`, MOC_CHU), `loi-van.js`, `sinh-linh-ve.js`, `canh.js`, `hieu-ung.js`, `am-thanh.js`, `may-quay.js`.
- Quên nhãn ở `viecToi` thì lựa chọn không có chữ và việc lưu thành null.

**P1**
1. `ui/app.js:154`: mỗi lần "Đi tiếp" tự bật bảng "Đã làm / Giữ lại đó / Cất đi". Trái lời hứa ở `app.js:141` "Trò chơi không nhắc, không kiểm tra", trái nghiên cứu A:143 "không hỏi lại 'đã làm chưa'". → Bỏ tự bật, đặt câu ấy trong am hoặc "Vết khắc", bỏ nút "Đã làm".
2. `game/hanh-trinh.js:57`: "Hiểu ra một điều ở nước." (gió, đá, bóng) nằm trong bảng khép ngày. GAME_VISION:129 cấm lời phán "ngươi đã hiểu ra". → Ghi sự kiện: "Đỡ được ba đòn nặng."
3. `docs/02:21`: khẳng định quá mức như trên. `docs/02:14` ghi hàm `danh`, mã dùng `trungDon`; hàm `vong` không ai gọi. → Ghi "lõi không đổi", kèm danh sách nơi phải sửa; hoặc đưa khát vọng, mốc, lời kể vào mô-đun.
4. `docs/06:10` loại "Đổi việc ngoài đời thành sức mạnh", tức loại vòng lặp gốc của Thiên Mệnh (AGENTS.md). Nghiên cứu A:133 đã dặn "không ngầm trộn", nhưng 02, 06, 08 không nêu. → Ghi thành quyết định chờ chủ dự án.
5. Thiếu hồ sơ đường về trò chơi chính. Xung đột:
   - Luyện Khí ở bản chính cần tu vi từ mục tiêu và tập trung, có bốn bậc (`game/realms.js`, `content.js:122`); ở đây chỉ cần thở dưới thác.
   - "Ngự Kiếm" là cảnh giới thứ tư (`loi.js:10`), bản chính có Kiếm đạo là đường tu.
   - Thanh Lang Vương ở bản chính là địch rơi đồ (`content.js:23,62`).
   - Mặt rồng nắn từ Quy Lão, README và 02 không nói.
   
   → Đề xuất: đưa về luật di chuyển và thử thách trước, đổi tên bậc, để cảnh giới bản chính quyết định.
6. `docs/07:16`: `node --test lab/khai-dao/tests/` hỏng trên Node 22 (MODULE_NOT_FOUND). → `node --test lab/khai-dao/tests/*.test.js`.
7. `docs/02:33`, `docs/08:13` nói sức gió không đổi. Sai: `rong.js:39` thêm gió nâng 230 từ Trúc Cơ (đo: 0 → 230). → Sửa câu hoặc chuyển vào `nhan-vat.js`.

Lúc soát còn thiếu hồ sơ 04, 05 và `phat-hanh/KhaiDao.html`, dù README đã dẫn tới.

**P2**
- `hanh-trinh.js:35`, `loi-van.js:16`: "lấy lại chân" → "gượng lại".
- `hanh-trinh.js:32`: "Rồi rời tay khỏi đá." → "Rồi bước khỏi mép đá."
- `loi-van.js:35`: "không chạm được ông hai lần." → thêm "liền".
- `app.js:88`: "Lấy đó làm vọng" → "Giữ lấy khát vọng này".
- Một nút nhiều tên: né/bộ/lướt, nặng/trọng (`loi-van.js:5,15`, `app.js:130`, `y-the.js:5`). → Chọn một.
- `app.js:214` in thẳng `e.message`, có thể lọt tiếng Anh.
- Nghiên cứu A, B có nhãn, nguồn và tự nhận chỉ đọc tóm tắt. `docs/02:32,42` bỏ mất cảnh báo ấy và bằng chứng ngược (Carrera 2018).
- ASSET_LICENSES nay đã có mục Khai Đạo. Còn thiếu nguồn gốc `assets/tay-linh/` (nhánh gốc cũng không ghi) và giấy phép bốn công cụ xử lý ảnh. `tools/tranh/*.py` trỏ cứng `/tmp/claude-0/…`, không chạy lại được.
- Phương châm "Hữu ích là nền móng…" tôi không tìm thấy trong tài liệu nhánh này. → Ghi vào GAME_VISION nếu đã chốt.
