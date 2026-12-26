# Giáp Cốt Lục · Cái giá tích lũy
Bản thử hợp nhất trên bản Nối tiếp / Xem lại hôm nay. Giải nén vào thư mục riêng, có Node.js 24, chạy Bat-dau-Windows.cmd (không npm install), http://127.0.0.1:4399/?view=today. Dùng hồ sơ thử, không nhập dữ liệu thật.

## Đối chiếu ngay tại lựa chọn
- Vào Bàn hôm nay → Thử Giáp Cốt Lục · So hai lịch → Xem phương án giữ … · So hai lịch. Các dấu trong mẫu là **giả lập**, không phải lịch sử của bạn.
- Khi có quyền theo dõi đúng mục tiêu và một trong hai phương án chính xác giữ một bước của mục tiêu, phương án còn lại chưa dành chỗ, mở phần So hai lịch để thấy Cái giá tích lũy và **Xem căn cứ từng lựa chọn**.
- Nếu ít dấu chưa đủ ngưỡng nhận định (ví dụ 1 sau ngày hạn, 1 chưa rõ, 1 đã hoàn tác), hai lịch vẫn tính như bình thường, từ việc và quỹ giờ đã khai. Căn cứ đã có xuất hiện riêng, không suy ra quy luật hoặc khuyên theo số ít. Mở từng dòng dự kiến và kết quả. Một dấu hoàn tác không tính là trễ; chưa rõ cũng không có nghĩa chưa làm.
- Các số là kết quả đã ghi theo ngày. Cùng ngày hạn không chứng minh đúng giờ. Không thu thêm giờ/phút, không đọc log, không quy nguyên nhân hoặc chấm điểm. Xem trước không ghi dữ liệu, không đổi lịch.
- Nếu không có lựa chọn liên quan trực tiếp tới mục tiêu đang theo dõi, xem dấu ở phần quản lý Giáp Cốt Lục cũ. Không lặp ledger ở hai nơi. Nếu rút quyền, phần căn cứ biến mất; So lịch ngày mai từ lịch đã khai vẫn hoạt động, công việc/giờ công/lịch giữ nguyên.

## Minh chứng
Native dựng chính xác ba dấu qua thao tác lựa chọn, hoàn thành và hoàn tác: 1 sau ngày hạn, 1 chưa rõ, 1 đã hoàn tác, không đạt ngưỡng 3/2. Cả hai lịch vẫn có đúng các khung tính từ dữ liệu đã khai; xem trước/đọc căn cứ không ghi state. Mẫu nhiều dấu cũ vẫn đúng 2 sau ngày hạn, 1 cùng ngày, 1 chưa rõ. Với Chromium/Linux ở 1366×768 và 1920×1080, thử mở so lịch, mở từng căn cứ, kiểm tra dữ liệu trước/sau và rút quyền: không lỗi trình duyệt, giữ nguyên lịch / công việc / giờ công. Chưa chạy Windows vật lý hoặc kiểm nghiệm hiệu quả người thật.
