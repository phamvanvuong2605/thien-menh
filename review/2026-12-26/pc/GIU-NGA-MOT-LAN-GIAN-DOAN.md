# Thiên Mệnh · Giữ ngả — một lần gián đoạn

Ứng viên nghiên cứu PC cổng **4389**, xây trên bản Giữ ngả × Biên độ PLAY SHA256 f7be7ffd59eda217d9b3a5133ccfd1b1eb798d7163a65328a591701a4e7f7b9b. Bản cũ không sửa.

**Cách thử:** giải nén riêng, chạy Bat-dau-Windows.cmd với Node.js v24. Mở http://127.0.0.1:4389/?view=today, hồ sơ thử mới. Chọn **Thử tình huống mẫu → Thử Giữ ngả · Có hẹn xen giữa**. A25, B22, C15, quỹ giờ 08–09, hẹn 08:45–08:50. Chọn C làm cam kết, Xem theo cam kết. Mở **Nếu việc chung lâu hơn?** nhập 24 phút, **Xem hai ngả**. Cả hai ngả mất nếu C làm liền. Mở **Nếu có thể ngắt C · Gửi tổng hợp?** để thấy:

- Dời 1′: C08:00–08:23, B08:23–08:45, C08:50–08:51.
- Dời 4′: C08:00–08:20 rồi A08:20–08:45 hoặc B08:20–08:42; C08:50–08:54. Chưa chọn A hay B.
- Cần trở lại C đúng một lần; có thể mất nhịp chú ý. Không tính được độ hao tổn ngoài thời gian đã khai.
- Đây chỉ là giả định; không tự cho phép chia, không đổi dự tính C15, không đặt khung C/A/B. Nếu muốn thực hiện, người chơi tự sửa dự tính và cấp quyền chia đúng việc trong Thủ Xả (TX3), xem phương án mới trước khi áp dụng. Nút Bắt đầu chỉ C vẫn là C15.

Chỉ đưa gợi ý nếu thẻ Giữ ngả thật sự có hai lựa chọn ở dự tính gốc và cả hai mất khi thử C lâu hơn mà vẫn vừa khung đầu. Chứng minh lịch theo phút: C bắt đầu ngay, một đoạn liền A hoặc B, rồi đúng một đoạn C. Dời ít nhất theo phạm vi này; không tuyên bố tối ưu mọi kiểu chia. Dùng cùng lưới phút dương (đoạn tối thiểu 1 phút) và trần 144 khung/ngày của TX3; không gọi hàm cấp quyền. Tính riêng từng ngả, và nếu tìm được một đoạn đầu C phù hợp cả hai thì nêu hai lịch chứng minh thay thế nhau. Giữ mọi hẹn và hạn, không suy nhận định nếu chưa đủ cơ sở.

Nếu C phải xong 08:45 thì C24 + A25 hoặc B22 không thể đủ; không hiện cách cứu. C23 đã giữ B nên không gợi ý gián đoạn. C46 không vừa trước hẹn, không dự báo ngả từ hành động không khả thi. Mẫu Giữ ngả 09–10 cũ vẫn giữ nguyên. Thiên Cơ không tự suy quyền chia hay giá của việc người dùng chưa khai.

Đã kiểm chứng engine và Chromium/Linux 1366×768, 1920×1080, no-write, F5, native start chỉ C15, hẹn giữ nguyên. Chưa xác minh Windows vật lý hoặc tác dụng thực tế với người dùng.
