# Khai Nguyên · Bàn giao và phối hợp

Nhánh `claude/exciting-dirac-3lv8gl`, tách từ `0b02dea` (`integration/02-3`). Chưa gộp vào đâu, chưa mở PR.

## 1. Quan hệ với PR #71

Xem lúc 04:30 UTC ngày 29/12/2026: PR #71 còn là bản nháp, đầu nhánh `3b68f03`. Vòng kiểm 4 đã chặn bản trước đó, bên sửa đã nộp bản này và đang chờ kiểm lại. Công trình này không sửa gì ở đó.

**Đã thử gộp** tại máy với `3b68f03`, không đẩy lên. Kết quả ở bản gộp: 459 trên 461 bài đơn vị đạt, 33/33 bài việc lớn (390×844), 16/16 bài một ngày trọn vẹn của PR #71 (390×844 và 1280×800). Chưa chạy vòng kiểm đầy đủ trên bản gộp. Hai bài không đạt là chỗ trùng tính năng ở mục 2.

| Tệp xung đột | Cách giải đã thử |
|---|---|
| `game/dong-ngay.js` | Lấy cách chọn việc dời của PR #71, đổi `planDay(x,d)` thành `again(x)` để không tính lại bảng việc lớn. Ở `dayStart` giữ điều kiện `!isBig(t)` |
| `ui/dong-ngay.js` | Gộp hai danh sách nhập. Lấy bản PR #71 của phần Bây giờ, thêm ba chỗ rẽ `isBig(t)` ở đồng hồ và nút. Sau phần khép ngày thì chèn `askMarkup`, `bigBrief`, `stuckMarkup` |
| `ui/app.js` | Gộp danh sách nhập, giữ cả hai nhóm `case`. Lúc ghi lỗi thì trả lại câu người chơi gõ (`written`), không phải câu đã thêm chữ "Dự án" |
| `tools/verify.mjs` | Giữ cả hai nhóm |
| `dist/` | Dựng lại bằng `npm run build` |

Nơi lưu: Khai Nguyên không tự đọc ghi kho, mọi thao tác đi qua `apply` và `dispatch`, nên việc PR #71 chuyển sang IndexedDB không đòi sửa gì.

## 2. Cần người quyết khi tích hợp

PR #71 và Khai Nguyên trả lời khác nhau cho cùng câu "Viết luận văn 20 tiếng trước 5/1":

- PR #71 giữ là một việc thường, nhắc "mỗi ngày chừng 2 giờ 15 phút là kịp".
- Khai Nguyên biến thành việc lớn, giao đúng phần hôm nay và tính lại mỗi ngày.

Đề nghị lấy cách Khai Nguyên, giữ lời nhắc của PR #71 cho trường hợp người chơi chọn "Ghi như một việc thường", và sửa hai bài trong `tests/ngay-mai.test.js` ("Việc không vừa phần giờ còn lại", "Ngày quá tải") theo lựa chọn ấy.

## 3. Giao diện cho phần khác dùng

| Hàm | Trả về |
|---|---|
| `board(s,d)` ở `game/khai-nguyen.js` | Mọi việc lớn: trạng thái, phần hôm nay, ngày xong dự kiến. `null` khi không có |
| `ways(s,b,d)` | Các lối gỡ đã thử, mỗi lối là một nhóm thao tác |
| Hành động `knDo {ops}` và `knUndo` | Cửa ghi duy nhất cho phần này |

Yêu cầu với nhánh khác: giữ nguyên khóa lạ trong bản lưu (`task.lon`, `task.slips`, `task.quiet`, `khaiNguyen`), và khi liệt kê "việc hôm nay" thì hỏi `planDay` thay vì tự lọc `tasks`.

## 4. Chưa giải quyết

| Giới hạn | Hướng tiếp |
|---|---|
| Chưa có người thật dùng qua nhiều ngày | Ba tới năm người, một dự án thật, hai tuần. Đo: có trả lời câu ước lại không, còn mở ở ngày thứ mười không |
| "Tập gym 3 buổi mỗi tuần" bị bộ đọc câu có sẵn hiểu thành "Tập gym 3, mỗi T2" | Sửa trong `game/doc-viec.js` sau khi PR #71 xong, vì PR ấy đang sửa mạnh tệp này |
| Chưa giúp chọn giữa nhiều mục tiêu không hạn | Một lần hỏi "tuần này việc nào đáng nhất", không tự xếp hạng thay người chơi |
| Người muốn chắc hạn tuyệt đối | Tùy chọn "làm sớm" dồn hết mức mỗi ngày. Mô phỏng cho thấy lợi 4 tới 6 điểm, đổi lấy gấp đôi số ngày nặng |
| Báo bận chỉ chừa việc lớn, giờ hẹn và việc thường vẫn ở lại | Gộp với Lịch nghỉ thành một chỗ |
| Hạn theo lễ, Tết không đọc được | Cần bảng ngày âm lịch |
| Sau khi gửi biểu mẫu, con trỏ bàn phím về đầu trang | Lỗi chung của hộp thoại, có từ trước |
| Trang Sổ trên điện thoại chiếm nhiều chỗ trước ô nhập | Thuộc khung Sổ chung |
| Chưa thử điện thoại thật, trình đọc màn hình, Safari, Firefox | |
| Bài báo khoa học chỉ đọc tóm tắt | Đọc toàn văn trước khi dùng làm lời hứa với người chơi |
