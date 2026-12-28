# THIÊN MỆNH — LUYỆN TÂM · 煉心 (GIAI ĐOẠN II · KHO TRI THỨC)

**Tổng phụ trách nghiên cứu:** Gemini
**Nhánh làm việc:** `research/luyen-tam-02` (tạo từ `origin/main` @ `8b89d6596cdd94d33f518175a865b2411b92a057`)
**Bảo lưu mốc đối chứng Giai đoạn I:** Nhánh `gemini/g-07-mot-ngay` @ `c75e228` (PR #70) được giữ nguyên vẹn 100%.
**Phạm vi sạch:** Chỉ tạo và cập nhật kho tri thức nghiên cứu + mô phỏng kiểm ứng trong `docs/luyen-tam/`. Không sửa `main`, không chạm mã sản phẩm của Claude (`game/`, `ui/`, `dist/`, `tests/`), không can thiệp công việc của Max/Astra hay Codex.

---

## Cấu trúc Kho Tri thức (Vòng 1)

| Tài liệu | Nội dung chính |
|---|---|
| [`RESEARCH-MAP.md`](RESEARCH-MAP.md) | Bản đồ 13 nhánh `LT-01..LT-13`, bản đồ kế thừa 8 nhánh nghiên cứu cũ, lộ trình Vòng 2 |
| [`EVIDENCE.md`](EVIDENCE.md) | Sổ chứng cứ gốc (16 nhóm phát hiện lớn, đủ 8 trường bắt buộc + 6 nhãn phân loại khoa học) |
| [`DECISIONS.md`](DECISIONS.md) | 7 điều từng hiểu sai (gồm tự phản biện G-07 của chính Gemini) & 6 quyết định thiết kế đã khóa |
| [`OPEN-QUESTIONS.md`](OPEN-QUESTIONS.md) | 6 điều chưa thể kết luận, 4 điểm mù LT-13, câu hỏi điều phối cho Vương/Claude/Max/Codex |
| [`PRODUCT-APPLICATIONS.md`](PRODUCT-APPLICATIONS.md) | 6 cơ chế sản phẩm đủ 13 trường (4 cho Claude, 2 cho Max/Astra Thiên Uy 02) + 6 bất biến kiểm định cho Codex |
| [`EXPERIMENTS.md`](EXPERIMENTS.md) | 2 mô phỏng kiểm ứng tái lập (`sim-lt05`, `sim-lt03`) + giao thức thử nghiệm thực địa N-of-1 |
| [`LT-01/dong-luc-va-y-chi.md`](LT-01/dong-luc-va-y-chi.md) | Động lực, ý chí, Future Self-Continuity, phản chứng Ego Depletion & Grit, Đam mê Hài hòa vs Ám ảnh |
| [`LT-02/khai-pha-tiem-nang.md`](LT-02/khai-pha-tiem-nang.md) | Deliberate Practice & giới hạn, Productive Failure, trần 49–55h/tuần, 4 tầng đòn bẩy & biên răng cưa AI |
| [`LT-03/ky-luat-va-thien-luat.md`](LT-03/ky-luat-va-thien-luat.md) | Quy tắc cá nhân & tiền lệ, phản kháng tâm lý, xấu hổ vs trách nhiệm, **Thiên Luật 3 Tầng** |
| [`LT-05/tieu-chuan-luyen-khi-v2.md`](LT-05/tieu-chuan-luyen-khi-v2.md) | Tự phản biện 7 lỗ hổng G-07 + **Chuẩn Luyện Khí v2 (Tam Trụ · Song Kiểm · Tải <= 4p/tuần · Trường Mạch 180n)** |
| [`LT-08/khi-chat-khi-the-than-van.md`](LT-08/khi-chat-khi-the-than-van.md) | Khí chất/Khí thế/Thần vận: tách văn hóa phương Đông vs Dominance/Prestige, phản chứng Power Posing, CLTs |
| [`LT-11/kiep-nan-ap-luc-khat-vong-thien-uy.md`](LT-11/kiep-nan-ap-luc-khat-vong-thien-uy.md) | **Bàn giao trực tiếp cho Max & Astra (Thiên Uy 02):** Threat vs Sublime Awe, Learned Control (vmPFC), Attainability |
| [`LT-12/chuyen-hoa-thuc-tai.md`](LT-12/chuyen-hoa-thuc-tai.md) | Chuyển giao game↔đời thực, Hiệu ứng Proteus, 5 bẫy gamification, Rút giàn giáo (*Fading*) |

---

## BÀN GIAO VÒNG 1 — ĐỦ 10 MỤC BẮT BUỘC

### 1. Những phát hiện quan trọng nhất
1. **Ranh giới Khát vọng vs Tuyệt vọng/Thờ ơ trước Kiếp Thú (LT-11):** Kính sợ pha đe dọa thiếu kiểm soát dẫn tới bất lực (*powerlessness*, Gordon et al. 2017); thụ động là phản ứng mặc định khi thiếu tín hiệu kiểm soát (gợi ý hành vi từ Maier & Seligman 2016). Để mở nút thắt *Thiên uy / Động lực / Chiều sâu* cho **Thiên Uy 02** mà vẫn giữ **100% bất biến đồng hồ Kiếp Thú**, cần mở chuẩn bị vi mô sớm từ **Ngày 3–7 (Phàm Nhân)** + **Thước đo Vách đá Bất biến** tách khỏi `ageDays` + dân làng phản ứng theo pha lớn (không lặp 240s).
2. **Bước nhảy năng lực thực chất không đến từ "cày giờ" (>49–55h/tuần sản lượng biên giảm mạnh về ~0, Pencavel 2015) mà từ 4 tầng đòn bẩy + Thử Trước (Productive Failure) + kiểm soát biên răng cưa AI** (Brynjolfsson 2025; Dell'Acqua 2023/2025).
3. **Kỷ luật hiệu quả nằm ở khe hẹp giữa dễ dãi (bào mòn tự danh, Bénabou & Tirole 2004) và cấm cứng (đuổi 84.7% người chơi do phản kháng & xấu hổ, Rains 2013; Tangney 2007):** Sau phản biện, **Thiên Luật Nhẹ Nhàng (PA-02)** chỉ áp Khoảng Lắng (qua đêm/6h) cho hành vi **bỏ hẳn cam kết**, cho phép đổi lịch ngay, không giới hạn biến cố thật và bỏ giọng dạy đời/hành chính.
4. **Chuyển giao xa tự động gần bằng 0 ($g \approx 0$, Sala 2019):** Muốn mạnh ngoài đời phải **Ôm sát hành động thật (Hugging)** + **Bắc cầu nguyên lý (Bridging)** + **Rút giàn giáo (Fading)** qua **Chế độ Lặng 14 ngày** (giao nộp 1 thành quả định sẵn vào Ngày 15, 0 log hằng ngày).

### 2. Những điều chúng ta từng hiểu sai
- **Tự phản biện chính G-07 của Gemini (PR #70):** Trong kiểm định đối kháng v2, G-07 để lọt **96.8%** chuyên gia lệch trục, **79.2%** phụ thuộc AI, **61.8%** kẻ tối ưu chỉ số, đồng thời loại oan **100%** người chăm gia đình (`P2`) và đuổi **100%** người bận (`P3`). Đã thay bằng **LT-05 v2** (Thẻ Trước → Nay + Trường Mạch 180 ngày, tải `<= 4p/tuần`).
- **Tự bắt lỗi vòng 1 qua Phản biện Độc lập:** Đã phát hiện và sửa 10 lỗi cấu trúc (rò rỉ oracle trong `sim-lt03`, con số "% chính xác tổng thể" vô nghĩa trong `sim-lt05`, nghịch lý Chế độ Lặng, giọng *"khi tỉnh táo"* gây tự ái, mâu thuẫn `ageDays` của `ridge`, khoảng trống agency Ngày 1–30 và vòng lặp NPC 240s — ghi rõ trong `DECISIONS.md` Phần B).
- **Nhầm "không làm" là thiếu kỷ luật hoặc ước lượng sai:** Ablation TN2 chứng minh quá tải cố ý (+163p/ngày) lớn gấp 8 lần sai số ước lượng (+21p/ngày); `release` có đồng thuận là đòn bẩy số 1.
- **Giả thuyết Power Posing / Dominance tạo khí thế bền:** Power posing không đổi hormone; Dominance tạo sợ hãi/né tránh; chỉ **Prestige + Năng lực + Trầm ổn** mới tạo kính phục tự nguyện.
- **Ảo tưởng chống gian lận 100% bằng phần mềm cá nhân:** `P10_SophisticatedFaker` vẫn lọt **9.4%**; lời giải cấu trúc là **bỏ bảng xếp hạng & danh hiệu khoe sĩ diện**, không tăng giám sát.

### 3. Những điều đã có đủ căn cứ (`[Có bằng chứng tương đối vững]`)
- Động lực tự chủ vượt động lực kiểm soát (Howard 2021; Deci 1999); Đam mê Hài hòa nuôi bền bỉ, Ám ảnh gây kiệt sức (Curran 2015).
- Ego Depletion gần bằng 0 (Hagger 2016; Vohs 2021); thói quen cần trung vị 59–66 ngày (Singh 2024); Grit chỉ mạnh ở nhánh *kiên trì nỗ lực* (Credé 2017).
- Trần 49–55h/tuần (Pencavel 2015); Productive Failure vượt dạy trực tiếp khi có pha tổng hợp (Sinha & Kapur 2021); AI tăng +14–40% trong biên nhưng giảm -19pp ngoài biên (Brynjolfsson 2025; Dell'Acqua 2023/2025).
- Phản kháng tâm lý + BYAF (Rains 2013; Carpenter 2013); Xấu hổ vs Trách nhiệm (Tangney 2007); >38% phản hồi đánh cái tôi làm tụt hiệu suất (Kluger & DeNisi 1996).
- Dominance vs Prestige (Cheng 2013); Threat-based Awe (Gordon 2017); Default Passivity vs Learned Control (Maier & Seligman 2016); Attainability (Lockwood & Kunda 1997); Challenge vs Threat (Seery 2011).
- Chuyển giao xa $\approx 0$ (Sala 2019); suy tàn gamification bề mặt (Sailer & Homner 2020; Koivisto & Hamari 2019).

### 4. Những điều chưa thể kết luận
- Hiệu quả thực tế sau 90–365 ngày trên người dùng Việt Nam của toàn bộ hệ thống ghép lại.
- Thời lượng tối ưu của Khoảng Lắng (`6h` vs `qua đêm / 18h`) và mức độ thoải mái với văn phong tiếng Việt trên người đọc lạnh ngoài nhóm.
- Tác động dài hạn (6–12 tháng) của Hiệu ứng Proteus và Kiếp Thú bất biến (nguy cơ quen mắt sau 100 lần đăng nhập).
- Sự khác biệt văn hóa Á Đông (sĩ diện/thể diện) với cơ chế đối chiếu cam kết.

### 5. Những giả thuyết đáng thử nghiệm ngay (`EXPERIMENTS.md` §3)
- **H-01:** Rải việc lớn theo số buổi (`3/5/10`) + 1–2 buổi kế tiếp + thẻ trở ngại 1 chạm (PA-01) hoàn tất trong `<= 25 giây` và giảm dồn việc phút chót.
- **H-02 (ABAB 28 ngày):** Khoảng Lắng 6h vs qua đêm/18h khi bỏ hẳn (PA-02) cứu `>= 40%` quyết định bỏ cuộc bốc đồng buổi tối với điểm khó chịu `<= 2/5`.
- **H-03:** Chế độ Lặng 14 ngày xác nhận bằng 1 thành quả Ngày 15 (PA-03) tách được năng lực độc lập mà không làm tụt tỷ lệ quay lại.
- **H-04:** Thước đo Vách đá Bất biến + Chuẩn bị sớm Phàm Nhân Ngày 3–7 + dân làng phản ứng theo pha (PA-05/PA-06) nâng cảm nhận *Thiên uy & Khát vọng* ở Thiên Uy 02 mà giữ 100% bất biến đồng hồ Kiếp Thú.

### 6. Những cơ chế Claude có thể triển khai ngay (`PRODUCT-APPLICATIONS.md` Phần A)
1. **PA-01:** Rải việc lớn theo số buổi (`3/5/10`) + 1–2 buổi kế tiếp + thẻ trở ngại 1 chạm (lấp khoảng trống lớn nhất của PR #71).
2. **PA-02:** Bộ lọc Thiên Luật nhẹ nhàng (chỉ áp Khoảng Lắng cho *Bỏ hẳn*, 0 giờ khóa cho *Đổi cách/Dời lịch*, không trần biến cố thật).
3. **PA-03:** Gương Quay Lại Q5 (kế thừa `nc2-thien-co`) + Chế độ Lặng 14 ngày (1 thành quả Ngày 15, 0 log hằng ngày).
4. **PA-04:** Cổng Thực Chứng Luyện Khí v2 (Thẻ Trước → Nay 3 dòng khắc vào *Giáp Cốt Lục* + Trường Mạch 180 ngày, tải `<= 4p/tuần`).

### 7. Những phát hiện Max & Astra có thể ứng dụng ngay (`LT-08`, `LT-11`, `PRODUCT-APPLICATIONS.md` Phần B)
1. **PA-05 — Thước đo Vách đá Bất biến:** Neo vào sức cản địa hình cố định ở rìa làng (tách hoàn toàn khỏi tốc độ lớn `ageDays` của Kiếp Thú) để Phàm Nhân -> Luyện Thể -> Luyện Khí quay lại đúng vách đá ấy thấy rõ mình vững hơn.
2. **PA-06 — Sơn Hà Cảm Ứng & Chuẩn bị sớm Ngày 3–7:** Mở 1 chuẩn bị vi mô ngay cho Phàm Nhân (không khóa chờ Luyện Thể 30 ngày), phản ứng dân làng chỉ kích hoạt theo **pha lớn (`7n/30n/90n`) hoặc <= 1 lần/phiên** (không lặp 240s), 0 pop-up trách móc, giữ 100% bất biến đồng hồ Kiếp Thú.

### 8. Những vấn đề Codex cần lưu ý khi kiểm định (`PRODUCT-APPLICATIONS.md` Phần C)
- Khóa **6 bất biến `INV-01..INV-06`**: trần tải `<= 4p/tuần` (không đo giờ làm/ngủ liên tục), ngưỡng chắc chắn `>= 0.60`, cấm văn phong xấu hổ/dạy đời (*"khi tỉnh táo"*, *"ngươi sẽ"*), bất biến đồng hồ Kiếp Thú + không lặp NPC 240s, cấm đọc `diary`/chấm điểm Tâm, tương thích ngược bản lưu v2 + không trần biến cố thật.

### 9. Những câu hỏi nghiên cứu tiếp theo (Vòng 2)
- **LT-04 (Nghịch Thiên Chi Mệnh):** Thiết kế nhiệm vụ vượt ngưỡng 30–90 ngày với 5 ví dụ chuyên sâu (học tập, công việc, kinh doanh, sáng tạo, phát triển bản thân).
- **LT-06 (Trí tuệ & Ngộ tính) + LT-09 (Thế và Cơ):** Cơ chế truyền đạt tri thức đúng lúc (Cốt Kinh + Productive Failure) và nhận diện điểm ngoặt không ngộ nhận nhân quả.
- **LT-07 (Tâm tính & Bản lĩnh):** Rèn đối diện điều né tránh & chịu áp lực mà không vi phạm luật không chấm điểm Tâm.
- **LT-13:** Thiết kế trải nghiệm **7 ngày đầu cho người Phàm Nhân đang kiệt sức/rối loạn** để tránh bẫy tối ưu cho 5% người đã kỷ luật sẵn.

### 10. Trạng thái bàn giao cho phiên AI kế tiếp
- **Trạng thái nhánh:** `research/luyen-tam-02` (tách từ `origin/main` `8b89d65`), sạch hoàn toàn ngoài `docs/luyen-tam/`.
- **Đã hoàn tất:** Kiểm kê 8 nhánh nghiên cứu cũ, 16 cụm chứng cứ gốc, 7 hồ sơ Vòng 1 (`LT-01, 02, 03, 05, 08, 11, 12`), 2 bộ mô phỏng tất định v2 đã xóa rò rỉ oracle (`sim-lt05`, `sim-lt03`) + dữ liệu JSON, và **2 phiên phản biện độc lập đa vai trò đã hiệu chỉnh trọn vẹn** (`DECISIONS.md` Phần B).
- **Bước tiếp theo khi phiên sau tiếp quản:** Đọc `README.md` -> `RESEARCH-MAP.md` -> `OPEN-QUESTIONS.md`, kiểm tra phản hồi mới của Vương/Claude/Max/Codex trên Issue #60, rồi mở Vòng 2 (`LT-04`, `LT-06`, `LT-07`, `LT-09`) và chạy thực địa Giai đoạn 1 (`EXPERIMENTS.md`).
