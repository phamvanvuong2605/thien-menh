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

---

## Phần E — Biên Bản Phản Biện Chéo Độc Lập Vòng 3 (4 Góc Nhìn) & Các Quyết Định Mới (`D-12..D-17`)

Vòng 3 huy động **4 tác nhân phản biện độc lập chỉ đọc** (*Methodology & Multipliers Critic · Realm Standards & Dilution Hawk · Methods & Viability Critic · World UX & Whole-Thesis Devil's Advocate*) với toàn quyền bác bỏ phương án chủ đạo. Toàn bộ lỗ hổng sống sót đã được sửa trực tiếp trong hồ sơ Vòng 3 trước khi chốt:

1. **Từ Phản biện Phương pháp luận & Hệ số (`LT-19`, `BANG-HE-SO`, `LT-21`):**
   - *Phát hiện chí mạng:* Mắc **ngụy biện ergodic** khi dùng phương sai liên cá thể ($SD_p$, Hunter 1990) để bảo chứng mức tăng nội cá thể `×2`; thiếu phản chứng Beck, Beatty & Sackett (2014) cạnh O'Boyle & Aguinis (2012); mô tả sai Bahrick (1984) là nghiên cứu dọc (thực chất là cắt ngang) và gán nhầm *permastore* cho 30–90 ngày củng cố; ví dụ dân gian "gõ 2 ngón 45 WPM" sai thực nghiệm (Feit 2016); thiếu tỷ lệ rơi mẫu 45% (30/55) của C'de Baca & Wilbourne (2004); và 5 lỗ hổng trong đồng hồ duy nhất 90–180 ngày của Kiến trúc 2 lớp.
   - *Hiệu đính:* Sửa triệt để toàn bộ số liệu, hạ giọng `×2` nội cá thể sang cần kiểm định dọc, bổ sung phản chứng Beck (2014) & C'de Baca & Wilbourne (2004), thêm ngưỡng dừng lỗ cứng chống *Method-Hopping*, và tái thiết kế Kiến trúc 2 lớp đa đồng hồ (`LT-21` §6).
2. **Từ Phản biện Tiêu chuẩn Cảnh giới & Độ chặt Nghiệm thu (`LT-17`, `LT-18`, `DAI-BANG`, `BANG-KHOANG-CACH`, `HO-SO`):**
   - *Phát hiện chí mạng:* Lệch pha nghĩa cột `Điều kiện đột phá` ở ranh giới `Luyện Thể Pha 3 → Luyện Khí Sơ kỳ`; ép khuôn 4 kỳ lên Kim Đan+ & ghép quá tay Fitts & Posner (3 pha); kẽ hở Trúc Cơ lặp 3 bài an toàn hoặc dùng sprint 7 ngày rửa chuỗi né tránh; tự nâng trạng thái ngầm ở Tầng 1 trước khi qua phản biện; hạ chuẩn Nhóm D Tầng 5 (`≥ 80%` ở Luyện Khí Viên mãn thay vì `100%` ngay Luyện Khí Sơ kỳ).
   - *Hiệu đính:* Thống nhất cột `Điều kiện đột phá` = điều kiện đầu ra; đặt Bộ 4 Cổng đúng cửa rời `Luyện Thể Pha 3 → Luyện Khí Sơ kỳ` và nâng chuẩn Trung/Hậu kỳ + Bộ 4 Cổng Trúc Cơ; bỏ chia 4 kỳ cứng ở Kim Đan+; thêm Tầng 0 (*Dự thảo nghiên cứu*), bắt buộc báo cáo ITT/rơi mẫu và siết lại Tầng 5 Nhóm A–E (`HO-SO-TIEU-CHUAN-NGHIEM-THU.md`).
3. **Từ Phản biện Phương pháp & Tính Khả thi Đa Hoàn cảnh (`LT-20`, `BANG-PHUONG-PHAP`, `LT-22`):**
   - *Phát hiện chí mạng:* Vẽ ra "hội đồng giám khảo ma" trong Mục 8 của `LT-22` (bảo vệ miệng 15p, bài thi bảo mật cấm AI, chữ ký sếp bệnh viện, sổ kế toán mật) mâu thuẫn thẳng với web app cục bộ; gạt 4 nhóm hoàn cảnh khắc nghiệt (người làm 2 việc >55h/tuần, người chăm con nhỏ/người ốm, người ADHD bị tắt cả báo thức ngoài đời, khuyết tật & hộ 1 người); thiếu phản chứng Urbach et al. (2014, *NEJM*) cho bảng kiểm hình thức; lệch tham số `6h/18h/24h` và `14n/30n`.
   - *Hiệu đính:* Viết lại toàn bộ Mục 8 `LT-22` về Hợp đồng 3 Lớp cục bộ; bổ sung Phần 3 `LT-20` & Hồ sơ #6 `LT-22` cho 4 nhóm hoàn cảnh khắc nghiệt; bổ sung Urbach (2014) & Bloom/McKenzie caveat; khóa thống nhất 1 bộ tham số toàn Vòng 3 (`6h/qua đêm`, `7 ngày` RPL, `14 ngày` Tĩnh Mạch).
4. **Từ Phản biện Kiến trúc Thế giới & Devil's Advocate (`LT-23` vs `ui/world/layout.js`):**
   - *Phát hiện chí mạng:* 5 sai lệch trực tiếp với mã nguồn (`forge` dạy Thể Đạo Thiết Cốt Công chứ không phải shop thuần túy; `hermit` Tạ Vân là khách mở sau kỳ ngộ Thanh Trúc Lâm; `home`–`shrine` cách 8.85 ô; `gate`–`waterfall` cách 14.3 ô; bờ Tây cầu rộng 0.85 ô + phụ thuộc `water.js`/`lamps.js`/`terrain.js`/`tests/world.test.js`); yêu cầu Tầng 3 chống chỉnh đồng hồ máy bất khả thi trên thuần `localStorage`; cộng dồn biểu mẫu & nguy cơ mất hồn tu tiên; 9/9 hạng mục đang tắc ở Tầng 1.
   - *Hiệu đính:* Hiệu đính `LT-23` khớp 100% tọa độ & luồng NPC hiện hành; đối diện thẳng *Oracle Problem* (định vị là *Gương Soi Danh Dự* cục bộ); rút Brier score ra khỏi vòng lặp tuần phổ thông; chốt **Lát cắt 1 (2 cơ chế gọn: Khế Ước Tuần + Đèn Tĩnh Thất)** để phá tắc Tầng 1 sang thử nghiệm người thật; giữ giọng văn tu tiên và vòng lặp gameplay ngắn hạn theo `AGENTS.md`.

### Các Quyết Định Thiết Kế Đề Xuất Mới (Vòng 3 · Chờ Vương Phê Duyệt)
- **D-12 · Không ép 4 Tiểu Cảnh giới cho Mọi Cảnh giới:** `Phàm Nhân` = 2 trạng thái (`0A/0B`); `Luyện Thể` = 3 pha chức năng; `Luyện Khí & Trúc Cơ` = 4 kỳ phi tuyến (`[Đề xuất thiết kế]`); `Kim Đan · Nguyên Anh · Hóa Thần` = **không chia 4 kỳ cứng**, đóng băng ở mức tầm nhìn dài hạn ngoài phạm vi chấm điểm của app.
- **D-13 · Tách 10 Đại Lượng & Giới Hạn Hệ Số (`×2`, `×10`, `×50`):** Bác bỏ hoàn toàn `×2/×10/×50` về giờ lao động và `×10/×50` về tốc độ sinh học cá nhân; giữ `×2` làm kỳ vọng định hướng nội cá thể cần kiểm định dọc; giới hạn `×10` cho đòn bẩy hệ thống ở ngành không trần vật lý; cấm dùng `×50+` làm chuẩn hay lời hứa cá nhân.
- **D-14 · Kiến Trúc 2 Lớp Đa Đồng Hồ Bảo Vệ Giá Trị Cảnh Giới Cao:** Tách Lớp 1 (*Giáp Cốt Lục* lịch sử kèm năm chứng thực) khỏi Lớp 2 (*Khí Mạch Hiện Hành* 4 trạng thái: `Sung mãn · Dưỡng thương · Mạch lắng · Mạch đứt`, hiển thị ưu tiên Lớp 2), tách miễn trừ đạo đức khỏi *Cầu nối Hồi phục* sinh lý, và cấm rửa chuỗi né tránh Trúc Cơ bằng sprint ngắn 7 ngày.
- **D-15 · Công Bằng 4 Hoàn Cảnh Khắc Nghiệt (Không Hạ Chuẩn `T1`):** Bổ sung chế độ thích nghi chính thức cho người làm 2 việc (cảnh báo mềm + khối vi mô 15–20p), người chăm sóc gia đình (nhịp tuần/tháng + miễn trừ chăm sóc), người ADHD (Kỳ Tĩnh Mạch chỉ tắt 100% gamification app, giữ giàn giáo điều hành ngoài đời), và người khuyết tật/hộ 1 người.
- **D-16 · Trung Thực Với Giới Hạn App Cục Bộ (*Gương Soi Danh Dự*) & Phá Tắc Tầng 1 Bằng Lát Cắt 1:** Thừa nhận giới hạn không chống gian lận chủ đích trên thuần `localStorage`; không vẽ hội đồng giám khảo ma; ưu tiên đưa **Lát cắt 1 (Đề xuất 1 + Đề xuất 2 trong `LT-23`)** sang Tầng 2–4 thử trên người thật trước khi mở rộng.
- **D-17 · Thống Nhất 1 Bộ `[Tham số tạm]` & Thang Nghiệm Thu Tầng 0 → Tầng 6:** Khóa `Khoảng Lắng = 6h/qua đêm`, `RPL = 7 ngày`, `Kỳ Tĩnh Mạch = 14 ngày`; không bao giờ tự nâng trạng thái quá Tầng 1 khi chưa có nguyên mẫu, kiểm định kỹ thuật, thử nghiệm trải nghiệm, kiểm định hiệu quả trên người thật (kèm ITT) và quyết định bằng văn bản của Vương.

