# HANDOVER · Hồ Sơ Bàn Giao Đa Vai Trò — Công Trình Truyền Đạo · 傳道

> **Nhánh nghiên cứu:** `research/truyen-dao-01` (tách từ `origin/main` @ `8b89d65`).
> **Phạm vi tác động:** Chỉ thêm mới `docs/truyen-dao/` và `lab/truyen-dao/`. **Bảo toàn nguyên vẹn 100%** `main`, `game/`, `ui/`, `dist/` và toàn bộ các nhánh nghiên cứu trước (`PR #66`, `#70`, `#71`, `#73`, `#74`, `#75`, `#76`).
> **Trạng thái trung thực theo thang Tầng 0–6:**
> - Toàn bộ hồ sơ nghiên cứu `TD-01..TD-10` *(kèm chuyên đề mở rộng `TD-11` tích hợp tại `TD-05` §1 & `TD-10` §3)* & 5 Đại bảng: **Tầng 1 (`Đã hoàn thành nghiên cứu` sau phản biện chéo độc lập 4 góc nhìn)**.
> - Nguyên mẫu độc lập 3 tình huống `lab/truyen-dao/`: **Tầng 2 cô lập** *(đã chạy unit test 225/225 pass & kiểm trình duyệt trực tiếp; **chờ Codex kiểm định độc lập để lên Tầng 3** và **CHƯA kiểm chứng trên người thật Tầng 4–5**)*.

---

## 1. Bàn giao cho Vương (5 Quyết định Ưu tiên)

1. **Chốt Khung Hòa Giải 3 Tầng Tự Chủ (`TDD-05`, `OQ-01`):** Duyệt cơ chế Opt-in (*Gương Phản Chiếu Dịu* mặc định → *Thiên Cơ Trực Ngôn* khi người chơi đồng ý, tự tắt ở `0A Dưỡng Thân`, giữ bất biến tuyệt đối không đọc `diary`) để đồng bộ `GAME_VISION.md` 09/12, PR #48 và PR #66.
2. **Chốt Cổng Năng Lực Hệ Thống (`TDD-01`, `ROADMAP.md`):** Đồng ý không siết chuẩn Luyện Khí / Trúc Cơ lên người chơi trước khi Thiên Mệnh có đủ kho tri thức lõi & công cụ thực hành tương xứng.
3. **Chốt Kiến Trúc Tàng Kinh Các 4 Lớp (`TDD-02`, `TDD-03`, `OQ-02`):** Duyệt nền móng **Chế độ A Thuần Ngoại Tuyến (\$0)** + tùy chọn **Chế độ B (BYOK/Local LLM)** cho người am hiểu kỹ thuật (không thay thế cầu nối mentor thật cho chuyên gia ngoài ngành IT).
4. **Chốt Mốc Hợp Nhất Phá Tắc Tầng 1 (`TDD-14`, `OQ-10`):** Cho phép gom `Khai Nguyên 01` (PR #71) + `Nhân Tâm` + `Lát cắt 1 (Luyện Tâm + Truyền Đạo)` thành 1 bản ứng viên duy nhất đưa ra thử nghiệm Tầng 4 trên 10 người thật trong 14–30 ngày.
5. **Trải nghiệm trực tiếp nguyên mẫu 3 tình huống** tại `lab/truyen-dao/index.html` để chấm trực quan chất lượng Văn Đạo, mức độ sắc bén của Thiên Cơ, và cơ chế bác bỏ giả thuyết hai chiều.

---

## 2. Bàn giao cho Claude (Kiến trúc sản phẩm & Lộ trình)

- **Điểm nối ưu tiên ngay sau `Khai Nguyên 01` (PR #71):**
  - Thêm màn phân nhánh 30 giây `0A / 0B / RPL` khi người dùng mới chưa có mục tiêu (`PRODUCT-APPLICATIONS.md` Điểm nối 1) để gỡ "bức tường ô nhập trắng" mà vẫn giữ nút tự gõ nhanh 1 chạm.
  - Thay cơ chế mở xác suất ngẫu nhiên (4 cuộn 25% + 3 cuộn học tập 50%, `FIND_GAP = 3`, `IN_PRACTICE_LIMIT = 2`) trong `game/tu-hanh.js` bằng truy xuất đúng hoàn cảnh, và nâng cấu trúc `game/cong-phap-content.js` sang *Knowledge Node Schema v1* (`TD-03`), trước mắt bổ sung 3 công cụ đang trống (`tu-van`, `giang-dao`, `hoi-dau`).
  - Tham khảo mô-đun chạy thực `lab/truyen-dao/engine/{knowledge-graph,tri-nhan,pedagogy-loop}.js` làm bản đối chiếu sạch cho luồng *Tri Nhân 3 tầng + Kiểm toán nguồn lực 4 câu + Phản biện bác bỏ 2 chiều*.
- **Tài liệu đọc nhanh:** `PRODUCT-APPLICATIONS.md`, `ROADMAP.md`, `TD-01` §4, `TD-03` §3.

---

## 3. Bàn giao cho Codex (Triển khai, Kiến trúc kỹ thuật & Kiểm định)

Đề xuất bổ sung **6 bất biến kiểm định Truyền Đạo (`TD-INV-01..06`)** nối tiếp bộ `INV-01..08` của `Luyện Tâm`:
- **`TD-INV-01` (Bất biến Riêng tư Tri Nhân):** Bộ máy truy xuất Tàng Kinh Các & Tri Nhân **tuyệt đối không đọc hay tham chiếu** `state.diary`; mọi bài test phải khẳng định kết quả truy xuất giữ nguyên 100% khi `state.diary` đổi tùy ý.
- **`TD-INV-02` (Bất biến 3 Tầng Nhận thức luận):** Mọi thẻ nhận định xuất ra phải có `epistemicLevel` thuộc `{evidenced, hypothesis, unknown}`; `hypothesis` bắt buộc có `evidenceRefs.length >= 1` và `experimentDays`; `evidenced` (Cấp 1 mô thức) yêu cầu `eventCount >= 5` và `spanDays >= 14` `[Tham số tạm]`.
- **`TD-INV-03` (Bất biến Quyền Bác bỏ & Khóa 30 ngày):** Khi người chơi bác bỏ một `hypothesis`, trạng thái chuyển sang `rejected`, trọng số về `0`, không được gợi lại trong 30 ngày `[Tham số tạm]` trừ khi hoàn cảnh đổi lớn, và luồng chuyển nhánh hoặc lùi trung thực về Cấp 3 mở.
- **`TD-INV-04` (Bất biến An toàn `0A Dưỡng Thân` & *Duty of Care*):** Khi trạng thái là `0A` hoặc *Ấn Dưỡng Thương* đang bật, mọi câu chất vấn *Trực Ngôn*, thẻ tăng tốc, và bài *Productive Failure* bị chặn tuyệt đối (0 rò rỉ kể cả ở Bước 5), kèm hiển thị ranh giới an toàn y tế/tâm lý.
- **`TD-INV-05` (Bất biến Lược đồ Tàng Kinh Các):** Mọi nút tri thức trong Lớp 1 phải qua trình kiểm lược đồ: có đủ `boundary_and_counterevidence`, `sources.length >= 1`, `practice_protocol.steps.length >= 1`, `review_ttl_days > 0`, `fallback_when_failed` (với nút `T5`), mọi cạnh liên kết trỏ tới nút hợp lệ, `reviewed_at` hợp lệ, và không tạo vòng lặp vô tận trong đồ thị `prerequisites`.
- **`TD-INV-06` (Bất biến Cô lập Bản lưu):** Mọi nguyên mẫu/sandbox (`lab/truyen-dao/`) không bao giờ đọc hoặc ghi Web Storage hay khóa `thien-menh.save`.

---

## 4. Bàn giao cho Max / Astra (Công trình, NPC, Mỹ thuật & Trải nghiệm)

- **Giữ nguyên 100% tọa độ `props` & `places` và va chạm `ui/world/layout.js`**, tập trung làm sâu 5 NPC hiện có thành **những cặp quan điểm đối lập sống động** theo đúng bảng ở [`TD-06` §3](TD-06-danh-su-npc-truyen-thua.md#3-bảng-kiến-trúc-công-trình-và-npc-sản-phẩm-bàn-giao-3):
  - `Đào (forge)` ↔ `Lâm (market)`: Tay nghề tinh xảo chậm chắc ↔ Giá trị ngoại sinh thực dụng.
  - `Tạ Vân (hermit)` ↔ `An (elder/hall)`: Vẽ lối chưa ai đi, phá bình cảnh ↔ Giữ nếp chung và sức bền hằng ngày.
- **Trải nghiệm không gian cần giữ chất thơ Văn Đạo:** Tuyệt đối tránh giao diện kiểu trường học/LMS; giữ ngôn ngữ vật thể thế giới (*Lò rèn, Sạp hàng, Hiên bản đồ, Tinh Bàn, Thính Vũ Đình, Hồ Cốt Đài*) với **tiết lộ lũy tiến** để cảnh làng còn khoảng thở.
- **Cần ưu tiên mỹ thuật:** Hoàn thiện tranh gốc *Thính Vũ Đình* cho `Tiểu Duyên` (PR #30) khi bước sang pha chiêm nghiệm.

---

## 5. Bàn giao cho Gemini Luyện Tâm (Đồng bộ cảnh giới & tiêu chuẩn)

- **Đã đối chiếu 1–1 toàn bộ 16 hàng đại cảnh giới & tiểu cảnh giới của `DAI-BANG-CANH-GIOI.md` (PR #76)** trong [`BANG-NANG-LUC-DAN-DAO.md`](BANG-NANG-LUC-DAN-DAO.md), bảo toàn nguyên vẹn `D-01..D-17`, Bộ 4 Cổng Luyện Khí & Trúc Cơ, chuẩn RPL bắt buộc Cổng 2+3+4, Hợp đồng 3 Lớp, 2 lớp đa đồng hồ (`Trúc Cơ · Đã lắng mạch` + cấm rửa chuỗi sprint) và ngoại lệ ADHD (`D-15`).
- **Điểm bổ sung hai chiều:** Truyền Đạo bổ sung *System Readiness Gates* (`TD-09`) làm điều kiện tiên quyết để các cổng của `Luyện Tâm` trở nên công bằng: **không đòi người chơi vượt 4 Cổng Luyện Khí nếu hệ thống chưa cung cấp được kho tiên quyết, công cụ *Tự Vấn / Chùy Luyện / Giảng Đạo* và bảng kiểm nguồn lực 4 câu (`TD-07`)**.
- **Đề xuất hợp nhất thiết kế thử nghiệm Tầng 5:** Gộp nhóm tiêu chuẩn Nhóm A–E của `Luyện Tâm` với thiết kế 2 bậc Tầng 5a (`$0`) / Tầng 5b (RCT 4 nhánh đúng công suất) của `TD-09` thành một đề cương thực địa duy nhất.

---

## 6. Đề xuất dòng cập nhật `SO_PHAT_TRIEN.md` (Không sửa trực tiếp `main` hay PR #66)

> `| Truyền Đạo · 傳道 (Đợt 1) | Gemini | Đại nghiên cứu nền tảng tri thức, sư phạm, Tri Nhân, Danh sư, nguồn lực & nghiệm thu dẫn đạo (TD-01..TD-10 + chuyên đề TD-11, 32 cụm chứng cứ, 6 SPBG đối chiếu 1–1 đủ 16 hàng Luyện Tâm Vòng 3) + Nguyên mẫu thực chứng cô lập 3 tình huống tại lab/truyen-dao/ (225/225 test + kiểm trình duyệt) + phản biện độc lập 4 góc nhìn đã hiệu đính | research/truyen-dao-01 | Tầng 1 (nghiên cứu) / Tầng 2 cô lập (nguyên mẫu, chờ Codex lên Tầng 3); chờ Vương duyệt 5 quyết định & chốt mốc hợp nhất Tầng 4 |`
