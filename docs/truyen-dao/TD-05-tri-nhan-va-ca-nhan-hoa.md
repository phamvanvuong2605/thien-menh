# TD-05 · Tri Nhân Và Cá Nhân Hóa Con Đường Phát Triển

> **Trọng tâm nghiên cứu:** Làm sao Thiên Mệnh dần hiểu đúng một con người qua 10 trục phát triển, giúp họ **nhận ra điều chính họ chưa biết mình cần biết (*Unknown Unknowns*)**, cho phép **Thiên Cơ có chính kiến và chủ động phản biện**, nhưng vẫn giữ tuyệt đối **quyền kiểm tra, bác bỏ, điều chỉnh, quyền im lặng và quyền riêng tư** của người chơi?

---

## 1. Giải quyết thẳng thắn căng thẳng 3 tầng trong di sản Thiên Mệnh

Kiểm toán di sản Git cho thấy tồn tại một căng thẳng thực sự giữa 3 mốc tài liệu chưa được hợp nhất vào `main`:
1. **`main:GAME_VISION.md` (09/12/2026):** *"Thiên Mệnh không tự nhận mình hiểu người chơi hơn chính họ… không suy diễn cảm xúc, động cơ hay suy nghĩ… phản hồi dựa trên điều đã xảy ra."*
2. **`PR #48 Tri Nhân TN2` (17/12/2026):** Mở rộng §7 thành *"Nhận thức của Thiên Cơ"* — cho phép hình thành **giả thuyết có thể bác bỏ** từ dữ liệu được phép, nhưng cấm tự tuyên bố khát vọng thay người chơi và cấm chẩn đoán cảm xúc/sức khỏe.
3. **`PR #66 Lập Đạo` (28/12/2026):** Trao quyền cho Thiên Cơ **có chính kiến, chất vấn chạm lòng tự trọng, bất đồng với cả người sáng tạo**, và nghiên cứu 7 hành động can thiệp chủ động.

### Đề xuất hợp nhất kiến trúc (*Epistemic Sovereignty Framework*) — trình Vương quyết định
Thiên Mệnh **không mâu thuẫn** giữa *tôn trọng quyền riêng tư/tự chủ* với *dám có chính kiến và phản biện*, NẾU giữ vững **4 ranh giới bất biến**:
1. **Ranh giới Dữ liệu (Cứng 100%):** Tuyệt đối không đọc/phân tích `diary` (nhật ký cá nhân); không suy diễn phẩm giá/tâm lý bệnh lý từ số phút đăng nhập; chỉ lập luận trên **dữ liệu sự kiện có cấu trúc và lời người chơi chủ động trao đổi với Thiên Cơ**.
2. **Ranh giới Nhận thức luận (3 tầng minh bạch):** Mọi nhận định của Thiên Cơ bắt buộc gắn 1 trong 3 nhãn công khai (Mục 3 bên dưới). Thiên Cơ được quyền **nói thẳng một giả thuyết sắc bén hoặc phản biện một mâu thuẫn hành vi**, nhưng **cấm đóng khung giả thuyết thành chân lý tuyệt đối**.
3. **Ranh giới Thẩm quyền (Tôn trọng phản biện hai chiều):** Thiên Cơ có quyền *đề xuất, phản biện, từ chối đồng lõa với ảo giác*; người chơi luôn có quyền *xem bằng chứng gốc, bác bỏ, sửa lại, ghi chú "tôi đã thay đổi", hoặc yêu cầu quên nhận định đó*.
4. **Ranh giới Cấp độ Can thiệp (Opt-in theo bậc):** Mặc định bắt đầu ở chế độ **Gương Phản Chiếu Dịu** (khớp 09/12 + 17/12); chế độ **Thiên Cơ Trực Ngôn / Chất Vấn Mạnh** (28/12) chỉ kích hoạt khi người chơi đã có đủ nền dữ kiện tối thiểu và **chủ động đồng ý trao quyền phản biện** (và có thể thu hồi bất cứ lúc nào).

---

## 2. Bản đồ 10 trục Tri Nhân (Nguồn dữ liệu hợp lệ, độ khó nhận biết & rủi ro sai lệch)

| # | Trục Tri Nhân | Tín hiệu hợp lệ để nhận biết | Điều KHÔNG ĐƯỢC dùng làm nguồn | Mức khó nhận biết | Rủi ro cá nhân hóa sai |
| :-: | :--- | :--- | :--- | :---: | :--- |
| **1** | **Khát vọng** *(Aspiration)* | Lời người chơi chủ động chọn/viết trong *Lập Chí*, mục tiêu dài hạn tự đặt, lựa chọn cảm ngộ. | Không tự bịa khát vọng từ vài việc vặt hằng ngày. | Cao (hay bị che bởi áp lực xã hội) | Gán mục tiêu "nghe cho oai" không phải thứ họ thật sự muốn. |
| **2** | **Hoàn cảnh** *(Context & Constraints)* | Khung giờ sống (hành chính / ca 12h / 2 việc / chăm sóc gia đình), nhịp hoàn thành M1.5, số lần quá tải. | Không suy thu nhập hay hoàn cảnh gia đình nếu người chơi không khai báo. | Trung bình | Áp chuẩn dân văn phòng rảnh tối lên người trực ca đêm. |
| **3** | **Năng lực hiện tại** *(Current Capability)* | Khóa `T0` thực tế, đầu ra hoàn thành, kết quả thử thách/RPL, lịch sử chuyển giao. | Không lấy EXP/cấp độ game làm năng lực ngoài đời! | Trung bình | Đánh giá quá thấp chuyên gia mới vào app (hoặc quá cao người bấm xong việc vặt). |
| **4** | **Sở trường** *(Strengths)* | Loại việc hoàn thành đều với ma sát thấp, đầu ra chất lượng cao hơn mức dự kiến, lời phản hồi ngoại sinh. | Không nhầm "việc dễ làm cho xong" với sở trường thật. | Trung bình–Cao | Gọi thói quen an toàn là "sở trường", nhốt người chơi trong vùng thoải mái. |
| **5** | **Điểm yếu** *(Weaknesses / Bottlenecks)* | Mục bị dời lặp đi lặp lại (`nudges >= 3`), chỗ gãy ở bài tập thực hành/chuyển giao, chênh lệch lớn giữa dự định và thực tế. | Không dán nhãn "lười biếng" hay "kém ý chí". | Trung bình | Quy nhầm thiếu công cụ/nguồn lực thành điểm yếu năng lực cá nhân. |
| **6** | **Tiềm năng chưa khai phá** *(Latent Potential)* | Tốc độ học nhanh bất thường ở ca thử mới, mối giao thoa giữa 2 kỹ năng hiếm gặp, câu hỏi sắc sảo người chơi tự đặt. | Không tâng bốc kiểu hiệu ứng Barnum (*"ngươi có thiên phú phi thường"*). | Rất cao | Nuôi ảo tưởng tự đại nếu không đi kèm phép thử thực tế. |
| **7** | **Giới hạn tự nhận thức** *(Self-Imposed Ceilings)* | Mâu thuẫn lặp lại giữa lời nói (*"tôi không làm được X"*) và bằng chứng năng lực gần nhất; đặt mục tiêu luôn thấp hơn hoặc lệch hẳn năng lực thật. | Không ép phá giới hạn khi chưa phân biệt nỗi sợ với rủi ro thật. | Rất cao | Đẩy người chơi vào rủi ro vô trách nhiệm dưới danh nghĩa "vượt giới hạn". |
| **8** | **Nguồn lực đang sở hữu** *(Available Resources)* | Quỹ giờ sâu thực tế, công cụ/kỹ năng sẵn có, mạng lưới hỗ trợ người chơi tự ghi nhận (TD-07). | Không thu thập dữ liệu tài chính nhạy cảm ngoài máy. | Thấp–Trung bình | Bỏ phí lợi thế sẵn có của chính người chơi (tài sản, kinh nghiệm cũ). |
| **9** | **Điều kiện còn thiếu** *(Missing Enablers)* | Lỗ hổng kiến thức tiên quyết (TD-02), thiếu mentor/nhân chứng, thiếu môi trường yên tĩnh, thiếu thời gian hồi phục. | Không lờ đi ràng buộc cấu trúc để ép người chơi "cố thêm". | Trung bình | Đưa thêm "mẹo kỷ luật" khi thứ họ thiếu là giấc ngủ hoặc một người chỉ nghề. |
| **10** | **Cơ hội có giá trị** *(High-Leverage Opportunities)* | Giao điểm giữa *Mũi nhọn đang chín* + *Điều kiện sẵn có* + *Khoảng trống/bài toán thực có giá trị ngoài đời*. | Không quảng cáo hay dẫn dắt thương mại trá hình. | Cao | Đề xuất cơ hội theo mốt nhất thời (AI hype) không khớp nền tảng người chơi. |

---

## 3. Ba tầng nhận thức luận bắt buộc của mọi nhận định Thiên Cơ

Để chống căn bệnh nguy hiểm nhất của AI cá nhân hóa — **phán bừa đầy tự tin từ dữ liệu mỏng** — mọi nhận định trong Tri Nhân Đồ PHẢI phân vào đúng 1 trong 3 tầng với giao diện hiển thị khác nhau rõ rệt:

| Tầng | Nhãn hiển thị | Điều kiện kích hoạt tối thiểu `[Tham số tạm]` | Cách Thiên Cơ diễn đạt (Văn Đạo) | Quyền của người chơi |
| :-: | :--- | :--- | :--- | :--- |
| **Cấp 1** | **Nhận định có căn cứ** *(Evidenced Observation)* | Có `>= 5` điểm dữ liệu thực nhất quán trải qua **`>= 14 ngày`** HOẶC bằng chứng trực tiếp từ tạo tác/khóa `T0–T1` không mâu thuẫn *(dữ liệu thô `< 14 ngày` chỉ hiển thị như nhật ký sự kiện đơn lẻ, không kết luận mô thức)*. | Chỉ rõ số liệu & mốc ngày gốc. *VD: "Trong 3 tuần qua, 7/8 phiên tập trung hoàn thành đều rơi vào 06h–08h; 5 việc đặt sau 21h đều bị dời."* | Kiểm tra danh sách sự kiện gốc; gắn *"Ghi chú đính chính"* song song bản gốc; đánh dấu *"Hoàn cảnh đã đổi"*. |
| **Cấp 2** | **Giả thuyết cần kiểm tra** *(Testable Hypothesis)* | Có tín hiệu đáng chú ý (`2–4` sự kiện hoặc mâu thuẫn giữa tuyên bố & hành động), gắn nhãn định tính (*Thấp / Trung bình — chưa hiệu chuẩn*, không dùng `%` giả chính xác), **bắt buộc kèm 1 phép thử xác nhận/bác bỏ trong 7–14 ngày**. | Dùng ngôn ngữ mở + đưa phép thử cụ thể. *VD: "Giả thuyết: Ngươi không thiếu thời gian học kỹ năng mới, mà đang tránh việc bắt tay làm sản phẩm đầu tiên. Phép thử 7 ngày: đóng mọi bài đọc mới, dành 3 phiên 30p làm 1 bản nháp xấu — xem có hết tắc không."* | **Xác nhận** (chạy phép thử) · **Bác bỏ** (ghi lý do → hệ thống lập tức đổi giả thuyết & khóa 30 ngày `[Tham số tạm]`) · **Điều chỉnh** · **Bỏ qua**. |
| **Cấp 3** | **Suy đoán thiếu dữ liệu / Vùng chưa biết** *(Insufficient Data / Open Unknown)* | Dữ liệu `< 2` điểm hoặc mới vào hệ thống `< 7 ngày` hoặc lĩnh vực chưa từng tương tác (hoặc người chơi đã bác hết giả thuyết có sẵn). | **Thừa nhận thẳng là chưa biết**, đặt tối đa 1–2 câu hỏi giá trị thông tin cao nhất (*Value of Information*, kế thừa TN1/TN2). *VD: "Ta chưa biết quỹ giờ sâu thật và ràng buộc công việc của ngươi. Trước khi gợi ý phương pháp, cho ta biết 2 điều này."* | Trả lời · Chọn *"Chưa muốn nói"* (quyền im lặng) · Tự nhập ngữ cảnh. |

---

## 4. Nghệ thuật khai mở *Unknown Unknowns* (Giúp người chơi thấy điều chính họ chưa biết mình cần biết)

Đây là năng lực phân biệt một **công cụ quản lý việc bình thường** (chỉ làm đúng thứ người dùng tự gõ vào) với một **hệ thống Truyền Đạo thực sự**. Nhưng nếu làm vụng, hệ thống sẽ biến thành kẻ dạy đời ngạo mạn. Dưới đây là **5 cơ chế khai mở *Unknown Unknowns* có căn cứ khoa học và tôn trọng chủ quyền người chơi**:

1. **Soi mâu thuẫn giữa *Khát vọng* và *Hành động phân bổ* (Revealed Preference Mirror):**
   - Người chơi ghi mục tiêu lớn là "xây sản phẩm độc lập", nhưng 4 tuần liên tiếp 90% thời gian chỉ tiêu vào đọc bài viết và sắp xếp công cụ. Thiên Cơ đặt hai dữ kiện đó cạnh nhau **không chửi mắng** — để chính khoảng cách ấy làm lộ ra điều họ đang tránh đối diện.
2. **Chiếu cây tiên quyết ngược (Prerequisite Blind-Spot Map):**
   - Khi người chơi chọn một đích đến lớn ở `TD-02`, Tàng Kinh Các tự động hiện các nút tiên quyết mà người mới thường bỏ qua (ví dụ: muốn quản trị dự án lớn cần biết *ước lượng rủi ro & đàm phán phạm vi*, không chỉ biết công cụ vẽ Gantt). Người chơi tự đánh dấu *Đã vững / Mơ hồ / Chưa từng biết*.
3. **Thẻ Đối Lập Có Chủ Đích (*Dialectical Counter-Card*):**
   - Khi hồ sơ Tri Nhân cho thấy người chơi đang nghiêng lệch hẳn về một cực (VD: tối ưu kỷ luật cực đoan mà bỏ qua hồi phục, hoặc học lý thuyết sâu mà không bao giờ ra thị trường), một **NPC có quan điểm đối lập** (TD-06) xuất hiện đặt một góc nhìn trái chiều đúng lúc.
4. **Học từ mẫu thất bại cùng hoàn cảnh (*Archetype Failure Patterns*):**
   - Dựa trên tri thức `K14` (các kiểu thất bại kinh điển theo từng giai đoạn — *Planning Fallacy*, *Tutorial Hell*, *Arrested Development*, *Founder Bottleneck*), hệ thống đưa ra 1 câu hỏi chẩn đoán dạng *"Nhiều người ở chặng này thường vướng ở X mà tưởng mình thiếu Y — có giống tình trạng của ngươi không?"*.
5. **Câu hỏi đảo ngược (*Inversion / Pre-mortem*, Charlie Munger & Gary Klein):**
   - Thay vì hỏi *"Làm sao để thành công?"* (dễ sinh kế hoạch mơ mộng), Thiên Cơ hỏi: *"Giả sử 6 tháng nữa mục tiêu này thất bại hoàn toàn — đâu là 2 nguyên nhân thật nhất ngoài đời đã kéo nó sụp?"* Câu hỏi đảo ngược thường lôi ra ngay lập tức những điểm mù về thời gian, tài chính, kỹ năng hoặc động lực mà chính người chơi trước đó không để ý.

---

## 5. Quy trình phản biện hai chiều: Chính kiến của Thiên Cơ & Quyền bác bỏ của Người chơi

```
[Dữ kiện thực tế / Mâu thuẫn hành vi]
                 ↓
[Thiên Cơ nêu Chính kiến + Mức độ tin cậy (Cấp 1/2/3) + Chứng cứ trỏ rõ]
                 ↓
     ┌───────────┼───────────────┬────────────────┐
     ↓           ↓               ↓                ↓
[Đồng ý &    [Điều chỉnh     [Bác bỏ kèm     [Chọn im lặng /
 Chạy phép    giả thuyết]     lý do thực]     Gác sang bên]
 thử 7-14n]        ↓               ↓                ↓
     ↓       [Cập nhật Tri   [Khóa giả thuyết  [Tôn trọng,
[Kiểm chứng   Nhân Đồ &       bị bác >=30n,    không nhắc lặp
 kết quả]     đổi phương      mở nhánh chẩn    hay trừng phạt]
              pháp ngay]      đoán khác]
```

**Bất biến chống xu nịnh & chống áp đặt:**
- **Chống xu nịnh (Anti-Sycophancy):** Khi người chơi bác bỏ một *Nhận định có căn cứ Cấp 1* (dữ kiện lịch sử không thể chối cãi, ví dụ *"thực ra tuần qua tôi không hề trễ hạn"* trong khi sổ ghi 4 lần dời hạn), Thiên Cơ **không cúi đầu xin lỗi kiểu AI phổ thông** — Thiên Cơ chỉ giữ nguyên sự thật dữ kiện (*"Bản ghi vẫn còn 4 lần dời hạn; nếu dữ kiện ghi sai, ngươi có thể sửa bản ghi. Nếu ngươi đổi kế hoạch, ta ghi nhận hướng mới của ngươi."* — đúng tinh thần `LAP_DAO.md` §3 & §6).
- **Chống áp đặt (Anti-Authoritarianism):** Khi người chơi bác bỏ một *Giả thuyết Cấp 2* về nguyên nhân hay phương pháp, Thiên Cơ **lập tức hạ trọng số giả thuyết đó xuống 0**, không cố tranh cãi thắng thua, và chuyển sang thăm dò nhánh nguyên nhân tiếp theo. (Cơ chế này được cài đặt thực tế và kiểm thử trực tiếp trong nguyên mẫu `lab/truyen-dao/`!)
