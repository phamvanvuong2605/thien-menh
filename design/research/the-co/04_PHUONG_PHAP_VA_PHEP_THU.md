# Phương pháp và phép thử

Mỗi phép thử có ngưỡng bác bỏ viết trước khi xem kết quả ([đề cương khóa](01_DE_CUONG_KHOA.md)). Điểm là khả năng tới đích, tính bằng phần trăm, trên tình thế dựng có sự thật biết trước.

## Kết quả một bảng

| Điều được thử | Kết quả | Phán |
|---|---|---|
| G1. Cùng dấu vết, khác cấu trúc thì cần nước đi trái nhau | 4 trên 6 cặp dựng; đi nhầm mất 0–81 điểm | Đứng, ở mức "có tồn tại" |
| G2. Khi thấy rõ thì phần với tới đã hẹp | Đúng một phần, sát ngưỡng | Đứng, nhưng câu gốc nói quá |
| G3. Biết luật kết cục giúp đoán hơn dấu vết | Từ giữa khóa: +0,026 tới +0,046 AUC. Đầu khóa: không | Đứng nửa sau |
| G4. Dáng đường không báo được bước ngoặt | Đo hoàn hảo thì báo được 78% | **Bác bỏ** ở ô lý tưởng, đứng khi số đo có sai |
| G5. Chọn theo cấu trúc hơn lối nghĩ thường dùng | +3,3 [2,2; 4,5] khi hiểu lệch 30% | Đứng, lợi dồn vào hai loại |
| G6. Cơ hiếm | 11,1% thời điểm có giá chờ từ 2 điểm; 7,9% từ 5 điểm | Đứng |
| G7. Thế Cơ hơn trợ lý AI thường khi đã kể đủ | 67,9 so với 67,7 và 67,9 (tối ưu 68,4) | **Trượt** |
| G8. Mở thêm khả năng đáng hơn xếp khéo | 8,3 so với 3,0 | Đứng, tùy giả định |
| G9. Dặn "hỏi cửa trước" giúp trợ lý | −0,67 [−1,33; −0,13] | **Bác bỏ, ngược chiều** |
| G10a. Danh mục chỗ hay bỏ sót giúp trợ lý | +2,65 [1,19; 4,36], hơn 13 ca, thua 1 | Đứng |
| G10b. Được hỏi lại hơn trả lời thẳng | +1,43 [−0,54; 3,95] | Chưa chứng minh được |

## Phương pháp

**Mô hình một tình thế:** các điều kiện cần có, các việc làm được, và cho mỗi việc: bận tay bao lâu, đợi bao lâu, cửa khép lúc nào, khả năng thành, làm lại được mấy lần. Các ngả tới đích có thể nhiều hơn một. Bộ giải tính chính xác cách đi tốt nhất.

**Từ đó đọc ra bốn thứ:**

- *Thế*: kết cục nếu không ai làm gì khác đi, và phần còn đổi được.
- *Giá của chờ*: phần mất đi nếu một việc bắt đầu muộn thêm.
- *Cửa khép*: lần bắt đầu muộn nhất mà chưa mất gì đáng kể. Nó thường tới sớm hơn hạn nhìn thấy.
- *Cơ*: việc có giá của chờ lớn ngay lúc này.

**Hiểu lệch thì sao.** Bản đầu tính trên một cách hiểu duy nhất và thua cả mẹo "việc ít thời gian dư nhất làm trước" khi hiểu sai 15%, vì nó khuyên chờ tới sát mép. Bản hiện nay tính trên nhiều cách hiểu gần với lời kể rồi lấy trung bình. Bài học: **"chưa vội" là lời khuyên nguy hiểm nhất, vì nó đúng cho tới khi con số sai.**

## Phát hiện

**1. Chọn không khó. Thấy mới khó.** Khi lời kể đã có đủ cấu trúc, một mẹo đơn giản đạt 95% mức tối ưu, trợ lý thường đạt 99%. Mọi bộ máy tính toán chồng thêm lên đó gần như vô ích.

**2. Người kể quên nói mình phải đợi, người nghe cũng quên hỏi.** Trợ lý được hỏi hai câu tùy ý đã hỏi về thời gian đợi đúng 1 lần trong 160 câu. Đưa danh mục, nó hỏi 85 lần, và 68 lần lộ ra một khoảng đợi chưa ai nói. Đây là chỗ mù cụ thể nhất mà công trình tìm được.

**3. Cơ hiếm, và có tình thế không có Cơ nào.** Ở loại rộng rãi (đủ giờ, làm lại được, không phải đợi) số thời điểm là Cơ bằng 0. Một công cụ ngày nào cũng tìm ra Cơ là công cụ đang bịa.

**4. Xếp khéo có trần thấp, mở lối thì không.** Xếp thứ tự hoàn hảo hơn mẹo đơn giản 3,0 điểm. Thêm một khả năng mới đúng chỗ hơn 8,3 điểm. Hai chỗ phải nói kèm: độ lớn này tùy vào mức mở được giả định trong phép thử; và trực giác "gia cố chỗ yếu nhất" đã lấy được 6,3 trong 6,9 điểm của đường dự phòng tốt nhất, nên không cần máy để tìm. Ở loại *Chưa rõ*, xếp khéo (9,7) lại hơn mở lối (8,3), vì dò trước khi làm đã là phần lớn lợi ích.

**5. Cửa của luật và cửa của người khép vào hai lúc khác nhau.** Trên người học thật, hết đường về mặt điểm số chỉ xảy ra từ ngày 140, còn 35% người không qua đã rời đi trước ngày 56.

## Ca thành công

- *Thư giới thiệu, bài luận, còn 10 ngày.* Hai cuốn nhật ký giống hệt. Nếu thầy cần 6 ngày thì nhờ thầy trước; nếu bài luận phải gửi người sửa 6 ngày thì viết trước. Nhầm: mất 20 điểm.
- *Loại Cửa sổ, kể thiếu.* Trả lời thẳng 55,6; có danh mục 62,2; tối ưu 62,3.

## Ca thất bại

- *Ca đủ dữ kiện* (G7): không thêm được gì cho trợ lý thường.
- *Luật do chính công trình đề ra* (G9): thắng trong mô phỏng, gây hại khi giao cho trợ lý thật. Mô phỏng dùng máy làm người lập kế hoạch, nên lợi ích của luật chỉ đúng với máy.
- *Máy tự hỏi tự tính* (63,0) không hơn trợ lý có danh mục (63,5).
- *Hai cặp G1* dựng ra mà nước đi không trái nhau, giữ nguyên trong kết quả.

## Giới hạn

1. Các tình thế là **dựng**, do cùng một người thiết kế động cơ và đề. Năm loại chỗ bị giấu trong đề trùng với năm mục của danh mục. Ngoài đời người ta bỏ sót cả những thứ nằm ngoài danh mục, nên lợi ích thật có thể nhỏ hơn.
2. Người được thử là trợ lý AI cùng một họ mô hình, mỗi nhánh hai bản. **Chưa có người thật nào.**
3. Lời báo "người kể có thể bỏ sót" đi kèm danh mục, chưa tách riêng tác dụng.
4. Mô hình chỉ có đích đạt hay không đạt, một đôi tay, tối đa năm điều kiện. Nó không biết nói về người khác đang tính toán lại mình, về điều đáng muốn, hay về đích thay đổi giữa đường.
5. Sau G7 trượt, câu hỏi nghiên cứu đã đổi. G9 và G10 được khóa trước khi chạy, nhưng là những câu hỏi đặt sau. G10 cần được lặp lại trên lời kể của người thật trước khi coi là chắc.
