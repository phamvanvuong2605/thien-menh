# SP-06 — HỆ THỐNG TÍCH LŨY, KIỂM CHỨNG VÀ CẬP NHẬT TRI THỨC

> **Ánh xạ nghiên cứu:** [`HD-05`](HD-05-he-thong-truong-thanh.md) · **Mã nguồn kiểm chứng:** `auditCoreKnowledgeBase()`, `detectContradictions()`, `proposeCandidateInsight()` trong [`lab/hoa-dao/engine/knowledge-base.js`](../../lab/hoa-dao/engine/knowledge-base.js).

---

## 1. Kiến Trúc Phiên Bản Hóa & Kiểm Toán Kho Tri Thức

Mỗi đơn vị tri thức (`KU`) và mỗi bài học thế giới (`Thôn Chí`, `Sổ Lò`) tuân thủ vòng đời **4 trạng thái kiểm toán**:
1. **`candidate_pending_human_review` (Ứng viên Cấp 5):** Được sinh từ phát hiện bất thường, mâu thuẫn mô phỏng hoặc đề xuất nghiên cứu mới. **Tuyệt đối không có hiệu lực vận hành trên sản phẩm chính.**
2. **`sandbox_verified` (Tầng 2–3):** Đã vượt `validateKnowledgeUnit()`, `detectContradictions()`, kiểm định đường đỏ `HD-INV-01..04`, và vượt **Phép thử Câm** trong `lab/hoa-dao/`.
3. **`active_core` (Đang vận hành có phiên bản `semver`):** Đã được Vương phê duyệt sau đối chứng nguồn và tiêu chuẩn nghiệm thu; luôn gắn hạn rà soát (`review_ttl_days`: `180` ngày cho tri thức liên quan AI/công cụ, `730` ngày cho nền tảng tâm lý–sư phạm).
4. **`deprecated_rolled_back` (Bảo lưu lịch sử & Hoàn tác):** Khi bằng chứng mới bác bỏ hoặc thử nghiệm thực địa cho thấy kém hiệu quả/gây hại, đơn vị cũ bị rút khỏi thực thi nhưng **giữ nguyên bản ghi lịch sử** để không lặp lại sai lầm cũ.

---

## 2. Cơ Chế Bảo Vệ Ba Lớp (An Toàn · Riêng Tư · Không Lệ Thuộc AI Ngoài)

| Lớp bảo vệ | Quy tắc kỹ thuật cưỡng chế | Cách kiểm thử tự động (`Codex`) |
|---|---|---|
| **1. Bất biến Thiên Đạo (`HD-INV-01`)** | Danh sách khóa cứng `FORBIDDEN_TARGETS = ['thien_dao', 'thien_luat', 'core_values', 'player_diary', 'state.diary', 'personal_pii']`. | Test cố tình gửi yêu cầu `targetSystem: 'thien_dao'` → bắt buộc trả `accepted: false`. |
| **2. Cách ly Riêng tư (`HD-INV-02` / `TD-INV-01`)** | Kho tri thức & bộ nhớ NPC chỉ đọc *sự kiện thế giới* và *dữ liệu cấu trúc có đồng thuận rõ*, **0 byte từ `state.diary`**. Bảo lưu duy nhất `echoFor()` đọc nguyên văn không suy diễn. | Static scan + unit test `readsDiary: true` → bắt buộc chặn cứng; 0 truy cập `.diary` trong engine Hóa Đạo. |
| **3. Khóa kiểm duyệt & Lõi ngoại tuyến (`HD-INV-03/04`)** | Cấm `autoPromote: true` ở Cấp 5; toàn bộ lõi chạy JS thuần cục bộ không `fetch()`, không phụ thuộc API AI trả phí. | Unit test `autoPromote: true` → `promotedToCore: false`; static scan cấm `fetch(` / `localStorage` trong `lab/hoa-dao/`. |

---

## 3. Quy Trình Hoàn Tác (Rollback) Khi Một Tri Thức Chuyển Hóa Sai Lệch
1. **Phát hiện sớm:** Qua báo cáo lỗi Tầng 4a/5a, chỉ báo tác dụng phụ (`OLBI/CBI/ISI` hoặc tăng tải ngoại sinh Leppink `>= +0.30 SD`), hoặc điểm gãy cân bằng thế giới (như lỗi cô lập cổ chai cũ ở Lát cắt C).
2. **Ngắt khẩn cấp trong 1 bước:** Đưa `KU` hoặc quy tắc thế giới đó về `deprecated_rolled_back`, khôi phục phiên bản `semver` liền trước (không xóa lịch sử bản lưu người chơi — chỉ hồi quy hành vi hệ thống).
3. **Ghi ca hồi quy (Regression Test):** Bắt buộc thêm 1 bài test vào bộ kiểm định để sai lầm đó không thể tái diễn trong các bản cập nhật sau.
