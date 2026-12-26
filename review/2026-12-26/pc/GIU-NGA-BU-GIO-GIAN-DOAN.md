# Thiên Mệnh · Giữ ngả — Bù giờ gián đoạn

Ứng viên PC cổng **4391**, bản sao độc lập từ Xác nhận hai đoạn (SHA256 7cefa033a85b68e7499d9d29abb3fe3139141c0c043ea4190fa7930fed64aad2). Không sửa repo hoặc dữ liệu thật.

**Thử:** Node.js v24, giải nén thư mục mới, chạy Bat-dau-Windows.cmd, mở http://127.0.0.1:4391/?view=today trong hồ sơ thử mới. Chọn **Thử tình huống mẫu → Thử Giữ ngả · Có hẹn xen giữa**, cam kết C, thử C27, chọn nếu có thể ngắt C, xác nhận đúng hai đoạn. C 08:00–08:20 và 08:50–08:57; A/B chưa chọn, hẹn 08:45–08:50 giữ nguyên.

Khi phần đầu đã qua, **chỉ ghi đúng giờ thực đã làm**. Ví dụ 18 phút (1080 giây), không đánh dấu C xong. Trong mẫu, sau khi xác nhận giờ công, đặt Giờ mẫu là 08:20; không tự thêm công. Khi C còn 9 phút nhưng giữ 7, cạnh lịch đã giữ có thẻ Bù giờ gián đoạn. Mở Xem cách bù 2 phút: nếu còn chỗ liền, xem trước nới đúng 08:50–08:57 thành 08:50–08:59. Bấm Xác nhận nới 2 phút nếu đồng ý. Hủy hoặc chỉ xem không thay đổi gì.

- A/B vẫn chưa đặt. Không thêm đoạn thứ ba, không cấp quyền chia chung, không đổi dự tính, hẹn hoặc hạn, không thêm giờ công.
- Nếu C29 và chỉ làm 18 phút ở đoạn đầu, còn 11 phút; khung sau tối đa 10 phút. Hiện rõ có thể nới 1 phút nhưng vẫn thiếu 1 phút. Không tự áp dụng phương án thiếu.
- Nếu C27 nhưng có hẹn mới 08:58–09:00, cũng chỉ có thể nới 1 phút; vẫn thiếu 1 phút, không hiện nút áp dụng. Lịch cũ giữ nguyên.
- Khi bấm xác nhận, tính lại từ trạng thái native; đổi hạn, quỹ giờ, giờ mẫu hoặc hẹn làm đề xuất cũ hết hiệu lực. Không tự dời khung, không chọn thay ngả. Không nới nếu phần sau đã đến giờ theo lịch hoặc không còn đủ hai khung nguyên quyền cũ.
- Hoàn tác khung chưa làm gỡ đoạn tương lai đúng quyền đã cấp kể cả sau khi nới; không gỡ phần công đã ghi, hẹn hay dự tính.
- Khi tới 08:50, sau khi nới giữ đủ, có thể bắt đầu phiên C còn 9 phút bằng Sổ; native sử dụng thời lượng khung thực, không tự hoàn thành C.

**Kiểm chứng:** native 20 checkpoint × 60 giây, trừ 2 phút ở xác nhận, ghi 1080 giây, còn 9 phút; hai đối chứng thiếu 1 phút, stale/cancel không ghi, A/B vẫn là hai lựa chọn, undo giữ giờ thật. Chromium Linux 1366×768 và 1920×1080 dùng fixture tạo từ native trên hồ sơ giả, kiểm thao tác xem/hủy/xác nhận, F5/undo, đối chứng hẹn. Không phải kiểm chứng người dùng thật hoặc Windows vật lý; chưa xác minh hiệu quả dài hạn.
