# Thiên Cơ · Cái giá — Mở lối
Ứng viên nghiên cứu PC, cổng localhost **4385**, dựa trên Giáp Cốt Lục PLAY SHA256 323f80a76404674f47dd09acd65b4ab1dbad9d7424082c2236e84f427ea46709.

## Trải nghiệm
Trong Sổ hôm nay, khai quỹ giờ và ghi các việc một lần có thời lượng, hạn rõ ràng. Bên dưới Bàn hôm nay, mở **Thao tác** của việc sau → **Chọn việc cần làm trước** → chọn việc trước thật sự cần hoàn thành, bấm Lưu thứ tự. Đây là quan hệ người chơi tự khai; không đoán từ tên việc, không suy diễn chấp thuận bên ngoài.

Ví dụ trong 09:00–10:00:
- X: việc trước 10 phút, hạn 09:30;
- Y: việc sau 45 phút, hạn 10:00, khai phải làm X trước;
- Z: việc khác 20 phút, hạn 10:00.

Đúng 09:00, nếu X thật sự xong 09:10, Y có thể xếp 09:10–09:55. Nếu Z làm trước, X xong 09:30 thì Y thiếu 15 phút trước hạn. Cần X xong chậm nhất 09:15. Thiên Cơ mở một lựa chọn ngắn trong Bàn hôm nay; không tự chọn Z hay Y. Nếu đồng hồ thật đã qua vài giây, lịch nguyên phút bắt đầu 09:01; để thấy cả hai lựa chọn đối chứng vẫn khả thi, bạn có thể đặt hạn X 09:35. Hệ thống hiển thị lại khung và thiếu hụt thật (ví dụ 16 phút).
 
Bấm **Giữ riêng X** để chỉ giữ khung X, hoặc **Giữ riêng X & bắt đầu** nếu đúng giờ có thể bắt đầu ngay. Với khung làm tròn tương lai, chỉ có lưu giờ; bắt đầu từ Sổ đúng giờ đã giữ. Có thể từ chối không đổi dữ liệu, hoặc hoàn tác khung chưa làm. Chỉ sau khi X thật sự hoàn tất và bạn bấm xác nhận hoàn thành, Y mới được xét trong đề xuất thông thường. Ghi giờ tập trung không đồng nghĩa đã hoàn thành; gửi yêu cầu cũng không đồng nghĩa người khác đã duyệt. Y chưa được tự xếp, Z chưa bị xóa.

## Kiểm chứng và giới hạn
- Chỉ dựa vào liên kết đã khai, hai việc nền và một việc phụ thuộc trực tiếp có đủ dự tính/hạn. Chuỗi nhiều cấp, nhiều việc cạnh tranh, việc chưa rõ thời lượng, cả hai thứ tự đều giữ được Y hoặc cả hai đều không giữ được Y thì không hiện gợi ý. 
- Không sửa hẹn, quyền chia, dự tính, nhật ký hoặc ghi nhận cái giá giả làm kết quả. Tính theo quỹ giờ thực còn lại; câu “muộn ít nhất” là cận dưới giả định có giờ liền, không đặt khung ngoài giờ đã khai.
- Đã thử engine với hẹn gián đoạn, ghi 10s thật và hoàn thành riêng; Chromium/Linux dùng dữ liệu giả, đồng hồ trình duyệt thử có điều khiển, không phải Windows vật lý hay kiểm nghiệm hiệu quả đời thực.
- Giáp Cốt Lục và các tính năng cũ vẫn trong runtime. Hồ sơ kiểm chứng của lần này nằm trong gói FULL mới, các gói trước được đóng băng riêng.
