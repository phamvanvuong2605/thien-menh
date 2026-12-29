# Hồi cố: điều đứng vững, điều gãy, chỗ mù

Đã đọc: toàn bộ vòng I; Chiêm Cốt (`docs/md3-chiem-cot-research`); LT-09 của Luyện Tâm; TN1, TN2; Kiến Mệnh; Truyền Đạo; Văn Đạo; Lập Đạo; Chuẩn Nghệ Nhân; bài học của Max; mã Dòng ngày và Nhất Bút (`claude/pensive-brown-4mxjs7`, `3b68f03`). Chỉ đọc, không sửa nhánh nào.

## Đứng vững

| Điều | Từ đâu |
|---|---|
| Thế là kết cục nếu cứ thế này, kèm phần còn đổi được. Nói *từng, đang, nếu*, không nói *sẽ* | Chiêm Cốt, vòng I |
| Cơ là một việc gọi được tên, trong một quãng, mà để qua đi thì mất đáng kể | Vòng I |
| Phần lớn thời điểm không có Cơ. Được im lặng là một năng lực | Vòng I (khoảng 3 trên 4 lúc chờ thêm một bước không mất gì) |
| Dự đoán đúng chưa chắc có giá trị | Chiêm Cốt dẫn Murphy 1993, LT-09 |
| Chỗ hay hỏng nhất là phần phải đợi người khác: ít công nên bị xếp cuối, mà cửa có thể khép trước | Vòng I |
| Sổ nhớ điều người ta quên kể. Đó là chỗ sổ hơn một cuộc trò chuyện | Kiến Mệnh G7 |
| Ngày trượt chủ yếu vì ôm quá sức, không phải vì ước sai | TN2 |

## Gãy

| Điều đã tin | Vì sao bỏ |
|---|---|
| Hỏi năm câu thì thấy Cơ | Người sáng lập dùng thử: như điền khảo sát, không ra phát hiện nào. Kiến Mệnh trượt G3 cả ba vòng cũng vì biểu mẫu. TD cũng ghi "bức tường ô nhập trắng". Ba công trình vấp cùng một hòn đá |
| Bộ giải tối ưu cho từng chuyện | Trợ lý thường đã đạt 99% khi chuyện kể đủ |
| Nhìn đủ lâu vào nhịp sống thì Cơ hiện ra | Hai nhật ký giống hệt có thể cần hai việc trái nhau |

## Chỗ mù

1. **Vòng I coi hai nguồn là tất cả: dấu vết và lời kể.** Dấu vết không chứa cấu trúc, nên phải bắt người ta kể. Còn một nguồn thứ ba đã nằm sẵn trong sổ: **chính dòng chữ người chơi ghi việc**. "Xin chữ ký cô Mai, hạn 12/1" đã nói việc này nằm trong tay ai. Chưa công trình nào đọc nó. Bản *Mở lối* còn cấm đoán từ tên việc; lời cấm ấy đúng với việc *khẳng định*, chưa chắc đúng với việc *lưu ý*.
2. **Mọi bản trước tính Thế từ lúc bắt đầu một chuyện.** Trong sản phẩm thật, Thế hiện ra ở *kế hoạch người ta đang giữ*: ngày họ định làm, thứ họ sắp buông tối nay.
3. **Đánh dấu xong thì việc biến mất**, kể cả khi mới chỉ gửi đi và kết quả còn nằm ở người khác.
4. **Dòng ngày nhìn một ngày.** Mỗi việc riêng lẻ còn kịp, gộp lại thì không, mà không chỗ nào nói. Tài liệu đối chứng của họ tự ghi đây là khoảng cách lớn nhất.
5. **Hai dòng ghi cách nhau cả tuần có thể là một chuyện.** Hẹn gặp cô Mai thứ Năm, và việc cần cô Mai ký. Không ai nối hộ.

## Dữ liệu Thiên Mệnh thật sự có

| Có | Không có |
|---|---|
| Chữ của từng việc, hạn, ngày định làm, giờ hẹn, phút ước, ngày tạo, thứ tự các bước | Phụ thuộc giữa các việc, trừ mục tiêu cha và con |
| Lần xong theo ngày (và giờ), phút tập trung đã xác nhận, sổ tiến độ của việc theo tuần và dài hạn | Lịch sử dời việc: `edit` và `dayMove` ghi đè, không để dấu |
| Lịch nghỉ, việc tạm dừng, buổi bỏ qua | Người khác đã trả lời hay chưa |

Nhật ký cá nhân có trong bản lưu nhưng **không được đọc**.

## Một mốc trên người thật

OULAD, 96.987 lượt nộp bài, 24.518 lượt học (một người học hai môn tính là hai lượt) (`lab/the-co-ii/eval/oulad_nhip_rieng.py`):

- 55% nộp đúng ngày hạn hoặc trước một ngày. 17% nộp trễ. Vậy "để sát hạn" là mặc định hợp lý khi không biết gì hơn.
- Nhịp riêng có thật: lần trước và lần này tương quan 0,44. Người vừa trễ thì lần sau trễ 41%; người nộp trước 5 ngày thì 6%.
- **Nhưng nhịp riêng giúp ít.** Một lần quan sát dùng thô còn *tệ hơn* nhịp chung. Co về nhịp chung thì sai số giảm chừng 5 tới 10%. Trọng số vừa phải là n/(n+1,4).

Tầng "học riêng từng người" vì vậy chỉ là gia vị. Không được bán nó như phép màu.
