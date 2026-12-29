# GÓI CHUYỂN GIAO SỚM CHO PHIẾU THỰC THI #81 (`GĐ 0a` — LÁT CẮT NGÀY 1)

> **Dành cho:** **Claude** (chủ trì mã nguồn `#81`, nối tiếp PR #71 sau khi K-01/#65 qua cổng) & **Codex** (kiểm định độc lập Tầng 3).
> **Đã hiệu đính sau kiểm toán trực tiếp mã nguồn `main` (`8b89d65`):** Đã gỡ bỏ hoàn toàn phần đề xuất cũ trên `on-co` (trả `on-co` về **giữ nguyên 100%** theo đúng `IMPLEMENTATION-BRIEF-GD0.md:18` và Issue `#81`, không lấn sân `tu-van` của `GĐ 0b`), sửa chính xác dòng mã `ui/app.js:472–473` cho `shrine`, chuẩn hóa giới hạn `160` ký tự/trường của `game/tu-hanh.js:168, 252`, hợp nhất UX không nhân đôi 2 form Nếu–Thì, và bổ sung 6 ca kiểm thử tiếng Việt cụ thể cho bộ phản hồi 3 tiêu chí.

---

## 1. Cụm 3 Đơn Vị Tri Thức Được Chọn Cho `GĐ 0a` (Từ Kho Lõi `SP-02` v1.1)

| Mã KU | Điểm neo mã nguồn thật trên `main` | Nguyên lý khoa học ngắn gọn | Giới hạn bắt buộc phải giữ |
|---|---|---|---|
| **`KU-01`** | **`nhuoc-tuc`** (`game/cong-phap-content.js:27–38`) & **Khế Ước Tuần** tại `elder`/`board` | **Ý định Thực thi Nếu–Thì** (Gollwitzer & Sheeran 2006; đối chứng Wang et al. 2021 `g = 0.336`, `E-05` PR #79): nối sẵn tín hiệu bối cảnh cụ thể với 1 bước đầu nhỏ để giảm ma sát khởi động. | Giới hạn tối đa **1–2 Khế Ước Tuần**; Khoảng Lắng `6h`/qua đêm **chỉ áp cho hành vi bỏ hẳn**, KHÔNG khóa đổi cách hay dời lịch. |
| **`KU-02`** | **`shrine`** (*Đèn Tĩnh Thất* — đã mở sẵn Ngày 1 tại **`ui/app.js:472–473`**, không phải `:471` vốn là `landmark`) + nhánh **`0A`** | **Ngưỡng Hồi phục Sinh học & Tự chủ Quan hệ** (SDT; Lim & Dinges 2010): bảo vệ 3 nhịp sống (`standard / shift12 / micro`) và *Ấn Dưỡng Thương `0A`*. | Không thưởng cày xuyên đêm; khi bật `0A` tắt 100% nhắc áp lực và đóng băng suy giảm chuỗi. |
| **`KU-15`** | Giọng điệu **Văn Đạo** xuyên suốt 3 hạng mục `#81` | **Tiết độ & Nhịp Bền** *(cảm hứng văn hóa đối chiếu `KU-02`)*: diễn đạt nhịp nghỉ và dấu hẹn bằng giọng Văn Đạo bình dị, không giảng đạo. | Không dùng châm ngôn cổ thay bằng chứng khoa học; bảo lưu tách biệt mục `Kim thư` (`ui/tu-hanh.js:133`). |

*(Ghi chú chốt phạm vi `on-co` & `tu-van`: **`on-co`** dùng spacing Cepeda/Ebbinghaus `[1,3,7,14]` — **GIỮ NGUYÊN 100% không viết lại** theo đúng đơn hàng `#81`; phần truy hồi trang trắng `KU-04` thuộc **`tu-van` (*Tự Vấn Kiếm*, Roediger & Karpicke 2006)** được giữ đúng chỗ ở **`GĐ 0b`** để không phình phạm vi!)*

---

## 2. Hợp Nhất UX Không Nhân Đôi Form & Lát Cắt Khép Kín Ngày 1 (`Tri thức → Hành động thật <= 5p → Phản hồi 3 tiêu chí`)

### Quy tắc chống nhân đôi form giữa Hạng mục 1 (`nhuoc-tuc`) và Hạng mục 2 (`elder`/`board` Khế Ước Tuần)
- **KHÔNG** bắt người chơi Ngày 1 nhập 2 bộ Nếu–Thì riêng biệt ở 2 màn hình!
- Cả **Khế Ước Tuần** (`elder`/`board`) và công pháp **`nhuoc-tuc`** (`game/tu-hanh.js`) **dùng chung đúng 1 hàm kiểm tra cấu trúc thuần (`checkIfThenCue(when, then)`)** và liên kết cùng 1 bản ghi dấu hẹn (nếu đã lập Khế Ước Tuần tại `elder`/`board` thì `nhuoc-tuc` tự nhận sẵn để luyện, hoặc lập trực tiếp trong `nhuoc-tuc` sẽ đồng bộ về Khế Ước Tuần).
- Lưu ý trần chuỗi thật của `game/tu-hanh.js:168, 252`: `validTuHanh()` cho phép **tối đa `160` ký tự CHO TỪNG TRƯỜNG RIÊNG (`when <= 160`, `then <= 160`)**, không phải tổng 2 ô.

### Luồng trải nghiệm 3 bước (Thuần Văn Đạo, tổng phiên đầu `<= 5 phút`)
1. **Tầng Tri thức (2 câu Văn Đạo, đọc < 20 giây):**
   > *“Lúc tâm còn tỉnh, đặt sẵn một dấu hẹn rõ nơi, rõ lúc, rõ bước đầu. Tới lúc mỏi, không cần tự hỏi có làm hay không — chỉ theo dấu hẹn mà nhấc tay một nhịp.”*
2. **Tầng Hành động có ích thật (`<= 5 phút`):**
   - Ô `when` (*Khi thấy dấu này — gợi ý `8..80` ký tự, trần schema `160`*): VD `"Vừa đặt ly nước sáng lúc 7h"`
   - Ô `then` (*Thì nhấc tay làm ngay — gợi ý `8..80` ký tự, trần schema `160`*): VD `"Mở sách và đọc đúng 5 phút"`
   - Nhấn lưu dấu hẹn & thực hiện 1 nhịp ngắn ngay hoặc ghi nhận vào Khế Ước Tuần.
3. **Tầng Phản hồi đơn giản theo 3 tiêu chí cấu trúc minh bạch (100% cục bộ, không AI, không tự nhận đánh giá năng lực):**
   - **Tiêu chí 1 — Dấu hẹn có điểm neo cụ thể chưa (tức thì, 0 đổi schema):** Kiểm `when.trim().length >= 6` và **không chỉ chứa cụm mơ hồ** trong danh sách chặn chuẩn hóa tiếng Việt (`["khi ranh", "luc ranh", "hom nay", "khi nao ranh", "co thoi gian", "khi co hung", "luc nao tien"]`). Nếu trượt → gợi: *“Chữ ‘khi rảnh’ dễ trôi qua. Gắn vào một việc chắc chắn diễn ra trong ngày (vừa ăn tối xong, vừa mở bàn…).”*
   - **Tiêu chí 2 — Bước đầu có đủ gọn để nhấc tay ngay chưa (tức thì, 0 đổi schema):** Kiểm `then.trim().length >= 6 && <= 110` và không nhồi `>= 2` dấu phân cách mục tiêu (như `";"` hoặc `","` lặp nối >= 3 việc khác nhau; **KHÔNG phạt chữ `"và"` đơn lẻ** như *"Mở sách và đọc 5 phút"*!). Nếu trượt → gợi: *“Đầu mối chỉ cần một bước đầu dưới năm phút để phá trớn đứng yên.”*
   - **Tiêu chí 3 — Đối chiếu sau 1 ngày thực hành (rõ phương án schema cho Claude chọn 1):**
     - *Phương án 3A (Khuyến nghị — 0 đổi `cpTool`, nối sẵn vào Khế Ước Tuần của Hạng mục 2 / `cpPractice` trong `game/tu-hanh.js:150–154`):* Ngày hôm sau khi mở Khế Ước Tuần hoặc bấm nút luyện trong `nhuoc-tuc`, hiện 1 câu hỏi không phán xét: *“Dấu hẹn vừa rồi có kịp xuất hiện không?”* (`Đã nhấc tay` → ghi nhận 1 ngày luyện; `Có dấu nhưng bước đầu còn nặng` → gợi thu gọn ô `then`; `Chưa gặp dấu / kẹt nhịp` → gợi đổi điểm neo ô `when`).
     - *Phương án 3B (Nếu lưu riêng trong `nhuoc-tuc`):* Cần Claude chủ động bổ sung thêm 1 trường ngày kiểm tra vào schema `game/storage.js` + `validTuHanh()` (vì `case 'cpTool'` ở `game/tu-hanh.js:165–170` hiện ghi đè sạch `e.tool = next`).
   - **Nhãn minh bạch bắt buộc hiển thị (`HD-INV-06`):** *“Đây là phản hồi kiểm độ rõ của dấu hẹn — chưa phải đánh giá năng lực hay cảnh giới của ngươi.”*

---

## 3. Bộ 6 Ca Kiểm Thử Biên Tiếng Việt Cho `checkIfThenCue(when, then)` (Claude & Codex Dùng Chung)

| # | `when` | `then` | Kết quả kỳ vọng |
|---|---|---|---|
| 1 | `"Khi rảnh"` | `"Đọc 5 phút"` | **Trượt Tiêu chí 1** (dấu hẹn mơ hồ) · Đạt Tiêu chí 2 |
| 2 | `"   "` | `"Mở bài tập toán"` | **Trượt Tiêu chí 1** (rỗng) · Đạt Tiêu chí 2 |
| 3 | `"Vừa đóng máy tính lúc 17h30"` | `"Mở sách và đọc đúng 5 phút"` | **ĐẠT cả 2 tiêu chí** *(không báo lỗi sai chữ "và")* |
| 4 | `"Đặt ấm nước sáng"` | `"Học hết 3 chương, làm 20 bài tập, viết báo cáo, dọn phòng, tập 60 phút, ôn từ vựng"` | Đạt Tiêu chí 1 · **Trượt Tiêu chí 2** (nhồi quá nhiều việc) |
| 5 | `"Sau khi tan ca đêm lúc 6h30"` | `"Uống nước rồi chợp mắt đúng giờ ngủ neo"` | **ĐẠT cả 2 tiêu chí** *(hỗ trợ người ca xoay 12h)* |
| 6 | `"Mở bàn học"` | `"Đọc"` | Đạt Tiêu chí 1 · **Trượt Tiêu chí 2** (quá ngắn `< 6` ký tự, chưa rõ hành động) |

---

## 4. Tiêu Chí Kiểm Định Cho Codex (Cập nhật chính xác theo mã `main`)
1. **Ranh giới từ ngữ học thuật & ngoại lệ `Kim thư`:** **0 từ khóa học thuật** trong luồng dẫn nhập, tạo dấu hẹn, thực hành và phản hồi chính; bảo lưu riêng mục **`Kim thư`** sẵn có của Tàng Kinh Các (`ui/tu-hanh.js:133`, nơi đang in `c.modern` đối chứng khoa học — có thể gập gọn opt-in, không gây false-fail trên mã cũ).
2. **Kiểm tính trung thực phản hồi (`HD-INV-06`):** Không tự nhận đã đánh giá năng lực/cảnh giới thật; giữ tách bạch `game/realms.js` (`145 tu vi`) theo Phương án A Vương đã chốt.
3. **Bảo toàn 100% quy tắc lưu cũ & riêng tư:** Nạp bản lưu `main` / PR #71 không mất dữ liệu; 0 đọc/suy diễn `state.diary` (giữ duy nhất `echoFor()` đọc nguyên văn); 0 bắt buộc AI ngoài.
