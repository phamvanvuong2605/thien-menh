# SP-10 — LỘ TRÌNH HIỆN THỰC HÓA TÍCH HỢP TRÊN THIÊN MỆNH & GÓI BÀN GIAO ĐA VAI TRÒ

> **Thuộc bộ hồ sơ:** **ĐẠI ĐIỂN TU HÀNH THIÊN MỆNH** *(Ứng viên nghiên cứu Vòng 4 — **Tầng 1**, đã qua phản biện chéo độc lập 4 góc nhìn & kiểm toán mã nguồn)*
> **Nguyên tắc triển khai (Chống *Scope Creep* sau phản biện #4):** Chẻ đôi GĐ 0 thành **`GĐ 0a` (Cực gọn — 3 việc cốt lõi, chạm Tầng 4 trong 1–2 tuần!)** và **`GĐ 0b` (chỉ làm sau vòng thử Tầng 4 đầu tiên của 0a)**. **Đơn hàng kỹ thuật duy nhất `<= 150 dòng` cho Claude & Codex:** [`IMPLEMENTATION-BRIEF-GD0.md`](IMPLEMENTATION-BRIEF-GD0.md). **Mọi hạng mục sản phẩm đều chờ phê duyệt của Vương; không coi như các đội đã tiếp nhận.**

---

## 1. Lộ Trình 6 Chặng Hiện Thực Hóa Tích Hợp (`GĐ 0a → GĐ 0b → GĐ 1 → GĐ 4`)

| Chặng | Mục tiêu & Giá trị thật cho người chơi | Phạm vi kỹ thuật cốt lõi (Chế độ A `$0` ngoại tuyến — Khớp 100% mã nguồn JS!) | Cổng Ready & Tầng Nghiệm thu cần đạt |
|---|---|---|---|
| **`GĐ 0a` · Lát Cắt Ngày 1 Cực Gọn (Ưu tiên #1 — 1–2 tuần chạm Tầng 4!)** | Người mới trong **`<= 5 phút` đầu** có ngay 1 bước hành động thật hữu ích — **0 RNG, 0 khảo sát dài, 0 phá save cũ**. | 1. Kế thừa nền `Khai Nguyên 01` (PR #71) + giữ nguyên `state.realm` (`game/realms.js`) không phá save cũ *(chờ Vương chốt Phương án A/B)*; gỡ đủ **5 chốt chặn Ngày 1** trong `game/tu-hanh.js` (`RANDOM_CHANCE`, `FIND_GAP`, `story.open.length > 1`, `nhuoc-tuc activeDay: 2`, `IN_PRACTICE_LIMIT`, `ui/tu-hanh.js:29`) — giữ nguyên `on-co` đã có `tool: spacing`.<br/>2. **1 cửa vào 1 chạm `<= 30s`:** *Đang kiệt sức → Ấn Dưỡng Thương / Chưa rõ việc → 1 Đề Mồi Ràng Buộc Hẹp `5p` / Đã có việc → Khế Ước Tuần `Nếu–Thì` + Khoảng Lắng `6h/qua đêm`* tại `elder`/`board`.<br/>3. **Đèn Tĩnh Thất 3 chế độ nhịp sống** (hành chính / 2 lịch neo ca 12h / khối vi mô `15–20p`) tại `shrine` *(đã mở sẵn Ngày 1 ở `ui/app.js:471` — giữ pass `tests/world.test.js:62`!)*. | **Tầng 3 (Codex kiểm ĐÚNG nhóm bất biến có mã thật của GĐ 0a: `INV-01..08`, `TD-INV-01/04/06`)** → **Tầng 4 trên `5–10` người thật** (có phê duyệt Vương). |
| **`GĐ 0b` · Mở Rộng Sau Vòng Thử Tầng 4 Đầu Tiên** | Bổ sung công cụ tương tác đầu tiên, kiểm toán nguồn lực và đường RPL có chuẩn mà không làm nghẽn GĐ 0a. | 1. Nâng cấp công cụ `tool: none` đầu tiên (**`tu-van`** trong `game/cong-phap-content.js:117`) thành vòng tương tác thật + **migration schema `e.tool`** (vượt giới hạn 160 ký tự ở `game/tu-hanh.js:168, 252`).<br/>2. **Bảng Kiểm Nguồn Lực 4 Câu** (gọi ở Tuần 1, không nhồi phiên 1!).<br/>3. Nhánh **RPL Định vị Tạm Ngày 1** (kèm phiếu tóm tắt NDA 3 dòng). | **Tầng 3** (pass migration `storage.js` + `validTuHanh()`) → **Tầng 4** bổ sung. |
| **GĐ 1 · Mở Khóa Dẫn Đạo `Luyện Thể` Chính Thức** | Giữ nhịp bền `>= 4 tuần` (`>= 80%` đêm kiểm soát được), hồi nhịp không xấu hổ, khóa bất biến `T0` *(trần `<= 2` công cụ mở/tuần)*. | 1. Nạp **~25 nút lõi `T1/T2/T5`** (*Knowledge Node Schema v1*) cho Phàm Nhân & Luyện Thể.<br/>2. **Gương Quay Lại `Q5`** + **Tri Nhân 3 tầng** *(cấm suy diễn `state.diary`, bảo lưu `echoFor()` đọc nguyên văn; Cấp 1–2 luôn kèm dữ liệu gốc + nút bác bỏ 1 chạm)*.<br/>3. Rút nhắc ngắn `5–7 ngày` & khóa bất biến `T0`. | **Đạt Gate GĐ 1 (`SP-07`):** Tầng 3 (thêm `TD-INV-02/03/05`) → Tầng 4 (`>= 10` người) → **Tầng 5a** (`$0`, $N=20\text{--}40$, Multiple-Baseline / Waitlist Feasibility Pilot `30–60n` + `14n` fading). |
| **GĐ 2 · Mở Khóa Pilot `Luyện Khí` (Ngưỡng Cửa Tu Hành)** | Đi trọn `T0→T_mid→T1` ngoại sinh (Thước Đo Kép), vượt Chuyển giao & Kỳ Tĩnh Mạch `14n`, dùng AI không lệ thuộc *(trần `<= 3` công cụ/tuần)*. | 1. Mở rộng lên **30–40 nút lõi** + **Chỉ mục & Rubric T3 (`$0`)** cho 6 miền `SP-05` + **Thang Phản Hồi 4 Bậc `$0`** (`SP-06` §3).<br/>2. Hoàn thiện nâng cấp **3 công cụ `tool: none` thật (`tu-van · giang-dao · hoi-dau`)** cạnh `on-co` sẵn có.<br/>3. **Gương Soi Danh Dự 4 Cổng** + **Tự Bảo Vệ `3p` đa phương thức** (gõ/ghi âm cục bộ/3 câu xoáy) + **RPL 4 chốt khóa (`LT-26` §3)** + quyết định chuyển đổi `game/realms.js`. | **Đạt Gate GĐ 2:** Pilot cần Tầng 3–4; Chính thức cần vượt **Tầng 5a** (hướng **Tầng 5b**). *(Sổ Dấu Ấn Đời Thực *"Tự chứng ngoài cõi"* luôn mở!)* |
| **GĐ 3 · Phá Bình Cảnh (`Luyện Khí Hậu kỳ → Viên mãn`) & Phối Hợp Thiên Uy** | Thoát *Routine Expert*, đi qua *Kỳ Đổi Cốt* an toàn và nối tiến bộ thật với tầm đứng chân trước Kiếp Thú. | 1. Kích hoạt đầy đủ **Tạ Vân** *(kèm đường dự phòng Linh Thụ/An hoặc kỳ ngộ tái ngộ để sửa lỗi 3/4 nhánh missable ở `encounter-data.js:67–79`!)* + **Kỳ Đổi Cốt** (`4–6 tuần` & `>= 12–18 buổi`) + cặp **`Đào ↔ Lâm`**, **`Tạ Vân ↔ An`**.<br/>2. *Vietnamese cold-reader test* trước khi bật **Thiên Cơ Trực Ngôn Opt-in** (cấm 100% ở `0A`).<br/>3. Kết nối tiến bộ thật với vùng đứng chân trước Kiếp Thú bất biến (PR #75). | **Đạt Gate GĐ 3:** Vượt Tầng 5a Luyện Khí + *cold-reader test* đạt chuẩn `INV-03`. |
| **GĐ 4 · `Trúc Cơ`, Lưu Trữ Trường Tồn 3–5 Năm & Tầng 5b** | Đồng hành đa chu kỳ `3–12 tháng`, bảo vệ giá trị Trúc Cơ bằng Lớp 2 năm trạng thái và tôn trọng *Quyền Tốt Nghiệp*. | 1. **Giáp Cốt Lục 2 Lớp (5 trạng thái gồm `Chưa đối chiếu gần đây` + 3 chốt nạp chứng cứ ngoài app)**, xuất/nhập định dạng mở 3–5 năm.<br/>2. Tùy chọn **Cốt Đài Dự Báo** & **Biện Đạo Các**.<br/>3. Khi có nguồn lực: triển khai **Tầng 5b** (RCT đủ công suất `n >= 175–350/nhánh` phân tích cuối, ITT + MNAR, chấm mù + *Blinded Pre-Nominated Observer* + thang tác dụng phụ `OLBI/ISI/Passion`).<br/>4. Khi mở rộng bản đồ làng: tách khu mua sắm/chiến khí của `market`, `forge`, `shrine` sang vành ngoài chuyên biệt. | **Đạt Gate GĐ 4:** Bằng chứng Luyện Khí vững + hạ tầng lưu trữ bền vững (`OQ-04`). *(Kim Đan+ không cấp ấn tự động bằng app.)* |

---

## 2. Gói Bàn Giao Cụ Thể Cho Từng Đội *(Chờ Vương Duyệt — Chưa Coi Như Đã Tiếp Nhận)*

### Gói 1 — Cho **Claude** (Chủ Sở Hữu Duy Nhất Schema `game/storage.js` · Nối Tiếp PR #71 `Khai Nguyên 01`)
- **Đọc trước đúng 1 trang:** [`IMPLEMENTATION-BRIEF-GD0.md`](IMPLEMENTATION-BRIEF-GD0.md) (`<= 150 dòng`) — KHÔNG cần đọc hết 30 `LT` + 10 `SP` để triển khai `GĐ 0a`!
- **Phạm vi ưu tiên `GĐ 0a` (3 việc cốt lõi):**
  1. Gỡ đủ **5 chốt chặn Ngày 1** trong `game/tu-hanh.js` & `ui/tu-hanh.js:29` cho công pháp hành vi/học tập lõi (giữ `on-co` đã có `tool: spacing`).
  2. Màn phân nhánh 1 chạm `<= 30s` (`0A → Ấn Dưỡng Thương` / `0B → Đề mồi 5p` / `Đã có việc → Khế Ước Tuần Nếu–Thì + Khoảng Lắng 6h/qua đêm`) tại `elder`/`board`.
  3. Đèn Tĩnh Thất 3 chế độ nhịp sống tại `shrine` *(đã mở sẵn Ngày 1 ở `ui/app.js:471` — giữ nguyên nhánh legacy/test ở `tests/world.test.js:62` hoặc cập nhật test đồng bộ)* + bảo toàn `state.realm` cũ.

### Gói 2 — Cho **Codex** (Kiểm Định Độc Lập Tầng 3)
- **Phạm vi ưu tiên (tránh kiểm trùng 2 codebase!):**
  1. Giữ `lab/truyen-dao/` (PR #77) làm **sandbox tham khảo/đối chứng** (chỉ kiểm khi có quyết định hợp nhất vào `PR #71` — tránh làm lại 2 lần!).
  2. Chuẩn hóa bộ kiểm định Tầng 3 cho **`GĐ 0a` đúng theo các bất biến có mã thật** (`INV-01..08`, `TD-INV-01` có ngoại lệ `echoFor()` đọc nguyên văn, `TD-INV-04`, `TD-INV-06`, migration `storage.js` + `state.realm`, 3 chế độ nhịp sống, `lastSeenTimestamp`). Chỉ bổ sung test `TD-INV-02/03/05` khi có mã GĐ 1!

### Gói 3 — Cho **Max & Astra** (Thiên Uy & Mỹ Thuật Thế Giới · PR #72, PR #75)
- **Phạm vi phối hợp (KHÔNG bị can thiệp layout hiện hành):**
  1. Giữ nguyên 100% tính độc lập của Kiếp Thú trong PR #75 (*Sơn Hà Hạo Kiếp V2*).
  2. Khi nối tiến trình thật ở GĐ 3: liên kết tiến bộ `Luyện Thể → Luyện Khí → Trúc Cơ` vào tầm đứng chân thực trước uy áp Kiếp Thú.
  3. Khi mở rộng mỹ thuật làng giai đoạn sau: nhấn chiều sâu cặp đối lập `Đào ↔ Lâm` và `Tạ Vân ↔ An`, bố trí khu ngoại vi cho chức năng mua bán/chiến khí của `market`/`forge`/`shrine`.

### Gói 4 — Cho **Gemini** (Nghiên Cứu & Nội Dung Lõi Tiếp Theo · Khi Vương Duyệt)
- **Phạm vi tiếp theo:**
  1. Đồng biên soạn cùng luồng Truyền Đạo Đợt 2 (`TD-12..TD-15`): bộ **25 nút lõi GĐ 1 + 15 nút GĐ 2** theo *Knowledge Node Schema v1* và **Chỉ mục + Mẫu chuẩn & Rubric T3 (`$0`, Zero-Piracy)** cho đủ 6 miền `SP-05`.
  2. Soạn bộ kịch bản *Vietnamese Cold-Reader Test* (kể cả kiểm thử nhãn Trạng thái #5 `Chưa đối chiếu gần đây` & *Thiên Cơ Trực Ngôn*) và đề cương khóa trước (*pre-registration*) cho Tầng 4 & Tầng 5a Feasibility Pilot.
