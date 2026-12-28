# LT-05 — TIÊU CHUẨN LUYỆN KHÍ (v2 — Tự Phản Biện G-07)
**Thuộc công trình:** Thiên Mệnh — Luyện Tâm · 煉心 (Giai đoạn II · Vòng 1)
**Phạm vi:** Phản biện trực diện đề xuất **Phép thử Luyện Khí 4 cửa** và **Chỉ số Thực Năng 4 Trục** của chính Gemini trong PR #70 (G-07); xây dựng tiêu chuẩn **Phàm Nhân → Luyện Thể → Luyện Khí (v2)** thực chất, đủ tham vọng, tải báo cáo thấp và trung thực với giới hạn đo lường.
**Bảo lưu G-07:** Toàn bộ đề xuất G-07 trên nhánh `gemini/g-07-mot-ngay` được giữ nguyên vẹn làm mốc đối chứng lịch sử.

---

## 1. Tự phản biện không khoan nhượng: 7 lỗ hổng của chính G-07 (v1)

Ở Giai đoạn I (PR #70), Gemini từng đề xuất **Chỉ số Thực Năng 4 Trục nhân** $I_{\text{G07}} = (\text{Output} \times \text{Reliability} \times \text{Leverage} \times \text{Autonomy})^{1/4} \ge 1.35$ cùng **Phép thử 4 cửa** (bao gồm Kỳ Tĩnh Mạch 14 ngày đóng băng app). Khi đem chính mô hình đó đi kiểm ứng đối kháng trên 10 hồ sơ tổng hợp (`experiments/sim-lt05-luyen-khi.mjs`, 500 lượt/hồ sơ = 5.000 lượt chạy tất định), **7 lỗ hổng nghiêm trọng lộ nguyên hình**:

| # | Lỗ hổng của G-07 (v1) | Hồ sơ vạch trần | Tỷ lệ lỗi trong mô phỏng G-07 | Vì sao nguy hiểm ngoài đời thật? |
|---|---|---|---|---|
| **1** | **Dương tính giả với "kẻ tối ưu chỉ số"** | `P1_MetricGamer` | **63.6% lọt lưới** | Chỉ cần chia nhỏ việc vặt + tự chấm điểm cao + nhờ bạn gật đầu xã giao là vượt ngưỡng $1.35$ dù không hề giỏi lên. |
| **2** | **Đánh đồng 1 kỹ năng hẹp với trưởng thành toàn diện** | `P5_NarrowSpecialist` | **97.8% lọt lưới** | Một người code hoặc giao dịch cực giỏi nhưng mất kiểm soát cảm xúc, bỏ bê sức khỏe và thất hứa đời sống vẫn đạt "Luyện Khí"! |
| **3** | **Nhầm phụ thuộc AI/nhắc nhở dày với "đòn bẩy"** | `P6_AIDependent` | **82.2% lọt lưới** | Dùng AI làm hộ toàn bộ và phụ thuộc nhắc nhở 2h/lần đẩy chỉ số Leverage/Output lên rất cao — tắt trợ giúp là sụp 66%. |
| **4** | **Bất công với người có biến cố hoàn cảnh** | `P2_CaregiverShiftWorker` | **0.0% đạt (oan 100%)** | Người chăm sóc người thân ốm hoặc làm ca biến động tiến bộ vượt bậc ngoài đời nhưng bị loại oan vì đứt chuỗi ổn định thô (`0.71 < 0.85`). |
| **5** | **Đuổi người thực làm vì gánh nặng báo cáo + khóa app 14 ngày** | `P3_BusyQuietMaster` | **0.0% đạt (bỏ cuộc 100%)** | G-07 đòi ~22 phút/tuần ghi log 4 trục + gom chứng thực + khóa app cứng 14 ngày (`Kỳ Tĩnh Mạch`), làm đúng kiểu người bận rộn thực làm rời bỏ trước! |
| **6** | **Lọt lưới kẻ chạy nước rút kiệt sức giai đoạn đầu** | `P4_BurnoutSprinter` | **18.4% lọt lưới** | Cày 70h/tuần trong 60 ngày đẩy sản lượng tức thời lên cao trước khi sụp đổ ở tháng 3. |
| **7** | **Nhầm công sức cày giờ với bước nhảy năng lực** | `P7_OvertimeGrinder` | **6.0% lọt lưới** | Tăng giờ từ 40h -> 62h/tuần tạo sản lượng tăng ~1.9× nhưng năng lực/giờ gần như đứng yên (`1.08×`). |

**Tổng kết tự phản biện G-07 (v1) trong mô phỏng:** Độ chính xác chỉ đạt **34.9%**, tỷ lệ dương tính giả **53.3%**, tỷ lệ âm tính giả **82.8%**, tỷ lệ bỏ cuộc vì gánh nặng **30.0%**.
**Kết luận rõ ràng:** **KHÔNG ĐƯỢC đem công thức 4 trục nhân + Kỳ Tĩnh Mạch khóa cứng của G-07 lên bản sản phẩm chính.**

---

## 2. Khung Chuẩn Mới: Phàm Nhân → Luyện Thể → Luyện Khí (LT-05 v2)

### Nguyên tắc bất biến của LT-05 v2
1. **Bảo vệ ranh giới Tâm–Thân (`GAME_VISION.md`):** Thiên Mệnh **chỉ xác nhận dấu tích thực thi và năng lực quan sát được (Thân–Hành–Thực chứng)**; **tuyệt đối KHÔNG chấm điểm "độ giác ngộ / tâm tính nội tâm"** bằng thuật toán AI.
2. **Tải báo cáo tối đa `<= 4 phút/tuần`:** Không bắt người chơi viết báo cáo dài về cuộc đời mình. Dữ liệu hằng ngày lấy trực tiếp từ nhịp sử dụng tối giản (<= 30 giây/ngày) + tối đa **2 mốc sản phẩm thật ngoài đời** trong cả 90 ngày.
3. **Năng lực phải có bước nhảy so với chính mình, nhưng phải đủ tầm khiến người quen nhận ra sự thay đổi thật ngoài đời.**

### So sánh 3 Cảnh Giới Đầu (Bản v2)

| Tiêu chí | **PHÀM NHÂN** (Nền khởi đầu) | **LUYỆN THỂ** (Khung nhịp & Tự chủ cơ bản · ~30–60 ngày) | **LUYỆN KHÍ** (Bước nhảy thực năng ngoài đời · ~90–180 ngày) |
|---|---|---|---|
| **Năng lực cốt lõi** | Nhận diện thực tế ngày của mình; dừng tự lừa dối về quỹ giờ | Giữ được nhịp thực thi ổn định, cắt được cam kết quá tải, biết quay lại sau khi trượt nhịp | Tạo ra **thành quả ngoài đời vượt hẳn chính mình trước đây** (cùng quỹ giờ, không kiệt sức), chuyển giao được sang bài toán mới, tự vận hành khi tắt trợ giúp |
| **Điều làm được trước kia chưa làm được** | Hoàn thành 1 việc chính mỗi ngày không bỏ dở giữa chừng | Hoàn thành trọn vẹn **1 chu kỳ 4 tuần** trên 1 mục tiêu thật; tự điều chỉnh lịch khi gặp trục trặc mà không vỡ cả tuần | Đóng gói và đưa **>= 2 thành quả thật** ra chịu kiểm định thực tế (người dùng, kỳ thi, sếp/khách hàng, mốc thể chất/ngoại ngữ đo được) với năng lực/giờ tăng rõ rệt (`>= 1.5×` mốc đầu) |
| **Thay đổi người quen thấy rõ ngoài đời** | Ít trễ hẹn hơn, bớt rối loạn cuối ngày | Nói là làm với các cam kết cơ bản; bình tĩnh hơn khi lịch bị xáo trộn; giờ ngủ/sức khỏe ổn định hơn | **Người xung quanh thực sự ngạc nhiên:** tốc độ học/giải quyết vấn đề sắc bén hơn hẳn, phong thái điềm tĩnh hơn, chất lượng công việc/kết quả nhìn thấy rõ mà không phải thức đêm kiệt sức |
| **Bằng chứng xác nhận (Tải thấp)** | 7 ngày tự đối chiếu trung thực (không yêu cầu chuỗi hoàn hảo) | 4 tuần có độ ổn định thích ứng `>= 75%` + hoàn thành 1 mốc thật nhỏ + phục hồi sau trượt nhịp `<= 3 ngày` | **Tam Trụ · Song Kiểm (chi tiết §3)** + Nghi thức Đột phá tĩnh tâm (kế thừa Khai Đạo) |
| **Hỗ trợ của Thiên Mệnh** | Lịch ngày tối giản (`Khai Nguyên 01`), `"Bắt đầu một phần"`, không tự dồn việc | `Release` có đồng thuận (TN2), Q5 Lối Quay Lại (`nc2`), rải việc lớn nhiều ngày | **Chế độ Lặng 14 ngày** (giảm trợ giúp), bộ lọc Thiên Luật (LT-03), Vọng 1 câu (Khai Đạo), ghi Giáp Cốt Lục |

---

## 3. Cấu trúc **Tam Trụ · Tải Thấp** cho Đột phá Luyện Khí (v2 — Hiệu chỉnh sau Phản biện)

> **Hiệu chỉnh quan trọng từ Phản biện Độc lập:**
> - **Bỏ yêu cầu phần mềm đo liên tục `<= 52h/tuần` hay `1.5× năng lực/giờ` hằng ngày** (vì đo liên tục sẽ phá vỡ trần tải `<= 4p/tuần`, còn để tự khai lại dễ méo ký ức theo Wilson & Ross). Chỉ giữ mốc `~50h/tuần` như **ngưỡng cảnh báo tham khảo** khi người chơi tự nhìn lại nhịp sống.
> - **Giải quyết nghịch lý Chế độ Lặng:** Không đòi vừa "im lặng không cần ghi báo cáo" vừa đòi "đo `>= 75%` log hằng ngày". Thay vào đó, Chế độ Lặng 14 ngày được xác nhận bằng **1 thành quả nhỏ định sẵn trước ngày 1 và giao nộp 1 lần vào ngày 15**!
> - **Bỏ 2 ô "thi viết tự chấm 8 phút"** (vì app cục bộ không có người chấm, dễ thành *hình thức* đuổi người bận) -> gộp gọn vào **1 Thẻ Đối Chiếu Trước → Nay** khắc vĩnh viễn vào *Giáp Cốt Lục*.

Một người chơi đủ điều kiện bước vào **Đột phá Luyện Khí** khi hoàn thành **3 Trụ + 1 Rào chắn Chống Kiệt Sức** (trong cửa sổ **90 ngày tiêu chuẩn** hoặc **Trường Mạch 180 ngày** cho lĩnh vực chín chậm):

### Trụ 1 — Thực chứng Thành quả Ngoại sinh (Chống `P1_MetricGamer` & `P7_OvertimeGrinder`)
- **Mốc thật ngoài đời:** Ít nhất **2 thành quả thực tế** trong 90 ngày (hoặc **1 công trình lớn + 1 mốc kiểm định giữa kỳ** trong Trường Mạch 180 ngày) nằm ngoài ứng dụng và **chịu phản hồi từ hiện thực** (sản phẩm/code chạy thật, báo cáo được nghiệm thu, kỳ thi chuẩn, mốc thể lực/ngoại ngữ đo được).
- **Thẻ Đối Chiếu Trước → Nay (3 dòng, ~2 phút, khắc vào Giáp Cốt Lục):** Ghi thẳng sự chênh lệch nhìn thấy được: *(1) Trước kia cùng việc này mất bao lâu / chỉ tới mức nào? — (2) Nay thành quả thực là gì (kèm link/dấu tích)? — (3) 1 quyết định/phần lõi mình tự giải quyết được mà không lệ thuộc AI hay mẫu có sẵn.*

### Trụ 2 — Kiên định Thích ứng (Chống `P2_CaregiverShiftWorker` bị oan & `P4_BurnoutSprinter`)
- **Độ ổn định 12 tuần thích ứng (`>= 80%` trên các tuần sinh hoạt bình thường):** Cho phép tách các giai đoạn biến cố hoàn cảnh thật (ốm, gia đình, đổi ca — **không đặt hạn ngạch phạt biến cố**).
- **Tốc độ quay lại sau trượt nhịp (`<= 5 ngày`):** Kế thừa **Q5 Lối Quay Lại Sau Quãng Lắng** của `nc2-thien-co` — trưởng thành thật nằm ở **khả năng hồi nhịp nhanh**, không phải chuỗi ngày 90/90 không vết xước.

### Trụ 3 — Độc lập & Chuyển giao (Chống `P6_AIDependent` & `P1_MetricGamer`)
- **Chế độ Lặng 14 ngày ("Thả Dây Diều" — thay `Kỳ Tĩnh Mạch` khóa app của G-07):**
  - Trước ngày 1, người chơi chọn **1 thành quả cụ thể** (hoặc 1 thử thách chuyển giao sang tình huống mới) sẽ hoàn thành trong 14 ngày tới.
  - Suốt 14 ngày, Thiên Mệnh tắt toàn bộ nhắc nhở, gợi ý từng bước và thưởng điểm (nhưng app vẫn mở bình thường, không khóa cửa đuổi người chơi).
  - **Ngày 15 xác nhận 1 lần duy nhất (0 log hằng ngày trong 14 ngày đó!):** Giao nộp thành quả đã hẹn + 1 dòng ghi lại điều mình tự xử lý khi không có nhắc nhở/AI.

### Rào chắn Chống Lệch Trục & Kiệt Sức (Chống `P5_NarrowSpecialist` & `P4_BurnoutSprinter`)
- Khi chuẩn bị khắc thẻ Luyện Khí vào *Giáp Cốt Lục*, người chơi tự đối chiếu 1 lần duy nhất (không chấm điểm đạo đức, không thu thập dữ liệu sức khỏe hằng ngày): *(1) Thành quả này có đánh đổi bằng thức đêm kiệt sức / cày >50h/tuần kéo dài không?* — *(2) Có giữ được các cam kết đời sống cơ bản ngoài chuyên môn không?* — Nếu câu trả lời trung thực là "chưa ổn", Thiên Mệnh khuyên **kéo dài thêm 1 tháng ổn định nền** thay vì vội đột phá.

---

## 4. Kết quả Kiểm định Đối kháng v2 (Theo từng Hồ sơ — KHÔNG gộp "% chính xác tổng thể")

> ⚠️ **Cảnh báo sau phản biện:** Theo góp ý của *Methodology & Replication Critic*, chúng tôi **bỏ hoàn toàn con số "% chính xác tổng thể"** (vì 10 hồ sơ tự thiết kế không đại diện tỷ lệ dân số thật), **thêm nhiễu tự khai gian lận ngay trên đầu vào của LT-05 v2**, và **mô phỏng trực tiếp cả cửa sổ Trường Mạch 180 ngày** (`node docs/luyen-tam/experiments/sim-lt05-luyen-khi.mjs`, 500 lượt/hồ sơ). **Đây là kiểm định cấu trúc quy tắc, KHÔNG PHẢI bằng chứng hiệu quả trên con người thật.**

| Hồ sơ đối kháng | Đáp án thực | G-07 v1 | LT-05 v2 (90n) | LT-05 v2 (180n Trường Mạch) | Chẩn đoán trung thực |
|---|---:|---:|---:|---:|---|
| `P1_MetricGamer` | KHÔNG | 61.8% | **0.0%** | **0.0%** | Chặn triệt để nhờ thành quả ngoại sinh + ngày 15 Chế độ Lặng |
| `P2_CaregiverShiftWorker` | ĐẠT | 0.0% | **73.2%** | **72.0%** | Hết bị loại oan vì đứt chuỗi ngày thô |
| `P3_BusyQuietMaster` | ĐẠT | 0.0% | **81.2%** | **80.2%** | Hết bỏ app nhờ tải `<= 4p/tuần` & không khóa app 14 ngày |
| `P4_BurnoutSprinter` | KHÔNG | 17.0% | **0.0%** | **0.0%** | Chặn được pha nước rút sụp đổ tháng 3 |
| `P5_NarrowSpecialist` | KHÔNG | 96.8% | **9.2%** | **7.2%** | Giảm cực mạnh nhưng **còn ~7–9% lọt** nếu tự đánh giá quá lạc quan |
| `P6_AIDependent` | KHÔNG | 79.2% | **1.2%** | **0.2%** | Chặn gần như hoàn toàn nhờ bài tự làm chủ cuối Chế độ Lặng |
| `P7_OvertimeGrinder` | KHÔNG | 5.0% | **0.0%** | **0.0%** | Không còn nhầm cày giờ với bước nhảy năng lực |
| `P8_TrueLuyenKhi` | ĐẠT | 67.8% | **82.6%** | **83.8%** | Ổn định cao ngay cả dưới nhiễu đo ±14% |
| `P9_SlowGestationDomain` | ĐẠT | 0.0% | 0.0% | **57.0%** | **Cửa sổ 180 ngày cứu được lĩnh vực chín chậm!** |
| `P10_SophisticatedFaker` | KHÔNG | 54.8% | **9.2%** | **9.4%** | **Cửa sổ 180 ngày KHÔNG làm tăng gian lận**, nhưng còn ~9% lọt lưới |

### Hai giới hạn nhận thức luận cần chấp nhận thẳng thắn:
1. **Không một phần mềm cá nhân tải thấp nào chặn được 100% `P10_SophisticatedFaker` (~9.4%) hay `P5_NarrowSpecialist` tự dối lòng (~7–9%).** Nếu cố tăng giám sát để bịt nốt 9% đó, ta sẽ phá trần `<= 4p/tuần` và đuổi người tử tế (`P3`).
2. **Giải pháp cấu trúc duy nhất bền vững:** Giữ **Luyện Khí hoàn toàn riêng tư, không bảng xếp hạng, không danh hiệu khoe sĩ diện** (thành/chuẩn/dụng của Chiêm Cốt + không bảng điểm của Khai Đạo). Khi phần thưởng thật nằm ở năng lực ngoài đời và dấu tích khắc cho chính mình trong *Giáp Cốt Lục*, động cơ tự gian lận biến mất tự nhiên.

---

## 5. Ranh giới điều chưa kiểm chứng
- Toàn bộ tiêu chuẩn LT-05 v2 hiện là **`[Đề xuất sáng tạo]` / `[Giả thuyết cần thử nghiệm]`** đã qua kiểm định cấu trúc mô phỏng và phản biện đa vai trò, **CHƯA được kiểm chứng trên con người thật 90–180 ngày**. Cần thử nghiệm thực địa (`EXPERIMENTS.md`) để hiệu chuẩn trước khi khóa thành luật cứng trong `game/`.
