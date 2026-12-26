# Thiên Mệnh · Thiên Cơ — Biên độ dự tính
Ứng viên nghiên cứu PC ngày 24/12/2026, cổng riêng **4383**. Không nhập hồ sơ thật. Kế thừa bản Tự biết sức · Ghi việc SHA256 d85b242657335516c402bc7aa46306a5ad72f727a84f367143b1c94b9ae759e1.
 
## Thử trực tiếp
Trong Bàn hôm nay, mỗi phương án xếp có mục thu gọn **Thử nếu lâu hơn**. Chọn một việc trong nhóm đã xếp và nhập dự tính số phút còn cần. Bấm **Xem nếu lâu hơn**. Không lưu, không tự xếp lại lịch, không cảnh báo khi chưa hỏi. Đóng mục này nếu không cần.

Mẫu Thủ Xả có A40, B35, C20 trong 60 phút. Bạn có thể sửa A xuống 30 phút (Sửa A ở phương án giữ B+C), rồi xem nhóm A+C. Mở Thử nếu lâu hơn, chọn A, nhập 40: cả A+C vẫn vừa, ngưỡng tối đa A40. Nhập 41: cả A+C không còn vừa. Nhập 45: vượt ngưỡng 5 phút; A một mình vẫn có thể xếp, hoặc B+C. B+C không phụ thuộc vào độ dài của A trong phép thử này; không bảo đảm nếu B/C hay lịch hẹn cũng đổi.

Biên độ khác số phút trống: 09:00–09:30 và 09:40–10:05, hẹn giữa 09:30–09:40. A25+C20 cần 45, còn 10 phút trống nhưng A chỉ có thể tăng 5 phút (A tối đa 30). A35+C20 cần đúng 55 phút, vẫn không vừa khoảng liền. Phải cho phép chia riêng từng việc nếu thực tế có thể chia; không tự cho phép.

## Điều đã và chưa chứng minh
- Kiểm chứng theo chính tập tên việc, có thể xếp lại thứ tự, giữ tất cả hẹn/hạn, sự đồng ý chia việc và các ước tính khác. Tìm ngưỡng nguyên phút bằng solver có giới hạn; khi không chứng minh được thì báo chưa đủ cơ sở. Các lựa chọn khác chỉ là các nhóm tìm được, không phải dự đoán xác suất.
- Chromium/Linux 1366×768 và 1920×1080 với bản lưu giả lập, 40/41/45, không sửa bản lưu khi thử/đóng/tải lại, không có lỗi trình duyệt. Engine thử thêm trường hợp khung gián đoạn và đối chứng vẫn vừa khi đổi thứ tự. Không kiểm Windows thật, người chơi thật hoặc hiệu quả dài hạn.
- Bản chơi nhẹ giữ toàn bộ thư mục dist, launcher và hướng dẫn; hồ sơ bằng chứng kỹ thuật lịch sử nằm ở các bản đóng băng riêng. Bản đầy đủ cùng runtime có thêm hồ sơ và bằng chứng.
