# Phương pháp và phép thử

Mỗi phép thử có ngưỡng bác bỏ viết trước khi xem kết quả ([đề cương khóa](01_DE_CUONG_KHOA.md)). Điểm là khả năng tới đích, tính bằng phần trăm, trên tình thế dựng có sự thật biết trước.

## Kết quả một bảng

| Điều được thử | Kết quả | Phán |
|---|---|---|
| G1. Cùng dấu vết, khác cấu trúc thì cần nước đi trái nhau | 4 trên 6 cặp dựng; đi nhầm mất 0–81 điểm | Đứng, ở mức "có tồn tại" |
| G2. Khi thấy rõ thì phần với tới đã hẹp | Kết quả đổi theo lưới ngày và bản mô hình | **Không phân định được** |
| G3. Biết luật kết cục giúp đoán hơn dấu vết | Từ giữa khóa: +0,026 tới +0,046 AUC. Trước đó: gần như không, trừ ngày 56 (+0,035) | Đứng nửa sau |
| G4. Dáng đường không báo được bước ngoặt | Hệ êm: báo được 75–80%, kể cả khi đo sai vừa phải. Hệ xóc: 30–48% | **Bác bỏ** với hệ êm |
| G5. Chọn theo cấu trúc hơn lối nghĩ thường dùng | +3,3 [2,2; 4,5] khi hiểu lệch 30% | Đứng, lợi dồn vào hai loại |
| G6. Cơ hiếm | Khi rảnh tay và còn ngỏ: 25% có giá chờ từ 2 điểm, 18% từ 5 điểm (tính trên mọi thời điểm: 11% và 8%) | Đứng |
| G7. Thế Cơ hơn trợ lý AI thường khi đã kể đủ | 67,9 so với 67,7 và 67,9 (tối ưu 68,4) | **Trượt** |
| G8. Mở thêm khả năng đáng hơn xếp khéo | 8,3 so với 3,0 | Đứng, tùy giả định |
| G9. Dặn "hỏi cửa trước" giúp trợ lý | −0,67 [−1,33; −0,13] | **Bác bỏ, ngược chiều** |
| G10a. Lời báo cộng danh mục chỗ nên hỏi giúp trợ lý | +2,65 [1,19; 4,36], hơn 13 ca, thua 1 | Đứng, chưa rõ cơ chế |
| G10b. Được hỏi lại hơn trả lời thẳng | +1,43 [−0,54; 3,95] | Chưa chứng minh được |

## Phương pháp

**Mô hình một tình thế:** các điều kiện cần có, các việc làm được, và cho mỗi việc: bận tay bao lâu, đợi bao lâu, cửa khép lúc nào, khả năng thành, làm lại được mấy lần. Các ngả tới đích có thể nhiều hơn một. Bộ giải tính chính xác cách đi tốt nhất.

**Từ đó đọc ra bốn thứ:**

- *Thế*: kết cục nếu không ai làm gì khác đi, và phần còn đổi được.
- *Giá của chờ*: phần mất đi nếu một việc bắt đầu muộn thêm.
- *Cửa khép*: lần bắt đầu muộn nhất mà chưa mất gì đáng kể. Nó thường tới sớm hơn hạn nhìn thấy.
- *Cơ*: việc có giá của chờ lớn ngay lúc này.

**Hiểu lệch thì sao.** Bản đầu tính trên một cách hiểu duy nhất và ở loại *Chờ người khác* thì thua cả mẹo "việc nào hạn gần nhất làm trước" khi hiểu sai 15% (57,9 so với 58,3), vì nó khuyên chờ tới sát mép. Bản hiện nay tính trên nhiều cách hiểu gần với lời kể rồi lấy trung bình. Bài học: **"chưa vội" là lời khuyên nguy hiểm nhất, vì nó đúng cho tới khi con số sai.**

## Phát hiện

**1. Chọn không khó. Thấy mới khó.** Khi lời kể đã có đủ cấu trúc, một mẹo đơn giản đạt 95% mức tối ưu, trợ lý thường đạt 99%. Mọi bộ máy tính toán chồng thêm lên đó gần như vô ích.

**2. Lời báo và danh mục giúp trợ lý, nhưng không phải nhờ các câu nó hỏi.** Danh mục có đổi cách hỏi: trợ lý tự do hỏi về thời gian đợi đúng 1 lần trong 160 câu, có danh mục thì 85 lần. Chúng tôi từng kết luận đó là nguyên nhân. Phiên phản biện chỉ ra là không, và tính lại thấy đúng (`eval/g7/co_che_g10.mjs`):

| So với hỏi tự do | Trợ lý tự lập kế hoạch | Cùng một bộ giải lập kế hoạch từ đúng các câu ấy |
|---|---|---|
| Có danh mục | +2,65 [1,18; 4,33] | +0,36 [−0,34; 1,11] |
| Có danh mục, bị ép hỏi cửa trước (chỉ 24 câu về đợi) | +1,98 [0,89; 3,23] | −0,06 [−1,46; 1,04] |

Câu trả lời thu về đáng giá gần như nhau. Khác nhau nằm ở kế hoạch lập sau đó. Lợi ích cũng dồn vào *Chưa rõ* (+6,2) và *Nhiều ngả* (+4,3), còn *Chờ người khác* chỉ +0,2, và 5 trên 40 ca chiếm 68%. Một cách giải thích là lời báo khiến trợ lý coi chỗ im lặng là "chưa biết" thay vì "không có". Tôi thăm dò điều này (`tham_do_g10.py`) và hai trong bốn phiên làm đúng như vậy, hai phiên thì không, nên nó vẫn là phỏng đoán.

**3. Cơ hiếm, và có tình thế không có Cơ nào.** Ở loại rộng rãi (đủ giờ, làm lại được, không phải đợi) gần như không có Cơ (1 trên 2.673 lúc rảnh tay). Một công cụ ngày nào cũng tìm ra Cơ là công cụ đang bịa.

**4. Xếp khéo có trần thấp, mở lối thì không.** Xếp thứ tự hoàn hảo hơn mẹo đơn giản 3,0 điểm. Thêm một khả năng mới đúng chỗ hơn 8,3 điểm. Hai chỗ phải nói kèm: độ lớn này tùy vào mức mở được giả định trong phép thử; và trực giác "gia cố chỗ yếu nhất" đã lấy được 6,3 trong 6,9 điểm của đường dự phòng tốt nhất, nên không cần máy để tìm. Ở loại *Chưa rõ*, xếp khéo (9,7) lại hơn mở lối (8,3), vì dò trước khi làm đã là phần lớn lợi ích.

**5. Cửa của luật và cửa của người khép vào hai lúc khác nhau.** Trên người học thật, hết đường về mặt điểm số chỉ xảy ra từ ngày 140, còn 35% người không qua đã rời đi trước ngày 56.

## Ca thành công

- *Thư giới thiệu, bài luận, còn 10 ngày.* Hai cuốn nhật ký giống hệt. Nếu thầy cần 6 ngày thì nhờ thầy trước; nếu bài luận phải gửi người sửa 6 ngày thì viết trước. Nhầm: mất 20 điểm.
- *Loại Cửa sổ, kể thiếu.* Trả lời thẳng 55,6; có danh mục 62,2; tối ưu 62,3.

## Ca thất bại

- *Ca đủ dữ kiện* (G7): không thêm được gì cho trợ lý thường.
- *Luật do chính công trình đề ra* (G9): thắng trong mô phỏng, gây hại khi giao cho trợ lý thật. Ngay cả với máy, trên 40 ca ấy luật cũng kém để máy tự chọn câu (61,9 so với 63,0).
- *Máy tự hỏi tự tính* (63,0) không hơn trợ lý có danh mục (63,5).
- *Hai cặp G1* dựng ra mà nước đi không trái nhau, giữ nguyên trong kết quả.

## Giới hạn

1. Các tình thế là **dựng**, do cùng một người thiết kế động cơ và đề. Năm loại chỗ bị giấu trong đề trùng với năm mục của danh mục. Ngoài đời người ta bỏ sót cả những thứ nằm ngoài danh mục, nên lợi ích thật có thể nhỏ hơn.
2. Người được thử là trợ lý AI cùng một họ mô hình, mỗi nhánh hai bản. **Chưa có người thật nào.**
3. Lời báo "người kể có thể bỏ sót" đi kèm danh mục, chưa tách riêng tác dụng.
4. Mô hình chỉ có đích đạt hay không đạt, một đôi tay, tối đa năm điều kiện. Nó không biết nói về người khác đang tính toán lại mình, về điều đáng muốn, hay về đích thay đổi giữa đường.
5. Mỗi nhánh chỉ có hai phiên trợ lý. Khoảng tin cậy tính theo ca, nên nó không nói gì về độ dao động giữa các phiên. Nhánh có danh mục là hai phiên cũ của G9, đã biết điểm khi khóa G10. Lời dặn nguyên văn gửi trợ lý chỉ lưu một phần (`dang.md`), nên chưa ai lặp lại được y hệt.
6. Sau G7 trượt, câu hỏi nghiên cứu đã đổi. G9 và G10 được khóa trước khi chạy, nhưng là những câu hỏi đặt sau. G10 cần được lặp lại trên lời kể của người thật trước khi coi là chắc.

## Phản biện độc lập đã đổi điều gì

Một phiên chưa biết gì về công trình được giao tìm chỗ sai trong số liệu, lời và mã. Những điều đã rút hoặc sửa:

- Rút lời giải thích "nhờ hỏi về chỗ đợi" và câu "người kể thường quên nói mình phải đợi". Chỗ thiếu trong đề là do bộ sinh xóa ngẫu nhiên, không phải do ai quên.
- G2 từ "đứng" thành "không phân định được". G4 bị bác bỏ rộng hơn. G6 tính lại trên lúc thật sự có quyền chọn.
- "Hỏi chỗ đợi trước" từng ghi là chưa thử. Thật ra đã thử trong mô phỏng và kém: 58,4, so với hỏi bừa 59,2 và hỏi cửa trước 60,8.
- Phòng trải nghiệm từng giục làm một việc chờ được, từng nói "để yên cũng tới" khi khả năng chỉ 28%, và từng treo hơn 110 giây ở chuyện lớn. Cả ba đã sửa, có bài kiểm cho hai điều đầu; ca treo nay xong trong khoảng 5 giây.

Phiên ấy cũng kiểm và thấy đúng: chạy lại phép chấm G10 trùng khít, 160 trên 160 câu trả lời của người đóng vai khớp sự thật, không rò rỉ đáp án. Nó chưa kiểm dữ liệu OULAD gốc và các trích dẫn.
