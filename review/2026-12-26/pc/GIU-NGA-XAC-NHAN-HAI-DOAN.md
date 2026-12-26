# Thiên Mệnh · Giữ ngả — xác nhận hai đoạn

Ứng viên PC cổng **4390**, bản sao độc lập từ Giữ ngả · Một lần gián đoạn SHA256 d8526a1d6f6e3edbbf9a19c294e7ac7e8a42db11c0d31ec3df3e7ad1262e3b63. Không sửa bản cũ, repo hoặc dữ liệu thật.

**Thử:** dùng Node.js v24, giải nén thư mục mới, chạy Bat-dau-Windows.cmd. Mở http://127.0.0.1:4390/?view=today trong hồ sơ thử mới. Chọn **Thử tình huống mẫu → Thử Giữ ngả · Có hẹn xen giữa**. A25, B22, C15, quỹ giờ 08–09, hẹn 08:45–08:50. Chọn C làm cam kết → Nếu việc chung lâu hơn? → nhập 27 phút → Xem hai ngả → Nếu có thể ngắt C?

- Làm C liền 27 phút mất cả hai ngả. Dời 4 phút sau hẹn giữ B; dời 7 phút giữ được hai lựa chọn. C 08:00–08:20, A 08:20–08:45 hoặc B 08:20–08:42, rồi C 08:50–08:57.
- Khi cả hai ngả thực sự dùng cùng hai khung C, có nút áp dụng đúng hai khung. Đánh dấu xác nhận đổi C thành 27 phút và ngắt đúng một lần theo hai khung này. Bấm **Xác nhận & bắt đầu phần 20 phút** trong mẫu. Thao tác này đổi dự tính thật và đặt đúng 2 khung riêng C bằng engine gốc. A/B chưa đặt, hẹn giữ nguyên. Không cấp quyền chia rộng cho các đề xuất khác.
- Nếu chưa tới giờ thực, nút chỉ giữ hai đoạn; bắt đầu đúng giờ bằng Sổ. Không tự ghi giờ của phần chờ. Xem lại/hủy/không xác nhận không ghi lịch, giờ công hay dự tính. Nếu hạn hoặc giờ đổi trước xác nhận, đề xuất cũ bị từ chối và phải xem lại.
- Đồng hồ phần đầu dùng native countdown 20 phút. Nếu ghi đủ 20 phút thực, C còn dự tính 7 phút, chưa tự hoàn thành. Nếu làm ít hơn, phần thiếu vẫn được tính rõ. Về Sổ và chọn ngả khi đến lúc. Khi tới khung sau, có thể bắt đầu phần C còn lại đúng giờ; không tự chuyển phần.
- Hoàn tác khung chưa làm chỉ gỡ khung tương lai đúng quyền đã cấp cho khung đó. Không xóa công đã ghi, phần đang làm, hẹn, hoặc dự tính 27 phút đã chủ động đổi. Muốn sửa dự tính thì sửa việc. Không có quyền chia chung phát sinh.

**Giới hạn:** thao tác ghi kế hoạch chỉ có cho việc C chưa ghi công, một lần, kiểu đánh dấu xong, không là bước mục tiêu, không có dự tính riêng hoặc liên kết bằng chứng cần chỉnh riêng. Phần xem thử vẫn có cho ca phù hợp trước đó. Chỉ áp dụng khi thực sự giữ được hai ngả với cùng hai đoạn C; không tự chọn A/B hay tự động áp dụng một ngả. Hạn C08:55 chỉ giữ B, 08:53 không khả thi; hai trường hợp này không có nút giữ cả hai. Đổi thời gian, hạn hoặc điều kiện làm mất dấu xác nhận cũ. Không tính được chi phí chuyển chú ý ngoài thời gian khai báo.

**Bằng chứng:** native synthetic 20 checkpoint × 60s, xác nhận 1200 giây → C còn 7 phút, không có grant hoàn thành, hai ngả vẫn xuất hiện. Undo giữ công/hẹn; browser Chromium/Linux tại 1366×768 và 1920×1080 dùng giờ thật vài giây, pause/F5/resume/confirm/undo. Windows vật lý và người dùng thật chưa xác minh.
