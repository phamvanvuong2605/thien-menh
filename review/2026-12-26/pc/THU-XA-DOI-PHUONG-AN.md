# Thiên Mệnh · Thủ Xả · Đổi phương án khi còn kịp
Bản thử độc lập từ Vì sao mất khung SHA d30faebf. Giải nén thư mục mới, cần Node.js 24 (không npm install), chạy Bat-dau-Windows.cmd; cổng 4398. Chỉ dữ liệu giả.

## Luồng sử dụng
- Ví dụ: G25 làm hôm nay, hạn mai 09:53; B40 hạn hôm nay 17:00, hôm nay rảnh 16–17. Mai rảnh 09–10 và hẹn cố định 09:14–09:28.
- So lịch ngày mai: chọn B **chỉ áp dụng lịch hôm nay**, chưa bắt đầu. G dự kiến 09:28–09:53 ngày mai, chưa tự giữ.
- Sửa riêng hạn G thành mai 09:50. Nối tiếp tính lại còn tổng 36 phút trước hạn, dài nhất 22; thiếu 3 phút liền.
- Nếu B chưa bắt đầu, đúng khung của phương án đã chọn còn nguyên, không có giờ công/grant liên quan B, và tính lại chứng minh đúng phương án G16:00–16:25/B40 chưa có chỗ, hiện lựa chọn đổi. Đọc phần giá: gỡ B16:00–16:40, B vẫn ở Sổ nhưng chưa có chỗ.
- Xác nhận riêng. Chọn Đổi & giữ G; hoặc Đổi & bắt đầu G nếu đến giờ có thể bắt đầu. Native kiểm lại receipt, lịch, hạn và phương án trước khi thực hiện. Nếu B đang chạy hoặc dữ kiện không còn khớp, không đổi gì, xem lại. Không tự ngắt phiên, đổi hẹn, đổi hạn hoặc đặt lịch mai.
- Hoàn tác chỉ gỡ khung G mới chưa làm, **không tự giữ lại B**. Giữ công và phiên đã bắt đầu, các hẹn khác không đổi.

## Chứng cứ
Native: exact action, không xác nhận/stale/B hoạt động bị từ chối; G16–16:25, B giữ task chưa xếp, hẹn mai và grants nguyên. Native bắt đầu G; hoàn tác an toàn khi G chưa làm hoặc đang chạy. Chromium Linux 1366×768 / 1920×1080 từ hồ sơ giả trống: nhập việc, khai giờ, chọn B chưa chạy, sửa hạn, xem và xác nhận G; thử giữ hoặc bắt đầu, không pageerrors. Gói FULL chứa bài kiểm chứng và ảnh, runtime giống gói chơi. Chưa kiểm Windows vật lý/hiệu quả dùng thật. Không dữ liệu thật.
