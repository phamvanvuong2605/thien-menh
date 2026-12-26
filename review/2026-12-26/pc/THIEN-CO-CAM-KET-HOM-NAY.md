# Tri Nhân · Cam kết hôm nay

Ứng viên kỹ thuật từ Hai cách đọc, SHA-256 của PLAY gốc `3ccf8fbb0efef2f4efedd31972519f40c64d51e815e2b630f318b9c5443e0423`.

## Thay đổi có căn cứ

Thủ Xả vốn đã có “Cam kết cần giữ”, chọn A hoặc B, hiển thị việc mất chỗ và giữ nguyên ưu tiên. Khi hẹn phát sinh khiến cam kết A không khả thi, bản cũ đã hiện cảnh báo và chỉ áp dụng khi người chơi bấm. Tuy nhiên, lựa chọn bảo vệ riêng còn hiệu lực sang ngày kế tiếp nếu việc chưa hoàn thành/hạn ở ngày sau, làm thiên lệch đề xuất hôm sau mặc dù người chơi chưa chọn lại.

Bản này tái sử dụng điều khiển hiện có, giới hạn lựa chọn tạm vào đúng ngày đã chọn, vẫn giữ sau tải lại cùng ngày. Sang ngày khác trở về xem các phương án trung tính; việc/độ ưu tiên/lịch/hẹn/giờ công/history giữ nguyên. Bản lưu cũ không có ngày chọn trở về trung tính thay vì suy đoán ngày. Không xóa các khung đã đặt đã xác nhận. Không tự chọn lại từ lịch sử hoặc coi một việc có giá trị cao hơn.

## Trải nghiệm riêng

Giải nén vào thư mục mới, Node.js 24, chạy Bat-dau-Windows.cmd; mở http://127.0.0.1:4403/?view=today. Chỉ dùng hồ sơ giả. Khai 16:00–17:00 và ghi A35, B30, C25 cùng hạn 17:00, mức ưu tiên Vừa. Chọn cam kết A, xem B mất khung; đổi B, xem A mất khung. Thêm hẹn 16:30–16:35, chọn A thì không đủ khoảng liền. Xem cảnh báo và chủ động đổi ý, chưa làm gì cho đến khi xác nhận áp dụng. Điều khiển chỉ áp dụng hôm nay, không đổi độ ưu tiên.

Đã kiểm native và HTML sinh ra bằng dữ liệu giả; chưa kiểm trình duyệt trực tiếp do thiếu Chromium binary, chưa nghiệm thu Windows vật lý hoặc người thật. Giữ nguyên bản khuyến nghị Cái giá tích lũy cho đến nghiệm thu GUI.
