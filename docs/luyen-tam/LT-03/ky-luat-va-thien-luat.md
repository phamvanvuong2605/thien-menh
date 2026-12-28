# LT-03 — KỶ LUẬT VÀ THIÊN LUẬT
**Thuộc công trình:** Thiên Mệnh — Luyện Tâm · 煉心 (Giai đoạn II · Vòng 1)
**Phạm vi:** Cam kết từ trước (pre-commitment), quy tắc cá nhân & tiền lệ tự danh, phản kháng tâm lý, ranh giới giữa trách nhiệm và xấu hổ, chất vấn sâu sắc, phân biệt thoái thác nhất thời vs thay đổi hoàn cảnh có căn cứ vs mục tiêu sai chiến lược.
**Kế thừa đối chiếu:** TN2 (`release` giảm 50% vỡ cam kết + lỗi P11 khi hậu nghiệm 0.34), Chiêm Cốt (`Thành/Chuẩn/Dụng`), mô phỏng kiểm ứng `experiments/sim-lt03-thien-luat.mjs`.

---

## 1. Câu hỏi cốt lõi
> *"Làm thế nào để bảo vệ ý chí dài hạn của người chơi trong những thời điểm họ muốn thoái thác vì mất động lực nhất thời, đồng thời phân biệt được những thay đổi hoàn cảnh có căn cứ thực tế — nghiêm khắc, minh bạch, có thể kiểm chứng và phục hồi quyền kiểm soát, tuyệt đối không hạ nhục hay làm tổn hại sức khỏe?"*

Đây là một trong những bài toán khó nhất của toàn bộ khoa học hành vi ứng dụng. Nếu quá dễ dãi -> người chơi tự bào mòn kỷ luật. Nếu quá cứng nhắc -> người chơi phản kháng, thấy bất công hoặc bỏ app.

---

## 2. Những phát hiện khoa học then chốt

### 2.1. Quy tắc cá nhân và "hiệu ứng tiền lệ" (Bénabou & Tirole, 2004)
- **Kết luận `[Có bằng chứng tương đối vững]` (mô hình kinh tế hành vi nền tảng có nhiều bằng chứng thực nghiệm hỗ trợ):** Bénabou & Tirole (2004, *Journal of Political Economy*, 112(4):848–886, *"Willpower and Personal Rules"*) chứng minh vì sao một lần tự phá vỡ cam kết nhỏ lại tàn phá lớn hơn giá trị của riêng buổi đó:
  - Mỗi lần bạn nhượng bộ trước sự yếu lòng nhất thời, bạn tạo ra một **tiền lệ xấu về "uy tín với chính mình"** (*self-reputation*). Lần sau đối diện cám dỗ, não bộ dùng chính tiền lệ đó để kết luận "mình vốn hay bỏ cuộc" -> kéo sập cả chuỗi kỷ luật dài hạn (hiệu ứng domino / *what-the-hell effect*, Polivy & Herman, 1985).
  - **Cảnh báo ngược cực quan trọng từ chính Bénabou & Tirole (2004):** Chính nỗi sợ tạo tiền lệ xấu cũng sinh ra **hai bệnh lý ngược**: (1) **cứng nhắc cưỡng bức (*compulsive over-rigidity*)** — ép mình tiếp tục làm kể cả khi bị ốm hoặc mục tiêu đã sai; và (2) **bóp méo ký ức cơ hội (*opportunistic self-deception*)** — tự bịa lý do "hôm nay là ngoại lệ đặc biệt" để vừa phá luật vừa giả vờ mình vẫn kỷ luật!
- **Giải pháp từ chính lý thuyết:** Cần **Ranh giới Sáng (Bright-Line Escape Clauses)** được **chính người chơi ký trước khi bước vào trận** (khi đang tỉnh táo), ghi rõ điều kiện nào được miễn trừ chính đáng (ốm đau, việc gia đình khẩn cấp, lịch cơ quan bất khả kháng) — để ngoại lệ thật KHÔNG tạo tiền lệ xấu, còn lý do bốc đồng KHÔNG thể đội lốt ngoại lệ!

### 2.2. Cam kết từ trước (Pre-commitment) hiệu quả — nhưng tỷ lệ tự nguyện tham gia thấp và dễ phản tác dụng nếu ép
- **Kết luận `[Có bằng chứng tương đối vững]`:** Tổng quan kinh tế học của Bryan, Karlan & Nelson (2010, *Annual Review of Economics*) chứng minh các hợp đồng cam kết tự nguyện cải thiện rõ tỷ lệ hoàn thành mục tiêu (tiết kiệm, cai thuốc, tập luyện), nhưng tỷ lệ người chịu ký các hình phạt cứng là tương đối thấp và nhiều người từ bỏ nếu bị phạt tiền/mất thể diện quá gắt.
- **Dữ liệu thực địa quy mô lớn:** Nghiên cứu dữ liệu stickK của Lee et al. (2021, *ACM CHI*) cho thấy đặt cược/trọng tài giúp tăng tỷ lệ báo cáo thành công ngắn hạn, nhưng cũng làm tăng rủi ro **báo cáo gian lận** hoặc **rút lui hoàn toàn khỏi nền tảng** sau lần thua đầu tiên.

### 2.3. Phản kháng tâm lý (Psychological Reactance) — Vì sao giọng áp đặt giết chết kỷ luật
- **Kết luận `[Có bằng chứng tương đối vững]`:** Phân tích tổng hợp của Rains (2013, *Human Communication Research*, $K = 20$, $N = 4{,}942$) xác nhận mô hình **Phản kháng = Tức giận + Phản biện ngược (intertwined anger + counterarguing)** khi con người cảm thấy quyền tự do lựa chọn bị đe dọa bởi ngôn từ mệnh lệnh hoặc ép buộc.
- **Giải pháp thực chứng để vẫn nghiêm khắc mà không kích hoạt phản kháng:** Phân tích tổng hợp của Carpenter (2013, *Communication Studies*, 42 nghiên cứu, $N > 22{,}000$) về kỹ thuật **"Nhưng bạn hoàn toàn có quyền tự do" (But You Are Free — BYAF)** chứng minh chỉ cần công nhận rõ quyền tự quyết cuối cùng của đối phương ở cuối lời nhắc/chất vấn giúp tăng đáng kể tỷ lệ chấp thuận tự nguyện.
- **Bằng chứng trái chiều:** Một số hiệu ứng phản kháng cực đoan (như hiệu ứng Romeo & Juliet) thất bại khi tái lập (Sinclair et al., 2014). Phản kháng mạnh nhất khi người nhận có độ nhạy tự chủ cao (`S4_HighReactance`) hoặc thấy quy tắc do người ngoài áp đặt chứ không phải do mình tự chọn.

### 2.4. Ranh giới sống còn: Xấu hổ (Shame) vs Tội lỗi/Trách nhiệm (Guilt) & Phản hồi thông minh (Wise Feedback)
- **Kết luận `[Có bằng chứng tương đối vững]`:** Tổng quan kinh điển của Tangney, Stuewig & Mashek (2007, *Annual Review of Psychology*) phân biệt sắc nét:
  - **Xấu hổ (*Shame* — đánh vào con người: *"Tôi yếu kém / vô dụng"*):** dẫn đến **che giấu, trốn chạy (xóa app!), phòng vệ hoặc tức giận ngược**, KHÔNG tạo sửa sai bền vững.
  - **Trách nhiệm / Tội lỗi lành mạnh (*Guilt* — đánh vào hành vi cụ thể: *"Hôm qua tôi đã phá lời hứa X, tôi cần sửa thế nào?"*):** gắn mạnh với hành vi sửa chữa, chịu trách nhiệm và đồng cảm.
- **Phản hồi đánh vào cái tôi làm giảm hiệu suất:** Phân tích tổng hợp khổng lồ của Kluger & DeNisi (1996, *Psychological Bulletin*, 131 nghiên cứu, 607 hiệu ứng) cho thấy **hơn 38% can thiệp phản hồi làm GIẢM hiệu suất**, đặc biệt khi phản hồi chĩa mũi nhọn vào bản ngã thay vì nhiệm vụ và chiến lược.
- **Wise Feedback và bằng chứng phản bác:** Yeager et al. (2014, *JEP: General*) cho thấy công thức *"Tiêu chuẩn cao + Tin bạn đủ sức đạt nếu đổi cách làm"* nâng rõ tỷ lệ tự nguyện sửa bài của học sinh; **tuy nhiên**, cần ghi nhận trung thực một tái lập gần đây trong kho FORRT (`doi:10.1002/pits.23164`) **không tái lập được hiệu ứng** ở bối cảnh trường học khác -> phân loại Wise Feedback ở mức `[Có bằng chứng hạn chế]` (chưa xem là phép màu chắc chắn, phải kết hợp với hành động sửa chiến lược cụ thể).
- **Tự trắc ẩn thực tế (Self-compassion) sau khi vấp:** Breines & Chen (2012) cho thấy phản hồi không tự hạ nhục sau thất bại giúp tăng động lực sửa lỗi cao hơn so với tự chỉ trích gay gắt hay tự bào chữa.

---

## 3. Kiến trúc Đề xuất: **THIÊN LUẬT MINH BẠCH (Bản hiệu chỉnh sau Phản biện Độc lập)**

Thiên Mệnh **có chính kiến và bảo vệ ý chí dài hạn của người chơi**, nhưng quyền ấy bắt nguồn từ **lời hẹn tự nguyện do chính người chơi đặt ra** — không bao giờ dùng giọng hành chính, phán xét hay dạy đời.

> **Hiệu chỉnh quan trọng từ Phản biện Văn hóa Việt & Phương pháp luận:**
> - **Bỏ giọng "dạy đời" & thuật ngữ hành chính:** Bỏ câu *"khi tỉnh táo bạn đã chọn..."* (dễ chạm *tự ái* Việt Nam vì hàm ý hiện tại người chơi đang mất tỉnh táo), bỏ cụm *"Điều khoản Bất Khả Kháng"*, *"Sổ tiền lệ"*, *"Rà soát hoàn cảnh"*.
> - **KHÔNG giới hạn số lần biến cố thật** (không đặt trần `<= 2 lần/90 ngày`, tránh ép người chăm sóc gia đình/làm ca phải nói dối hay chịu kiểm tra).
> - **Tách rạch ròi "Đổi cách / Dời lịch" khỏi "Bỏ hẳn cam kết":** Chỉ bật **Khoảng Lắng (mặc định qua đêm hoặc 6 giờ, người chơi tùy chỉnh 6h–18h)** khi người chơi muốn **bỏ hẳn** cam kết lớn — **KHÔNG khóa** việc điều chỉnh lịch hợp lý trong ngày!

### Cơ chế xử lý khi người chơi bấm vào Cam kết Quan trọng đang chạy:

```
Người chơi muốn thay đổi một Cam kết Quan trọng (tự chọn bật Thiên Luật)
   │
   ├─► Lựa chọn 1: "ĐỔI CÁCH / DỜI LỊCH" (không bỏ mục tiêu)
   │     → Cho phép điều chỉnh NGAY (0 giờ khóa), nối thẳng sang `Release` (thu nhỏ / dời buổi).
   │
   ├─► Lựa chọn 2: "HOÀN CẢNH ĐỘT XUẤT" (ốm, gia đình, đổi ca...)
   │     → Tạm nghỉ NGAY, bảo toàn nhịp & không giới hạn số lần, không chất vấn dài.
   │     → Chỉ khi gặp liên tục nhiều lần trong 1 tháng mới gợi ý nhẹ 1 câu:
   │       "Gần đây lịch sống thay đổi nhiều — có muốn thu gọn lại cho vừa sức không?"
   │
   └─► Lựa chọn 3: "BỎ HẲN CAM KẾT NÀY" (nghi ngờ mất hứng nhất thời / Akrasia)
         → Mở KHOẢNG LẮNG (qua đêm hoặc 6h mặc định; tùy chọn lên 18h) với 1 câu tĩnh lặng:
            • "Hôm [X], bạn chọn việc này vì: [lý do bạn từng ghi]."
            • "Giữ nhịp hay đổi cách — quyền quyết vẫn là của bạn sau [6h / sáng mai]."
         │
         ├─ Qua Khoảng Lắng, người chơi KHÔNG bấm bỏ nữa -> Ý chí dài hạn được bảo vệ!
         └─ Qua Khoảng Lắng, người chơi VẪN xác nhận bỏ ->
              → Tôn trọng quyền bỏ, không xóa thành quả cũ đã làm.
              → Nếu lặp lại >= 3 lần bỏ/trượt ở cùng điểm nghẽn -> mở gợi ý đổi phương pháp
                (chỉ dựa vào tín hiệu quan sát được; không bao giờ tự đề xuất bỏ khi độ chắc < 0.60).
```

---

## 4. Bằng chứng từ Mô phỏng Kiểm ứng v2 (`sim-lt03-thien-luat.mjs` — Đã Xóa Rò Rỉ Oracle)
> ⚠️ **Lưu ý sau kiểm định phản biện:** Bản v1 từng mắc lỗi rò rỉ oracle (đọc `isEmergency` thật và `chronicMisfit` ẩn) và lỗi kế toán (gộp người bỏ sớm vào điểm uy tín của B). Bản **v2** dưới đây đã **xóa hoàn toàn rò rỉ oracle** (`S5_Rationalizer` chủ động nói dối bấm hoàn cảnh đột xuất ở 55% yêu cầu!), tách riêng **uy tín người trụ lại**, thêm đối thủ thực tế `D_Cooling6h_NoBrightLine`, và chạy quét độ nhạy (300 lượt × 6 kịch bản × 4 chính sách = 7.200 lượt chạy). **Đây vẫn là mô phỏng kiểm định quy tắc, KHÔNG PHẢI bằng chứng trên con người thật.**

| Chính sách quản trị | Giữ chân (90n) | Uy tín (chỉ người trụ) | Chặn bốc đồng (lúc còn ở) | Công bằng biến cố thật | Lọt giả biến cố / người |
|---|---:|---:|---:|---:|---:|
| **A. Dễ dãi (`A_Permissive`)** | 100.0% | **0.473** (bào mòn mạnh) | 0.0% | 100.0% | 0.00 |
| **B. Cấm cứng + Phạt (`B_RigidPunitive`)** | **15.3%** (rời bỏ 84.7%) | 0.828 | 100.0% | **0.0%** (bất công) | 0.00 |
| **D. Hạ nhiệt 6h không miễn biến cố** | 38.4% | 0.714 | 34.3% | **0.0%** | 0.00 |
| **C. Thiên Luật Minh Bạch (`C_ThienLuat`)** | **60.2%** *(quét độ nhạy: 49.4%–71.0%)* | **0.813** | **50.2%** | **100.0%** | **1.14** *(lỗ hổng thực của tự khai)* |

**Điểm trung thực rút ra từ v2:**
- `B_RigidPunitive` chặn 100% bốc đồng khi người chơi còn ở lại, nhưng đuổi mất **84.7%** người chơi và bất công **0%** với biến cố thật.
- `C_ThienLuat` giữ cân bằng tốt nhất giữa giữ chân (**60.2%**, biên độ **49.4%–71.0%** khi quét độ nhạy phản kháng BYAF `0.08–0.25`), uy tín người trụ lại (**0.813**), và công bằng biến cố (**100%**).
- **Lỗ hổng thực tế được phơi bày thẳng thắn:** Khi không có "oracle đọc tâm", `S5_Rationalizer` vẫn lọt trung bình **1.14 lần giả biến cố / 90 ngày** — một lần nữa khẳng định kỷ luật tự nguyện không thể dựa vào kiểm soát cảnh sát, mà dựa vào gương phản chiếu trung thực!

---

## 5. Khi nào nên TĂNG độ khó vs Khi nào nên ĐỔI phương pháp?

| Dấu hiệu quan sát | Kết luận chẩn đoán | Hành động của Thiên Luật |
|---|---|---|
| Hoàn thành >= 85% trong 2 chu kỳ liên tiếp, thời gian thực < dự kiến, không có dấu hiệu kiệt sức | Quá an toàn — rơi vào vùng lặp tự động không tiến bộ | Đề xuất **Tăng độ khó có chủ đích** (+15–25% thách thức chất lượng, KHÔNG tăng giờ làm quá 50h/tuần) |
| Trượt liên tiếp >= 3 lần cùng một điểm nghẽn dù đã qua Hạ Nhiệt, hoặc năng lượng tụt kéo dài | **Sai chiến lược / quá tải cấu trúc** (kiểm chứng TN2) | **Cấm tăng độ khó.** Mở phiên `Release` (cắt nhỏ / đổi phương pháp / dời mốc) hoặc thử nghiệm phân biệt 7 ngày |
| Đứt nhịp 1–2 buổi do mệt nhất thời, vẫn hoàn thành tốt tuần trước | **Akrasia ngắn hạn** | Cửa sổ Hạ Nhiệt 18h + nhắc lý do gốc + giữ nguyên lộ trình, mở lối quay lại nhẹ nhàng trong 24h |

---

## 6. Ranh giới đạo đức bất khả xâm phạm
Tuyệt đối **KHÔNG** dùng: hạ nhục, so sánh nhục mạ với người khác, trừng phạt gây thiếu ngủ, ép làm vượt trần 52h/tuần, hay khóa quyền truy cập vào dữ liệu/nhật ký của chính người chơi. Mọi thiết lập Thiên Luật đều có **nút Phục hồi Quyền kiểm soát khẩn cấp** (có độ trễ an toàn 24h trừ tình huống y tế/khẩn cấp được mở tức thì).
