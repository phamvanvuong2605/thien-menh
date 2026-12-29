# Kết quả trên dữ liệu người thật

**Dữ liệu.** OULAD, Đại học Mở Anh quốc: 32.593 lượt học, 7 môn, các khóa 2013 và 2014, nhật ký truy cập từng ngày, điểm từng bài (Kuzilek, Hlosta, Zdrahal 2017, CC BY 4.0). Cách tải và chạy lại nằm trong `lab/the-co/README.md`. Đây là người lớn học từ xa. Mọi con số dưới đây mô tả họ, chưa chắc đúng với người khác.

**Vì sao chọn dữ liệu này.** Nó có đủ ba thứ hiếm khi đi cùng nhau: dấu vết hằng ngày, luật kết cục công khai (điểm quá trình từ 40 trở lên), và kết cục thật. Nhờ vậy so được "đoán từ dấu vết" với "đọc từ cấu trúc".

## 1. Thấy muộn, với ngắn (G2)

| Ngày trong khóa | 14 | 56 | 98 | 112 | 140 | 210 |
|---|---|---|---|---|---|---|
| Đoán đúng từ dấu vết (AUC) | .69 | .80 | .84 | .87 | .90 | .94 |
| Người rốt cuộc không qua mà vẫn còn với tới được | .68 | .61 | – | .52 | .47 | .19 |

Độ chính xác đạt 90% mức cuối vào khoảng ngày 98–112. Lúc đó phần dư địa còn lại, tính cả bài thi, đã xuống khoảng 0,8. Theo ngưỡng đã khóa, G2 **không bị bác bỏ**, nhưng rất sát.

Câu "khi thấy rõ thì đã muộn" là **nói quá**. Dấu hiệu rõ dần thì chỗ với tới hẹp dần, không có một vách đá. Hai loại khép cửa tách nhau rõ:

- **Khép vì toán học** (dù được điểm tối đa cũng không đủ 40) tới rất muộn: chưa ai trước ngày 140, và mới 20% ở ngày 154, trong số người không qua mà không rút.
- **Khép vì người đã rời đi** tới rất sớm: trong 13.432 người không qua, 18,8% đã rời trước ngày khai giảng, 35% trước ngày 56, 48% trước ngày 140.

Cửa của luật còn mở trong khi người đã đi rồi. Ai chỉ canh hạn chính thức sẽ canh nhầm cửa.

## 2. Biết luật kết cục có thêm được gì (G3)

Bản 1 (dựng 2013, chấm 2014) không ổn định: ngày 98 còn tệ đi 0,07. Bản 2 được khóa lại, chấm bằng cách bỏ hẳn từng môn khỏi phần học.

- **Trước ngày 84:** gần như không thêm gì (từ −0,003 tới +0,011; riêng ngày 56 là +0,035).
- **Từ ngày 98:** thêm 0,026–0,046 AUC trong nhóm có nguy cơ, đều ở mọi mốc.
- **Luật một dòng không cần học** (điểm trung bình đang có, trừ điểm trung bình cần có cho phần còn lại, trừ phần đã bỏ): từ ngày 98 đạt .84–.91, so với .85–.91 của máy học đọc toàn bộ nhật ký. Đầu khóa luật này vô dụng (.53).

Vậy cấu trúc đáng giá khi luật đã bắt đầu ràng buộc. Trước đó nó chưa nói được gì. Đây là **dự đoán**, chưa phải bằng chứng rằng can thiệp theo nó sẽ giúp ai.

## 3. Dáng đường có báo trước bước ngoặt không (G4, mô phỏng)

Thử trên hệ có điểm gãy thật. Mỗi phương pháp (phương sai tăng, tự tương quan tăng) được chọn tham số có lợi nhất cho nó, báo nhầm 10%.

| Số điểm đo trước điểm gãy | Đo hoàn hảo | Có sai số đo nhỏ |
|---|---|---|
| 30 | .29–.52 | .15–.16 |
| 60 | .48–.78 | .20–.27 |
| 200 | .80–.99 | .45–.49 |
| 1000 | .99–1.0 | .76–.81 |

(Mỗi ô lấy chỉ báo tốt hơn trong hai chỉ báo, ở hai mức nhiễu của hệ.)

Ngưỡng đã khóa là 70%, nên giả thuyết "không báo được" **bị bác bỏ ở ô lý tưởng** (60 điểm, đo hoàn hảo, nhiễu thấp). Với số đo có sai lệch, như mọi thứ người ta tự ghi về mình, 60 điểm đo chỉ bắt đúng nhiều nhất 27%, và phải cỡ một nghìn điểm mới vượt 70%. Đừng dựng tính năng báo bước ngoặt đời người trên dáng của một đường tự ghi.

## 4. Bài kế tiếp sau lần vấp (thăm dò, không có giả thuyết khóa trước)

6.597 người bỏ một bài lớn mà vẫn còn ở lớp tới hạn bài sau. **Chỉ 24% nộp bài kế tiếp.** Người nộp: 59,1% qua môn. Người không nộp: 6,1%.

Khoảng cách còn nguyên khi so những người có nguy cơ ước trước đó ngang nhau:

| Khả năng qua ước trước đó | Không trở lại | Trở lại |
|---|---|---|
| dưới 10% | 1,1% | 31,9% |
| 20–30% | 8,8% | 43,0% |
| 40–60% | 19,3% | 56,1% |
| trên 60% | 32,0% | 77,5% |

**Không được đọc thành "nộp bài kế thì tỉ lệ qua tăng mười lần".** Người trở lại có thể khác sẵn ở những điều ta không thấy (sức khỏe, việc nhà, ý định). Điều nói được: sau lần vấp có một khoảng ngắn, có tên và có hạn, mà hai nhóm tách hẳn nhau. Đó là chỗ đáng thử can thiệp ngẫu nhiên. Khảo sát này chưa làm việc đó.

## 5. Giới hạn

Điểm được coi là biết ngay lúc nộp, hơi lạc quan cho cả hai phía. Môn CCC và GGG bị loại vì luật kết cục khác. Khoảng cách với tới được tính từ luật điểm, không tính sức người. Không phần nào ở đây có can thiệp, nên không phần nào chứng minh nhân quả.
