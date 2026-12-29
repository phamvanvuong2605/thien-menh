# Bàn giao

Công trình này không sửa Thiên Cơ, game, bản lưu hay nhánh nào khác. Dưới đây là đề xuất; chủ dự án quyết.

## Đề xuất truyền thừa, theo thứ tự đáng làm

**1. Lời báo và năm câu hỏi (đáng thử trước nhất).** Kết quả dương duy nhất với trợ lý AI, trên chuyện dựng, chưa rõ vì sao có tác dụng. Nên lấy cả gói, đừng tách. Khi người dùng kể một chuyện sắp ngã ngũ, hệ thống hỏi lại tối đa hai câu, chọn từ:

1. Làm xong phần mình rồi, còn phải đợi ai không, bao lâu?
2. Có lúc nào không còn bắt đầu được nữa không?
3. Điều này có thể đã ổn sẵn chưa, kiểm bằng cách nào?
4. Hỏng thì làm lại được mấy lần?
5. Khả năng làm được tới đâu?

Chỉ hỏi điều chưa được kể. Đừng ép thứ tự: bản ép "hỏi cửa trước" làm kết quả kém đi. Với hệ có dùng trợ lý AI, chỉ cần thêm vào lời dặn một câu và năm dòng này:

> Người kể có thể bỏ sót điều quan trọng mà không tự nhận ra. Trước khi khuyên, hỏi lại tối đa hai câu về những chỗ sau nếu chưa được kể.

**2. Lời đọc biết nói "chưa cần làm gì" (nên lấy).** Phần lớn thời điểm không có Cơ, kể cả khi đang có quyền chọn. Thiên Cơ nên có quyền im lặng, và nên nói được *đã khép*, *để yên cũng tới*, *chưa vội*, *danh sách này không đổi được gì nữa*.

**3. Thanh "nếu tôi chờ" (nên thử với người).** Kéo thời gian và thấy từng cửa khép. Đây là phần duy nhất của phòng mà một đoạn chữ không thay được. Chưa có bằng chứng nó giúp ai.

**4. Bộ giải (không nên lấy vào sản phẩm chính).** Hữu ích làm thước đo cho nghiên cứu sau: nó cho biết mức tối ưu để chấm mọi phương pháp khác.

## Giao diện kết nối, nếu cần

```js
import { vuaSuc, nhin, cua, sau } from 'lab/the-co/engine/doc.js';
const { tt, K } = vuaSuc(tinhThe)   // chọn độ mịn vừa sức máy; null nếu quá lớn
const a = nhin(tt, { K })           // { V, W, ngay: [id việc], dauTien, choDuoc, troi: [giá trị nếu chờ d bước], the }
cua(tt, { K, ngay: a.ngay })        // [{ id, khepMem, khepRieng, khepNua, quan, giaCho, loi }]
sau(tt, a.ngay[0])          // { hoi: [ô còn trống], sai: [điều làm lời khuyên đổi], mo: [chỗ đáng mở lối] }
```

`tinhThe = { T, dk: [{ id, p }], viec: [{ id, dk, loai, cong, tre, q, lan, khep }], nga: [[id…]] }`. Ô chưa biết để `null`. Hàm thuần, không đọc nhật ký, không lưu gì. Nên chạy ở luồng riêng: thường 2–6 giây, ca lớn đã đo tới gần 9 giây. Chuyện lớn được tính thô hơn (ít mốc thời gian hơn) để không treo máy.

## Với các công trình khác

- **Lịch ngày, lượng sức (TN1, TN2, Điểm Xoay):** việc phải đợi người khác nên được hỏi riêng. Nó ít công nên dễ bị xếp cuối, mà cửa lại có thể khép trước.
- **Chiêm Cốt và các phòng đọc dấu vết:** giữ kỷ luật *từng, đang, nếu*. Dùng dấu vết để ước thời gian đợi và khả năng thành, đừng dùng để chọn việc.
- **Mọi công trình định so với trợ lý AI:** đề nghị dùng lại cách chấm trong `lab/the-co/eval/g7/`. So với trợ lý trả lời thẳng là chưa đủ, phải so với trợ lý được hỏi lại.

## Còn mở

1. **Người thật.** Phép thử nhỏ nhất đáng làm: 20–30 người kể một chuyện đang có, một nửa được hỏi năm câu. Đo xem có bao nhiêu người nhận ra một khoảng đợi hay một hạn khép chưa nghĩ tới, và hai tuần sau có làm khác đi không. Cần chủ dự án quyết vì đụng tới người dùng.
2. **Bài kế tiếp sau lần vấp.** Ở người học thật, chỉ 24% trở lại ngay, và hai nhóm tách hẳn nhau. Đây là ứng viên Cơ có thật, cần thử nghiệm ngẫu nhiên mới biết đẩy vào đó có ích không.
3. **Vì sao lời báo và danh mục giúp?** Cần tách ba nhánh: chỉ lời báo, chỉ danh mục, cả hai; mỗi nhánh nhiều phiên hơn hai. Nếu chỉ một câu lời báo đã đủ thì năm câu hỏi là thừa.
4. **Mốc dừng.** Nghiên cứu cho thấy mốc tự đặt yếu, mốc người khác giữ mạnh hơn. Chưa có thiết kế nào ở đây.
5. **Trích dẫn.** Nguồn cổ và nguồn hiện đại phải mở bản gốc trước khi đem ra ngoài.
