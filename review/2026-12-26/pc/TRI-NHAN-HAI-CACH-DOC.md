# Thiên Cơ · Tri Nhân · Hai cách đọc
Ứng viên kỹ thuật độc lập từ Dấu vết lựa chọn **f4da4db9**, không gộp ứng viên Quay lại phương án. Bản khuyến nghị không đổi (Cái giá tích lũy 8d595365). Node.js 24; giải nén riêng, chạy Bat-dau-Windows.cmd, mở http://127.0.0.1:4402/?view=today. Chỉ dùng hồ sơ mẫu.

## Hai trải nghiệm trái chiều
1. Bàn hôm nay → Thử tình huống mẫu → Thử Giáp Cốt Lục · So hai lịch → Xem phương án giữ Bước hồ sơ 7 · So hai lịch. Ngay nhánh nhường Bước hồ sơ 7, Cái giá tích lũy nêu cả lần từng nhường rồi xong trước ngày hạn và những lần xong sau ngày hạn. Không suy nguyên nhân, thiên hướng hay dự báo hành động.
2. Mở **Đối chiếu một dấu đã ghi**, mặc định Bỏ qua lịch sử. Chọn một dấu hoàn thành để xem ngày lựa chọn, lịch đã chọn, phương án kia, ngày hạn, ngày hoàn thành và căn cứ trái chiều. Dấu chưa rõ/đã hoàn tác chỉ xem riêng, không đưa vào lựa chọn; lần đã giữ mục tiêu không có dấu. Cùng ngày hạn không chứng minh trước giờ hạn.
3. Lựa chọn chỉ trong DOM của màn hình, không có form hay ghi dữ liệu. Đổi màn hình, sửa lịch, đổi hồ sơ, rút quyền sẽ xóa lựa chọn; ở lịch thật, phút tính toán thay đổi thì phần lựa chọn hết hiệu lực, tính lại theo giờ hiện tại. Các nút native vẫn xác minh stamp trước khi ghi.

## Hai hẹn năm phút, hai điều kiện
Cùng mục tiêu G25 trước hạn mai 09:30 và B40 trước hạn hôm nay, quỹ mai 09:00–09:30. Trong Sổ có thể tạo/giữ hẹn giả năm phút:
- Hẹn 09:25–09:30: G còn đúng 09:00–09:25. Ở nhánh giữ B, nút **Chỉ áp dụng lịch hôm nay & xem Nối tiếp** áp dụng B hôm nay khi bấm, rồi mở tới Nối tiếp sẵn có. G chưa được giữ. Phải xác nhận riêng và bấm Chuyển & giữ đúng 09:00–09:25.
- Hẹn 09:07–09:12: tổng còn 25 nhưng dài nhất 18, thiếu 7 phút liền. Nút **Xem phương án giữ Bước hồ sơ 7 hôm nay** chỉ cuộn/focus nút áp dụng của nhánh bên kia; B chưa có chỗ trong nhánh đó. Chỉ bấm áp dụng mới ghi, không tự bỏ hẹn hoặc giữ lịch.
- Bỏ qua dấu hoặc rút quyền vẫn cho cùng phép tính lịch. Hẹn, hạn, giờ công không đổi. Câu chữ lịch trung lập không dựa vào dữ liệu cá nhân.

## Kiểm chứng
FULL gồm script và transcript Astra native + đối chiếu markup entry banHomNay. Cả hai ca, xác nhận riêng giữ ngày mai, stale stamp từ chối, rút quyền, lưu/đọc lại, không ghi thêm khi xem. Đã đọc đường xử lý sự kiện: radio CSS thuần, nút xem chỉ cuộn/focus; không tự gọi dispatch. Không có Chromium binary, chưa kiểm thao tác/ảnh giao diện thực tế, Windows vật lý và người thật; không dùng kết quả mô phỏng để kết luận Tri Nhân tốt hơn trợ lý thông thường.
