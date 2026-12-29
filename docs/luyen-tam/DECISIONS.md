# NHỮNG ĐIỀU TỪNG HIỂU SAI, BIÊN BẢN PHẢN BIỆN & QUYẾT ĐỊNH ĐÃ KHÓA (DECISIONS)

Tài liệu này ghi nhận thẳng thắn các giả định cũ đã bị bác bỏ/điều chỉnh trong Vòng 1, **biên bản 2 phiên phản biện độc lập đa vai trò**, và 6 quyết định kiến trúc đề xuất khóa để Claude, Max/Astra và Codex cùng tuân thủ.

---

## Phần A — Những điều chúng ta từng hiểu sai (hoặc giả định quá mức)

| # | Giả định cũ / Nguồn | Bằng chứng bác bỏ / phơi bày lỗ hổng | Điều chỉnh mới |
|---|---|---|---|
| **M-01** | **Công thức 4 trục nhân + Kỳ Tĩnh Mạch khóa app 14 ngày đủ chống gian lận cho Luyện Khí** *(chính Gemini đề xuất ở G-07 / PR #70)* | Kiểm định đối kháng v2 (`sim-lt05-luyen-khi.mjs`): G-07 để lọt **96.8%** chuyên gia lệch trục, **79.2%** phụ thuộc AI, **61.8%** kẻ tối ưu chỉ số; đồng thời loại oan **100%** người chăm gia đình (`P2`) và đuổi **100%** người bận (`P3`). | Thay bằng **LT-05 v2 (Thẻ Trước → Nay + Chế độ Lặng 1 thành quả ngày 15 + Trường Mạch 180 ngày, tải `<= 4p/tuần`)**. |
| **M-02** | **Người chơi không làm việc chủ yếu do ước lượng sai giờ hoặc thiếu kỷ luật** | Ablation TN2: lệch do **nhận quá tải cố ý (+163p/ngày)** lớn gấp ~8 lần sai số ước lượng (+21p/ngày); riêng `release` có đồng thuận giảm ~50% vỡ cam kết. | Khi trượt lặp `>= 3` lần, Thiên Luật **cấm tăng áp lực** — chuyển sang `release` & đổi cách làm. |
| **M-03** | **Đứng trước Kiếp Thú khổng lồ đủ lâu sẽ tự nhiên sinh khát vọng** | Gordon et al. (2017): threat-based awe thiếu kiểm soát sinh **bất lực**; Maier & Seligman (2016): thụ động là mặc định; Lockwood & Kunda (1997): quỹ đạo bất khả thi gây phủ nhận (50% vs 6%). | Giữ 100% bất biến đồng hồ Kiếp Thú, nhưng mở **chuẩn bị sớm Phàm Nhân (Ngày 3–7)** + **Thước đo Vách đá Bất biến** + **dân làng phản ứng theo pha** (LT-11). |
| **M-04** | **Hệ số `×2, ×10, ×50` là các bậc năng lực cá nhân theo cảnh giới** | Pencavel (2015): >49–55h/tuần sản lượng biên giảm mạnh về ~0; Macnamara et al. (2014): luyện tập hẹp giải thích <1–26% phương sai; Brynjolfsson (2025) & Dell'Acqua (2023/2025): bước nhảy lớn đến từ đòn bẩy công cụ/hệ thống có kiểm chứng. | Luyện Thể `~1.3–2.0×` hiệu quả/giờ; Luyện Khí `~2–5×` giá trị tạo ra nhờ đòn bẩy; `×10–×50` thuộc tầng hệ thống/sản phẩm, không phải tốc độ sinh học cá nhân. |
| **M-05** | **Cấm sửa cam kết + phạt chuỗi sẽ bảo vệ ý chí tốt hơn** | Mô phỏng v2 (`sim-lt03-thien-luat.mjs`) + Rains (2013) + Tangney et al. (2007): cấm cứng đuổi **84.7%** người chơi và bất công **0%** với biến cố thật. | **Thiên Luật Nhẹ Nhàng (PA-02)**: chỉ áp Khoảng Lắng (qua đêm/6h) khi **bỏ hẳn**, không khóa đổi lịch, không trần biến cố thật. |
| **M-06** | **Power Posing hoặc khí thế Thống trị (Dominance) tạo khí chất bền** | Ranehill (2015), Simmons & Simonsohn (2017), Körner et al. (2022) bác bỏ hiệu ứng hormone; Cheng et al. (2013) chứng minh Dominance tạo sợ hãi/né tránh, chỉ **Prestige** tạo kính trọng tự nguyện. | Rèn khí chất từ lõi (năng lực + điều tiết cảm xúc + khoảng lặng 2 giây + CLTs của Antonakis 2011). |
| **M-07** | **Có thể chống gian lận 100% bằng phần mềm cá nhân tải thấp** | Kiểm định đối kháng v2: `P10_SophisticatedFaker` vẫn lọt **9.4%** và `P5` tự dối lòng lọt **7.2–9.2%**; tăng giám sát sẽ phá trần `<= 4p/tuần`. | Chấp nhận giới hạn nhận thức luận; hóa giải tận gốc bằng cách **bỏ bảng xếp hạng & danh hiệu khoe sĩ diện**. |

---

## Phần B — Biên bản Phản biện Độc lập Đa Vai Trò & Hiệu chỉnh Vòng 1

> ⚠️ *Lưu ý minh bạch:* Hai phiên phản biện dưới đây được thực hiện bởi **2 AI agent độc lập chỉ đọc** (*Methodology & Replication Critic* và *Anti-Burden UX & Game Critic*), **không thay thế kiểm thử trên con người thật**, nhưng đã phát hiện và buộc sửa **10 lỗi cấu trúc nghiêm trọng** ngay trước khi bàn giao:

1. **Xóa rò rỉ oracle & lỗi kế toán trong `sim-lt03`:** Bản v1 từng đọc ngầm `isEmergency`/`chronicMisfit` và gộp người bỏ sớm vào điểm uy tín của `B`. Bản v2 đã xóa hoàn toàn, cho `S5_Rationalizer` chủ động nói dối bấm biến cố 55%, tách riêng uy tín người trụ lại, thêm đối thủ `D_Cooling6h` và quét độ nhạy BYAF (giữ chân `C_ThienLuat` hiệu chỉnh trung thực từ `87.2%` xuống `60.2%`, biên độ `49.4%–71.0%`).
2. **Bỏ "% chính xác tổng thể" vô nghĩa trong `sim-lt05` & mô phỏng Trường Mạch 180 ngày:** Thay bằng kiểm định theo từng hồ sơ đối kháng, thêm nhiễu tự khai gian lận ngay lên đầu vào v2, chứng minh Trường Mạch 180 ngày cứu `P9` (`0% -> 57.0%`) mà không làm tăng gian lận `P10` (`9.2% -> 9.4%`).
3. **Gỡ bỏ nghịch lý Chế độ Lặng & ô thi viết 8 phút:** Thay "đo 75% log hằng ngày khi im lặng" bằng **1 thành quả định sẵn giao nộp ngày 15**; gộp 2 bài tự chấm 8 phút thành **1 Thẻ Trước → Nay** 3 dòng khắc vào *Giáp Cốt Lục*; bỏ yêu cầu phần mềm đo liên tục `52h/tuần` hay `1.5×/giờ`.
4. **Sửa văn phong Việt chạm *tự ái* & thuật ngữ hành chính trong PA-02:** Bỏ *"khi tỉnh táo"*, *"điều khoản bất khả kháng"*, *"sổ tiền lệ"*, bỏ trần `<= 2 lần biến cố/90 ngày`, tách hẳn *"Đổi cách / Dời lịch"* (0 giờ khóa) khỏi *"Bỏ hẳn"* (Khoảng Lắng 6h/qua đêm).
5. **Giảm tê liệt ước lượng trong PA-01:** Đổi từ nhập phút + tự viết 160 ký tự sang chọn **số buổi (`3/5/10`)**, chỉ rải **1–2 buổi kế tiếp** + **thẻ trở ngại 1 chạm**.
6. **Gỡ bỏ khoa trương thần kinh học trong LT-11:** Bỏ tuyên bố *"dựng bờ kè bật mạch vmPFC"* (dữ liệu gốc trên gặm nhấm); tách bạch Kiếp Thú (kiếp nạn) khỏi hình mẫu đồng trang lứa của Lockwood & Kunda; hạ toàn bộ 5 đề xuất Thiên Uy 02 về đúng nhãn `[Đề xuất sáng tạo]` / `[Giả thuyết cần thử nghiệm]`.
7. **Sửa mâu thuẫn toán học PA-05 & lỗi Game Design PA-06:** Neo thước đo vào **vách đá sức cản cố định** (độc lập `ageDays`); mở chuẩn bị vi mô cho Phàm Nhân từ **Ngày 3–7** (lấp khoảng trống agency tuần đầu); đổi phản ứng 6 NPC làng từ lặp mỗi **240 giây** sang **chỉ kích hoạt theo pha lớn (`7n/30n/90n`) hoặc <= 1 lần/phiên**.
8. **Nâng chuẩn `EXPERIMENTS.md` §3:** Tách cổng ma sát UX 14–28 ngày (ABAB 6h vs 18h trên 6–10 người thử ngoài nhóm + cold-reader test) khỏi mục tiêu kiểm chứng đột phá 90 ngày.

---

## Phần C — Các Quyết định Thiết kế Đề xuất Khóa

1. **D-01 · Trần tải báo cáo `<= 4 phút/tuần`:** Không đo giờ làm/giờ ngủ liên tục; không quá 2 thao tác check-in/ngày (`<= 30 giây`).
2. **D-02 · Ngưỡng chắc chắn khuyến nghị `>= 0.60` (bài học lỗi P11 TN2):** Không đề xuất bỏ/dừng mục tiêu dưới ngưỡng 0.60; dùng nhãn định tính thay vì `%` giả chính xác.
3. **D-03 · Văn phong Tĩnh lặng (`Từng / Đang / Nếu` + BYAF, không dạy đời):** Cấm `"ngươi sẽ"` cho đời thực, cấm ngôn từ xấu hổ, cấm giọng hành chính/dạy đời (*"khi tỉnh táo"*).
4. **D-04 · Ba bất biến cốt lõi:** (a) Không chấm điểm Tâm/giác ngộ bằng AI; (b) Đồng hồ Kiếp Thú bất biến 100% trước hành vi người chơi; (c) Không đọc/suy diễn `diary`.
5. **D-05 · Bảo lưu nguyên vẹn G-07 (`gemini/g-07-mot-ngay` / PR #70):** Toàn bộ Giai đoạn II ở `docs/luyen-tam/` trên `research/luyen-tam-02`.
6. **D-06 · Ba cổng kiểm định Chuyển hóa Thực tại (LT-12):** Mọi tính năng mới đều phải trả lời: *Ôm sát hành động thật (Hugging)?* — *Còn tồn tại qua Chế độ Lặng 14 ngày (Fading)?* — *Có dấu tích/vách đá đối chiếu bất biến (Yardstick)?*

---

## Phần D — Biên Bản Phản Biện Chéo & Quyết Định Mới Vòng 2

> ⚠️ *Minh bạch phương pháp:* Vòng 2 đã chạy **3 phiên phản biện chéo độc lập** (*Epistemology & Falsification Critic*, *Standard Rigor vs Dilution Hawk*, và *Real-Human & Edge-Case Critic*). Tất cả lỗi cấu trúc bị phát hiện đã được sửa trực tiếp trước khi bàn giao:

### Những sai sót của chính Vòng 1 bị phát hiện ở Vòng 2
- **M-08 (Hạ chuẩn vô tình vì chiều UX):** Trong Vòng 1, nỗ lực rút gọn tải báo cáo `<= 4p/tuần` đã làm **hạ thấp 4 cửa nghiêm của G-07 v1** (`T0` khóa trước -> thẻ hồi cố, bỏ tách Pha Học → Làm, gộp Chuyển giao 2 trục, rút Kỳ Tĩnh Mạch thành tích nhị phân). -> **Sửa bằng D-07:** Tách tuyệt đối **ma sát UX hằng ngày** khỏi **độ nghiêm của Bộ 4 Cổng đột phá**.
- **M-09 (Đánh giá không công bằng G-07 v1 & trôi mã mô phỏng):** `sim-lt05-luyen-khi.mjs` bỏ qua 4 cửa kiểm chứng của v1 và vẫn giữ `measuredDelta >= 1.5` / `<= 52h` dù bản văn v2 đã bỏ; `sim-lt03` bỏ sót chai sạn lời nhắc 90 ngày và đặt trọng tâm quá nặng vào *retention*. -> **Chốt trong `DOI-CHUNG-G07-V1-VS-V2.md`:** Bảo lưu nguyên cả v1 và v2, không dùng v2 thay v1, không bao giờ trích mô phỏng làm căn cứ khoa học trên người thật.
- **M-10 (Giả định "thang đồng nhất 18 phương diện" & độ chính xác giả `%`):** `LT-16` Câu 12 (Fischer, 1980) chứng minh con người phát triển theo mạng lưới lệch pha; đồng thời các con số `>= 85%` chất lượng chuyển giao hay `<= 15%` sụt Kỳ Tĩnh Mạch không thể tính khách quan trong ứng dụng JS cục bộ. -> **Sửa bằng D-08 & D-09.**

### Các Quyết Định Thiết Kế Đề Xuất Bổ Sung Vòng 2 (`D-07` → `D-11`)
- **D-07 · Tách Ma sát Hằng ngày $\neq$ Chuẩn Đột phá:** Giữ UX hằng ngày cực nhẹ, nhưng **giữ nguyên Bộ 4 Cổng Chứng Thực nghiêm** (`T0` khóa trước → `T1` ngoại sinh · Chuyển giao cận–trung cùng miền · Kỳ Tĩnh Mạch · Ngưỡng sàn không vỡ nền).
- **D-08 · Hợp đồng Kiểm Chứng 3 Lớp & Tiêu chí Nhị phân khóa trước:** Bỏ mọi thanh `%` tự chấm (`>= 85%`); mọi `T1` phải gắn 1 trong **4 Loại Nhân chứng Ngoại sinh** (việc đóng kín chỉ là `"Tự luyện nội bộ"`, chưa đủ Luyện Khí); nếu `T1` có dùng AI, bắt buộc làm **Bản Tự Bảo Vệ 3 Phút Không AI** (lưu nguyên văn vào *Giáp Cốt Lục*, không AI chấm).
- **D-09 · Chống Thiên lệch Văn phòng & Pha 0A Dưỡng Thân:** Hàng 2 (Tập trung) hỗ trợ **2 chế độ** (*Khối sâu* HOẶC *Ca trực tin cậy cao + 2–3 khối ngoài ca*); Hàng 1 neo theo phục hồi trong lịch ca thực; người kiệt sức đi qua **Pha 0A (1–2 tuần giảm tải, chưa khóa `T0` kỹ năng)** để tránh mốc nền thấp giả; miền chín chậm dùng **Tín hiệu Đại diện Tay nghề/Đồng nghiệp (*Craft/Peer Proxies*)**.
- **D-10 · Định Vị Theo Mũi Nhọn (Track-Scoped Placement):** Thay RPL kiểu "thi lấy huy hiệu cũ" bằng kiểm tra nền chung 7 ngày -> cho phép người đã vững nền khóa thẳng `T0` ở mũi nhọn tăng trưởng mới (hoặc nếu công nhận Luyện Khí mũi nhọn cũ thì vẫn phải qua Cổng 2, 3, 4 hiện tại).
- **D-11 · Tách Minh Bạch `[Thực nghiệm]` vs `[Tham số tạm]` & Bắt Buộc Ghi Điều Kiện Bác Bỏ:** Mọi kết luận quan trọng và khung cảnh giới đều phải nêu rõ điều kiện có thể khiến nó bị bác bỏ.
