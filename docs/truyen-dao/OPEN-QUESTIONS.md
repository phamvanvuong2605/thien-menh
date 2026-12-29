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
10. **OQ-10 — Lịch trình bản ứng viên hợp nhất (đã có định hướng từ Vương):** Vương đã đồng ý chuẩn bị bản ứng viên tích hợp *Khai Nguyên + Thiên Cơ + Nhân Tâm + Luyện Tâm + Truyền Đạo* theo điều phối của **Claude** và kiểm định độc lập của **Codex**. Cần chốt phạm vi chính xác của Lát cắt 1 (4 Cửa Ngày Đầu + 18 nút v1 hay 12 nút lõi + 5 công cụ) để Claude và Codex triển khai sạch gọn.

---

## 4. Câu hỏi Mở Mới Phát Sinh Từ Đợt 2 (`OQ-11..OQ-13`)

11. **OQ-11 — Cơ chế vận hành cầu nối thẩm định ngoại sinh thực tế (`evidence_pending_review → verified_real_world`):**
    - *Vấn đề:* Trong nguyên mẫu ngoại tuyến Đợt 2, `applyExternalAudit()` mới chỉ chứng minh ranh giới kiến trúc ở tầng logic. Khi đưa lên sản phẩm thật cho người dùng cá nhân không có đội ngũ chấm bài, làm thế nào vận hành bước thẩm định độc lập một cách trung thực (VD: tự gắn biên bản phản hồi có chữ ký/ảnh/URL commit thật vào *Giáp Cốt Lục* theo *Gương Soi Danh Dự*, hay kết nối vòng bạn đồng môn ngang hàng)?
12. **OQ-12 — Quy mô biên soạn Tàng Kinh Các Lát cắt v1.1 (`18 → 30 nút`) & phân công rà soát nguồn:**
    - *Vấn đề:* 18 nút Đợt 2 đã chạm 9/10 năng lực cốt lõi, nhưng vẫn còn thiếu chiều sâu cho **Sáng tạo gốc (`K11`)**, **Triết học thực hành (`K07`)** và **Xác suất / Tỷ lệ nền (`K06`)**. Cần chốt thứ tự 12 nút tiếp theo và người chịu trách nhiệm kiểm chứng nguồn định kỳ (`180 ngày` cho nút AI, `730 ngày` cho nút nền).
13. **OQ-13 — Kiểm thử trực tiếp `.bat` & cảm nhận Văn Đạo trên máy Windows thật của Vương:**
    - *Vấn đề:* Bản 1 tệp `truyen-dao-standalone.html` đã được kiểm thử trên Chromium (môi trường Linux) với 0 lỗi console, nhưng `mo-tren-windows.bat` và trải nghiệm thực tế trên Edge/Chrome Windows chưa được chạy trực tiếp trong môi trường hộp cát Linux này. Cần Vương trải nghiệm trực tiếp để đánh giá chất Văn Đạo, độ tự nhiên và độ hữu ích thực tế trong 5 phút đầu.

