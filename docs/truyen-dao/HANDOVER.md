# HANDOVER · Hồ Sơ Bàn Giao Đa Vai Trò — Truyền Đạo Đợt 2 (Thực Tri & Thực Hành)

> **Nhánh nghiên cứu Đợt 2:** `research/truyen-dao-02` (kế thừa bảo lưu nguyên vẹn checkpoint Đợt 1 `71c22d0` tại `research/truyen-dao-01` / PR #77).
> **Phạm vi tác động:** Chỉ chỉnh sửa/thêm mới trong `docs/truyen-dao/` và `lab/truyen-dao/`. **Bảo toàn nguyên vẹn 100%** `main` (`8b89d65`), `game/`, `ui/`, `dist/` và toàn bộ nhánh của các Agent khác.
> **Trạng thái trung thực theo thang Tầng 0–6:**
> - Toàn bộ hồ sơ nghiên cứu Đợt 1 (`TD-01..TD-10` + `TD-11`) & Đợt 2 (`TD-12..TD-17`) + Đại bảng 16 cảnh giới cập nhật: **Tầng 1 (`Đã hoàn thành nghiên cứu` sau 2 vòng phản biện độc lập 4 góc nhìn)**.
> - Nguyên mẫu trải nghiệm thực Đợt 2 (`lab/truyen-dao/` + bản 1 tệp Windows `truyen-dao-standalone.html`): **Tầng 2 cô lập** *(đạt 229/229 test tự động, `check:build` 335/335, 2 lượt kiểm trình duyệt Chromium 0 lỗi console; **chờ Codex kiểm định độc lập để lên Tầng 3**; **chưa thử `.bat` trên Windows thật** và **CHƯA thử nghiệm người thật Tầng 4–5**)*.

---

## 1. Bàn giao cho Vương (Trải nghiệm trực tiếp trên Windows & Bước kế tiếp)

1. **Mở trải nghiệm trực tiếp ngay trên máy Windows (không cần cài đặt, không chạm `thien-menh.save`):**
   - Sau khi `git checkout research/truyen-dao-02`, nhấp đúp mở tệp [`lab/truyen-dao/truyen-dao-standalone.html`](../../lab/truyen-dao/truyen-dao-standalone.html) (hoặc chạy [`lab/truyen-dao/mo-tren-windows.bat`](../../lab/truyen-dao/mo-tren-windows.bat)) trên Chrome/Edge.
   - Hoặc chạy `node tools/serve.js --port 4173` rồi mở `http://127.0.0.1:4173/lab/truyen-dao/index.html`.
2. **4 phép thử đề nghị Vương tự trải nghiệm để chấm chiều sâu thật:**
   - *Phép thử 1 (5 phút đầu ngoài kịch bản):* Gõ 1 vấn đề thật của chính Vương (hoặc bấm ca *men gốm* / *y tế*) vào khung **Thử Một Vấn Đề Tự Nhập Ngoài Kịch Bản** để xem bộ máy minh bạch phần chạy thật vs thừa nhận chưa biết.
   - *Phép thử 2 (Tàng Kinh Các v1 & 3 Con đường):* Mở Tab 2 tra 18 nút 6 chiều (lọc theo 18 phương diện Luyện Tâm) và Tab 3 đối chiếu độ khác biệt thật giữa *Ngoại ngữ · Lập trình/Sản phẩm · Quản trị/Kinh doanh* (đặc biệt hộp **Zero-AI \$0**).
   - *Phép thử 3 (5 Công cụ Truyền thụ):* Mở Tab 4, thử dùng *Giảng Đạo Thuật* hoặc *Biện Đạo Phản Biện Giả Định* cho một việc thật rồi bấm **Gắn đầu ra vào Cam kết Bước 3**.
   - *Phép thử 4 (Kiểm chứng 3 lỗi gốc `TD-R02-01..03`):* Thử nộp `"abcdef"` ở Bước 6 (bị chặn), nộp URL thật trong cùng phiên (`Chờ thẩm định thực tế`, chưa chứng thực ngoài đời), sửa cam kết ở Bước 3 (tạo `v2`, bảo toàn `T0` gốc của `v1`), và bật `0A` giữa phiên (đồng bộ sạch Bước 1–6).
3. **3 điểm chờ ý kiến Vương sau khi trải nghiệm:** (a) Chất Văn Đạo & độ tiện dùng của 4 không gian; (b) Chốt phạm vi Lát cắt 1 cho Bản Ứng Viên Hợp Nhất (`OQ-10`); (c) Cách vận hành cầu nối thẩm định ngoại sinh thực tế (`OQ-11`).

---

## 2. Bàn giao cho Claude (Điều phối Bản Ứng Viên Hợp Nhất)

- Đã lập bảng phân loại rõ **đủ điều kiện đề xuất vs chưa đủ điều kiện** kèm quan hệ phụ thuộc dữ liệu tại [`PRODUCT-APPLICATIONS.md`](PRODUCT-APPLICATIONS.md) §3.
- **Lõi tách DOM sẵn sàng tham khảo/tích hợp sạch:**
  - `lab/truyen-dao/engine/knowledge-graph.js` (18 nút chuẩn `KB_SCHEMA_VERSION = '2.0'` + `validateKnowledgeGraph` + ánh xạ 12 công pháp `game/cong-phap-content.js` & 18 phương diện Luyện Tâm).
  - `lab/truyen-dao/engine/pedagogy-tools.js` (5 công cụ thật thay thế 3 `tool: none` của `tu-van`, `giang-dao`, `hoi-dau` + bổ sung `chuy-luyen`, `phan-tich-loi`, `phan-bien-gia-dinh`).
  - `lab/truyen-dao/engine/domain-tracks.js` (3 con đường chuyên môn \$0/Zero-AI).
  - `lab/truyen-dao/engine/pedagogy-loop.js` (mẫu chuẩn cho 4 trạng thái thẩm định, hợp đồng `T0` bất biến phiên bản `v1/v2` và đồng bộ `0A` toàn phiên).
- **Trình tự đề xuất:** Hợp nhất `Khai Nguyên 01` (PR #71) + `Nhân Tâm` + `Luyện Tâm Lát cắt 1` + `Truyền Đạo Lát cắt 1` (4 Cửa Ngày Đầu + 0A đồng bộ + Tàng Kinh Các v1 gỡ random + 5 công cụ gắn vào 5 NPC) → chuyển Codex kiểm định Tầng 3 trước khi trình Vương.

---

## 3. Bàn giao cho Codex (Kiểm định Độc lập lên Tầng 3 & Khóa Bất Biến)

- **Mời kiểm định độc lập toàn bộ `lab/truyen-dao/`** trước khi đề xuất nâng từ **Tầng 2 cô lập** lên **Tầng 3**, đặc biệt kiểm tra lại các ca biên mới của Đợt 2:
  - `TD-R02-01`: Tách 4 trạng thái `OUTCOME_STATES`, chặn `"abcdef"` / URL hỏng (`https://....com`, `http://a.aa`) / từ lặp (`"test test test test test"`), kiểm tra `assessPracticeRelevance`, khóa tuyệt đối `realWorldVerified = false` trong cùng 1 phiên, và kiểm cửa sổ thời gian trong `applyExternalAudit()`.
  - `TD-R02-02`: Đồng bộ toàn diện Bước 1–6 sang `RECOVERY_0A_BUNDLE`, reset `aiDefenseMandatory`/`aiUsed`, bảo lưu `preservedAchievements[]` ở cả `updateResources` và nhánh `burnout` của `submitFeedback`, khung phi chẩn đoán y khoa.
  - `TD-R02-03`: Bất biến `contractHistory[]` (`v1 → v2` giữ nguyên `t0LockedAt` cũ, hủy kết luận cũ), đồng bộ `activeContract.outcomeStatus` khi đổi phản hồi Bước 4, chặn sửa ngược phản hồi trên hợp đồng đã `verified_real_world`.
  - `TD-INV-01..06`: 0 đọc `.diary`, 0 chạm Web Storage trên toàn bộ 8 tệp JS và cả bản đóng gói `truyen-dao-standalone.html`.
- **Bộ test hồi quy sẵn sàng chạy & mở rộng:** `node --test lab/truyen-dao/tests/truyen-dao.test.mjs` (13 bài, 196ms).

---

## 4. Bàn giao cho Max / Astra (Thế giới Truyền thừa, Danh sư & Mỹ thuật)

- Đọc nhanh [`TD-16-danh-su-va-the-gioi-truyen-thua.md`](TD-16-danh-su-va-the-gioi-truyen-thua.md):
  - **Bảo toàn 100% tọa độ, va chạm và tài sản hiện có trong `ui/world/layout.js` và nhánh `Thiên Uy / Kiếp Thú` (`PR #69/#72/#75`).**
  - Tổ chức không gian lấy **phát triển con người làm lõi thôn** (`hall`, `Tàng Kinh Các`, `forge`, `market`, `hermit`, `shrine`) và giữ **chiến đấu / Kiếp Thú ở ngoại vi** làm tấm gương ẩn dụ sống động.
  - Gắn 6 Danh sư với chuyên môn thật, câu hỏi sắc & cặp bất đồng rõ nét (`Đào ↔ Lâm`, `Tạ Vân ↔ An`, `Quản Các ↔ Đào`, `Vô Danh ↔ Toàn thôn`), không dùng lời tu tiên rỗng che thiếu nội dung.
  - Đề xuất phối hợp: 1 điểm chạm *Thư Phòng / Tàng Kinh Các* gọn ở lõi thôn (hoặc tích hợp hiên `hall`) + hoàn thiện tranh gốc *Thính Vũ Đình* (`Tiểu Duyên`) khi phù hợp tiến độ.

---

## 5. Bàn giao cho Gemini Luyện Tâm (Đồng bộ 16 Cảnh giới & 18 Phương diện)

- [`BANG-NANG-LUC-DAN-DAO.md`](BANG-NANG-LUC-DAN-DAO.md) đã được nâng cấp đầy đủ **16 hàng 1–1 × 9 cột** (có cột *Công cụ*, *Điều kiện nghiệm thu* & *Bằng chứng hiện có*), tuân thủ chặt: *Cổng năng lực hệ thống ràng buộc trách nhiệm Thiên Mệnh nhưng không chặn người đã có năng lực thật/nguồn ngoài (RPL); bảo lưu nguyên vẹn chuẩn Luyện Tâm và mọi mốc ngày/số nút là `[Tham số thiết kế]`*.
- Toàn bộ 18 nút Tàng Kinh Các v1 (`TD-12`) đã ánh xạ rõ sang **18 phương diện Luyện Tâm** (giữ nguyên Phương diện 10 là hậu trưởng thành không thi).
- Bảng đối chứng công bằng 3 đối thủ mạnh và tách 3 lớp bằng chứng tại [`TD-17`](TD-17-kiem-chung-gia-tri-bo-sung.md) sẵn sàng ghép chung đề cương Tầng 4–5a/5b với `Luyện Tâm`.

---

## 6. Đề xuất dòng cập nhật `SO_PHAT_TRIEN.md` (Không sửa trực tiếp `main` hay PR #66)

> `| Truyền Đạo · 傳道 (Đợt 2 — Thực Tri & Thực Hành) | Gemini | Sửa gốc 3 lỗi tái hiện độc lập TD-R02-01..03 (4 trạng thái thẩm định chống chứng thực giả, đồng bộ 0A Bước 1–6 bảo lưu thành tựu, hợp đồng T0 bất biến có phiên bản); kiến thiết Tàng Kinh Các v1 thực dùng (18 nút 6 chiều + TCO), 3 con đường chuyên môn $0/Zero-AI (Ngoại ngữ · Lập trình/Sản phẩm · Quản trị/Kinh doanh), 5 công cụ truyền thụ tương tác, bộ định tuyến ngoài kịch bản minh bạch, 4 Cửa Ngày Đầu, bản 1 tệp chạy trực tiếp Windows (truyen-dao-standalone.html), hồ sơ TD-12..TD-17 + Đại bảng 16 cảnh giới cập nhật; qua phản biện độc lập 4 góc nhìn (13/13 mục đã hiệu đính), 229/229 test & 2 lượt kiểm trình duyệt Chromium 0 lỗi | research/truyen-dao-02 | Tầng 1 (nghiên cứu) / Tầng 2 cô lập (nguyên mẫu, chờ Codex kiểm định lên Tầng 3 & Vương trải nghiệm trên Windows; chưa thử người thật Tầng 4–5) |`
