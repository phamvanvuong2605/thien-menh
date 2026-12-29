# Khai Nguyên · Tiến độ và cách tiếp tục

Nhánh `claude/exciting-dirac-3lv8gl`, nền `0b02dea` (`integration/02-3`). Không gộp vào `main` hay nhánh tích hợp. Không sửa PR #71, đang bị giữ ở vòng kiểm K-01.

| Giai đoạn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Lõi: rải nhiều ngày, đọc câu, mô hình, lối gỡ, hoàn tác, bài kiểm | Xong |
| 2 | Giao diện trong sổ và Dòng ngày, kịch bản trình duyệt | Xong |
| 3 | Mô phỏng đối chứng | Đang làm |
| 4 | Phản biện, thử gộp với PR #71, hồ sơ, hướng dẫn | Chưa |

## Quyết định đã chốt

1. Việc lớn là một mục tiêu một lần có sẵn trong sổ, thêm phần `lon`. Không có loại mục tiêu, đồng hồ hay phần thưởng mới.
2. Chỉ lưu điều người chơi nói. Phần của từng ngày luôn tính lại, nên lỡ một ngày không để lại nợ.
3. Giờ đã làm chỉ dùng để tính phần còn lại. Việc xong khi người chơi nói xong.
4. Mọi thay đổi về hạn, khối lượng hay việc gác lại đều qua một lần bấm của người chơi và hoàn tác được.
5. Lối gỡ chỉ hiện sau khi đã thử trên chính bảng tính và thấy mọi hạn kịp.

## Lỗi đã bắt được trong lúc làm

- Buổi "chạm sớm" vào việc chưa rõ từng lấn phần không thể hoãn của việc sát hạn. Bắt bằng 3000 bộ ngẫu nhiên, đã sửa: phần không hoãn được luôn đi trước.
- Phần dự phòng tính trên phần còn lại làm ngày xong dự kiến trượt dần tới sát hạn dù làm đúng kế hoạch. Bắt bằng tình huống 60 giờ trong 20 ngày, đã sửa: dự phòng tính trên cả việc.
