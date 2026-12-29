# Hợp đồng kiểm định

**Khóa ngày 29/12/2026, trước khi viết động cơ.** Sai khác về sau ghi ở cuối tệp, không sửa phần trên.

## Luận đề

> Người chơi không cần kể thêm. Dòng chữ họ đã ghi, ngày họ định làm và thứ họ sắp buông đã đủ để Thiên Mệnh thỉnh thoảng nói được một câu đúng lúc, và biết im trong những lúc còn lại.

Luận đề sai nếu các ngưỡng dưới đây trượt.

## Đối chứng

- **Không gợi ý.**
- **Nhắc hạn:** nhắc việc còn từ hai ngày trở xuống tới hạn. Đây là thứ mọi ứng dụng đều có.
- **Trợ lý AI** đọc cùng cuốn sổ, cùng quyền im lặng.
- **Có và không có** phần Thế Cơ, trên cùng một thế giới mô phỏng.

## Ngưỡng

| Mã | Câu hỏi | Đạt khi |
|---|---|---|
| K1 | Đọc tên việc có biết việc nào phải đợi người khác không? | Trên tên việc do tác nhân khác viết, chưa thấy trước: trong các việc máy cho là *chắc*, đúng ≥ 85%; bắt được ≥ 60% |
| K2 | Câu nói ra có đáng nói không? | Trên cảnh sổ do tác nhân khác viết: ≥ 70% câu được giám khảo mù cho là nên nói, và hơn *Nhắc hạn* ≥ 20 điểm |
| K3 | Biết im không? | Ở cảnh người viết cho là không có gì đáng nói: lên tiếng ≤ 15% |
| K4 | Có đổi được kết cục không? | Mô phỏng nhiều tuần: số việc hỏng vì đợi người giảm ≥ 25% so với *Nhắc hạn*, với số lần lên tiếng không nhiều hơn. Người vốn đã sắp tốt: không hại, ≤ 1 câu mỗi 14 ngày |
| K5 | Có thành gánh nặng không? | ≤ 3 câu mỗi tuần, ≤ 1 câu hỏi mỗi 10 ngày, không thêm màn hình, không thêm ô nhập |
| K6 | Chạy thật không? | Chạy trên bản lưu v2, có và không có Dòng ngày; 2.000 trạng thái ngẫu nhiên không lỗi; 200 việc dưới 30 ms; không sửa bản lưu, không đọc nhật ký, không gọi mạng; tắt AI vẫn đủ mọi năng lực Tầng 1 |
| K7 | Có giọng riêng không? | Người phê bình đọc 12 câu: không quá 2 câu bị coi là rỗng, máy móc hoặc lên lớp |

**Luật cắt.** Con mắt nào có tỉ lệ câu đáng nói dưới 60% thì bị bỏ khỏi bản giao, không sửa cho vừa bài kiểm.

**Trung thực.** Người viết cảnh, người chấm đều là mô hình AI. Kết quả chỉ nói ý này đáng đem thử với người, không nói nó giúp được ai.

## Sai khác

**S1 · Bản 1 trượt (29/12/2026).** Động cơ khóa ở `73c3120`, sau đó mới mở bộ đề A–D (mã băm trong `lab/the-co-ii/eval/de-mu.sha256`).
- K1: khi nói *chắc* thì đúng 44/51 (86%, đạt), nhưng chỉ bắt được 44/93 (47%, **trượt** ngưỡng 60%).
- Cảnh: lên tiếng ở 4/28 cảnh nên im (14%, đạt sát ngưỡng). Trong 32 cảnh nên nói, chỉ khoảng 5 câu trúng ý.
- Con mắt *Đợi*, đoán người khác mất bao lâu từ tên việc, trúng khoảng 1 trên 5 câu. **Bỏ theo luật cắt.**
- Bộ đề cho thấy lý do: 30/32 điều đáng nói chỉ vào từ hai dòng trở lên. Người viết đề gần như không đoán, họ nối những gì người ta đã tự ghi.

**S2 · Bản 2 là động cơ khác, không phải bản 1 chỉnh ngưỡng.** Không đoán thời gian, không hỏi. Bộ A–D trở thành bộ học nên mọi điểm số trên đó **không được tính**. Bản 2 khóa bằng một commit, rồi mới giao người khác viết bộ mù E–H. Các ngưỡng K2–K7 giữ nguyên.
- K1 không còn áp dụng cho bản 2 vì nó không phân loại "đợi người". Kết quả K1 vẫn là *trượt*.
- K4 vẫn chạy, kể cả khi thiết kế mới có thể không đạt.
- Thêm phép đo mới: sổ thường ngày do người viết không biết mục đích, chạy từng ngày, để đo số lần lên tiếng ngoài đời hơn là trong đề.
