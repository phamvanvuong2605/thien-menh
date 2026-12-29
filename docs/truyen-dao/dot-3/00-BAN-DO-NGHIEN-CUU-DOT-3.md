# 00 — Bản Đồ Nghiên Cứu Đợt 3: Nhân Tài Thành Tựu

- **Công trình:** Thiên Mệnh — Truyền Đạo · 傳道 · Đợt 3 (*Nghiên cứu khoa học về sự hình thành và phát triển năng lực con người*)
- **Nhánh nghiên cứu:** `research/truyen-dao-03` (tách sạch từ checkpoint Đợt 2 `c8c8279` trên `research/truyen-dao-02`; bảo lưu nguyên vẹn Đợt 1 `71c22d0` / PR #77 và Đợt 2 `c8c8279` / PR #78)
- **Tầng hiện trạng:** **Tầng 1 — Nghiên cứu khoa học độc lập (đã qua Vòng 4 phản biện đối kháng 3 agent / 5 góc nhìn và Vòng 5 hiệu đính)** — chưa kiểm chứng thực địa với người học thật; không chứa giao diện hay tính năng sản phẩm mới.
- **Câu hỏi trung tâm:**
  > *Bằng cách nào một con người có thể phát triển từ chưa biết, đến hiểu biết, thực hành, làm chủ, sáng tạo và cuối cùng có khả năng tự phát triển vượt ra ngoài những gì từng được truyền thụ?*

---

## 1. Kiểm kê kế thừa & Xác minh công trình hiện có (Mục II)

Trước khi xây dựng lý thuyết mới, Đợt 3 kiểm kê trung thực những gì Đợt 1 (PR #77), Đợt 2 (PR #78) và Luyện Tâm Vòng 3 (`origin/research/luyen-tam-vong-3`) đã làm được — và quan trọng hơn, **những gì mới chỉ là giả thuyết hoặc có nguy cơ sai lệch nếu không được rà soát bằng khoa học**.

### 1.1. Phân loại trạng thái bằng chứng của tài sản kế thừa

| Tài sản kế thừa | Trạng thái kỹ thuật / tài liệu | Đã chứng minh thực nghiệm? | Điểm yếu / Giả định cần phản biện trong Đợt 3 |
| --- | --- | --- | --- |
| **Truyền Đạo Đợt 1** (`TD-01..TD-10`, `TDD-01..TDD-14`, PR #77) | 10 hồ sơ nghiên cứu + 3 nguyên mẫu HTML độc lập (Chủ đề A/B/C) | **Chưa.** Mới xác minh chạy kỹ thuật & tự kiểm logic, chưa có người thật học và giữ năng lực sau 7–30 ngày. | (1) Coi khung *Chùy Luyện* (Deliberate Practice) có thể mở rộng đồng đều cho mọi lĩnh vực — **sai lệch** theo Macnamara et al. (2018) khi áp sang các phán đoán mở (*wicked*). (2) Chưa làm rõ cơ chế phân biệt "đạt điểm bài tập" với "làm chủ ngoài đời thật". |
| **Truyền Đạo Đợt 2** (`TD-12..TD-17`, `TDD-15..TDD-18`, PR #78) | Tàng Kinh Các v1 (46 thẻ), 3 lộ trình chuyên môn, bộ thích ứng phá bình cảnh (5 loại), nguyên mẫu 7 ngày + kiểm định trình duyệt | **Chưa.** Đã chứng minh phần mềm hoạt động ổn định (229/229 test, 0 console error), **chưa** chứng minh giá trị gia tăng (value-added) với người thật so với tự học hoặc dùng AI hiện đại. | (1) Chẩn đoán bình cảnh 5 loại trong `TD-14` chủ yếu dựa vào tự báo cáo (self-report) ngắn — dễ bị nhiễu bởi lệch hiệu chuẩn siêu nhận thức. (2) Nguy cơ biến lộ trình 7 ngày thành "chuỗi nhiệm vụ gamified" nếu thiếu tiêu chuẩn chứng thực năng lực ngoài hệ thống. (3) Khung đối chứng `TD-17` còn sơ bộ, thiếu kiểm tra công suất thống kê và độ nhạy mất mẫu. |
| **Luyện Tâm Vòng 3** (`DECISIONS.md`: `M-02..M-07`, `D-01..D-15`) | Xác lập nguyên tắc không ép nhịp, không đánh đồng chuỗi ngày/điểm với trưởng thành, ngoại lệ ADHD (`D-15`), `0A Dưỡng Thân` bảo lưu thành tựu | **Định hướng thiết kế phù hợp khoa học**, nhưng vẫn là quyết định thiết kế, chưa có dữ liệu dọc từ người chơi Thiên Mệnh. | Cần đối chiếu chéo để đảm bảo hệ thống cảnh giới tu tiên không **vô tình ép** các năng lực khác bản chất vào một thang tuyến tính giả tạo, đồng thời giữ trọn ngoại lệ trợ năng cho nhóm ADHD/kiệt sức. |
| **Thiên Cơ, Tri Nhân, Văn Đạo** (di sản dự án) | Khung tư tưởng: *dẫn mà không ép, dạy mà không giảng, gợi mà không nói hộ, ngộ mà không định trước*; Thiên Cơ có chính kiến, người chơi có quyền bác bỏ | **Tư tưởng cốt lõi** (không tự ý sửa đổi tư tưởng dự án; chỉ xác định rõ *điều kiện biên sư phạm*). | "Gợi mà không nói hộ" **chỉ đúng ở vùng trình độ đã có kiến thức nền (`P1–P3`)**: với người hoàn toàn mới (`P0`) ở tri thức tương tác cao, hướng dẫn tối thiểu thường **kém hiệu quả hơn** hướng dẫn tường minh kèm ví dụ đã giải (Kirschner, Sweller & Clark, 2006; Renkl, 2014). |

### 1.2. Danh sách 6 giả định cũ đưa lên bàn mổ trong Đợt 3

1. **Giả định bị nghi vấn #1:** *Mọi lĩnh vực đều có thể áp dụng một vòng lặp chuẩn kiểu "Luyện tập có chủ đích → Đột phá" (10.000 giờ).* → Kiểm tra bằng Macnamara et al. (2014, 2018), Macnamara & Maitra (2019), Ullén et al. (2016), Kahneman & Klein (2009).
2. **Giả định bị nghi vấn #2:** *Học qua tư vấn Socrates / tự khám phá luôn ưu việt hơn hướng dẫn trực tiếp.* → Kiểm tra bằng Kirschner et al. (2006), Kalyuga (2007 — Expertise Reversal), Sinha & Kapur (2021 — điều kiện biên của Productive Failure).
3. **Giả định bị nghi vấn #3:** *Cá nhân hóa bằng nhãn kiểu tính cách / phong cách học (VARK, MBTI, căn cốt cố định) giúp học tốt hơn.* → Kiểm tra bằng Pashler et al. (2008), Rogowsky et al. (2015, 2020).
4. **Giả định bị nghi vấn #4:** *Các kỹ năng tư duy tổng quát (logic chung, trò chơi rèn não, nhiệm vụ giả lập trong làng) tự động chuyển giao sang công việc phức tạp ngoài đời.* → Kiểm tra bằng Barnett & Ceci (2002), Sala & Gobet (2017), Sala et al. (2019).
5. **Giả định bị nghi vấn #5:** *Có AI đồng hành là mặc nhiên tăng tốc phát triển năng lực.* → Kiểm tra bằng bằng chứng hai chiều: Bastani et al. (2025, *PNAS*), Budzyń et al. (2025, *Lancet Gastroenterology & Hepatology*), Sharma et al. (2023/2024), Buçinca et al. (2021) vs Kestin, Miller et al. (2025, *Nature Scientific Reports*).
6. **Giả định bị nghi vấn #6:** *Mọi năng lực con người có thể xếp gọn vào cùng một hệ thống cảnh giới tuyến tính (kể cả cảnh giới SRL tổng quát).* → Kiểm tra liên ngành qua 6 bối cảnh trong Deliverable `F`, `H` và `01-DOI-CHUNG-LIEN-NGANH-6-BOI-CANH.md`.

---

## 2. Cấu trúc 4 Trụ cột & Bản đồ các sản phẩm bàn giao (A–I)

| Sản phẩm | Tệp đích trong `docs/truyen-dao/dot-3/` | Trụ cột / Yêu cầu tương ứng |
| --- | --- | --- |
| Bản đồ Vòng 1 | [`00-BAN-DO-NGHIEN-CUU-DOT-3.md`](00-BAN-DO-NGHIEN-CUU-DOT-3.md) | Mục II & XI (Vòng 1) |
| **A** | [`A-TONG-LUAN-KHOA-HOC-TRUYEN-THU.md`](A-TONG-LUAN-KHOA-HOC-TRUYEN-THU.md) | Trụ cột 1 — Khoa học truyền thụ (14+ nhánh + khung định tuyến `P×K×G×C`) |
| **B** | [`B-TONG-LUAN-HINH-THANH-NANG-LUC.md`](B-TONG-LUAN-HINH-THANH-NANG-LUC.md) | Trụ cột 2 — Khoa học hình thành năng lực (`L1–L8` + trục sư phạm trực giao `T1–T3`) |
| **C** | [`C-TONG-LUAN-CHUYEN-GIAO-THUC-TIEN.md`](C-TONG-LUAN-CHUYEN-GIAO-THUC-TIEN.md) | Trụ cột 3 — Chuyển giao thực tiễn, 6 ca điển hình & chứng thực phân tầng kỷ nguyên AI |
| **D** | [`D-TONG-LUAN-DAN-DAO-DAI-HAN.md`](D-TONG-LUAN-DAN-DAO-DAI-HAN.md) | Trụ cột 4 — Dẫn đạo cá nhân hóa dài hạn (1–5–10+ năm, đạo đức dữ liệu & bối cảnh Việt Nam) |
| Đối chứng & Phản biện | [`01-DOI-CHUNG-LIEN-NGANH-6-BOI-CANH.md`](01-DOI-CHUNG-LIEN-NGANH-6-BOI-CANH.md) | Mục VII (6 lĩnh vực × 6 phương pháp) & Mục IX (8 phép thử phản biện trung tâm) |
| **E** | [`E-DAI-BANG-PHUONG-PHAP-TRUYEN-DAO.md`](E-DAI-BANG-PHUONG-PHAP-TRUYEN-DAO.md) | Mục X.E — Đại bảng phương pháp truyền đạo (đủ 10 trường + tách 3 loại chi phí) |
| **F** | [`F-DAI-BANG-HINH-THANH-NANG-LUC.md`](F-DAI-BANG-HINH-THANH-NANG-LUC.md) | Mục X.F — Đại bảng hình thành năng lực (`L1–L8` + trục `T1–T3`, đủ 8 cột) |
| **G** | [`G-CHUONG-TRINH-KIEM-CHUNG.md`](G-CHUONG-TRINH-KIEM-CHUNG.md) | Mục X.G — Chương trình kiểm chứng 5 khung thời gian (Pilot → Powered RCT, 0 dữ liệu giả lập) |
| **H** | [`H-LIEN-KET-THIEN-MENH.md`](H-LIEN-KET-THIEN-MENH.md) | Mục X.H — Hồ sơ liên kết 9 hợp phần + quyết toán đầy đủ `TDD-01..TDD-18` & Luyện Tâm |
| **I** | [`I-SO-CHUNG-CU-VA-VAN-DE-MO.md`](I-SO-CHUNG-CU-VA-VAN-DE-MO.md) | Mục VIII & X.I — Sổ chứng cứ 10 trường (`E01–E34`) + Mâu thuẫn + Giả thuyết `H1–H6` + Vấn đề mở |
| Nhật ký | [`NHAT-KY-NGHIEN-CUU.md`](NHAT-KY-NGHIEN-CUU.md) | Mục XI & XII — Nhật ký 6 vòng, biên bản phản biện độc lập Vòng 4 & hiệu đính Vòng 5 |
| Chắt lọc Vòng 6 | [`README.md`](README.md) | Mục XI (Vòng 6) — Những phát hiện cốt lõi nhất cho con người và Thiên Mệnh |

---

## 3. Sổ Đăng Ký Thống Nhất 6 Giả Thuyết Có Thể Bác Bỏ (`H1–H6`)

Mọi mô hình/kiến trúc mới do Đợt 3 đề xuất được đồng bộ 1–1 tại đây và tại [`I-SO-CHUNG-CU-VA-VAN-DE-MO.md`](I-SO-CHUNG-CU-VA-VAN-DE-MO.md) (Phần III), gắn nhãn `[Giả thuyết đề xuất]` và kèm điều kiện bác bỏ định lượng rõ:

1. **`H1 [Giả thuyết đề xuất]` — Quy tắc Định tuyến 4 Trục (`P × K × G × C`):** Điều chỉnh phương pháp truyền thụ theo kiến thức nền (`P0–P3`), bản chất tri thức (`K`), mục tiêu đầu ra (`G`) và hoàn cảnh (`C`) tạo kết quả duy trì trễ và chuyển giao tốt hơn phương pháp đồng nhất (chỉ Socrates hoặc chỉ giảng trực tiếp) hoặc trợ lý AI không thích ứng tải nhận thức.
   - *Điều kiện bác bỏ:* Nếu trong thực nghiệm đủ sức mạnh thống kê (xem `G`), nhánh định tuyến `P × K × G × C` không vượt trội nhóm đối chứng phương pháp đồng nhất hoặc nhóm AI chế độ Gia sư chuẩn (Study Mode) ở bài kiểm tra trễ trung lập định dạng (khoảng tin cậy 95% của cỡ hiệu ứng chứa `0` hoặc nằm dưới ngưỡng thực dụng `SESOI`).
2. **`H2 [Giả thuyết đề xuất]` — Phân đôi Chiến lược Luyện tập theo *Tiểu kỹ năng* *Kind* vs *Wicked* & Mô hình `L1–L8` + Trục `T1–T3`:** Phân rã từng lĩnh vực xuống cấp tiểu kỹ năng (*Kind* dùng Worked Examples/Interleaving/Deliberate Practice; *Wicked* dùng Adaptive Expertise/Pre-mortem/Decision Journal) và theo dõi năng lực qua 8 mức thực thi `L1–L8` tách rời trục sư phạm `T1–T3` dự đoán hiệu suất thực địa tốt hơn áp đồng nhất một công thức luyện tập hay một thang tuyến tính duy nhất.
   - *Điều kiện bác bỏ:* Nếu dữ liệu thực địa cho thấy việc phân rã tiểu kỹ năng không cải thiện chuyển giao ở các nhiệm vụ mở (*wicked*) so với luyện lặp đơn nhất, hoặc đo lường `L1–L8` không đạt độ tin cậy giám khảo (`ICC(2,k) < 0.75`) / tính hợp lệ cấu trúc.
3. **`H3 [Giả thuyết đề xuất]` — Khung Chứng Thực Phân Tầng Kỷ Nguyên AI (Không kỳ thị AI):** Kết hợp sản xuất có công cụ hợp pháp với kiểm định phân tầng (Bảo vệ quyết định có *Live Perturbation* / Biểu diễn thực hành `1B`, Săn lỗi pha 30–40% mẫu sạch tính `d-prime/F1`, Biến thể rút AI trễ, Đánh giá ngang hàng hiệu chuẩn + chọn mẫu thực địa) phân biệt được *AI khuếch đại năng lực* với *AI che giấu thiếu hụt / gây teo kỹ năng* mà vẫn giữ chi phí biên khả thi.
   - *Điều kiện bác bỏ:* Nếu người học vượt qua khung chứng thực vẫn thất bại có hệ thống ở bài toán thực địa trung lập bên thứ ba, hoặc chi phí kiểm định/người học vượt trần kinh tế duy trì được của dự án.
4. **`H4 [Giả thuyết đề xuất]` — Nghịch lý Tự lập 2 Trục (Rút Giàn giáo Nhận thức vs Cấu trúc Tự chọn):** Chủ động rút *giàn giáo nhận thức* (cognitive scaffolding) ngay khi người học đạt ngưỡng xác minh độc lập `L4` — trong khi vẫn cho phép giữ tự nguyện *cấu trúc điều hành* (cho người bận/ADHD/kiệt sức) và công nhận hai nhánh tốt nghiệp (tự lập rời app hoặc chuyển sang vai trò cộng đồng `T1–T3`) — tạo quỹ đạo tự học dài hạn tốt hơn duy trì dẫn dắt nhận thức liên tục.
   - *Điều kiện bác bỏ:* Trong thử nghiệm rút giàn giáo ngẫu nhiên (*randomized fading*) sau khi người học đạt `L4` xác minh độc lập, nếu nhóm rút giàn giáo nhận thức bị suy giảm hiệu suất trên bài toán mới (*PFL*) hoặc tăng tỷ lệ bỏ cuộc/tổn hại tự chủ (sau khi áp phân tích độ nhạy trường hợp xấu nhất cho nhóm mất dấu) so với nhóm duy trì giàn giáo nhận thức.
5. **`H5 [Giả thuyết đề xuất]` — Kiến trúc Mô hình Người học 5 Lớp có Time-Decay Phân tầng & Cách ly Suy luận:** Tách 5 lớp nhận thức luận (Quan sát / Tự báo cáo / Nhận định có bằng chứng song chiều / Giả thuyết / Chưa biết), gắn time-decay phân tầng theo loại tri thức, cách ly ngữ cảnh nhạy cảm khỏi prompt đánh giá kỹ thuật và tách 2 cơ chế ghi đè (1 chạm cho mục tiêu vs `Disputed + Challenge-Out` cho năng lực) giúp giảm đồng thời sai số chẩn đoán, ảo giác tin mù XAI và xu nịnh AI.
   - *Điều kiện bác bỏ:* Nếu người học không phân biệt được hồ sơ Tri Nhân thật với hồ sơ hoán vị giả (*placebo/yoked profile* — hiệu ứng Barnum), hoặc nếu cơ chế hiện bằng chứng làm *tăng* lệ thuộc mù quáng vào nhận định sai của AI (kiểu Buçinca et al., 2021), hoặc làm tỷ lệ đồng thuận xu nịnh tăng sau khi bấm bác bỏ.
6. **`H6 [Giả thuyết đề xuất]` — Tách Tuyệt đối Thế giới Tu Tiên khỏi Đo lường Năng lực (`Metaphor Kill Switch`):** Cắt đứt hoàn toàn mọi thanh "Cảnh giới tu hành" khỏi đo lường năng lực chuyên môn hay SRL tổng quát (chỉ giữ tùy chọn không gian tĩnh tâm/biểu tượng nếu người học muốn bật) giúp loại bỏ tải ngoại sinh và tâm lý cày cấp mà không làm giảm hiệu quả thực chất.
   - *Điều kiện bác bỏ:* Nếu thử nghiệm A/B đối chứng cho thấy lớp vỏ tu tiên (dù tách khỏi điểm số) vẫn làm tăng tải ngoại sinh đo bằng thang Leppink (2013) hoặc làm giảm tỷ lệ chuyển giao thực địa so với giao diện thuần khoa học không biểu tượng → kích hoạt *Metaphor Kill Switch* (tắt mặc định lớp tu tiên trong luồng Truyền Đạo).

---

## 4. Quy tắc liêm chính khoa học áp dụng xuyên suốt Đợt 3

1. **Không bịa nguồn, không bịa DOI, không bịa cỡ hiệu ứng hay tỷ lệ cảm tính:** Mọi nguồn học thuật trong `A–I` đều được xác minh trực tiếp qua tìm kiếm học thuật (PubMed, PMC, ERIC, arXiv, DOI, nhà xuất bản) và lưu đủ 10 trường tại [`I-SO-CHUNG-CU-VA-VAN-DE-MO.md`](I-SO-CHUNG-CU-VA-VAN-DE-MO.md).
2. **Không đánh đồng tương quan giữa-người với nhân quả trong-người:** Phân biệt rành mạch RCT / tổng quan thực nghiệm với nghiên cứu quan sát (`Budzyń et al., 2025`) và phương sai tương quan giữa các cá nhân (`Macnamara et al., 2014/2018`).
3. **Không dùng vỏ tu tiên để che lỗ hổng khoa học:** Mọi nhận định trong `A–G` và `I` phải đứng vững hoàn toàn ngay cả khi xóa sạch mọi thuật ngữ tu tiên. Phần chuyển ngữ sang Thiên Mệnh và quyết toán `TDD-01..TDD-18` được tách biệt rõ tại [`H-LIEN-KET-THIEN-MENH.md`](H-LIEN-KET-THIEN-MENH.md).
4. **Không giả lập dữ liệu người thật & không thổi phồng công suất thống kê:** Chương trình kiểm chứng tại [`G-CHUONG-TRINH-KIEM-CHUNG.md`](G-CHUONG-TRINH-KIEM-CHUNG.md) phân tách trung thực giữa *Pilot khả thi* và *RCT đủ công suất (`power ≥ 80%`)*, không tạo số liệu giả định.
