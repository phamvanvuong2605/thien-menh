# Trạng thái dự án Thiên Mệnh 0.4.1

## Kiến trúc hiện tại

Ứng dụng web JavaScript thuần. `game/` chứa nội dung, giao dịch và công thức. `ui/` chứa DOM, Canvas và điều khiển. Tài sản do `assets/` quản lý. `npm run build` đồng bộ code và tài sản vào `dist/`. Tiến trình v2 lưu cục bộ, có bản sao trước các lần nâng cấp quan trọng. Bản phát hành dùng Sites và duy trì cùng địa chỉ trò chơi.

## Hệ thống đang hoạt động

| Hệ thống | Trạng thái |
| --- | --- |
| Nhân sinh | Mục tiêu ngày, tuần, dài hạn, mục tiêu liên kết, Bế quan và nhật ký. Tập trung ghi công pháp đã chọn khi khởi động. |
| Thế giới | Thôn Khởi Nguyên và Thanh Trúc Lâm. Kỳ ngộ, lựa chọn, nhân duyên và manh mối dùng chung Thiên Địa Ký. |
| Chiến đấu | Tuần rừng, Tinh Anh, Vương, trận theo lượt và luyện tập. Trận chính và Thử đạo cùng chờ giải mã cảnh và sprite trước khi nhận điều khiển. Bãi thử và Thử đạo dùng bộ nhớ riêng. |
| Trang bị | Chín món, năm ô, vũ khí nhanh hoặc nặng, giày, y phục và Tĩnh Vân Ngọc. Lò rèn, sạp và Khu tu luyện nối với vật phẩm thật. |
| Tu đạo | Phân biệt EXP, tu vi và linh lực. Ba công pháp, ba võ học có độ thuần thục và ba nghi thức Khai Mạch sau Ngộ Linh. Sổ hành trình ghi mốc. |
| Đường tu | Kiếm, Pháp, Thể có nguồn lĩnh ngộ, một đạo chủ tu, võ học và trang bị tương thích. Vấn Đạo có xem trước và lượt thử cùng chỉ số mượn. Kiếm đạo có thanh riêng, năm võ học, Kiếm Thế và truyền thừa. |
| Dữ liệu | Bản lưu 0.3.9 đọc trực tiếp, có bản sao trước lần lĩnh ngộ đạo đầu tiên. Bậc Luyện Khí đã hiện trong 0.3.8 được ghi lại trước khi áp dụng cách đột phá mới. |

## Việc còn theo dõi

- Nhánh thử Android 0.4.1 đóng gói web ngoại tuyến trong APK riêng. Tiến trình thử và dữ liệu widget cùng nằm trong bộ nhớ riêng của ứng dụng. Widget dùng Sổ hành trình và Bế quan để gợi ý, mở đúng phiên và nhận thời gian đã xác nhận. Bản web vẫn dùng cách lưu hiện tại. Xem [ghi chú bản Android](android/README.md).

- Atlas vũ khí chiến đấu vẫn dùng hình trường kiếm chung. Thanh Phong Kiếm Bào ưu tiên Thanh Vân. Ngoại hình và trang phục có độ phủ hoạt ảnh khác nhau.
- Hồi quy chiến đấu kiểm soát nhịp bước cố định và va chạm. Cảm giác điều khiển tay, cảm ứng và hiệu năng trên điện thoại thật cần thêm nghiệm thu.
- Trúc Cơ thuộc lộ trình. Hồn đạo, Trận đạo, Ngự thú đạo và chuyên tinh đi theo lộ trình đường tu.

[Nguyên tắc phát triển](PROJECT_RULES.md) · [Bảng tổng quan hệ thống](SYSTEMS.md) · [Lộ trình](ROADMAP.md) · [Lịch sử cập nhật](CHANGELOG.md)
