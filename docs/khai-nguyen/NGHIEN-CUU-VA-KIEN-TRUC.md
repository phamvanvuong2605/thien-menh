# Khai Nguyên · Nghiên cứu và quyết định kiến trúc

Ngày 29/12/2026. Nền `0b02dea`. Phần nào chỉ đọc qua tóm tắt hoặc kết quả tìm kiếm đều ghi rõ ở cuối.

## 1. Câu hỏi thật

Dòng ngày đã trả lời tốt "hôm nay làm gì". Nó không trả lời được "sáu mươi giờ trong hai mươi ngày thì hôm nay phải làm bao nhiêu", và "không kịp thì bỏ cái gì". Kiểm trên nền `0b02dea`:

| Câu người chơi gõ | Nền cũ hiểu thành |
|---|---|
| Viết luận văn 60 giờ trong 20 ngày | Một việc tên y như câu ấy, không số giờ, không hạn |
| Viết luận văn 60h hạn 18/1 | Việc tên "Viết luận văn 60h", không số giờ |
| Làm đồ án 40 tiếng trong 3 tuần | "Chưa hiểu 40 tiếng" |
| Ôn thi 25h | Tên việc |

Mục tiêu dài hạn theo phút có sẵn thì khóa chỉ tiêu ngay khi có tiến độ, đúng cho phần thưởng nhưng chặn việc ước lại, mà ước lại là điều chắc chắn xảy ra với việc lớn. Hồ sơ đối chứng sản phẩm của PR #71 cũng tự ghi đây là khoảng cách lớn nhất: chưa rải việc lớn qua nhiều ngày.

## 2. Các hướng đã cân nhắc

| Hướng | Điểm mạnh | Vì sao không chọn làm trục chính |
|---|---|---|
| Biểu đồ Gantt, cây công việc | Đầy đủ | Bắt người dùng làm quản lý dự án trước khi được làm việc |
| Chia đều một lần lúc đầu | Dễ hiểu | Lỡ một ngày là vỡ, nợ dồn sang hôm sau. Mô phỏng: chỉ 40 tới 48% kịp hạn dù việc vừa sức |
| Chuỗi găng, đệm 50% cuối dự án | Đệm gom một chỗ, bảo vệ được hạn | Dành cho nhiều người làm song song. Lấy lại ý "đệm nằm ở cả dự án" |
| Tự lấp đầy lịch theo hạn (kiểu Motion, Reclaim) | Kịp hạn nhiều nhất trong mô phỏng | Ngày nào cũng xếp kín. Lấy lại phép tính kịp hay không và việc xếp lại hằng ngày |
| Rải theo mật độ (YDS) cộng dự phòng, tính lại mỗi ngày | Nhịp nhẹ nhất còn kịp, không có kế hoạch cũ để vỡ | **Chọn** |
| Để mô hình ngôn ngữ lập kế hoạch | Mềm dẻo | Không kiểm chứng được câu "kịp", cần mạng, đưa việc riêng ra ngoài |

## 3. Bằng chứng dùng và mức tin

- **Ước thiếu là bình thường.** Các khảo sát về phần mềm ghi trung bình vượt 30 tới 40% công sức, 60 tới 80% dự án vượt ([Moløkken và Jørgensen](https://static.aminer.org/pdf/PDF/000/435/238/a_review_of_surveys_on_software_effort_estimation.pdf), [tóm lại ở bài sau](https://web-backend.simula.no/sites/default/files/publications/SE.4.Joergensen.2004.h.pdf)). Đây là dự án phần mềm, không phải việc cá nhân. Hệ quả: luôn có dự phòng, và ước lại phải dễ.
- **Chia việc ra phần nhỏ để ước tốt hơn** có hiệu ứng nhưng không đều: [Forsyth và Burt 2008](https://dx.doi.org/10.3758/MC.36.4.791) thấy có, tổng quan trong [bài về lập kế hoạch ngược 2016](https://dlab.sauder.ubc.ca/sjdm/journal/16/16101/jdm16101.html) ghi kết quả lẫn lộn. Hệ quả: chia phần là tùy chọn, không bắt buộc, không tự đổi số giờ.
- **Đệm và cập nhật.** [Herroelen và Leus](https://www.pmi.org/learning/library/merits-pitfalls-critical-chain-scheduling-1102): quy tắc đệm 50% dễ thừa, còn cập nhật lịch đều đặn cho ước tính tốt nhất. Hệ quả: tính lại mỗi ngày. Mức đệm chọn bằng mô phỏng của chính dự án, xem mục 5.
- **Kế hoạch cụ thể làm nhẹ đầu** ([Masicampo và Baumeister 2011](https://pubmed.ncbi.nlm.nih.gov/21688924/)), nhưng lập kế hoạch chi tiết cho nhiều mục tiêu cùng lúc có thể phản tác dụng ([Dalton và Spiller 2012](https://ideas.repec.org/a/oup/jconrs/doi10.1086-664500.html)). Hệ quả: mỗi lúc chỉ nêu một việc nên làm, mỗi ngày không quá ba việc lớn.
- **Không dùng:** nghiên cứu "hạn chia đều giúp bớt trì hoãn" của Ariely và Wertenbroch 2002, vì dữ liệu bị [nghi vấn](https://datacolada.org/138) và bài đã [bị rút hoặc xin rút trong năm 2026](https://retractionwatch.com/2026/09/03/procrastination-study-duke-dan-ariely-psychological-science-data-colada-tampering-retraction/).
- **Thuật toán.** Hạn gần nhất trước là tối ưu khi việc ngắt quãng được ([ghi chép bài giảng Columbia](https://www.columbia.edu/~cs2035/courses/ieor8100.F16/lec5.pdf)). Tìm quãng căng nhất rồi san đều là [cách của Yao, Demers và Shenker 1995](https://en.wikipedia.org/wiki/YDS_algorithm). Phép dời hạn theo phụ thuộc không xác minh được nguồn gốc, nên dự án tự kiểm bằng luồng cực đại trên 600 bộ ngẫu nhiên.
- **Trong nhà.** Mô phỏng TN1 và TN2 (PR #48): ngày trượt chủ yếu vì cố quá sức, không phải vì ước sai; giảm cam kết bớt được một nửa số lần vỡ. Hệ quả: mức mặc định chỉ lấy nửa phần giờ trống.

## 4. Kiến trúc

```
game/doc-viec-lon.js   câu nói  →  cỡ việc, hạn, thứ tự     (bọc doc-viec.js, không sửa nó)
game/rai-viec.js       số học: kịp hay không, mỗi ngày bao nhiêu   (không biết gì về game)
game/khai-nguyen.js    sức làm từng ngày, bảng việc lớn, lối gỡ, thao tác, kiểm dữ liệu
game/dong-ngay.js      nhận phần hôm nay và xếp vào khoảng trống như mọi việc khác
ui/khai-nguyen.js      trang Việc lớn, các biểu mẫu một câu hỏi
```

**Dữ liệu.** Việc lớn là một mục tiêu một lần có sẵn, thêm `lon` (cỡ việc, phần tự ghi, các phần, việc phải chờ, hạn cứng, đang gác). Mức giờ và ngày bận nằm ở `khaiNguyen`. Không lưu lịch đã xếp. Bản cũ mở được bản lưu mới và giữ nguyên các khóa này (kiểm ở `tools/review-compat.mjs`).

**Luật.**

1. *Kịp hay không* là phép tính chính xác: tổng việc tới mỗi hạn so với tổng sức tới hạn ấy. Hai cách tính độc lập trùng nhau trên 3600 bộ ngẫu nhiên.
2. *Mỗi ngày bao nhiêu*: nhịp nhẹ nhất còn kịp mọi hạn, tính trên khối lượng cộng một nửa. Phần không hoãn được nữa luôn đi trước. Việc thưa thì gom thành buổi 50 phút.
3. *Sức làm* của một ngày là mức người chơi chọn, hoặc nửa phần giờ trống nếu chưa chọn, không vượt chỗ trống thật sau giờ hẹn, giờ nghỉ và việc thường.
4. *Không kịp* thì đưa lối gỡ: lùi hạn, thu gọn, gác lại, thêm giờ. Mỗi lối đã được thử là kịp trước khi hiện. Hạn cứng không bị gợi ý lùi hay gác.
5. *Giờ làm không phải bằng chứng hoàn thành.* Nút trong ngày chỉ khép phần hôm nay. Phần tự ghi không sinh phần thưởng.
6. *Không tự đổi* hạn, khối lượng hay việc gác. Mọi thao tác hoàn tác được, và từ chối hoàn tác nếu việc đã đổi ở nơi khác.

## 5. Tự phản biện và những lần đổi ý

| Ban đầu nghĩ | Thấy gì | Đổi thành |
|---|---|---|
| Dự phòng 25% là đủ | Mô phỏng: thua cách lấp đầy ngày 11 điểm đúng hạn khi việc vừa sức | 50%. Còn thua chừng 5 điểm, đổi lại số ngày phải làm hết sức chỉ bằng nửa |
| Dự phòng tính trên phần còn lại | Làm đúng kế hoạch mà ngày xong vẫn trượt dần tới sát hạn | Tính trên cả việc |
| Mặc định 4 giờ mỗi ngày | Người đi làm 8 tới 17 giờ bị giao 4 giờ buổi tối, cả tuần | Nửa phần giờ trống, nhiều nhất 4 giờ |
| Hết giờ ước thì rải mỏng tới hạn | Trễ nhiều khi người chơi bỏ qua câu hỏi | Mỗi ngày một buổi cho tới khi có số mới |
| Chạm sớm vào việc chưa rõ | Lấn phần không hoãn được của việc sát hạn | Phần không hoãn được đi trước |

Nguồn mới đọc ở mức tóm tắt hoặc trích từ kết quả tìm kiếm, chưa đọc toàn văn: mọi bài báo ở mục 3. Riêng số liệu nội bộ là chạy trực tiếp.
