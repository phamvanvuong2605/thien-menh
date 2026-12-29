# SP-09 — HỆ THỐNG TIÊU CHUẨN NGHIỆM THU HỢP NHẤT (TẦNG 0 → TẦNG 6) VÀ ĐIỀU KIỆN BÁC BỎ

> **Thuộc bộ hồ sơ:** **ĐẠI ĐIỂN TU HÀNH THIÊN MỆNH** *(Ứng viên nghiên cứu Vòng 4 — **Tầng 1**, đã qua phản biện chéo độc lập 4 góc nhìn & hiệu đính)*
> **Hợp nhất từ:** [`../HO-SO-TIEU-CHUAN-NGHIEM-THU.md`](../HO-SO-TIEU-CHUAN-NGHIEM-THU.md) (Vòng 3 — bảo lưu nguyên vẹn), `TD-09` (PR #77 — tách Tầng 5a/5b), và `LT-29` (theo dõi dọc hậu-trợ-giúp kèm đo tác dụng phụ chuẩn hóa).
> **Nguyên tắc kỷ luật tối thượng:** **Tuyệt đối không tự nâng trạng thái.** Test mã/luồng (Tầng 3) không phải bằng chứng phát triển con người; vài ca khả dụng (Tầng 4) không chứng minh hiệu quả hay hệ số; Pilot khả thi Tầng 5a ($N = 20\text{--}40$) không đủ công suất kiểm định ITT hay công bằng phân nhóm; phản biện AI không thay thế kiểm định độc lập trên người thật.

---

## 1. Thang Trạng Thái Nghiệm Thu Hợp Nhất (Tầng 0 → Tầng 6 · Khóa Đúng Công Suất Thống Kê Tầng 5a & 5b)

| Tầng | Trạng thái chính thức | Tiêu chuẩn bắt buộc để đạt tầng | Vai trò xác nhận | Giới hạn — Điều Tầng này CHƯA chứng minh |
| :-: | :--- | :--- | :--- | :--- |
| **0** | **`Dự thảo nghiên cứu`** | Bản thảo chưa qua đủ 4 vai trò phản biện độc lập hoặc chưa hoàn chỉnh sổ chứng cứ / điều kiện bác bỏ. | **Gemini** | Chưa đủ chuẩn hoàn thành nghiên cứu. |
| **1** | **`Đã hoàn thành nghiên cứu`** | Nguồn truy xuất trong `EVIDENCE.md` (chuẩn hóa đúng 3 nhãn `[Đã đọc toàn văn]` · `[Chỉ đọc tóm tắt]` · `[Trích dẫn thứ cấp]`, có phản chứng), gắn đủ `[Tham số tạm]`, **đã qua phản biện chéo độc lập >= 4 vai trò** và có **Điều kiện bác bỏ**. | **Gemini** *(kèm biên bản phản biện tại `DECISIONS.md`)* | Chưa chạy trong sản phẩm, chưa thử trên người dùng thật, **chưa chứng minh giúp người thật mạnh lên**. |
| **2** | **`Đã có nguyên mẫu`** | Có giao diện/luồng chạy được trên nhánh cô lập hoặc sandbox mà không phá vòng lặp sản phẩm chính *(VD: `lab/truyen-dao/` PR #77 đang ở Tầng 2 cô lập)*. | **Claude** / **Max–Astra** | Chưa sạch lỗi biên/migration, chưa kiểm chứng trải nghiệm hay hiệu quả thật. |
| **3** | **`Đã kiểm thử kỹ thuật`** | Pass 100% test tự động (`npm test`, `check:build`, chuyển đổi bản lưu cũ) + đạt đủ **nhóm bất biến có mã nguồn thật tại giai đoạn triển khai** (trên bộ tổng 14 bất biến `INV-01..08` + `TD-INV-01..06` — **không ép test bất biến của module chưa xây!**) + kiểm thử biên 3 chế độ nhịp sống + bảo vệ đơn điệu `lastSeenTimestamp`. | **Codex** (kiểm định độc lập) + **Claude** | **Test mã/luồng KHÔNG PHẢI bằng chứng phát triển con người.** |
| **4** | **`Đã kiểm chứng trải nghiệm`** | Thử nghiệm khả dụng (*usability, anti-burden & Vietnamese cold-reader test*) trên `5–10` `[Tham số tạm]` người thật đa dạng hoàn cảnh (mới mất phương hướng, ca 12h/2 việc, có nền RPL): hữu ích trong `<5 phút` `[Tham số tạm]` ngày đầu, thao tác thường nhật `<30–60s/ngày` `[Tham số tạm]`, giọng điệu không gây xấu hổ/phản cảm. | **Đội sản phẩm + Quan sát người dùng thật** *(chỉ tiến hành khi được Vương duyệt tuyển người!)* | **Vài ca khả dụng KHÔNG chứng minh hiệu quả phát triển hay hệ số `×2`!** (Retention ≠ Tăng trưởng thật.) |
| **5a** | **`Pilot Khả Thi, Rơi Mẫu & Độ Tin Cậy Thước Đo ($0 — Feasibility Pilot)`** *(Hiệu đính sau phản biện thống kê!)* | Thiết kế khóa tiêu chí trước (*pre-registered*), dùng **Đa đường nền theo người tham gia (*Multiple-Baseline Design*)** hoặc **Pilot nhóm chờ** *(KHÔNG dùng ABAB vì kỹ năng nhận thức không thể đảo ngược — irreversible carryover!)*, **$N = 20\text{--}40$ `[Tham số tạm]`**, theo dõi `30–60 ngày` + `14 ngày` *fading* `[Tham số tạm]` (đủ kiểm **vòng lặp Luyện Thể & trải nghiệm 30–60 ngày**, KHÔNG ép đo Luyện Khí/Trúc Cơ 3–12 tháng!). Báo cáo đầy đủ tỷ lệ rơi mẫu, độ tin cậy thước đo, tín hiệu an toàn (*Adverse Events*) và dùng **Nhân chứng Ngoại sinh có sẵn ($0)** (không vẽ hội đồng chấm mù tốn phí). | **Nghiên cứu thực địa độc lập** (có phê duyệt của Vương) | **KHÔNG đủ công suất thống kê** (`~13–22%` ở $d=0.30\text{--}0.45$) để khẳng định hiệu quả ITT, công bằng 4 nhóm yếu thế, hay chuẩn Luyện Khí/Trúc Cơ dài hạn! |
| **5b** | **`RCT Đủ Công Suất, Đa Nhánh & Dài Hạn`** *(Khi có nguồn lực/tài trợ)* | RCT nhiều nhánh có **nhánh đối chứng chủ động (AI phổ thông / mục tiêu chuẩn)**, cỡ mẫu tính đủ công suất cho hiệu ứng gia tăng thực tế ($d \approx 0.20\text{--}0.30$ trên ITT & *observer report*) cộng dự phòng rơi mẫu 35–50%: **`n >= 175–350/nhánh` phân tích cuối (tuyển `~250–500/nhánh` `[Tham số tạm]`)**, phân tích **ITT + độ nhạy MNAR** (người kiệt sức/thất bại bỏ cuộc không ngẫu nhiên), theo dõi dọc `T+90 · T+180` (bắt buộc) & `T+365` (tùy chọn) `[Tham số tạm]` (đủ kiểm **Luyện Khí & Trúc Cơ**), có **kiểm định mù độc lập ngoài app**, *Blinded Pre-Nominated Observer Check* (BARS), kiểm định phân tầng 4 nhóm yếu thế và giám sát thang tác dụng phụ chuẩn hóa (`OLBI/CBI · ISI · Passion Scale · UCLA Loneliness`). | **Nghiên cứu thực địa độc lập** (có phê duyệt đạo đức & quản trị) | Chưa tự động thành Thiên Luật nếu chưa có quyết định của Vương. |
| **6** | **`Đã được Vương nghiệm thu`** | Quyết định phê duyệt bằng văn bản của **Vương** trên GitHub / Sổ phát triển. | **Vương** (duy nhất) | — |

---

## 2. Bộ 14 Bất Biến Kỹ Thuật & Đạo Đức Bắt Buộc Cho Kiểm Định Tầng 3 (`Codex`)

Hợp nhất 8 bất biến của **Luyện Tâm (`INV-01..08`)** và 6 bất biến của **Truyền Đạo (`TD-INV-01..06`)** *(kèm quy tắc áp dụng theo giai đoạn để Codex chỉ kiểm các bất biến đã có mã nguồn thật)*:
- **Áp dụng ngay từ GĐ 0a:**
  - **`INV-01..03`:** Không tăng trần thời gian thao tác (`<30–60s/ngày` `[Tham số tạm]`); bảo vệ giấc ngủ (không thưởng cày xuyên đêm); không dùng ngôn từ hạ nhục/gây xấu hổ.
  - **`INV-04..06`:** Bảo toàn dữ liệu qua migration (`storage.js` & `state.realm` hiện hữu); không phạt xóa lịch sử cảnh giới khi gặp biến cố (*Dưỡng thương*); giữ tính độc lập tuyệt đối của Kiếp Thú.
  - **`INV-07..08`:** Không giả lập độ chính xác số thập phân (`>= 85%`) hay tự chấm bài luận cục bộ; tách bạch tuyệt đối mô phỏng AI/minh họa thiết kế khỏi dữ liệu thực nghiệm người thật.
  - **`TD-INV-01` (có ngoại lệ mã hiện hữu):** Tuyệt đối **KHÔNG phân tích/suy diễn `state.diary`** trong mọi bộ máy Tri Nhân hay AI *(bảo lưu duy nhất ngoại lệ hiện hữu `echoFor()` trong `game/tu-hanh.js:196–202` chỉ trích đọc nguyên văn không suy diễn)*.
  - **`TD-INV-04`:** Tự ngắt 100% chế độ nghiêm khắc/chất vấn khi ở `0A` hoặc *Ấn Dưỡng Thương* + bật *Duty of Care*.
  - **`TD-INV-06`:** Không chặn công pháp hành vi lõi Ngày 1 sau RNG (`RANDOM_CHANCE`, `FIND_GAP`, `story.open.length > 1`, `nhuoc-tuc activeDay: 2`).
- **Bổ sung khi bước sang GĐ 1 (khi có mã nguồn Tri Nhân & Tàng Kinh Các Schema v1):**
  - **`TD-INV-02..03`:** Tri Nhân 3 tầng nhận thức luận (*Cấp 1 `>= 5` sự kiện / `>= 14n` `[Tham số tạm]` luôn kèm dữ liệu gốc & nút bác bỏ 1 chạm; Cấp 2 bác bỏ → trọng số `0` + khóa `30n` `[Tham số tạm]`; Cấp 3 thừa nhận thiếu dữ liệu*).
  - **`TD-INV-05`:** Mọi nút tri thức trong *Knowledge Node Schema v1* phải có nguồn truy xuất, phản chứng, bài thực hành, `stop_loss_rule`, `review_ttl_days`, và `fallback_when_failed` (với `T5`).

---

## 3. Tiêu Chuẩn Bác Bỏ & Cơ Chế Giáng Tầng Khẩn Cấp (Khớp Đúng Thời Lượng & Công Suất Từng Tầng)

1. **Điều kiện bác bỏ Lát cắt Ngày 1 (Tầng 4):** Thời gian tạo bước hành động đầu tiên có ích `> 5 phút` `[Tham số tạm]`, hoặc người chưa định hướng / người làm ca kíp bỏ ngang vì cảm thấy quá tải thủ tục; hoặc người tự học đơn độc `$0` ngoài ngành IT không nhận thấy giá trị khác biệt thực tế so với ghi chú thường + AI miễn phí.
2. **Điều kiện bác bỏ Khả Thi & Chống Hình Thức Hóa (Tầng 5a — `30–60 ngày` + `14n` fading):** Tỷ lệ rơi mẫu sau tuần 1 vượt mức bất thường không giải thích được; độ tin cậy thước đo hành vi/đầu ra thấp; xuất hiện tỷ lệ đánh dấu hình thức cao nhưng đầu ra thực tế Luyện Thể không cải thiện (*bẫy Urbach et al. 2014 NEJM*); hoặc phát hiện tín hiệu tác dụng phụ nghiêm trọng (mất ngủ/kiệt sức tăng).
3. **Điều kiện bác bỏ Hiệu Quả Phát Triển, Chuẩn Luyện Khí/Trúc Cơ & Công Bằng Phân Nhóm (Tầng 5b — `90–180–365 ngày`, RCT đủ công suất):**
   - Phân tích **ITT + độ nhạy MNAR** cho thấy nhóm Thiên Mệnh không vượt trội nhánh đối chứng chủ động (AI phổ thông) về năng lực đo được trên bài kiểm neo tại `T+180`;
   - Kiểm định mù độc lập ngoài app phát hiện **`> 20%` `[Tham số tạm]`** người đạt chuẩn Luyện Khí/Trúc Cơ không làm được việc tương ứng ngoài đời;
   - **HOẶC** phân tích phân tầng đủ cỡ mẫu phát hiện bất công hệ thống loại oan nhóm làm ca kíp / làm 2 việc / chăm sóc gia đình / ADHD có cùng mức năng lực thực tế.
4. **Điều kiện bác bỏ An Toàn Tâm Lý (`LT-29` — Tầng 5a & 5b):** Nhóm can thiệp tăng tỷ lệ kiệt sức/mất ngủ trung bình–nặng (`ISI >= 15` / OLBI) hoặc *Obsessive Passion* **`>= +5 điểm phần trăm` `[Tham số tạm]`** so với đối chứng, HOẶC có biến cố khủng hoảng tâm lý nghiêm trọng liên quan cơ chế áp lực → **kích hoạt ngay Cơ chế Giáng tầng Khẩn cấp**, rút tính năng khỏi bản phát hành về Tầng 2–3 để sửa gốc.

---

## 4. Bảng Trạng Thái Trung Thực Hiện Tại (Tính Đến Vòng 4 Sau Phản Biện)

| Nhóm công trình | Trạng thái hiện tại | Ghi chú kỷ luật |
|---|---|---|
| G-07 (PR #70) · Vòng 1 (PR #73) · Vòng 2 (PR #74) · Vòng 3 (PR #76) | **Tầng 1 — Đã hoàn thành nghiên cứu** | Bảo lưu nguyên vẹn làm mốc đối chứng. |
| Truyền Đạo Đợt 1 (PR #77 — tài liệu `TD-01..10`) | **Tầng 1 — Đã hoàn thành nghiên cứu** | Đối chiếu độc lập bởi Gemini Vòng 4. |
| Nguyên mẫu `lab/truyen-dao/` (PR #77) | **Tầng 2 cô lập** *(chờ phân định chủ sở hữu schema với PR #71 trước khi Codex kiểm Tầng 3)* | Chưa thử trên người dùng thật (Tầng 4–5). |
| **Vòng 4 — `LT-24..LT-30` & `ĐẠI ĐIỂN TU HÀNH` (`SP-01..SP-10` + `IMPLEMENTATION-BRIEF-GD0`)** | **Tầng 1 — Đã hoàn thành nghiên cứu** *(sau phản biện chéo độc lập 4 góc nhìn & hiệu đính đồng bộ)* | Không tự nâng lên Tầng 2–6; không tuyên bố đã thử người thật; chờ quyết định của Vương. |
