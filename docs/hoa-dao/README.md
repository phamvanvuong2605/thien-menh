# THIÊN MỆNH — HÓA ĐẠO · 化道
## Đại công trình chuyển hóa tri thức và phát triển thế giới

> **Nhánh nghiên cứu cô lập:** `research/hoa-dao-01` (tách sạch từ `origin/main` `8b89d65`; bảo lưu nguyên vẹn 100% PR #79 `Luyện Tâm Vòng 4`, PR #80 `Truyền Đạo Đợt 3` và toàn bộ mã nguồn sản phẩm chính).
> **Phân tầng hiện trạng nghiêm ngặt:**
> - **Tài liệu nghiên cứu & Kiến trúc (`docs/hoa-dao/`):** **Tầng 1** *(đã hoàn tất 3 phiên phản biện độc lập đa vai & hiệu đính đồng bộ — xem biên bản tại [`DECISIONS.md`](DECISIONS.md) Phần B)*.
> - **Bãi thử thực chứng cô lập (`lab/hoa-dao/` v1.1):** **Tầng 2–3 kỹ thuật cục bộ** *(11/11 test tự động PASS gồm DOM `linkedom`, đối chứng 3 nhánh, Phép thử Câm thuần `observableState` + Bộ phân loại mù ĐẠT cả 3 lát cắt — CHỜ Codex kiểm định độc lập; TUYỆT ĐỐI KHÔNG phải bằng chứng hiệu quả trên con người thật Tầng 4–6!)*.

---

## 1. Bốn Quyết Định Gọn Trình Vương Xem Xét
1. **Phê duyệt sử dụng gói chuyển giao sớm [`GOI-CHUYEN-GIAO-81-GD0a.md`](GOI-CHUYEN-GIAO-81-GD0a.md)** cho Claude/Codex tại Issue `#81` (chọn cụm `KU-01 Nhược Tức` + `KU-02 Đèn Tĩnh Thất` + `KU-15 Văn Đạo`, hợp nhất Nếu–Thì không nhân đôi form, giữ nguyên `on-co` & đẩy `tu-van` sang `GĐ 0b`, kèm 6 ca test tiếng Việt).
2. **Phê duyệt phương án hợp nhất Tam Trụ ([`SP-07`](SP-07-dai-bang-hop-nhat-tam-tru.md)):** Tách Tầng Đo Lường (*Hồ sơ Răng cưa `L1–L8 + T1–T3`*) khỏi Tầng Biểu Đạt Thế Giới (*Cảnh giới tu tiên* kèm công tắc `H6 Metaphor Kill Switch`), nối chuỗi `GĐ 0a (#81)` → `Pilot 4a (10–15 người)` → `Khung 1 Crossover (72h)` trước khi mở rộng biên soạn kho lớn.
3. **Phê duyệt khung quản trị 5 cấp hấp thụ tri thức ([`SP-01`](SP-01-kien-truc-hap-thu-chuyen-hoa.md), [`SP-06`](SP-06-he-thong-tich-luy-kiem-chung-cap-nhat.md)):** Khóa cứng Cấp 5 *Sinh tri* chỉ phát sinh phiếu ứng viên chờ người duyệt (`HD-INV-03`), giữ 4 đường đỏ bất khả xâm phạm (không sửa Thiên Đạo, không đọc `state.diary`, lõi `$0` không bắt buộc AI ngoài, vượt Phép thử Câm).
4. **Chọn lát cắt Hóa Đạo đầu tiên cho Nhịp 2 (sau khi `#81` qua Tầng 3 & Pilot 4a):** Đề xuất ưu tiên **Lát cắt B (*Sổ Lò Thợ rèn Đào*)** hoặc **Lát cắt A (*Bàn luyện thích nghi Tạ Vân*)** phối hợp với Max/Astra về tín hiệu phi ngôn ngữ trên công trình hiện hữu (giữ nguyên `layout.js` và đồng hồ Kiếp Thú).

---

## 2. Mục Lục Toàn Bộ Sản Phẩm Bàn Giao

### Hiện vật chạy được & Gói giao sớm `#81`
- **Bãi thử thực chứng mở trực tiếp trên Windows:** [`lab/hoa-dao/hoa-dao-standalone.html`](../../lab/hoa-dao/hoa-dao-standalone.html) · [`mo-tren-windows.bat`](../../lab/hoa-dao/mo-tren-windows.bat) · [`index.html`](../../lab/hoa-dao/index.html)
- **Kiểm định tự động:** [`lab/hoa-dao/tests/hoa-dao.test.mjs`](../../lab/hoa-dao/tests/hoa-dao.test.mjs) (`node --test lab/hoa-dao/tests/hoa-dao.test.mjs`)
- **Gói chuyển giao sớm cho Claude/Codex (`#81`):** [`GOI-CHUYEN-GIAO-81-GD0a.md`](GOI-CHUYEN-GIAO-81-GD0a.md)

### 7 Đại Đề Tài Nghiên Cứu (`HĐ-01` → `HĐ-07`)
- [`HD-01-tu-hap-thu-tri-thuc.md`](HD-01-tu-hap-thu-tri-thuc.md) — Khung 5 cấp, phản biện Cấp 5 & quy trình 7 bước
- [`HD-02-kho-tri-thuc-thuc-su.md`](HD-02-kho-tri-thuc-thuc-su.md) — Chiến lược Kho Lõi 16 KU trên 8 nhóm ngành & 3 xung đột biên giới
- [`HD-03-su-song-npc.md`](HD-03-su-song-npc.md) — Sự sống NPC 6 lớp, điểm mù, lệch góc nhìn & ranh giới không mô phỏng
- [`HD-04-phat-trien-the-gioi.md`](HD-04-phat-trien-the-gioi.md) — Chuyển biến 4 công trình hiện hữu & độc lập Kiếp Thú
- [`HD-05-he-thong-truong-thanh.md`](HD-05-he-thong-truong-thanh.md) — Tách 4 quá trình trưởng thành, phiên bản hóa & hoàn tác
- [`HD-06-hop-nhat-hoa-dao-truyen-dao-luyen-tam.md`](HD-06-hop-nhat-hoa-dao-truyen-dao-luyen-tam.md) — Hợp nhất Hóa Đạo × Luyện Tâm (PR #79) × Truyền Đạo (PR #80)
- [`HD-07-thuc-chung-ba-lat-cat.md`](HD-07-thuc-chung-ba-lat-cat.md) — Phương pháp Phép thử Câm & kết quả chạy thật 3 lát cắt

### 10 Sản Phẩm Bắt Buộc (`SP-01` → `SP-10`) & Sổ Tri Thức
- [`SP-01-kien-truc-hap-thu-chuyen-hoa.md`](SP-01-kien-truc-hap-thu-chuyen-hoa.md) · [`SP-02-kho-tri-thuc-loi.md`](SP-02-kho-tri-thuc-loi.md) · [`SP-03-dai-bang-tri-thuc-co-che-the-gioi.md`](SP-03-dai-bang-tri-thuc-co-che-the-gioi.md) · [`SP-04-kien-truc-phat-trien-npc.md`](SP-04-kien-truc-phat-trien-npc.md) · [`SP-05-kien-truc-phat-trien-cong-trinh-the-gioi.md`](SP-05-kien-truc-phat-trien-cong-trinh-the-gioi.md)
- [`SP-06-he-thong-tich-luy-kiem-chung-cap-nhat.md`](SP-06-he-thong-tich-luy-kiem-chung-cap-nhat.md) · [`SP-07-dai-bang-hop-nhat-tam-tru.md`](SP-07-dai-bang-hop-nhat-tam-tru.md) · [`SP-08-ba-lat-cat-thuc-chung.md`](SP-08-ba-lat-cat-thuc-chung.md) · [`SP-09-ho-so-doi-chung-va-nghiem-thu.md`](SP-09-ho-so-doi-chung-va-nghiem-thu.md) · [`SP-10-lo-trinh-va-ban-giao-agent.md`](SP-10-lo-trinh-va-ban-giao-agent.md)
- Sổ tri thức & nhật ký kiểm toán: [`EVIDENCE.md`](EVIDENCE.md) · [`DECISIONS.md`](DECISIONS.md) · [`OPEN-QUESTIONS.md`](OPEN-QUESTIONS.md)
