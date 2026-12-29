# G — Thiết Kế Chương Trình Kiểm Chứng Thực Nghiệm (Sản Phẩm G)

- **Phạm vi:** Đáp ứng Mục X.G — thiết kế chương trình kiểm chứng năng lực dẫn đạo thực sự qua **5 khung thời gian** (*1 phiên, 1 tuần, 1 tháng, 3 tháng, và dài hạn ≥ 1 năm*), đã **đại tu toàn diện về công suất thống kê, hiệu lực cấu trúc tâm trắc và lộ trình từ Pilot `$0` lên RCT đủ công suất** sau phản biện độc lập Vòng 4.
- **Tuyên bố liêm chính bắt buộc:** Tài liệu này là **nghị định thư tiền đăng ký (pre-registered protocol design)** thuộc **Tầng 1**. Công trình **KHÔNG** giả lập dữ liệu người học thật, **KHÔNG** tuyên bố bằng chứng thống kê từ nghiên cứu thiếu công suất (`Button et al., 2013`), và **KHÔNG** coi tiến bộ tự nhiên là bằng chứng cho hiệu quả của Thiên Mệnh nếu thiếu nhóm đối chứng tích cực.

---

## 1. Kiến trúc Đối chứng Nâng cấp, Kiểm soát Tâm trắc & Công suất Thống kê

### 1.1. Ba nhánh đối chứng hiện đại (Loại bỏ đối chứng người rơm)
- **Nhánh `T` (Treatment — Truyền Đạo Đợt 3):** Định tuyến `P×K×G×C`, phá ảo giác hiểu biết, *Human-First Framing*, phản hồi giàu thông tin, kiểm tra trễ, hồ sơ 5 lớp minh bạch 2 chiều, rút giàn giáo nhận thức.
- **Nhánh `C1` (Active Control — Tự học nguồn chuẩn):** Cùng nguồn tài liệu gốc chất lượng cao + mục tiêu đầu ra tương đương, người học tự tổ chức không dùng AI hay Truyền Đạo.
- **Nhánh `C2` (Active Control Nâng cấp — Gia sư AI Hiện đại):** Cùng tài liệu gốc + **trợ lý AI bật chế độ Gia sư / Study Mode kèm 1 bộ *system prompt* chuẩn khoa học công khai** (không đấu với chatbot hỏi–đáp xu nịnh mặc định!).

### 1.2. Sáu chuẩn kiểm soát tâm trắc bắt buộc xuyên suốt Khung 1–5
1. **Chống *Teaching-to-the-Test* (Overalignment):** Mọi nhánh đều được chấm trên **Bài kiểm tra Trung lập Định dạng do bên thứ ba biên soạn (*Distal Format-Neutral Benchmark*)** bên cạnh phép đo nội bộ; nhóm `C1/C2` được làm quen định dạng đề 5 phút trước khi thi.
2. **Đo Tải nhận thức phân tách 3 thành phần:** Thay thang đơn chiều Paas (1992) bằng bộ câu hỏi **Leppink et al. (2013)** đo riêng *tải nội tại, tải ngoại sinh và xử lý sinh lược đồ* (`E27`).
3. **Chấm mù chặt & Lọc thuật ngữ:** Mọi bản ghi phỏng vấn/sản phẩm đều do người phỏng vấn độc lập theo kịch bản trung tính thu thập, **lọc sạch thuật ngữ đặc thù của app** trước khi chuyển 2 giám khảo mù chấm; yêu cầu độ tin cậy **`ICC(2,k)` *absolute agreement* ≥ 0.80** (mức chứng thực cá nhân).
4. **Chống *Barnum Effect* khi kiểm chứng Tri Nhân:** Đánh giá độ hữu ích của hồ sơ Tri Nhân bằng **thử nghiệm mù với hồ sơ hoán vị giả (*yoked/placebo profile*)** — người học phải nhận diện và đánh giá hồ sơ thật cao hơn hồ sơ hoán vị giả một cách có ý nghĩa thống kê.
5. **Chuẩn hóa thời lượng & Chống nhiễu chéo nhánh:** Ghi nhật ký tổng thời gian học thật để báo cáo song song *hiệu quả tổng* và *hiệu quả trên mỗi giờ học (gain per hour)*; thu thập khai báo ẩn danh (không phạt) về mức độ lấn công cụ giữa các nhánh (*arm contamination*).
6. **Xử lý mất mẫu khác biệt (*Differential Attrition*) & ITT:** Thu thập bài kiểm tra đầu ra ở **tất cả các khung (kể cả người đã ngừng mở app)** bằng thù lao hoàn thành bài đo độc lập; báo cáo song song *Intention-to-Treat (ITT)* dùng *Multiple Imputation (MAR)* + **phân tích độ nhạy MNAR (*Lee bounds / tipping-point analysis*)** và *Per-Protocol*.

### 1.3. Tách Hai Giai đoạn Triển khai (Hòa giải `TDD-14` với Công suất Thống kê — Button et al., 2013)
Phản biện Vòng 4 chứng minh toán học rằng dùng `N = 60–180` cho thiết kế 3 nhánh độc lập để phát hiện `d = 0.30–0.35` chỉ đạt công suất **18–48%** (dễ gây âm tính giả và phóng đại cỡ hiệu ứng *Winner's Curse*). Do đó, tách dứt khoát:
- **Cổng Khả thi Tầng 4a (`Pilot $0`, theo `TDD-14`):** `N = 10–15` người thật trong 14 ngày (chi phí `$0`) chỉ để kiểm tra **khả dụng UX, ma sát thời gian, lỗi kỹ thuật, tính chân thật của bài đo và quy trình NDA-safe** — **KHÔNG** suy diễn thống kê bác bỏ hay khẳng định hiệu quả.
- **Cổng Xác nhận Khoa học Tầng 5 (`Confirmatory RCT` đủ công suất `power ≥ 80%`):**

| Thiết kế xác nhận | Phép so sánh & Ngưỡng $\alpha$ (chỉnh 2 cặp T vs C1, T vs C2) | Ngưỡng thực dụng (`SESOI`) | Cỡ mẫu tối thiểu hoàn thành (ANCOVA $r=0.5$, Power 80%) | Cỡ mẫu tuyển ban đầu (bù mất mẫu 25–35%) |
| --- | --- | --- | --- | --- |
| **Within-Subject Crossover** *(tối ưu cho Khung 1)* | 2 điều kiện/người (`r_within ≈ 0.5`), $\alpha = 0.05$ | `d ≥ 0.35` | `N ≈ 66` người (mỗi người qua 2 chủ đề đẳng cấu đảo thứ tự) | **`N ≈ 80–90`** *(khả thi ngay với ngân sách nhỏ!)* |
| **RCT 3 nhánh song song** *(Khung 2–3, gộp miền)* | T vs C1 & T vs C2, $\alpha = 0.025$ (Bonferroni) | `d ≥ 0.35` | `n ≈ 117/nhánh` (**`N ≈ 351`**) | **`N ≈ 470–540`** |
| **RCT 3 nhánh phân tích riêng từng miền** *(Khung 4)* | Báo cáo riêng 2 miền (*kind* vs *wicked*), $\alpha = 0.025$ | `+15 pp` (50% vs 65%) hoặc `d ≥ 0.40` | `n ≈ 135–155/nhánh/miền` | **`N ≈ 1.100–1.400`** *(chỉ chạy khi có tài trợ nghiên cứu chính thức; nếu chưa có, dùng khung Bayes tuần tự cập nhật theo đoàn hệ)* |

### 1.4. Quy tắc Dừng 3 Vùng (Thay thế quy tắc nhị phân mơ hồ)
Mọi khung dùng **duy nhất 1 Biến kết cục chính (*Primary Endpoint*, luôn có độ trễ)** và quyết định theo khoảng tin cậy 95% (`95% CI`) hoặc xác suất hậu nghiệm Bayes:
- **GO (Tiếp tục / Mở rộng):** Ước lượng điểm `≥ SESOI` VÀ cận dưới `95% CI > 0` (hoặc `P(d > 0) ≥ 0.95` & `P(d ≥ SESOI) ≥ 0.70`) và không vi phạm ngưỡng an toàn.
- **REVISE (Hiệu chỉnh & Thử lại):** `95% CI` nằm vắt qua `0` và `SESOI` (chưa đủ chứng cứ khẳng định hay bác bỏ) → chẩn đoán phân nhóm và sửa cơ chế.
- **NO-GO (Dừng / Bác bỏ):** Cận trên `95% CI < SESOI` (bác bỏ giá trị thực dụng) HOẶC ước lượng điểm `< 0` với `P(d < 0) ≥ 0.80` HOẶC vi phạm ngưỡng an toàn/chi phí trần.

---

## 2. Nghị Định Thư Chi Tiết Theo 5 Khung Thời Gian (Đủ 8 Yếu Tố Bắt Buộc)

### Khung 1 — Một phiên (Single Session: 45–60 phút — Thiết kế *Within-Subject Crossover* đủ Power)
*Trọng tâm:* Kiểm tra trực tiếp `H1` (định tuyến `P0` tường minh vs Socrates) và `H6` (*Metaphor Kill Switch*).

1. **Giả thuyết:**
   - `G1a (H1)`: Với người mới (`P0`), chủ đề học qua *Worked Examples + Fading* đạt điểm biến thể gần trễ sau 72h cao hơn và **tải ngoại sinh (Leppink)** thấp hơn so với chủ đề đẳng cấu học qua *Socrates tối thiểu* hoặc *AI Study Mode*.
   - `G1b (H6)`: Giao diện tắt vỏ tu tiên không kém hơn (và kiểm tra xem có giảm tải ngoại sinh hơn không so với) giao diện bật vỏ tu tiên.
2. **Đối chứng:** Thiết kế bắt chéo trong-cá-nhân (*2×2 counterbalanced crossover* trên 2 chủ đề đẳng cấu về độ khó) kết hợp phân nhóm song song kiểm tra `C1` và `C2` (Study Mode).
3. **Tiêu chí thành công xác lập trước (Primary Endpoint duy nhất = Bài kiểm tra trễ 72 giờ trung lập định dạng):**
   - Áp quy tắc 3 vùng (`GO` khi `d ≥ +0.35` và cận dưới `95% CI > 0` trên điểm bài trễ 72h).
   - Điểm tải ngoại sinh Leppink của nhánh `T` không cao hơn đối chứng; tỷ lệ hoàn thành phiên `≥ 85%`.
   - Độ phân biệt siêu nhận thức (*resolution / gamma*) cải thiện rõ tách biệt với độ lệch tự tin (*calibration bias*).
4. **Chỉ số trung gian & Chỉ số năng lực thực sự:**
   - *Trung gian:* 3 điểm thành phần **Leppink (2013)** (*Intrinsic / Extraneous / Germane*), thời gian thực hiện, tỷ lệ tự phác khung trước khi xem gợi ý, *bias* & *resolution* dự đoán.
   - *Năng lực thực sự:* Điểm bài biến thể gần **trễ 72 giờ** (rút AI, định dạng trung lập) + điểm phân biệt `d-prime/F1` trên bộ săn lỗi pha 35% mẫu sạch.
5. **Phép kiểm tra duy trì và chuyển giao:** Bắt buộc thu bài kiểm tra trễ ở **72 giờ** (tái dựng trang trắng + biến thể đổi vỏ bề mặt); điểm ngay cuối phiên chỉ ghi làm chỉ số phụ để đối chiếu ảo giác ngắn hạn.
6. **Điều kiện dừng hoặc bác bỏ:** `NO-GO` nếu cận trên `95% CI < +0.35` ở bài trễ 72h, HOẶC tỷ lệ bỏ giữa phiên của `T` cao hơn đối chứng `> 15 điểm phần trăm`. Nếu giao diện tu tiên làm tăng tải ngoại sinh Leppink `≥ +0.30 SD` → kích hoạt *Metaphor Kill Switch*.
7. **Nguồn lực cần thiết:** `N = 80–90` người thật (đạt `power ≥ 80%` nhờ *crossover*), 2 bộ chủ đề đẳng cấu (1 *kind*: gỡ lỗi logic; 1 *mixed*: phân tích quyết định), 1 bộ đề trung lập bên thứ ba, hệ thống log ẩn danh.
8. **Rủi ro và giới hạn:** Hiệu ứng mang sang (*carryover effect*) giữa 2 chủ đề trong crossover (kiểm soát bằng đảo thứ tự ngẫu nhiên & kiểm định tương tác thứ tự); 1 phiên không đo được chuyển giao nghề nghiệp hay thói quen dài hạn.

---

### Khung 2 — Một tuần (7–14 ngày — Tách rõ Pilot 4a `$0` & Thử nghiệm Khả thi mở rộng)
*Trọng tâm:* Kiểm tra *Micro-to-Milestone* cho người bận rộn, tính hợp lệ Tri Nhân chống *Barnum Effect* (`H5`), và sắc thái người trưởng thành Việt Nam.

1. **Giả thuyết:**
   - `G2a`: Giao thức *Micro-to-Milestone* (5–10p ngày thường + 1 phiên gom 45p cuối tuần) đạt điểm bài kiểm tra rút AI **Ngày 14** cao hơn `C1` và không thấp hơn `C2` ở nhóm bận rộn (`<3h/tuần`) với tỷ lệ duy trì khả thi.
   - `G2b (H5)`: Người học nhận diện hồ sơ Tri Nhân thật (kèm bằng chứng 2 chiều) chính xác và hữu ích hơn đáng kể so với **hồ sơ hoán vị giả (*placebo profile*)**.
2. **Đối chứng:**
   - *Bước 2.0 (`TDD-14` Pilot `$0`):* `N = 10–15` người thật, 14 ngày, kiểm tra UX/ma sát/NDA-safe (chưa chạy kiểm định giả thuyết).
   - *Bước 2.1 (Thử nghiệm có đối chứng):* 3 nhánh `T vs C1 vs C2 (Study Mode)`, phân tầng theo **quỹ thời gian (`<3h/tuần` vs `≥5h/tuần`)** và **bối cảnh kinh tế–xã hội/thiết bị (di động vs máy tính)** tại Việt Nam.
3. **Tiêu chí thành công xác lập trước (Primary Endpoint duy nhất = Bài kiểm tra rút AI trễ Ngày 14 trung lập định dạng):**
   - Quy tắc 3 vùng với `SESOI: d ≥ +0.30` (báo cáo song song *gain per hour*).
   - Tỷ lệ hoàn thành đến Ngày 14 ở nhóm bận rộn `≥ 65%` và không thấp hơn `C2` quá 10 điểm phần trăm.
   - Điểm đánh giá hồ sơ Tri Nhân thật vượt hồ sơ hoán vị giả (*placebo*) tối thiểu `+0.40 SD` (hoặc tỷ lệ nhận đúng hồ sơ thật `≥ 70%` so với mức ngẫu nhiên 50%).
4. **Chỉ số trung gian & Chỉ số năng lực thực sự:**
   - *Trung gian:* Tổng thời gian thực học, số lần bấm `Disputed`/đính chính hồ sơ, điểm tự chủ SDT, điểm thử nghiệm *placebo* Tri Nhân.
   - *Năng lực thực sự:* Điểm bài kiểm tra trung lập định dạng **Ngày 14** (rút AI + săn lỗi pha 35% mẫu sạch tính `d-prime/F1`) + chấm mù 1 vi-sản phẩm thực địa NDA-safe.
5. **Phép kiểm tra duy trì và chuyển giao:** Primary Endpoint đặt trực tiếp ở **Ngày 14** (trễ 7 ngày sau khi kết thúc tuần học).
6. **Điều kiện dừng hoặc bác bỏ:** `NO-GO` nếu `95% CI` ở Ngày 14 không đạt chuẩn `GO/REVISE`, HOẶC hồ sơ Tri Nhân không vượt hồ sơ hoán vị giả (bác bỏ `H5` ở mức sơ bộ), HOẶC tỷ lệ bỏ cuộc nhóm bận rộn cao hơn `C2` quá 15 điểm phần trăm.
7. **Nguồn lực cần thiết:** Bước 2.0: `10–15` người (`$0`). Bước 2.1 xác nhận đủ công suất: `N ≈ 470–540` tuyển mới (hoặc chạy phân tích Bayes tuần tự theo từng đợt `n = 120` có luật dừng tiền đăng ký rõ ràng).
8. **Rủi ro và giới hạn:** 7–14 ngày quá ngắn để tạo chuyển biến ở kỹ năng phức tạp `L5–L6`; thiên kiến tự chọn mẫu người tình nguyện.

---

### Khung 3 — Một tháng (30–60 ngày — Kiểm chứng Chuyển hóa `L4–L5` & Chống Lệ thuộc AI)
*Trọng tâm:* Kiểm chứng `H3` (chứng thực phân tầng không kỳ thị AI, chống teo kỹ năng kiểu Bastani 2025) trên 2 bối cảnh đối lập (1 *kind*, 1 *wicked*).

1. **Giả thuyết:**
   - `G3a (H3)`: Sau 30 ngày, Nhánh `T` đạt điểm **Ngày 60** (sau 30 ngày rút hỗ trợ chủ động) cao hơn `C1` và `C2 (Study Mode)` trên chuẩn trung lập định dạng và trên *Live Perturbation* / `d-prime` săn lỗi.
   - `G3b`: Tỷ lệ đồng thuận giữa *Calibrated Peer Review* và giám khảo chuyên gia đạt mức chấp nhận được (`ICC(2,k) ≥ 0.75`), chứng minh tính khả thi kinh tế mở rộng.
2. **Đối chứng:** RCT 3 nhánh (`T vs C1 vs C2 Study Mode`), phân tầng theo bối cảnh (Lập trình ứng dụng [*kind-heavy*] và Phân tích quyết định quản trị/kinh doanh [*wicked-heavy*]) và nhóm thu nhập/học vấn tại Việt Nam.
3. **Tiêu chí thành công xác lập trước (Primary Endpoint duy nhất = Điểm tổng hợp chuẩn hóa Ngày 60 của bài thi trung lập bên thứ ba + *Live Perturbation* chấm mù):**
   - Áp quy tắc 3 vùng (`GO` khi vượt cả `C1` và `C2` với `SESOI: d ≥ +0.35`, kiểm định phân cấp theo thứ tự `T vs C1` rồi `T vs C2` để kiểm soát sai lầm loại I).
   - Giám khảo mù đạt **`ICC(2,k)` *absolute agreement* ≥ 0.80** trên bản ghi đã lọc thuật ngữ đặc thù app.
   - Ngưỡng an toàn: không giảm điểm tự chủ SDT `≥ 0.25 SD` và không tăng tỷ lệ kiệt sức/lệ thuộc AI so với `C2`.
4. **Chỉ số trung gian & Chỉ số năng lực thực sự:**
   - *Trung gian:* Đường cong giảm gợi ý, lỗi lặp lại, *gain per hour*, log nhiễu chéo nhánh, chi phí đơn vị/người học (API + giờ chấm).
   - *Năng lực thực sự:* (1) Điểm bài thi trung lập bên thứ ba Ngày 60; (2) `d-prime/F1` săn lỗi pha 35% mẫu sạch; (3) Điểm *Live Perturbation* 15p rút AI (hoặc Biểu diễn `1B` cho kỹ năng *somatic*); (4) Chấm mù sản phẩm thực địa NDA-safe.
5. **Phép kiểm tra duy trì và chuyển giao:** Primary Endpoint đặt tại **Ngày 60** (độ trễ 30 ngày sau kết thúc can thiệp) trên bối cảnh biến thể mới; bắt buộc truy thu bài đo cả với người đã ngừng mở app.
6. **Điều kiện dừng hoặc bác bỏ:** `NO-GO` nếu ở Ngày 60 nhánh `T` bị cận trên `95% CI < +0.35` so với `C2 (Study Mode)` (tuyên bố chưa chứng minh được ưu thế trước AI gia sư hiện đại), HOẶC chi phí đơn vị vượt trần duy trì mà *Calibrated Peer Review* không đạt `ICC ≥ 0.75` so với chuyên gia.
7. **Nguồn lực cần thiết:** `N ≈ 470–540` tuyển mới (cho phân tích gộp đủ power 80% sau mất mẫu 30%), 2 giám khảo mù/lĩnh vực + người phỏng vấn trung tính tách biệt, thù lao hoàn thành bài đo Ngày 60 độc lập với việc dùng app, phân tích độc lập `ITT + Multiple Imputation + Lee bounds`.
8. **Rủi ro và giới hạn:** Mất mẫu khác biệt do nhánh `T` tốn nỗ lực hơn `C2`; rủi ro rò nhánh trong phỏng vấn (khắc phục bằng lọc thuật ngữ trước khi chấm).

---

### Khung 4 — Ba tháng (90–180 ngày — Phá Bình cảnh, Thực địa Ngoài Hệ thống & Khởi động Rút Giàn giáo)
*Trọng tâm:* Kiểm chứng thành quả thực địa ngoài hệ thống (`L5–L6`), khả năng tự học miền mới (*PFL*; Bransford & Schwartz, 1999) và khởi đầu pha rút giàn giáo nhận thức.

1. **Giả thuyết:**
   - `G4a`: Sau 90 ngày, tỷ lệ người học đạt **thành quả thực địa xác minh độc lập bên ngoài** và điểm bài kiểm tra *Preparation for Future Learning (PFL)* tại **Ngày 180** của `T` cao hơn `C1` và `C2`.
   - `G4b`: Trong nhóm người gặp bình cảnh (`L4–L5` muốn lên `L6`), quy trình chẩn đoán hành vi + phá tự động hóa sớm tạo bước nhảy thực địa cao hơn `C1/C2`.
2. **Đối chứng:** 3 nhánh `T vs C1 vs C2 (Study Mode)`, báo cáo kết quả **riêng biệt cho từng miền** (không giấu thất bại ở miền *wicked* bằng thành công ở miền *kind*).
3. **Tiêu chí thành công xác lập trước (Primary Endpoint = Điểm PFL trên chủ đề hoàn toàn mới & Tỷ lệ đạt thành quả thực địa NDA-safe tại Ngày 180):**
   - Áp quy tắc 3 vùng với `SESOI: +15 điểm phần trăm` (hoặc `d ≥ +0.40` trên điểm PFL trung lập).
   - Giám khảo mù `ICC(2,k) ≥ 0.80`; kiểm toán chi phí đơn vị nằm trong trần kinh tế bền vững (`H4`).
4. **Chỉ số trung gian & Chỉ số năng lực thực sự:**
   - *Trung gian:* Xu hướng giảm tần suất cần gợi ý nhận thức (Trục A) trong khi vẫn tôn trọng cấu trúc tự chọn (Trục B); tỷ lệ người học chuyển sang vai trò chấm ngang hàng (`T1`).
   - *Năng lực thực sự:* Hồ sơ thành quả thực địa bên thứ ba (gồm cả nhánh hợp tác nhóm `Collaborative` và `NDA-Safe`) + bài kiểm tra **PFL 60 phút** trên một lĩnh vực mới chưa từng học trong 90 ngày.
5. **Phép kiểm tra duy trì và chuyển giao:** Primary Endpoint đo tại **Tháng 6 (Ngày 180)** — sau 90 ngày rút can thiệp chủ động — bao gồm truy thu cả người đã dừng mở app.
6. **Điều kiện dừng hoặc bác bỏ:** `NO-GO` nếu hiệu ứng chỉ tồn tại trên bài kiểm tra nội bộ mà biến mất ở PFL/thành quả thực địa Tháng 6, HOẶC nếu phát hiện tác dụng phụ vượt ngưỡng an toàn (`+5pp` kiệt sức/lệ thuộc AI/hối tiếc nghiêm trọng so với `C2`).
7. **Nguồn lực cần thiết:** Thiết kế xác nhận đủ công suất cho báo cáo tách riêng 2 miền đòi hỏi quy mô nghiên cứu có tài trợ (`N ≈ 1.100–1.400` tính cả mất mẫu 35–40%); nếu triển khai theo nguồn lực cộng đồng, chạy theo **thiết kế Bayes tuần tự nhiều đoàn hệ** có tiền đăng ký quy tắc dừng rõ, tuyệt đối không công bố kết luận vượt quá sức mạnh mẫu hiện có.
8. **Rủi ro và giới hạn:** Biến cố đời sống lớn trong 6 tháng; thay đổi nhanh của mô hình AI nền làm dịch chuyển đường cơ sở của `C2`.

---

### Khung 5 — Dài hạn (1 năm đến 3–5+ năm — Kiểm chứng `H4` bằng *Randomized Fading* & Đạo đức Dữ liệu)
*Trọng tâm:* Kiểm chứng **Nghịch lý Tự lập 2 Trục (`H4`)** mà **không mắc lỗi nhân quả ngược (*post-treatment selection bias*)**, và kiểm toán an toàn dài hạn.

1. **Giả thuyết:**
   - `G5a`: Đoàn hệ đồng hành dài hạn có tốc độ mở rộng năng lực thực địa và PFL hằng năm cao hơn nhóm ghép cặp đối chứng (kèm phân tích độ nhạy nhiễu ẩn).
   - `G5b (Khắc phục lỗi nhân quả ngược Vòng 4 — Thiết kế *Randomized Fading*):** Trong số những người học **đã đạt cùng ngưỡng `L4` xác minh độc lập vào Tháng 6**, phân ngẫu nhiên vào 2 nhánh: **Nhánh `F1` (Rút giàn giáo nhận thức Trục A, giữ tự chọn Trục B)** vs **Nhánh `F0` (Duy trì giàn giáo nhận thức liên tục)**. Giả thuyết: sau 6–12 tháng tiếp theo, `F1` đạt điểm PFL và tự chủ thực địa tương đương hoặc cao hơn `F0` với mức phụ thuộc AI thấp hơn.
2. **Đối chứng:** Kết hợp (a) **RCT Rút Giàn giáo Ngẫu nhiên (`F1 vs F0`)** để kiểm chứng nhân quả sạch cho `H4`, và (b) **Nghiên cứu dọc bán thực nghiệm (*Difference-in-Differences* + *Propensity Matching* + *Rosenbaum sensitivity bounds* cho nhiễu ẩn)** hoặc *Randomized Encouragement Design* cho quỹ đạo 1–5 năm.
3. **Tiêu chí thành công xác lập trước:**
   - Tại thử nghiệm `F1 vs F0` (Tháng 12 & 18): `F1` không suy giảm điểm PFL quá biên không-kém-hơn (*non-inferiority margin* `-0.20 SD`) và vượt `F0` về chỉ số tự chủ thực địa / giảm lệ thuộc AI (`d ≥ +0.25`).
   - **Ngưỡng an toàn định lượng tiền đăng ký:** Tỷ lệ người gặp kiệt sức liên quan áp lực hệ thống, lệ thuộc cảm xúc *parasocial*, hoặc báo cáo hối tiếc lớn do bị dẫn sai hướng **không vượt quá +3 điểm phần trăm** so với đối chứng (và tỷ lệ sự cố rò rỉ dữ liệu nhạy cảm = **0**).
4. **Chỉ số trung gian & Chỉ số năng lực thực sự:**
   - *Trung gian:* Tỷ lệ tốt nghiệp Nhánh 4A (rời app tự lập có xác minh ngoài app) + Nhánh 4B (chuyển vai trò `T1–T3` phản biện ngang hàng), số lần tái kích hoạt khi mở ngành mới, chi phí vận hành/năm.
   - *Năng lực thực sự:* Đánh giá thực địa 360 độ/hồ sơ thành quả hằng năm (NDA-safe), bài kiểm tra **PFL** trên miền mới mỗi 12 tháng, thang tự chủ SDT và bài săn lỗi pha mẫu sạch chống teo kỹ năng.
5. **Phép kiểm tra duy trì và chuyển giao:** Theo dõi chủ động **ngay cả người đã ngừng sử dụng hệ thống** tại Tháng 18, 24, 36; áp dụng **phân tích độ nhạy trường hợp xấu nhất (*worst-case / tipping-point bounds*)** cho mọi ca mất dấu (tuyệt đối không tự gán người mất dấu là "đã tốt nghiệp").
6. **Điều kiện dừng hoặc bác bỏ:** `NO-GO` nếu `F1` thua `F0` vượt biên không-kém-hơn (bác bỏ `H4`), HOẶC vượt ngưỡng an toàn định lượng `+3pp` / xảy ra lệ thuộc cảm xúc hệ thống, HOẶC mô hình kinh tế không duy trì nổi chi phí biên sau 12 tháng mà buộc phải dùng cơ chế giữ chân gây nghiện.
7. **Nguồn lực cần thiết:** Đội ngũ nghiên cứu độc lập (không gắn thưởng KPI tăng trưởng/DAU), hội đồng đạo đức dữ liệu, kiểm toán bảo mật độc lập định kỳ, quỹ duy trì nghiên cứu dọc dài hạn.
8. **Rủi ro và giới hạn:** Thiên kiến sống sót (*survivorship bias*), nhiễu ẩn kinh tế–xã hội không quan sát hết được trong 3–5 năm, và tốc độ biến đổi công nghệ AI làm thay đổi căn bản định nghĩa kỹ năng nghề nghiệp trong thập kỷ tới.
