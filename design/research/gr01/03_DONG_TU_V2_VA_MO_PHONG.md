# GR01 · Phương án chủ đạo sau phản biện (F v2) và Giai đoạn 4 — Mô phỏng

**11/12/2026 · Claude · bản nghiên cứu, không phải quyết định.**
Mọi nội dung mô phỏng dưới đây là **suy luận của người thiết kế**, không phải dữ liệu từ người chơi thật.

---

## 1. Phản biện đã làm thay đổi F như thế nào

Luồng phản biện (`luong/D_phan_bien_F.md`) đưa ra năm điểm chết. Ba điểm buộc phải sửa thiết kế, hai điểm được ghi nhận là rủi ro còn tồn tại.

| Điểm chết | Phản hồi | Thay đổi trong F v2 |
|---|---|---|
| **1. Tab nằm ở nền.** Khi làm việc thật, người chơi ở ứng dụng khác, đọc sách giấy hoặc đi chạy, nên không ai *nhìn* Người giữ bậc. | Đúng, và nặng nhất. "Ngồi cùng" không thể dựa vào việc nhìn. | Trải nghiệm dồn vào **hai khoảnh khắc người chơi thật sự có mặt**: *ngồi xuống* và *đứng dậy*. Lúc đứng dậy, người chơi đọc **"Trong lúc ngươi ngồi"**: vài dòng về những gì đã xảy ra bên cạnh họ trong đúng khoảng thời gian ấy (mưa đến phút 18, sẻ đậu lên nón, người ấy dừng đục một lúc lâu). Âm thanh nền (gió, tiếng đục thưa) là lớp phụ cho người làm việc gần máy. Nguyên mẫu đo thời gian tab bị ẩn để kiểm điều kiện loại bỏ số 1. |
| **2. Lịch thật: lỡ biến cố hoặc biến cố chờ người chơi.** | Đúng. | Biến cố xảy ra theo lịch, **luôn để lại dấu vết đọc được về sau**: cán đục mới, dây giếng nối lại, một trang sổ đã kín. Không có gì "chỉ xem được hôm đó". |
| **3. Hai cuốn sổ cạnh nhau là bảng chuỗi trá hình.** | Đúng. Chấm mực của người chơi đếm được, lại đặt cạnh sổ người khác thì thành so sánh. | **Bỏ sổ của người chơi.** Không còn thứ gì người chơi tích lũy ở bậc đá. Sổ của Người giữ bậc chỉ là đồ của người ấy, có hôm để trên bệ, có hôm không; xem hay không tùy người chơi. Người chơi chỉ có thể *để lại một mảnh giấy* (lời tự viết, tùy chọn, một mảnh duy nhất, lấy lại được). |
| **4. Lặp đến mòn ở tuần 3–6.** | Đúng một phần. "Mặc định im lặng" kéo dài tuổi thọ nhưng không làm nội dung vô hạn. | Nội dung chia ba lớp: **ngữ pháp vi sự kiện** (thời tiết × giờ × trạng thái người ấy × mùa, ghép theo xác suất); **nhịp lịch** (1–2 biến cố có viết sẵn mỗi tuần); **cung dài** (Giếng Trầm). Đây vẫn là **rủi ro lớn nhất còn lại**. Nguyên mẫu chỉ thử được 7 ngày nén, không trả lời được tuần 6. |
| **5. Quan hệ một chiều.** Người chơi không tạo khác biệt gì, nên không có lực kéo. Thêm hai chiều thì dễ thành "bạn ảo" giữ chân. | Đúng. Đây là nghịch lý thật. | Thêm **cử chỉ trong thế giới**, không gắn với việc thật: *mang một ấm trà lên*, *đưa cuộn bấc ba sợi*, *giúp nâng đá* (khi lịch tới). Cử chỉ để lại dấu (chén trà trên bệ, ngọn đèn đêm dùng bấc ba sợi), nhưng **Người giữ bậc không cần người chơi**: không chờ, không buồn, không cảm ơn dài dòng, không hỏi khi nào quay lại. Hai chiều về *dấu vết*, một chiều về *nhu cầu*. Đây là ranh giới với ứng dụng bạn đồng hành gây áy náy (De Freitas và cộng sự 2025, [arXiv 2508.19258](https://arxiv.org/abs/2508.19258): khoảng 37% trong 1.200 lời chào tạm biệt thật ở các ứng dụng bạn đồng hành dùng chiến thuật thao túng như gợi cảm giác có lỗi hoặc sợ bỏ lỡ; chúng tăng tương tác nhưng cũng tăng cảm giác bị thao túng và ý định bỏ app). |

**Vi phạm luật cứng đã sửa:**
- Bỏ câu "nhận ra người chơi quay lại sau lâu". Người giữ bậc **không bao giờ nói về sự vắng mặt** của người chơi. Thời gian trôi chỉ hiện ở thế giới: số vạch trên bệ, rêu, mùa, mực giếng.
- Bỏ ý đồ "sổ của người ấy dạy rằng khoảng trống là bình thường". Đó là áp đặt bài học bằng cấu trúc. Sổ chỉ là một phần con người ấy, đã có sẵn trong Quyển II.
- Chống công thức lộ: giờ trong ngày đổi **thế giới** (ánh sáng, chim, việc người ấy đang làm), không đổi một câu thoại dành riêng cho người chơi.
- *Ngồi làm một việc* và *Chỉ ngồi* thấy **cùng một đời sống**, cùng ngữ pháp sự kiện. Làm việc không mở thêm nội dung. Khác biệt duy nhất: ngồi lâu thì thấy được nhiều thời gian trôi hơn, như ngoài đời.

**Tiến trình của nhân vật** (tu vi, cảnh giới) vẫn đi qua Bế quan như hiện tại. F v2 là cửa trước của Bế quan và là một nơi chốn, không phải một hệ tiến trình mới. Đây là phản hồi cho ý "F thiếu trục tiến triển": trục ấy đã có sẵn, F không nên tạo thêm.

---

## 2. Đặc tả cô đọng F v2

**Nơi chốn:** bệ đá thứ tư, lưng chừng dốc Tây Lĩnh, dưới Cổng Huyền Độ. Ánh sáng theo giờ thật.
**Động từ của người chơi:** *Ngồi làm một việc* · *Chỉ ngồi* · *Mang trà / Đưa bấc / Giúp nâng đá* (khi có) · *Xem sổ người ấy* (khi sổ để trên bệ) · *Để lại / Lấy lại mảnh giấy* · *Đi tiếp*.
**Người giữ bậc:** mỗi ngày một vạch. Lời nói rất hiếm, chỉ về đá, nước, thời tiết, việc của mình. Không hỏi, không khen, không nhắc, không nói về người chơi.
**Không có:** điểm, chuỗi, phần thưởng, mở khóa, so sánh, thông báo kéo người chơi quay lại.
**Dữ liệu:** chỉ sự kiện (đã ngồi lúc nào, bao lâu, chế độ nào; đã làm cử chỉ nào; mảnh giấy người chơi tự viết). Xem, xóa, xuất được.

---

## 3. Mô phỏng hành trình (suy luận, không phải dữ liệu)

Kết hợp mô phỏng của người thiết kế với mô phỏng đối nghịch của luồng phản biện. Mỗi ô ghi **điều giữ chân** và **điểm gãy**.

### Theo mốc thời gian

| Mốc | Điều giữ chân | Điểm gãy dự kiến |
|---|---|---|
| Lần đầu | Không khí: chạng vạng, tiếng đục, chỗ trống bên cạnh. Ba nút, không cần đọc hướng dẫn. Đứng dậy đọc "Trong lúc ngươi ngồi", lần đầu thấy thế giới đã trôi cạnh mình. | Người chờ phần thưởng hỏi "rồi được gì?". |
| Ngày 3 | Người ấy có thêm hai vạch. Hôm nay mưa, người ấy ngồi trong hốc đá. Chén trà hôm trước còn trên bệ. | **Điểm gãy chính của người có mục tiêu rõ ràng**: họ đã có công cụ đếm giờ tốt hơn, và F không cho họ thứ gì để quản lý. |
| Ngày 7 | Một biến cố lịch (cán đục gãy, có cán mới). Có thể đã giúp nâng đá. Lần đầu thấy người ấy vắng: nón tre và mảnh giấy *"xuống chợ"*. | Vi sự kiện bắt đầu lặp nếu ngữ pháp mỏng. Người bận rộn quên lên. |
| Ngày 30 | Giếng Trầm đã xuống một nấc rồi lên lại. Có một đêm người ấy để đèn bấc ba sợi cho người chơi. Mảnh giấy của người chơi có thể đã nằm dưới sỏi hai tuần. | **Rủi ro mòn lớn nhất** (tuần 3–6). Nếu người ấy chỉ có 20 kiểu vi sự kiện, đây là lúc người chơi thôi đọc "Trong lúc ngươi ngồi". |
| Ngày 90 | Cung dài: giếng tới nấc thứ năm, hoặc người ấy xuống núi một mùa. Thế giới trên dốc đã khác mùa. | Nếu người ấy rời đi đúng lúc người chơi gắn bó nhất, có thể gây hụt hẫng hoặc cảm giác bị bỏ. Cần một dấu vết ở lại (nón tre, một bậc đá mới) và quyền vẫn lên ngồi một mình. |

### Theo kiểu người chơi

| Kiểu | F v2 mang lại gì | Khi nào mất sức hút | Kết luận |
|---|---|---|---|
| **Mục tiêu rõ ràng** | Một nghi thức bắt đầu ít ma sát; một nơi yên để ngồi vào việc. | Ngày 2–3, nếu họ cần lập kế hoạch và theo dõi, những thứ F cố ý không làm. | F **không phải** sản phẩm cho họ. Họ dùng Sổ hành trình và Tàng Kinh Các; F chỉ là cửa vào Bế quan. Phương án đối chứng C hợp với họ hơn. |
| **Mê thế giới tu tiên** | Không khí, bí ẩn Giếng Trầm, nhân vật lạ. | Ngày 1–3 nếu họ muốn hành động. "Ngồi" không phải tu tiên của họ. | F không giải bài kiểm tra 1 cho người này. Họ cần Tây Lĩnh, chiến đấu, kỳ ngộ. Ghi nhận thẳng. |
| **Bận rộn, ít thời gian** | *Chỉ ngồi* 2 phút là một lần ghé trọn vẹn. Không có gì để "theo kịp". | Ngày 7, nếu ngày nào cũng chỉ thấy cùng một cảnh. | Phụ thuộc hoàn toàn vào độ phong phú của ngữ pháp vi sự kiện. |
| **Từng bỏ dở rồi quay lại** | Không ai hỏi vắng ở đâu. Thế giới đã trôi: thêm vạch, khác mùa, dấu vết biến cố đọc lại được. | Khi người ấy đã xuống núi đúng lúc người chơi quay lại. | F v2 mạnh nhất với kiểu này, *nếu* giữ đúng luật "không nói về sự vắng mặt". |

### Theo tình huống

- **Hoàn thành một mục tiêu quan trọng:** F không ăn mừng, vì người ấy không biết. Đây là chủ ý. Việc ăn mừng thuộc Ngọn Đèn và Sổ hành trình. Rủi ro: người chơi muốn được *ai đó* chứng kiến. Có thể cho người chơi tự viết một dòng lên mảnh giấy. Người ấy không đọc, nhưng mảnh giấy nằm đó.
- **Không hoàn thành mục tiêu nào:** *Chỉ ngồi* hợp lệ, cảnh và đời sống y như ngày làm việc. F v2 mạnh nhất ở tình huống này.
- **Thay đổi mục tiêu dài hạn:** F không biết và không cần biết.
- **Chỉ muốn khám phá, nghe nhạc, gặp NPC:** nghe gió và tiếng đục thì được. *Nhạc* thật thì chưa có tài sản đạt (bàn giao #27 ghi nhạc tổng hợp gây khó chịu). Khám phá thì F rất hẹp: một nơi chốn.
- **Không đăng nhập nhiều ngày:** quay lại, bệ đá có thêm vạch đúng bằng số ngày đã qua. Không ai nói gì.
- **Hai người chơi cùng cảnh giới, hành trình khác nhau:** khác ở *dấu vết* (người mang trà sáng, người để lại mảnh giấy, người từng giúp nâng đá) và ở *khoảnh khắc đã chứng kiến* (người ngồi bình minh thấy chim, người ngồi đêm thấy đèn). Khác biệt có, nhưng **nhỏ**. F không giải trọn câu hỏi lớn 5.

### Thời điểm F bắt đầu mất sức hấp dẫn (tổng hợp)
1. **Ngày 1–3 với người muốn hành động hoặc quản lý.** Không sửa trong F; đó là phần của hệ khác.
2. **Tuần 3–6 nếu ngữ pháp vi sự kiện mỏng.** Đây là rủi ro sản phẩm chính. Cần đo bằng việc người thử còn đọc "Trong lúc ngươi ngồi" hay bấm qua.
3. **Khi tab ẩn suốt phiên** và người chơi không quay lại đọc. Đo được ngay trong nguyên mẫu.
