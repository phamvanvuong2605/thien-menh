# SP-10 — LỘ TRÌNH TRIỂN KHAI VÀ GÓI BÀN GIAO CHO CÁC AGENT

> **Nguyên tắc phối hợp:** Không bắt Claude chờ toàn bộ Hóa Đạo để làm `#81`; không sửa mã chính của agent khác; mỗi vai trò chỉ nhận đúng gói phạm vi rõ SHA nền, đầu vào, đầu ra và cổng kiểm duyệt.

---

## 1. Lộ Trình 4 Nhịp (Từ `#81` Hiện Tại Đến Thế Giới Hóa Đạo)

| Nhịp | Trọng tâm | Phụ trách chính | Điều kiện đầu vào | Đầu ra bắt buộc |
|---|---|---|---|---|
| **Nhịp 0 — Bàn giao sớm cho `#81` (`GĐ 0a`)** *(ngay bây giờ)* | Cắm gói [`GOI-CHUYEN-GIAO-81-GD0a.md`](GOI-CHUYEN-GIAO-81-GD0a.md) (`KU-01/02/04`) vào đúng 3 hạng mục `#81` mà **không phình sang `GĐ 0b`**. | **Claude** (code) · **Codex** (kiểm Tầng 3) · **Gemini** (đã giao gói sẵn) | K-01/#65 có kết luận độc lập cho SHA sửa `3b68f03`; xác nhận chủ sở hữu duy nhất `game/storage.js`. | Draft PR `#81` + kiểm định độc lập Codex pass toàn bộ `INV/TD-INV` và `HD-INV-06`. |
| **Nhịp 1 — Thẩm định khả dụng & Khung 1 (`H1` / `H6`)** | Trình đề cương Tầng 4a (`10–15` người, 14n, `$0`) lên Vương duyệt riêng; sau đó kiểm Khung 1 (`72h` + Leppink). | **Gemini** (đề cương & phân tích) · **Vương** (phê duyệt riêng) | Nhịp 0 qua Tầng 3 độc lập. | Quyết định `GO / REVISE / NO-GO` cho cả GĐ 0b lẫn ngôn ngữ tu tiên (`H6`). |
| **Nhịp 2 — Đưa 3 Lát Cắt Hóa Đạo vào Thôn Khởi Nguyên** | Tích hợp từng lát cắt (ưu tiên Lát cắt B *Sổ Lò Đào* hoặc Lát cắt A *Bàn Luyện Tạ Vân* kèm đường dự phòng Linh Thụ/An) vào công trình hiện hữu mà giữ nguyên `layout.js` & đồng hồ Kiếp Thú. | **Max/Astra** (mỹ thuật & tín hiệu phi ngôn ngữ) · **Claude** (tích hợp) · **Codex** (kiểm Phép thử Câm & hồi quy) | Vương duyệt chọn lát cắt đầu tiên sau Nhịp 1. | Mỗi lát cắt tích hợp phải vượt Phép thử Câm ngay trên trình duyệt thật. |
| **Nhịp 3 — Mở rộng Cộng Đồng & Thôn Chí + Nghiên cứu dọc 6–12 tháng** | Nối Lát cắt C (*Thôn Chí* & phân bổ Ostrom) và nâng cấp Tri Nhân 5 lớp; chạy Tầng 5b đủ công suất (`SP-09` §3.1) nếu được phê duyệt ngân sách/đạo đức nghiên cứu. | Liên đội theo phê duyệt riêng từng giai đoạn của Vương. | Nhịp 2 ổn định & có đề cương đạo đức/ngân sách riêng. | Dữ liệu thực chứng dài hạn đến mốc Trúc Cơ 12 tháng. |

---

## 2. Gói Bàn Giao Cắt Gọn Cho Từng Agent *(CHỈ kích hoạt theo phân công & phê duyệt của Vương)*

### A. Gói bàn giao sớm cho **Claude** (Phiếu `#81` — `GĐ 0a`)
- **Đọc đúng 2 tệp (gọn nhẹ, không phải đọc toàn bộ thư viện nghiên cứu):**
  1. [IMPLEMENTATION-BRIEF-GD0.md (PR #79 @ `4c7f145`)](https://github.com/phamvanvuong2605/thien-menh/blob/4c7f145/docs/luyen-tam/dai-dien-tu-hanh/IMPLEMENTATION-BRIEF-GD0.md) *(lưu trên nhánh PR #79, chưa merge vào `main`)* — phạm vi kỹ thuật 3 hạng mục.
  2. [`docs/hoa-dao/GOI-CHUYEN-GIAO-81-GD0a.md`](GOI-CHUYEN-GIAO-81-GD0a.md) — cụm `KU-01/02/15` (giữ nguyên `on-co`, đẩy `tu-van` về `GĐ 0b`), hợp nhất Nếu–Thì không nhân đôi form, 6 ca test tiếng Việt và ngoại lệ `Kim thư`.
- **Cam kết không làm phình phạm vi & cảnh báo kiến trúc:** Toàn bộ Lát cắt A/B/C giữ ở `lab/hoa-dao/` (Nhịp 2 — lưu ý khi đưa sang Canvas đẳng cự `ui/world/` sẽ cần thêm schema mùa vụ/tài nguyên, tài sản đồ họa với Max/Astra và chốt **1 Single Source of Truth** thay vì duy trì song song 3 kho `cong-phap-content.js` / `lab/truyen-dao` / `lab/hoa-dao`).

### B. Gói bàn giao cho **Codex** (Kiểm định độc lập Tầng 3)
- **Hiện vật kiểm định tái lập cho Hóa Đạo:**
  - Chạy `node --test lab/hoa-dao/tests/hoa-dao.test.mjs` (kiểm 16 KU, 3 mâu thuẫn, 4 đường đỏ `HD-INV-01..04`, 3 lát cắt và Phép thử Câm `HD-INV-05`).
  - Kiểm `npm run check:build && npm test` bảo đảm nhánh cô lập không chạm `dist/` hay mã chính.
  - Khi kiểm `#81` sau khi Claude nộp PR: bổ sung bất biến **`HD-INV-06`** (phản hồi công pháp không tự nhận đánh giá năng lực thật; giữ tách bạch `145 tu vi` của Phương án A).

### C. Gói bàn giao cho **Max / Astra** (Sự sống, Mỹ thuật & Bản sắc Thế giới)
- **Trọng tâm phối hợp (không ngắt mạch Thiên Uy):**
  - Xem trực tiếp [`lab/hoa-dao/hoa-dao-standalone.html`](../../lab/hoa-dao/hoa-dao-standalone.html) ở **Chế độ Phép thử Câm** để thiết kế **tín hiệu thị giác phi ngôn ngữ** cho 3 công trình hiện hữu (chưa đổi tọa độ `layout.js`):
    1. *Lò Rèn Đào (`forge`):* Đổi trạng thái thị giác thùng nước ↔ chậu dầu ấm, ngọn lửa ram vàng rơm, trạng thái tắt bễ nghỉ khi mệt.
    2. *Bàn luyện Tạ Vân (`hermit`/Linh Thụ):* Thẻ vật cụ đặt trên bàn (mẫu trọn · bước khuyết · cặp tương phản A≠B · thẻ dấu đỏ im lặng).
    3. *Thôn Khởi Nguyên (`elder`/`market`):* Dấu hiệu mực nước giếng, kho dự phòng chung và bảng *Thôn Chí* đổi theo mùa.
  - Bảo toàn tuyệt đối luật sinh trưởng độc lập của Kiếp Thú (`INV-06`).

### D. Gói tiếp theo của **Gemini**
- Bảo lưu Luyện Tâm V4 (PR #79), Truyền Đạo Đ3 (PR #80) và Hóa Đạo (nhánh hiện tại) ở đúng tầng đã đạt.
- Hỗ trợ Claude/Codex giải đáp ranh giới tri thức cho `#81` khi có yêu cầu cụ thể; chỉ soạn đề cương chi tiết Tầng 4a (đồng thuận, tối thiểu dữ liệu, tiêu chí khóa trước) khi `#81` vượt Tầng 3 và được Vương cho phép.
