# Hồ Sơ Tiêu Chuẩn Nghiệm Thu (Deliverable E)

> **Trạng thái tài liệu:** Vòng 3 — Đã qua 1 vòng phản biện chéo độc lập 4 góc nhìn & hiệu đính đồng bộ (**Tầng 1 — Đã hoàn thành nghiên cứu**, chờ Vương duyệt)
> **Nguyên tắc kỷ luật tối thượng:** **Tuyệt đối không tự nâng trạng thái** của bất kỳ phương pháp, tiêu chuẩn cảnh giới hay tính năng nào. Bất kỳ dự thảo nào chưa qua phản biện chéo & chưa có Điều kiện bác bỏ đều chỉ ở **Tầng 0 (`Dự thảo nghiên cứu`)**; mọi công trình của Gemini sau phản biện chéo đều **dừng tuyệt đối ở Tầng 1 (`Đã hoàn thành nghiên cứu`)** cho tới khi các đội kiểm định độc lập và Vương phê duyệt.

---

## 1. Thang Trạng Thái Nghiệm Thu Bắt Buộc (Tầng 0 → Tầng 6)

Mọi phương pháp tu luyện, tiêu chuẩn cảnh giới và tính năng chuyển hóa đưa vào Thiên Mệnh phải đi tuần tự qua các tầng tách bạch dưới đây (không được nhảy cóc):

| Tầng | Trạng thái chính thức | Định nghĩa & Bằng chứng bắt buộc để đạt tầng | Người/Đội xác nhận | Những gì Tầng này CHƯA chứng minh được |
| :-: | :--- | :--- | :--- | :--- |
| **0** | **`Dự thảo nghiên cứu`** *(tiền Tầng 1)* | Bản thảo nghiên cứu đang tổng hợp, **chưa** qua phản biện chéo độc lập hoặc chưa hoàn chỉnh sổ chứng cứ / điều kiện bác bỏ. | **Gemini** | Chưa đủ chuẩn hoàn thành nghiên cứu; không được tự gắn nhãn Tầng 1. |
| **1** | **`Đã hoàn thành nghiên cứu`** | Có căn cứ khoa học truy xuất được trong `EVIDENCE.md` (kèm phản chứng), phân biệt rõ ngưỡng thực nghiệm vs `[Tham số tạm]`, **đã qua ít nhất 1 vòng phản biện chéo độc lập** và ghi rõ **Điều kiện bác bỏ (*Falsification Criteria*)**. | **Gemini** (kèm biên bản phản biện chéo trong `DECISIONS.md`) | Chưa chứng minh chạy được trong sản phẩm, chưa chứng minh người dùng hiểu/dùng được, **chưa chứng minh giúp người thật mạnh lên**. |
| **2** | **`Đã có nguyên mẫu`** | Có giao diện/luồng tương tác chạy được (trên nhánh riêng hoặc sandbox cô lập), phản ánh đúng cơ chế lõi mà không làm hỏng vòng lặp hiện hành. | **Claude** (hoặc **Max/Astra** cho phần Thiên Uy) | Chưa chứng minh sạch lỗi logic/lưu trữ, chưa kiểm chứng trải nghiệm hay hiệu quả thật. |
| **3** | **`Đã kiểm thử kỹ thuật`** | Đạt 100% bài kiểm thử tự động (`npm test`, kiểm tra lưu/chuyển đổi bản lưu cũ, xây dựng) + kiểm thử biên (*edge cases*: lịch ca kíp, khối vi mô, tải lại trang, giữ toàn vẹn lịch sử 2 lớp). | **Codex** (kiểm định độc lập) + **Claude** | Chưa chứng minh người thật chịu dùng/hiểu đúng, chưa chứng minh tác động hành vi. |
| **4** | **`Đã kiểm chứng trải nghiệm`** | Thử nghiệm khả dụng (*usability & anti-burden test*) trên tối thiểu `5–10` `[Tham số tạm]` người thật đa dạng hoàn cảnh (bao gồm ít nhất 1 người làm ca/bận rộn): hiểu luồng không cần giải thích dài, tổng thời gian thao tác/ngày dưới trần cho phép, không gây phản cảm/bỏ ngang vì phiền toái. | **Đội sản phẩm + Quan sát người dùng thật** (báo cáo minh bạch) | **Chưa chứng minh tạo ra trưởng thành năng lực thực sự** (người dùng thích ≠ người dùng mạnh lên!). |
| **5** | **`Đã kiểm chứng hiệu quả phát triển trên người thật`** | Thử nghiệm thực địa có đo trước–sau (và đối chứng hoặc đường nền nhiều tuần), **bắt buộc ghi nhận tỷ lệ rơi mẫu & phân tích *Intent-to-Treat* (ITT)** để chống thiên lệch sống sót: chứng minh **tiến bộ năng lực đo được ngoài Thiên Mệnh**, **duy trì khi giảm/tắt gamification app (*fading*)**, và **tác dụng phụ/kiệt sức trong ngưỡng an toàn**. | **Nghiên cứu thực địa độc lập** (Gemini có thể phân tích dữ liệu ẩn danh + Codex kiểm toán tính toàn vẹn) | Chưa tự động trở thành luật/chuẩn chính thức của Thiên Đạo nếu chưa có quyết định quản trị cuối cùng. |
| **6** | **`Đã được Vương nghiệm thu`** | Quyết định phê duyệt rõ ràng bằng văn bản (trên GitHub / Sổ phát triển) của **Vương**, xác nhận đưa vào chuẩn chính thức hoặc phiên bản phát hành. | **Vương** (duy nhất) | — |

> [!CAUTION]
> **Ba ranh giới trung thực không được vi phạm:**
> 1. **Cấm đánh tráo tầng:** Kết quả **mô phỏng AI** và **tình huống minh họa tổng hợp** (`LT-22`) KHÔNG BAO GIỜ là Tầng 4 hay Tầng 5; **tỷ lệ giữ chân (*retention / DAU*)** tuyệt đối KHÔNG thay thế Tầng 5.
> 2. **Trung thực về giới hạn kỹ thuật thuần client-side (`localStorage`):** Trên ứng dụng web tĩnh chạy cục bộ không có backend (`PROJECT_STATE.md`), **về mặt vật lý tin học không thể chống tuyệt đối việc người dùng tự chỉnh đồng hồ máy tính hoặc tự sửa `localStorage`**. Vì vậy Tầng 3 chỉ kiểm định **chặn lỗi logic thông thường & bộ bảo vệ đơn điệu thời gian cục bộ (*monotonic `lastSeenTimestamp` guard*)**; chống chỉnh giờ bằng mật mã chỉ áp dụng nếu về sau dự án quyết định có máy chủ thời gian (*server timestamp*).
> 3. **Mọi thử nghiệm Tầng 5 bắt buộc công bố *Intent-to-Treat (ITT)* và tỷ lệ rơi mẫu (*attrition*):** Nếu 90% người tham gia bỏ cuộc và chỉ 10% còn lại đạt điểm cao, kết quả phải báo cáo minh bạch tỷ lệ rơi mẫu chứ không được cắt bỏ người bỏ cuộc rồi tuyên bố "thành công 100%"!

---

## 2. Bộ Tiêu Chuẩn Nghiệm Thu Khắt Khe Theo Từng Nhóm Phương Pháp

> **Tham số thống nhất toàn Vòng 3:** Khoảng Lắng = **`6h / qua đêm` `[Tham số tạm]`** · Kiểm nền RPL = **`7 ngày` `[Tham số tạm]`** · Kỳ Tĩnh Mạch = **`14 ngày` `[Tham số tạm]`**.

### Nhóm A — Cam kết, Ý chí, Kỷ luật & Thiên Luật (`LT-01`, `LT-03`, `LT-23 Đề xuất 1`)
- **Điều kiện qua Tầng 3 (Kỹ thuật):** Khoảng Lắng **`6h / qua đêm`** `[Tham số tạm]` bền vững qua tải lại trang và kèm kiểm tra đơn điệu cục bộ `lastSeenTimestamp` *(ghi rõ giới hạn không chống chỉnh đồng hồ hệ điều hành ở bản offline)*; luồng *Ấn Dưỡng Thương* kích hoạt tức thì không xóa dữ liệu lịch sử; không cho sửa/xóa bản ghi quá khứ.
- **Điều kiện qua Tầng 4 (Trải nghiệm):** Thiết lập khế ước tuần `< 2 phút` `[Tham số tạm]`; `>= 80%` `[Tham số tạm]` người thử nghiệm đánh giá giọng điệu Trưởng làng An là nghiêm khắc, công bằng, không hạ nhục.
- **Điều kiện qua Tầng 5 (Hiệu quả trên người thật — cỡ mẫu tối thiểu $N \ge 20–30$ có đường nền ≥ 2 tuần + báo cáo ITT `[Tham số tạm]`):**
  1. Tỷ lệ hoàn thành đầu ra lõi tăng ít nhất `+15 điểm %` (hoặc cỡ hiệu ứng $d \ge 0.30$ `[Tham số tạm]`) so với đường nền của chính người đó trên phân tích ITT, và duy trì tối thiểu 70% mức tăng sau khi tắt thông báo nhắc app 14 ngày (*fading*).
  2. Tỷ lệ giữ lại cam kết sau Khoảng Lắng `6h/qua đêm` vượt rõ mức bỏ ngay lập tức, **đồng thời** không làm tăng điểm kiệt sức/lo âu đo trước–sau.
  3. **Kiểm định rủi ro *Dưỡng thương*:** Theo dõi hành vi thực tế (không hỏi vặn người dùng!) — nếu xuất hiện mô hình bật *Dưỡng thương* lặp lại đúng trước hạn chót trên nhóm không có biến cố kéo dài (phát hiện qua phỏng vấn hậu kiểm tự nguyện), phải kiểm toán lại độ vừa sức của khế ước và cách trình bày quy tắc, **KHÔNG hạ chuẩn chất lượng đầu ra**.
- **Điều kiện bác bỏ / Thu hồi:** Làm tăng tỷ lệ bỏ cuộc kèm phản kháng/tự ti cao hơn nhóm đối chứng không có Khoảng Lắng.

### Nhóm B — Thể chất, Nhịp sinh học, Chú ý sâu & Phục hồi (`LT-14`, `LT-15`, `LT-20 M1/M2/M5/M8`, `LT-23 Đề xuất 2`)
- **Điều kiện qua Tầng 3 (Kỹ thuật):** Đạt 100% bài kiểm thử cho **cả 3 chế độ nhịp sống** (*Lịch đều · Ca kíp xoay vòng 12h · Khối vi mô `15–20p` cho người làm 2 việc/chăm con nhỏ*); cơ chế từ chối cộng điểm tu luyện khi cày xuyên khung ngủ tự đặt hoạt động chính xác (kèm cảnh báo mềm, không khóa cứng đối với giờ mưu sinh bắt buộc).
- **Điều kiện qua Tầng 4 (Trải nghiệm):** Người làm ca đêm 12h và người bận rộn xác nhận không bị phạt gãy chuỗi oan; tổng thời gian thao tác ngày `< 30 giây` `[Tham số tạm]`.
- **Điều kiện qua Tầng 5 (Hiệu quả trên người thật — $N \ge 20–30$, theo dõi 6–8 tuần + ITT `[Tham số tạm]`):**
  1. **Chống *cherry-picking* chỉ số:** Mỗi người dùng **đăng ký trước 1 chỉ báo mục tiêu chính** (độ đều khung ngủ HOẶC số phút vận động tuần HOẶC số khối sâu gắn đầu ra thật) và phải đạt cải thiện có ý nghĩa trên chính chỉ báo đã đăng ký đó, đồng thời duy trì qua cửa sổ giảm nhắc 14 ngày.
  2. **An toàn sức khỏe tuyệt đối:** `0` ca bị hệ thống khuyến khích thức đêm hay tập quá sức gây chấn thương; điểm mệt mỏi chủ quan không tăng so với đường nền.
- **Điều kiện bác bỏ / Thu hồi:** Giảm thời lượng ngủ trung bình hoặc tăng điểm kiệt sức sau 4 tuần sử dụng.

### Nhóm C — Trí tuệ, Ngộ tính, Truyền thừa Tri thức & Thế – Cơ (`LT-06`, `LT-09`, `LT-18`, `LT-21`, `LT-23 Đề xuất 3`)
- **Điều kiện qua Tầng 3 (Kỹ thuật):** Giới hạn tần suất tối đa `1 Thẻ Cốt Kinh/tuần` `[Tham số tạm]` (`< 90 từ`); Tạ Vân chỉ mở lớp Truyền thừa sau kỳ ngộ Thanh Trúc Lâm (không gãy người mới); chế độ *Kỳ Đổi Cốt* bắt buộc lưu ngày dừng lỗ cứng; Cốt Đài Dự Báo tính đúng *Brier score* và đặt ở dạng tùy chọn.
- **Điều kiện qua Tầng 4 (Trải nghiệm):** Đọc hiểu Thẻ Cốt Kinh và chọn được 1 hành động thử trong `< 90 giây` `[Tham số tạm]`; không cảm thấy bị "nhồi sách giáo khoa".
- **Điều kiện qua Tầng 5 (Hiệu quả trên người thật — $N \ge 20–30$ + ITT `[Tham số tạm]`):**
  1. `>= 50%` `[Tham số tạm]` số lần mở Thẻ Cốt Kinh chuyển hóa thành 1 hành động thực nghiệm thực tế ngoài đời trong vòng 72 giờ.
  2. Trong bài kiểm truy xuất trễ (`14–30 ngày` `[Tham số tạm]` không xem lại), người chơi tự diễn đạt và áp dụng được nguyên lý sang 1 tình huống biến thể mới vượt rõ nhóm chỉ đọc văn bản thông thường.
  3. **Riêng Cốt Đài Dự Báo (tùy chọn Trúc Cơ — sửa lỗi thống kê so với 5 mẫu đầu):** Đánh giá hiệu chuẩn *Brier score* bằng cách **chuẩn hóa theo độ khó câu hỏi hoặc so sánh với nhóm đối chứng trên cùng bộ quyết định/chuỗi dài (`>= 20–30` dự báo đã phân giải)**, không lấy 5 dự báo đầu làm đường nền nhiễu.
- **Điều kiện bác bỏ / Thu hồi:** Hành vi sau đọc Cốt Kinh không khác nhóm đối chứng, hoặc chế độ *Dip / Kỳ Đổi Cốt* làm tăng tỷ lệ cố chấp giữ chiến lược sai quá mốc dừng lỗ.

### Nhóm D — Tiêu chuẩn Cảnh giới (Luyện Khí & Trúc Cơ), Chứng thực Ngoại biên, Tách AI, RPL & Kiến Trúc 2 Lớp (`LT-16`, `LT-17`, `LT-19`, `LT-21`, `LT-23 Đề xuất 4 & 6`)
- **Điều kiện qua Tầng 3 (Kỹ thuật):** Kiến trúc 2 lớp (*Giáp Cốt Lục* lịch sử + *Khí Mạch Hiện Hành* 4 trạng thái đa đồng hồ) bảo toàn 100% lịch sử khi nâng cấp bản lưu cũ; hiển thị chính luôn phản ánh đúng Lớp 2; cấm yêu cầu/lưu trữ dữ liệu mật doanh nghiệp hay hồ sơ bệnh án; nút dán (*paste*) bị vô hiệu trong ô Bản Tự Bảo Vệ `3 phút`.
- **Điều kiện qua Tầng 4 (Trải nghiệm):** Hoàn tất Gương Soi Danh Dự chuyển cảnh giới `< 10 phút` `[Tham số tạm]`; chọn Định Vị Nhanh RPL `< 60 giây` + kiểm nền `7 ngày` không gây phản cảm; người chơi hiểu rõ sự khác nhau giữa *Cảnh giới Lịch sử* và *Khí Mạch Hiện Hành*.
- **Điều kiện qua Tầng 5 (Hiệu quả trên người thật — Khắt khe nhất, có thẩm định mù độc lập & ITT):**
  1. **Luyện Khí Sơ kỳ (Sửa triệt để lỗi hạ chuẩn):** **100%** người đạt Luyện Khí Sơ kỳ phải có cặp `T0 ↔ T1` kèm con trỏ nhân chứng ngoại sinh có sẵn ngoài đời + vượt Kỳ Tĩnh Mạch `14 ngày` (+ Bản Tự Bảo Vệ `3p` nếu dùng AI). Trong kiểm định độc lập ngoài ứng dụng (phỏng vấn/đánh giá mù trên mẫu ngẫu nhiên sau `30–60 ngày` `[Tham số tạm]` kể từ khi đạt chuẩn), **`>= 80%` `[Tham số tạm]` vẫn thể hiện năng lực thực tế vượt rõ `T0` và tự vận hành không cần gamification app**.
  2. **Kiểm định chống ảo giác năng lực AI:** Trong kiểm định mù trên mẫu người dùng có dùng AI tạo `T1`, người hoàn toàn lệ thuộc AI không hiểu nguyên lý phải bị phát hiện và không đạt chuẩn năng lực thực tế ngoài app.
  3. **Kiểm định Trúc Cơ (bổ sung đầy đủ):** Người đạt Trúc Cơ phải có hồ sơ hệ thống/quy trình/dự án đa biến chạy thật `>= 3–6 tháng` qua `>= 2` chu kỳ ngoại sinh; trong theo dõi dài hạn `6–12 tháng` `[Tham số tạm]`, tỷ lệ giữ trạng thái thực thi `Sung mãn` (không né tránh kéo dài) cao rõ rệt so với nhóm mới ở Luyện Khí.
  4. **Kiểm định Cổng RPL (`7 ngày`):** Người đã có nền thực tế qua RPL đạt tỷ lệ gắn bó tuần đầu và hoàn thành `T1` cao hơn nhóm bị ép cày lại từ Phàm Nhân 0B, đồng thời không làm tăng tỷ lệ "Luyện Khí rỗng" trong kiểm định mù.
  5. **Kiểm định Kiến trúc 2 Lớp & Bài Khơi Mạch:** Người quay lại sau nghỉ dài qua *Cầu nối Hồi phục* giảm tái chấn thương/sốc tải; không có trường hợp Trúc Cơ rửa chuỗi né tránh kéo dài chỉ bằng sprint 7 ngày.
  6. **Kiểm định công bằng đa hoàn cảnh:** Không có chênh lệch bất công hệ thống về khả năng đạt chuẩn giữa nhóm văn phòng với nhóm làm ca kíp 12h / làm 2 việc / chăm sóc gia đình / ADHD có cùng mức tiến bộ năng lực thực tế.
- **Điều kiện bác bỏ / Thu hồi:** Kiểm định mù cho thấy `> 20%` người đạt Luyện Khí không làm được việc tương ứng ngoài đời, HOẶC người tiến bộ rõ ngoài đời liên tục bị loại vì rào cản thủ tục/lịch sống.

### Nhóm E — Nghịch Thiên Chi Mệnh, Khí Chất & Kết nối Thiên Uy (`LT-04`, `LT-08`, `LT-11`, `LT-23 Đề xuất 5`)
- **Điều kiện qua Tầng 3 (Kỹ thuật):** Kiếp Thú sinh trưởng hoàn toàn độc lập, tuyệt đối không bị giảm sức mạnh theo người chơi; giới hạn tối đa `1 Thử Thách Nghịch Thiên/quý` `[Tham số tạm]`.
- **Điều kiện qua Tầng 4 (Trải nghiệm — phối hợp Max/Astra):** `>= 75%` `[Tham số tạm]` người thử nghiệm mô tả phản ứng trước Kiếp Thú/Thử Thách Nghịch Thiên là **kính sợ kèm khát vọng hành động** (không rơi vào tê liệt hay tuyệt vọng bỏ ngang).
- **Điều kiện qua Tầng 5 (Hiệu quả trên người thật — có nhóm đối chứng mục tiêu tăng dần chuẩn + ITT):**
  1. `>= 60%` `[Tham số tạm]` người nhận Thử Thách Nghịch Thiên thực hiện thật hành động né tránh/vượt ngưỡng ngoài đời (bất kể kết quả thành công hay rút kinh nghiệm chiến lược).
  2. **Kiểm định trực tiếp giả thuyết `LT-21` §7:** Sau `60–90 ngày` `[Tham số tạm]` kết thúc thử thách (có chu kỳ cố định thói quen), đo điểm tự tin năng lực (*self-efficacy*) và hành vi thực thi so với nhóm đối chứng mục tiêu tăng dần bình thường; chỉ giữ cơ chế ở mức khuyến nghị nếu đạt hiệu quả thực tế >= nhóm đối chứng mà **tỷ lệ bỏ cuộc vì bất lực học được không cao hơn đáng kể**.
- **Điều kiện bác bỏ / Thu hồi:** Tăng tỷ lệ tuyệt vọng/bỏ cuộc so với mục tiêu tăng dần chuẩn, hoặc khuyến khích quyết định liều lĩnh gây tổn hại tài chính/sức khỏe.

---

## 3. Bảng Theo Dõi Trạng Thái Thực Tế Hiện Tại (Tính đến cuối Vòng 3 — Sau Phản Biện Chéo 4 Góc Nhìn)

> **Cam kết trung thực:** Sau khi hoàn tất 1 vòng phản biện chéo độc lập 4 góc nhìn, hiệu đính đồng bộ toàn bộ mâu thuẫn, cập nhật sổ chứng cứ `EVIDENCE.md` (`E-24..E-29`) và bổ sung Điều kiện bác bỏ cho mọi hồ sơ, các hạng mục Vòng 3 đạt chuẩn **Tầng 1 (`Đã hoàn thành nghiên cứu`)** — **KHÔNG một hạng mục nào được tự đẩy lên Tầng 2–6.**

| Hạng mục / Công trình | Nhánh & Hồ sơ gốc | Trạng thái hiện tại (Trung thực) | Bước chặn kế tiếp để lên tầng |
| :--- | :--- | :--- | :--- |
| **G-07 (Luyện Khí v1 + Đối chứng ứng dụng)** | `gemini/g-07-mot-ngay` (PR #70) | **Tầng 1 — Đã hoàn thành nghiên cứu** *(bảo lưu đối chứng)* | Vương quyết định đối chiếu với Vòng 2–3 |
| **Vòng 1 (`LT-01..03, 05, 08, 10..12`)** | `research/luyen-tam-02` (PR #73) | **Tầng 1 — Đã hoàn thành nghiên cứu** *(đã tái kiểm định mô phỏng ở Vòng 2)* | Kết hợp cùng Vòng 2–3 trình Vương duyệt |
| **Vòng 2 (`LT-04, 06, 07, 09, 13..16`, Bảng Thống Nhất 18 chiều)** | `research/luyen-tam-vong-2` (PR #74) | **Tầng 1 — Đã hoàn thành nghiên cứu** *(đã qua phản biện chéo Vòng 2)* | Vương duyệt hướng kiến trúc Lõi – Sàn – Nhánh |
| **Vòng 3 — Đại bảng Cảnh giới & Tiểu cảnh giới (`LT-17`, `LT-18`, Deliverables A & B)** | `research/luyen-tam-vong-3` | **Tầng 1 — Đã hoàn thành nghiên cứu** *(đã qua phản biện chéo 4 góc nhìn & bổ sung điều kiện bác bỏ)* | Vương duyệt khung cảnh giới & ranh giới Luyện Thể → Luyện Khí → Trúc Cơ |
| **Vòng 3 — Hệ số Nỗ lực & Năng lực (`LT-19`, Deliverable D)** | `research/luyen-tam-vong-3` | **Tầng 1 — Đã hoàn thành nghiên cứu** *(đã qua phản biện chéo & sửa lỗi ngụy biện liên cá thể)* | Vương duyệt bỏ/giới hạn hệ số `×2/×10/×50` |
| **Vòng 3 — Đại nghiên cứu 18 Phương pháp Tu luyện (`LT-20`, Deliverable C)** | `research/luyen-tam-vong-3` | **Tầng 1 — Đã hoàn thành nghiên cứu** *(đã qua phản biện chéo & bổ sung công bằng 4 hoàn cảnh đặc thù)* | Vương chọn **Lát cắt 1** chuyển sang Tầng 2 (Claude dựng nguyên mẫu) |
| **Vòng 3 — Bình cảnh, Đột phá & Thoái chuyển (`LT-21`)** | `research/luyen-tam-vong-3` | **Tầng 1 — Đã hoàn thành nghiên cứu** *(đã tái thiết kế Kiến trúc 2 lớp đa đồng hồ sau phản biện)* | Kiểm định thực địa dài hạn cho Kiến trúc 2 lớp & giả thuyết chuyển biến nhận thức |
| **Vòng 3 — 5 Hành trình Đối chiếu + Hồ sơ Hoàn cảnh Đặc thù (`LT-22`)** | `research/luyen-tam-vong-3` | **Tầng 1 — Đã hoàn thành nghiên cứu** *(tình huống minh họa tổng hợp, đã xóa hội đồng giám khảo ma)* | Tuyển mẫu người thật đa ngành (kể cả ca kíp/2 việc/ADHD) ở Tầng 4–5 |
| **Vòng 3 — Chuyển hóa Thế giới Thiên Mệnh (`LT-23`)** | `research/luyen-tam-vong-3` | **Tầng 1 — Đã hoàn thành nghiên cứu** *(đã hiệu đính khớp `ui/world/layout.js` & rút thành Lát cắt 1)* | **Bước ưu tiên cao nhất phá tắc Tầng 1:** Vương duyệt Lát cắt 1 → Claude (Tầng 2) + Codex (Tầng 3) + Thử 5 người thật (Tầng 4) |

---

## 4. Quy Trình Kiểm Toán & Hạ Tầng Nếu Phát Hiện Sai Lệch Hậu Nghiệm Thu

Ngay cả khi một tính năng đã lên tới Tầng 5–6, Thiên Mệnh áp dụng **Cơ chế Giáng tầng Khẩn cấp (*Post-Approval Audit*)**:
1. Nếu dữ liệu vận hành thực tế cho thấy **tác dụng phụ sức khỏe/tâm lý** hoặc **lỗ hổng hình thức hóa đại trà** (bài học Urbach et al. 2014 *NEJM*: tick 92–98% nhưng tác dụng = 0!) → tự động khóa nhãn "hiệu quả" và kéo hạng mục về **Tầng 2–3** để sửa nguyên nhân gốc.
2. Mọi tham số gắn nhãn `[Tham số tạm]` (`6h/qua đêm`, `7 ngày` RPL, `14 ngày` Tĩnh Mạch, `60–90 ngày` Dưỡng thương, `30–60 ngày` Khơi Mạch Trúc Cơ) đều **phải ghi ngày tái hiệu chuẩn** sau khi có đủ dữ liệu người thật (tối thiểu $N \ge 30$ hoàn thành chu kỳ theo dõi có báo cáo ITT) để thay thế bằng ngưỡng thực nghiệm thực sự.
