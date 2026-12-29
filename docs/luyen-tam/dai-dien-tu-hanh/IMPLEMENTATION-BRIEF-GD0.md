# ĐƠN HÀNG THỰC THI DUY NHẤT — `GĐ 0a` (LÁT CẮT NGÀY 1 CỰC GỌN)

> **Dành cho:** **Claude** (triển khai mã sản phẩm, nối tiếp PR #71) & **Codex** (kiểm định Tầng 3) — **CHỈ BẮT ĐẦU SAU KHI VƯƠNG PHÊ DUYỆT.**
> **Mục tiêu:** Đưa đúng 3 hạng mục cốt lõi chạm **Tầng 4 (thử trên 5–10 người thật)** trong **1–2 tuần**, thay vì đọc hàng chục tài liệu nghiên cứu hay nhồi 8–9 khối việc cùng lúc. Toàn bộ `LT-01..LT-30` & `SP-01..SP-10` chỉ đóng vai thư viện tham khảo.

---

## 1. Phạm Vi Đúng 3 Hạng Mục Của `GĐ 0a` (KHÔNG Phình Sang `GĐ 0b`!)

### Hạng mục 1 — Gỡ Đủ 5 Chốt Chặn Công Pháp Ngày 1 Trong `game/tu-hanh.js` & `ui/tu-hanh.js`
- **Tệp chạm tới:** `game/tu-hanh.js`, `game/cong-phap-content.js`, `ui/tu-hanh.js` (và test tương ứng `tests/tu-hanh.test.js`).
- **5 chốt chặn thật cần tháo cho nhóm công pháp hành vi/học tập lõi Ngày 1:**
  1. Bỏ lọc xác suất `RANDOM_CHANCE = 0.25`, `FIND_GAP = 3` (`game/tu-hanh.js:12`) & `hash01(day+':hoc') < 0.5` (`:74`) cho công pháp lõi Ngày 1.
  2. Tháo điều kiện `t.story.open.length > 1` (`game/tu-hanh.js:111`) đang chặn 100% Ngày 1.
  3. Tháo khóa `nhuoc-tuc` (`activeDay: 2` ở `game/cong-phap-content.js:34` + `if (!found(t, 'nhuoc-tuc')) return null` ở `game/tu-hanh.js:67, 81`) đang khóa sạch công pháp khác trước Ngày 2.
  4. Kiểm soát `IN_PRACTICE_LIMIT = 2` (`:12, 55, 70`) và `foundToday(t, day)` (`:90, 111, 119, 182`) để không chặn công pháp lõi Ngày 1.
  5. Cho phép hiển thị nút Tàng Kinh Các ngay Ngày 1 (`ui/tu-hanh.js:29` hiện ẩn nút khi `cp` rỗng).
- **Lưu ý quan trọng:** **`on-co` (`game/cong-phap-content.js:98–108`) ĐÃ CÓ `tool: { type: 'spacing' }` + `spacingDue()` + nhắc HUD — GIỮ NGUYÊN, KHÔNG viết lại!** (3 cuộn `tool: none` thật là `tu-van`, `giang-dao`, `hoi-dau` — đẩy nâng cấp `tu-van` kèm migration `e.tool` > 160 ký tự sang **GĐ 0b**!)

### Hạng mục 2 — Cửa Vào 1 Chạm `<= 30s` + Khế Ước Tuần (`elder` / `board`)
- **Tệp chạm tới:** `game/dong-ngay.js` (từ PR #71) / `game/storage.js`, `ui/world/panels.js` (tại `elder` @ `11.5, 8.7` và `board` @ `9.4, 9.7` — lưu ý `hall` chỉ là prop!).
- **Luồng 1 chạm thuần ngôn ngữ tu tiên (tổng phiên đầu `<= 5 phút`, 0 thuật ngữ tâm lý học!):**
  - **Nhánh 1 — Đang mệt / kiệt sức (`0A`):** Bật ngay **Ấn Dưỡng Thương** (cắt việc thừa, bảo vệ ngủ, tắt 100% nhắc áp lực).
  - **Nhánh 2 — Chưa rõ bắt đầu từ đâu (`0B`):** Chọn **1 Đề Mồi Ràng Buộc Hẹp `5 phút`** (KHÔNG ép khai mục tiêu cả đời!).
  - **Nhánh 3 — Đã có việc lõi:** Mở **1–2 Khế Ước Tuần** gồm 1 câu *Nếu–Thì* + **Khoảng Lắng `6h` hoặc qua đêm** (chỉ áp cho hành vi *bỏ hẳn*, KHÔNG khóa *đổi cách/dời lịch*!).
- **Không làm trong `GĐ 0a`:** Chưa nhồi Bảng Kiểm Nguồn Lực 4 Câu, chưa làm luồng RPL, chưa đổi `e.tool` 160 ký tự (đẩy tất cả sang `GĐ 0b` sau vòng thử Tầng 4 đầu tiên!).

### Hạng mục 3 — Đèn Tĩnh Thất 3 Chế Độ Nhịp Sống Tại `shrine`
- **Tệp chạm tới:** `game/storage.js` (chỉ thêm trường tùy chọn `rhythmMode`: `'standard' | 'shift12' | 'micro'`), `ui/world/panels.js` (panel `shrine`).
- **Sự thật mã nguồn:** `ui/app.js:471, 473` đã truyền cứng `unlocked = true` nên **`shrine` ĐÃ MỞ TĨNH TU NGAY NGÀY 1!** KHÔNG xóa nhánh fallback `unlocked === false` ở `ui/world/panels.js:30` nếu chưa cập nhật tương ứng `tests/world.test.js:62, 112`.
- **3 chế độ nhịp sống:**
  1. `standard` (Hành chính): khối `25–60p`, bảo vệ khung ngủ đêm.
  2. `shift12` (Ca kíp xoay vòng 12h): hỗ trợ **2 lịch ngủ neo (khối ca ngày / khối ca đêm)**, tính đều theo **tuần/chu kỳ ca** (không phạt đứt chuỗi ngày trực đêm!).
  3. `micro` (Bận / 2 việc / chăm con): khối vi mô `15–20p`, ngưỡng hồi phục theo `% đêm kiểm soát được`.
- **Không thưởng điểm cho hành vi thức trắng tự hủy giấc ngủ** (`INV-02`).

---

## 2. Quy Tắc Schema, Migration & Tương Thích Bắt Buộc

1. **Chủ sở hữu schema duy nhất:** **Claude** trên `game/storage.js` (nối tiếp PR #71). `lab/truyen-dao/` (PR #77) giữ vai trò sandbox tham khảo/đối chứng, **KHÔNG tạo 2 schema song song**.
2. **Xử lý `game/realms.js` (`Luyện Khí 145 tu vi` đang sống trên `main`):**
   - Trong `GĐ 0a–0b` (Phương án A khuyến nghị chờ Vương duyệt): **GIỮ NGUYÊN 100% `state.realm`, `calmJade`, `realmTrace`, `realmStats` và thoại NPC hiện hữu** để 0% rủi ro vỡ bản lưu cũ; lớp Khế Ước Tuần / Đèn Tĩnh Thất 3 chế độ lưu song song an toàn qua migration cộng thêm (*additive migration*).
3. **Bảo toàn bản đồ & kỳ ngộ:**
   - KHÔNG đổi tọa độ `ui/world/layout.js`, KHÔNG sửa `terrain.js`/`water.js`/`lamps.js`, KHÔNG chạm tuyến Thiên Uy (PR #72, #75) của Max & Astra, giữ nguyên `forge` (Thể Đạo) và kỳ ngộ `stream` của Tạ Vân (`game/encounter-data.js:67–79`).

---

## 3. Bộ Kiểm Định Tầng 3 Chính Xác Cho `Codex` (Chỉ Kiểm Bất Biến Có Mã Thật Ở `GĐ 0a`!)

| Mã bất biến | Tiêu chuẩn kiểm định tự động cho `GĐ 0a` |
|---|---|
| **`INV-01`** | Thao tác thường nhật sau thiết lập `< 30–60s/ngày`; phiên đầu `<= 5 phút`. |
| **`INV-02`** | Đèn Tĩnh Thất từ chối thưởng hành vi cày xuyên đêm/phá khung ngủ; hỗ trợ đủ 3 chế độ `standard / shift12 / micro`. |
| **`INV-03`** | Không ngôn từ hạ nhục/xấu hổ; không từ khóa học thuật lộ ra UI người chơi. |
| **`INV-04`** | Nạp bản lưu cũ (`main` & PR #71) pass 100% migration không mất `state.realm`, `calmJade`, `diary`, `tuHanh`. |
| **`INV-05`** | Kích hoạt *Ấn Dưỡng Thương* (`0A`) không phạt, không xóa lịch sử đã tích lũy. |
| **`INV-06`** | Giữ 100% tính độc lập của Kiếp Thú. |
| **`INV-07 / 08`** | Không giả lập `%` chính xác hay tự chấm luận cục bộ; không nhầm test mã (Tầng 3) là bằng chứng người thật. |
| **`TD-INV-01`** | KHÔNG phân tích/suy diễn `state.diary` (`ui/journey.js:120`) — **bảo lưu duy nhất ngoại lệ hiện hữu `echoFor()` (`game/tu-hanh.js:196–202`) đọc nguyên văn không suy diễn**. |
| **`TD-INV-04`** | Tự ngắt 100% nhắc áp lực khi bật `0A` / *Ấn Dưỡng Thương* + hiển thị thẻ *Duty of Care*. |
| **`TD-INV-06`** | Ngày 1 (chương 1, `activeDay = 1`) mở được ngay công pháp lõi không bị 5 chốt chặn `game/tu-hanh.js` chặn. |
| **Bảo vệ cục bộ** | Có `lastSeenTimestamp` đơn điệu cục bộ; pass `npm test`, `npm run check:build` và `tests/world.test.js`. |

*(Lưu ý: `TD-INV-02`, `TD-INV-03` [Tri Nhân 3 tầng] và `TD-INV-05` [Knowledge Node Schema v1] CHƯA kiểm ở `GĐ 0a` vì mã nguồn thuộc **GĐ 1**!)*

---

## 4. Điều Kiện Dừng / Đạt Để Chuyển Sang `GĐ 0b`
- **Đạt Tầng 3 (Codex xác nhận)** → xin phép Vương thử **Tầng 4 trên 5–10 người thật** (gồm người mới chưa định hướng & người làm ca/2 việc).
- **Điều kiện dừng/sửa ngay:** Nếu phiên đầu mất `> 5 phút` mới tạo được hành động có ích, hoặc người ca kíp/chưa định hướng bỏ ngang vì quá nhiều lựa chọn → cắt giản UI trước khi làm bất kỳ hạng mục `GĐ 0b` nào!
