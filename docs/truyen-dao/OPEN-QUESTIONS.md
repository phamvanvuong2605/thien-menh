# OPEN-QUESTIONS · Những Câu Hỏi Mở Cần Quyết Định & Kiểm Chứng

> **Quy tắc (`GAME_VISION.md`):** AI không tự ý đóng câu hỏi mở liên quan tới tư tưởng cốt lõi hoặc đầu tư nguồn lực dài hạn. Mỗi câu hỏi ghi rõ bối cảnh, các lựa chọn và đề xuất kèm lý do để **Vương** quyết định.

---

## 1. Câu hỏi về Tư tưởng & Quản trị Quyền Tự Chủ (Cần Vương chốt)

1. **OQ-01 — Hòa giải chính thức giữa 3 tầng văn bản (`GAME_VISION.md` 09/12 ↔ `PR #48 TN2` 17/12 ↔ `PR #66 Lập Đạo` 28/12):**
   - *Vấn đề:* `main:GAME_VISION.md` hiện vẫn là bản 09/12 cấm phỏng đoán về con người và cấm gây cảm giác có lỗi; trong khi `LAP_DAO.md` (28/12) cho phép Thiên Cơ chất vấn chạm lòng tự trọng và tự chủ hành động.
   - *Đề xuất của Truyền Đạo (`TDD-05`):* Hợp nhất bằng khung **Opt-in 2 mức** (mặc định Gương Phản Chiếu Dịu; chế độ *Trực Ngôn* chỉ bật khi người chơi đồng ý và tự tắt ở trạng thái `0A Dưỡng Thân`), giữ bất biến tuyệt đối không đọc `diary`.
   - *Chờ Vương:* Chốt xem có duyệt khung Opt-in này để cập nhật đồng nhất `GAME_VISION.md` hay giữ nguyên ranh giới 09/12 cho toàn bộ sản phẩm.

2. **OQ-02 — Ngưỡng năng lực thực sự của Thiên Mệnh trước câu hỏi "Có cần lớp AI động hay không?":**
   - *Vấn đề:* Lõi ngoại tuyến (\$0) giải quyết tốt `Phàm Nhân → Luyện Thể` và phần nền `Luyện Khí`, nhưng với **chuyên gia gặp bình cảnh đặc thù ngành** hoặc **bài tập Giảng Đạo phản biện nội dung tự do**, quy tắc tĩnh có giới hạn rõ rệt.
   - *Lựa chọn:* (A) Giữ 100% tĩnh cục bộ và chuyển phần phản biện chuyên môn sang mentor/cộng đồng ngoài đời; (B) Hỗ trợ thêm **Chế độ B (BYOK / Local LLM)** tự chọn; (C) Xây dịch vụ cloud có phí ở tương lai xa.
   - *Đề xuất của Truyền Đạo (`TDD-02`):* Chọn **(A) làm nền bắt buộc + (B) là mở rộng tùy chọn** cho nhóm Luyện Khí Hậu kỳ → Trúc Cơ.

3. **OQ-03 — Tần suất và ranh giới "Thú vị vs Hữu ích" khi nâng cấp Tàng Kinh Các:**
   - *Vấn đề:* Nếu đưa quá nhiều cấu trúc sư phạm (cây tiên quyết, truy hồi 60s, kiểm nguồn lực 4 câu) vào Thôn Khởi Nguyên, liệu có làm nặng không khí tiên hiệp ấm áp của M1 (`Ngọn Đèn + Truyện`) hay không?
   - *Chờ kiểm chứng:* Chỉ trả lời được bằng thử nghiệm người thật Tầng 4 (5–10 người).

---

## 2. Câu hỏi về Hạ tầng, Bản quyền & Vận hành Dài Hạn (3–5 năm)

4. **OQ-04 — Chiến lược lưu trữ đa thiết bị cho hành trình 3–5 năm:**
   - *Vấn đề:* IndexedDB cục bộ (`Khai Nguyên 01`) bảo vệ tốt trên 1 trình duyệt nhưng không giải được việc đổi máy, mất ổ cứng hoặc dùng song song điện thoại + máy tính suốt nhiều năm.
   - *Lựa chọn:* (a) Chỉ giữ xuất/nhập tệp JSON mã hóa thủ công; (b) Đồng bộ tệp qua thư mục đám mây cá nhân của chính người chơi (File System Access API / Google Drive / iCloud cá nhân); (c) Máy chủ đồng bộ mã hóa đầu cuối (E2EE) của dự án.
   - *Chờ Codex + Claude + Vương* đánh giá tính khả thi & chi phí duy trì dài hạn.

5. **OQ-05 — Cơ chế biên tập & bảo trì kho Tàng Kinh Các qua nhiều năm:**
   - *Vấn đề:* Ai chịu trách nhiệm rà soát các nút hết hạn `review_ttl_days`, kiểm chứng bản quyền nguồn mở, và cập nhật thư mục cầu nối `T3`/`T6` khi mô hình khoa học thay đổi?
   - *Đề xuất:* Thiết lập quy trình PR thẩm định 2 bước (AI soạn kèm phản chứng → kiểm tra tự động lược đồ + trích dẫn → người biên tập/chủ dự án duyệt).

---

## 3. Câu hỏi Mở Cần Thực Nghiệm Thực Địa (Không thể trả lời bằng lý thuyết)

6. **OQ-06 — Điểm rơi mẫu thực tế của 2 cửa vào (`Nhánh A` vs `Nhánh B RPL`):** Liệu người chuyên môn cao có thực sự ở lại Thiên Mệnh qua ngày 7 nếu vào thẳng cửa RPL + bài phản biện *Pre-mortem* mà không có AI tạo sinh?
7. **OQ-07 — Hiệu quả thực của cặp NPC đối lập (*Đào ↔ Lâm*, *Tạ Vân ↔ An*):** Người chơi thực sự thấy sáng ra và tự cân nhắc tốt hơn, hay thấy rối vì hai nhân vật nói ngược nhau?
8. **OQ-08 — Mốc thời gian hợp lý của khung `TD-08` (3/7/14/30/90 ngày):** Bao nhiêu ngày là đủ để hình thành *Tri Nhân Đồ Cấp 1* đáng tin trên người Việt đi làm thực tế?
9. **OQ-09 — Giá trị gia tăng thực so với AI phổ thông (`TD-09` Nhánh 3 vs Nhánh 2):** Sau 90 ngày + 30 ngày tắt app, mức chênh lệch thực tế về `M1/M2/M3` giữa Thiên Mệnh Truyền Đạo và ChatGPT/Gemini phổ thông là bao nhiêu?
10. **OQ-10 — Hợp nhất nhánh ưu tiên:** Vương chọn mốc hợp nhất nào để phá tắc Tầng 1 giữa `Khai Nguyên 01` (PR #71), `Nhân Tâm`, `Luyện Tâm Lát cắt 1` (PR #76) và `Truyền Đạo Lát cắt 1`?
