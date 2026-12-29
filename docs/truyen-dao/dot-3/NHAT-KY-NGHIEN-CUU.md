# Nhật Ký Nghiên Cứu — Truyền Đạo · 傳道 · Đợt 3 (Nhân Tài Thành Tựu)

- **Nhánh:** `research/truyen-dao-03` (tách sạch từ `c8c8279` trên `research/truyen-dao-02`; bảo lưu nguyên vẹn Đợt 1 `71c22d0` và Đợt 2 `c8c8279`)
- **Phạm vi kỹ thuật:** Chỉ nghiên cứu khoa học và tài liệu học thuật dưới `docs/truyen-dao/dot-3/` (kèm con trỏ ngắn tại `docs/truyen-dao/README.md` và `RESEARCH-MAP.md`). Không chỉnh sửa mã sản phẩm chính, không thêm giao diện hay nguyên mẫu mới.
- **Quy trình 6 vòng (theo Mục XI):** Khảo cứu & Xác lập câu hỏi → Nghiên cứu chuyên sâu 4 Trụ cột → Tổng hợp liên ngành & Đại bảng → Phản biện độc lập 5 góc nhìn → Hiệu đính toàn diện → Chắt lọc, Kiểm định & Bàn giao Draft PR.

---

## Vòng 1 — Khảo cứu và Xác lập câu hỏi (Hoàn thành)

- **Kiểm tra trạng thái GitHub & kế thừa:** Xác nhận PR #77 (`71c22d0`), PR #78 (`c8c8279`, 0 bình luận mới), `DECISIONS.md` (`TDD-01..TDD-18`) và `origin/research/luyen-tam-vong-3:docs/luyen-tam/DECISIONS.md`.
- **Xác minh nguồn học thuật đợt đầu:** 32+ công trình qua tìm kiếm trực tiếp PubMed/PMC/ERIC/DOI/nhà xuất bản.
- **Sản phẩm:** [`00-BAN-DO-NGHIEN-CUU-DOT-3.md`](00-BAN-DO-NGHIEN-CUU-DOT-3.md) xác lập 6 giả định cũ cần phản biện và bộ giả thuyết có thể bác bỏ.

---

## Vòng 2 — Nghiên cứu chuyên sâu 4 Trụ cột (Hoàn thành)

- Hoàn tất bản thảo đầy đủ 4 tổng luận khoa học:
  - [`A-TONG-LUAN-KHOA-HOC-TRUYEN-THU.md`](A-TONG-LUAN-KHOA-HOC-TRUYEN-THU.md) (Trụ cột 1)
  - [`B-TONG-LUAN-HINH-THANH-NANG-LUC.md`](B-TONG-LUAN-HINH-THANH-NANG-LUC.md) (Trụ cột 2)
  - [`C-TONG-LUAN-CHUYEN-GIAO-THUC-TIEN.md`](C-TONG-LUAN-CHUYEN-GIAO-THUC-TIEN.md) (Trụ cột 3)
  - [`D-TONG-LUAN-DAN-DAO-DAI-HAN.md`](D-TONG-LUAN-DAN-DAO-DAI-HAN.md) (Trụ cột 4)

---

## Vòng 3 — Tổng hợp liên ngành, Đại bảng, Kiểm chứng & Chứng cứ (Hoàn thành)

- Hoàn tất 6 hồ sơ tổng hợp:
  - [`01-DOI-CHUNG-LIEN-NGANH-6-BOI-CANH.md`](01-DOI-CHUNG-LIEN-NGANH-6-BOI-CANH.md) (6 lĩnh vực × 6 phương pháp + 8 phép thử phản biện trung tâm)
  - [`E-DAI-BANG-PHUONG-PHAP-TRUYEN-DAO.md`](E-DAI-BANG-PHUONG-PHAP-TRUYEN-DAO.md) (Đại bảng phương pháp 10 trường)
  - [`F-DAI-BANG-HINH-THANH-NANG-LUC.md`](F-DAI-BANG-HINH-THANH-NANG-LUC.md) (Đại bảng hình thành năng lực 8 cột)
  - [`G-CHUONG-TRINH-KIEM-CHUNG.md`](G-CHUONG-TRINH-KIEM-CHUNG.md) (Nghị định thư 5 khung thời gian, 0 dữ liệu giả lập)
  - [`H-LIEN-KET-THIEN-MENH.md`](H-LIEN-KET-THIEN-MENH.md) (Liên kết 9 hợp phần Thiên Mệnh & kiểm toán Đợt 1–2)
  - [`I-SO-CHUNG-CU-VA-VAN-DE-MO.md`](I-SO-CHUNG-CU-VA-VAN-DE-MO.md) (Sổ chứng cứ 10 trường & vấn đề mở)

---

## Vòng 4 — Phản biện độc lập song song 5 Góc nhìn (Hoàn thành)

- **Phương thức thực tế:** Huy động đồng thời **3 subagent `research` độc lập** (chế độ chỉ đọc, không chia sẻ ngữ cảnh với nhau) phủ trọn 5 góc nhìn bắt buộc theo Mục XI:
  1. **Reviewer 1 (`Cognitive Science and Psychometrics Reviewer` — Góc nhìn 1 & 2):** Thẩm định `A, B, E, F, G, I`. Phát hiện **5 `[CRITICAL]`**, **10 `[MAJOR]`**, và nhóm `[MINOR]` trọng yếu: dịch sai *Germane Processing* thành "tài nguyên sinh học"; số bịa `1.000 giờ vs 200 giờ` ở `B`; trộn trục sư phạm `L9` lên đỉnh `L8`; khóa tuần tự 5 Pha trái với hồ sơ răng cưa; thiếu ánh xạ `P0–P3 ↔ L1–L8` & bỏ quên Trục `G`; đặt sai vị trí *Productive Failure* và *Mastery Learning*; miscite `VanLehn (2011)` cho Socrates; **thiếu công suất thống kê nghiêm trọng (`power 18–48%`)** ở `G` Khung 1–4; dùng sai thang `Paas` đo tải ngoại sinh; lỗi *teaching-to-the-test*, *Barnum effect*, nhân quả ngược ở `G5b`; và thiếu 11+ nguồn/URL gốc trong `I`.
  2. **Reviewer 2 (`Cross-Domain Practical Feasibility Reviewer` — Góc nhìn 3):** Thẩm định `C, 01, E, F, H` (đối chiếu `DECISIONS.md` & `BANG-NANG-LUC-DAN-DAO.md`). Phát hiện **7 `[CRITICAL]`**, **5 `[MAJOR]`**, **1 `[MINOR]`**: mâu thuẫn Vi-Chu Kỳ 15–20p với Chứng thực 4 tầng; thiên kiến trí thức văn phòng tự do (thiếu đường vào chi phí thấp & điểm mù ASR khoan dung phát âm ở Ngoại ngữ); phân loại *Kind/Wicked* quá thô ở cấp ngành; lỗ hổng gian lận (lọc mẫu sạch Tầng 2, *Live Perturbation* Tầng 1), thiên kiến LLM-as-a-Judge & phá sản chi phí đơn vị của Tầng 1–4; thiếu nhánh *Somatic* (*Verbal Overshadowing*), năng lực hợp tác nhóm, *NDA-Safe*, *AI Orchestration* và *Unlearning*; `H` tuồn lại thang tuyến tính qua "Cảnh giới SRL", bẻ nghĩa Văn Đạo ở `P0`, và thiếu bảng quyết toán đầy đủ `TDD-01..TDD-18` + ngoại lệ ADHD + biên giới Offline `$0`.
  3. **Reviewer 3 (`Longitudinal Autonomy and Data Ethics Reviewer` — Góc nhìn 4 & 5):** Thẩm định `00, D, 01, H, I`. Phát hiện **6 `[CRITICAL]`**, **7 `[MAJOR]`**, **4 `[MINOR]`**: rò rỉ suy diễn ngầm (*inference leakage*) & bảo mật trên giấy; nghịch lý tin mù XAI & xung đột giữa chống xu nịnh với bác bỏ 1 chạm; bài toán *Cold-Start*; lỗi *time-decay* đồng nhất 30–90 ngày; giáo điều hóa *fading* gây hại cho người cần cấu trúc/ADHD/kiệt sức; thiếu *Anti-Parasocial Guardrail* & kiến trúc kinh tế cho `H4`; đối chứng người rơm `C2` (bỏ qua AI Study Mode 2025–2026); sót 4 nguồn gây hại ở Phép thử 7; không nhất quán đăng ký `[Giả thuyết đề xuất]` (`H1–H6`); và bối cảnh Việt Nam bị đẩy thành chú thích cuối trang.

---

## Vòng 5 — Hiệu đính toàn diện (Hoàn thành)

- **Xác minh bổ sung học thuật:** Tìm kiếm và xác minh trực tiếp thêm 14 tác giả/DOI/URL gốc (*Leppink 2013, Theobald 2021, Bransford & Schwartz 1999, Chinn & Brewer 1993, Schooler & Engstler-Schooler 1990, Shulman 1986, Sharma et al. 2023/2024, Buçinca et al. 2021, Button et al. 2013, Hofer et al. 2022, Macnamara 2014/2018, Kulik 1990, Credé 2017, Honicke & Broadbent 2016*).
- **Toàn bộ 11 tệp nghiên cứu (`00`, `01`, `A–I`) đã được hiệu đính đồng bộ để xử lý 100% phát hiện Critical & Major của Vòng 4:**
  1. `00` & `I`: Đồng bộ 1–1 sổ đăng ký 6 giả thuyết bác bỏ được (`H1–H6`); sửa toàn bộ lỗi trích dẫn/URL `E01, E08, E13, E14, E16, E20, E24, E25` và bổ sung 8 mục đủ 10 trường **`E27–E34`**.
  2. `A` & `E`: Sửa *Germane Processing* → "Xử lý sinh lược đồ / Tải hữu ích"; chỉnh sắc thái WM, Cepeda dưới tuyến tính, Bjork nghịch đảo, K-12 vs người lớn (Theobald 2021), *Conceptual Change* (Chinn & Brewer 1993), ICAP Interactive; bổ sung 4 cơ chế còn thiếu (*Peer Instruction, Contrasting Cases, Dual Coding, Implementation Intentions*); lập bảng ánh xạ `P0–P3 ↔ L1–L8` và ma trận 4 trục hoàn chỉnh (đưa Productive Failure về `P1 × K-Concept`); tách 3 loại chi phí ở `E` và đồng bộ 100% nhãn bằng chứng với `I`.
  3. `B` & `F`: Xóa tỷ lệ bịa `1.000 vs 200 giờ`; tách cấu trúc 2 trục trực giao **`L1–L8`** + **Trục Sư phạm `T1–T3` (Shulman 1986 PCK)**; bỏ khóa cổng tuần tự cứng ở Vùng I–II; làm rõ sắc thái *between-person vs within-person* ở Macnamara (2018) và cảnh báo giảm hoàn thành tự nhịp ở Kulik (1990); chuẩn hóa độ trễ và số lượng bài giảm *task-sampling variance*.
  4. `C` & `01`: Chuyển phân loại *Kind/Wicked* xuống **cấp tiểu kỹ năng**; thêm *Đường vào chi phí thấp* cho cả 6 lĩnh vực, điểm mù ASR Ngoại ngữ, loại nghề vật lý khỏi chứng thực độc lập; bổ sung Ca #6 (*Unlearning*), Bảng Quyết định Phó thác (*Keep-Human Floor / Safe-to-Offload / AI Orchestration*), Tầng 1A *Live Perturbation* + Tầng 1B *Somatic* (*Verbal Overshadowing*), Tầng 2 pha 30–40% mẫu sạch (`d-prime/F1`), nhánh *Collaborative*, giao thức *NDA-Safe*, giới hạn *LLM-as-a-Judge* & *Offline `$0`*, **Kiến trúc Kinh tế Chứng thực Phân tầng (*Calibrated Peer Review* + *spot-audit*)**, *Micro-to-Milestone* cho người bận, và vá toàn bộ 8 Phép thử bác bỏ (đối chứng AI Study Mode, đủ 10 nguồn gây hại ở Phép thử 7).
  5. `D`: Bổ sung *Cold-Start Protocol*, *Threat Model & Cách ly Suy luận*, *Ephemeral Reflection*, *Cascading Invalidation*, ghi đè 2 bước + bằng chứng song chiều chống tin mù XAI/xu nịnh, *Time-Decay phân tầng*, **Rút giàn giáo 2 Trục** (bảo vệ ngoại lệ ADHD & tái giàn giáo khi kiệt sức), *Anti-Parasocial Guardrail*, 2 nhánh tốt nghiệp (`4A/4B`) + 3 kiến trúc kinh tế cho `H4`, và **Mục 3.3 riêng về thực tại kinh tế–văn hóa Việt Nam**.
  6. `G`: Đại tu toán học công suất (`power ≥ 80%`, `Button et al. 2013`), tách Cổng Tầng 4a (`TDD-14` Pilot `$0`, `N=10–15`) khỏi Powered RCT (`Crossover` ở Khung 1), quy tắc dừng 3 vùng `Go/Revise/No-Go`, 1 Primary Endpoint trễ/khung, thang **Leppink (2013)**, đối chứng `C2` nâng cấp Study Mode, bài thi trung lập bên thứ ba, *placebo* Tri Nhân, `ICC(2,k) ≥ 0.80`, `ITT + MNAR Lee bounds`, và **`Randomized Fading` ở Khung 5** khắc phục lỗi nhân quả ngược.
  7. `H`: Gỡ bỏ hoàn toàn "Cảnh giới = SRL tổng quát", thêm *Metaphor Kill Switch (`H6`)*, tuyên bố thẳng biên giới `P0` của Văn Đạo, và bổ sung **Bảng Quyết toán đầy đủ `TDD-01..TDD-18` & `Luyện Tâm Vòng 3`**.

---

## Vòng 6 — Chắt lọc, Tự kiểm định & Bàn giao Draft PR (Hoàn thành)

- **Bản chắt lọc:** Viết [`README.md`](README.md) đúc kết 7 nguyên lý cốt lõi cho câu hỏi trung tâm và 5 thay đổi trọng yếu đối với Thiên Mệnh so với Đợt 1–2; bổ sung con trỏ không xâm lấn tại `docs/truyen-dao/README.md` và `docs/truyen-dao/RESEARCH-MAP.md`.
- **Tự kiểm định toàn vẹn:** Xác nhận 0 thay đổi ngoài `docs/truyen-dao/`, `npm test` vượt 100%, `npm run check:build` khớp 100%, không còn lỗi thuật ngữ/trích dẫn sót từ Vòng 4, và giữ nguyên trạng thái trung thực **Tầng 1 — Nghiên cứu khoa học**.
- **Bàn giao:** Đẩy nhánh độc lập `research/truyen-dao-03` và mở Draft PR riêng trên GitHub (không merge vào `main`).
