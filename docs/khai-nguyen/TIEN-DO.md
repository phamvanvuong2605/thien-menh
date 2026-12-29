# Khai Nguyên · Tiến độ và cách tiếp tục

Nhánh `claude/exciting-dirac-3lv8gl`, nền `0b02dea` (`integration/02-3`). Không gộp vào `main` hay nhánh tích hợp. Không sửa PR #71, lúc bàn giao còn chờ kiểm lại.

| Giai đoạn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Lõi: rải nhiều ngày, đọc câu, mô hình, lối gỡ, hoàn tác, bài kiểm | Xong |
| 2 | Giao diện trong sổ và Dòng ngày, kịch bản trình duyệt | Xong |
| 3 | Mô phỏng đối chứng, chỉnh dự phòng theo số liệu | Xong |
| 4 | Hai vòng phản biện, sửa, thử gộp với PR #71 | Xong |
| 5 | Hồ sơ, hướng dẫn, vòng kiểm đầy đủ | Xong |
| 6 | Người thật dùng thử | Chưa. Việc đáng làm nhất tiếp theo |

## Quyết định đã chốt

1. Việc lớn là một mục tiêu một lần có sẵn trong sổ, thêm phần `lon`. Không có loại mục tiêu, đồng hồ hay phần thưởng mới.
2. Chỉ lưu điều người chơi nói. Phần của từng ngày luôn tính lại, nên lỡ một ngày không để lại nợ.
3. Giờ đã làm chỉ dùng để tính phần còn lại. Việc xong khi người chơi nói xong.
4. Mọi thay đổi về hạn, khối lượng hay việc gác lại đều qua một lần bấm của người chơi và hoàn tác được.
5. Lối gỡ chỉ hiện sau khi đã thử trên chính bảng tính và thấy mọi hạn kịp.

## Lỗi đã bắt được trong lúc làm

- Buổi "chạm sớm" vào việc chưa rõ từng lấn phần không thể hoãn của việc sát hạn. Bắt bằng 3000 bộ ngẫu nhiên, đã sửa: phần không hoãn được luôn đi trước.
- Phần dự phòng tính trên phần còn lại làm ngày xong dự kiến trượt dần tới sát hạn dù làm đúng kế hoạch. Bắt bằng tình huống 60 giờ trong 20 ngày, đã sửa: dự phòng tính trên cả việc.
- Trễ vì phải chờ hay vì thứ tự làm trang Việc lớn sập. Người phản biện bắt, đã sửa và thử 220 bản lưu ngẫu nhiên.
- Hết ngày chờ mà việc vẫn bị ghi là đang chờ, và ngày chờ bị tính là ngày bỏ bê. Đã sửa.
- Bảng "Thêm" bị cắt bên trái trên điện thoại. Các bài trình duyệt cũ chỉ kiểm bấm được, không kiểm nhìn thấy. Đã sửa và thêm phép kiểm vị trí.
- Làm đủ số giờ ước mà việc vẫn bị nhắc và báo trễ. Nay hỏi "Xong rồi, hay còn nữa?".
- "0 phút mỗi ngày" sau vài ngày bỏ trống: vừa sai vừa không có lối ra. Nay chỉ nói nhịp khi đã đo từ bảy ngày và có làm.
- Phần xem trước trống khi đã có việc lớn khác, vì thiếu một dòng nhập hàm. Bài trình duyệt bắt, đã sửa, thêm bài giữ và quét tên chưa khai báo trên toàn bộ mã.
- "Mai viết đề cương 5 tiếng" từng thành việc lớn. Bài kiểm của PR #71 bắt khi thử gộp, đã sửa.
