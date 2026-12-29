# Trạng thái dự án Thiên Mệnh 0.4.1

## Kiến trúc hiện tại

Ứng dụng web JavaScript thuần. `game/` chứa nội dung, giao dịch và công thức. `ui/` chứa DOM, Canvas và điều khiển. Tài sản do `assets/` quản lý. `npm run build` làm sạch và đồng bộ mã nguồn cùng tài sản vào `dist/`, đi kèm `npm run check:build` kiểm tra toàn vẹn đường dẫn và nội dung `source ↔ dist`, `npm run test:smoke` kiểm thử trình duyệt thật tự động qua Chromium CDP ở các kích thước desktop/mobile, và CI tự động trên `.github/workflows/ci.yml`. Tiến trình v2 lưu cục bộ, có bản sao trước các lần nâng cấp quan trọng. Bản phát hành dùng Sites và duy trì cùng địa chỉ trò chơi.

## Hệ thống đang hoạt động

| Hệ thống | Trạng thái |
| --- | --- |
| Nhân sinh | Mục tiêu ngày, tuần, dài hạn, mục tiêu liên kết, Bế quan và nhật ký. Tập trung ghi công pháp đã chọn khi khởi động. |
| Dòng ngày | Đọc câu tiếng Việt thành việc có giờ và hạn, tự xếp ngày theo giờ hiện tại, bắt đầu và xong một chạm. Giữ lựa chọn của người chơi và giờ nghỉ. Chỉ lưu điều người chơi nói. |
| Việc lớn (Khai Nguyên, nhánh riêng, chưa gộp) | Chia việc nhiều ngày thành phần mỗi ngày, tính lại từ điều người chơi đã nói, đưa lối gỡ khi không kịp hạn. Không tự đổi hạn hay khối lượng. Hồ sơ ở `docs/khai-nguyen/` |
| Thế giới | Thôn Khởi Nguyên và Thanh Trúc Lâm. Kỳ ngộ, lựa chọn, nhân duyên và manh mối dùng chung Thiên Địa Ký. |
| Chiến đấu | Tuần rừng, Tinh Anh, Vương, trận theo lượt và luyện tập. Trận chính và Thử đạo cùng chờ giải mã cảnh và sprite trước khi nhận điều khiển. Bãi thử và Thử đạo dùng bộ nhớ riêng. |
| Trang bị | Chín món, năm ô, vũ khí nhanh hoặc nặng, giày, y phục và Tĩnh Vân Ngọc. Lò rèn, sạp và Khu tu luyện nối với vật phẩm thật. |
| Tu đạo | Phân biệt EXP, tu vi và linh lực. Ba công pháp, ba võ học có độ thuần thục và ba nghi thức Khai Mạch sau Ngộ Linh. Sổ hành trình ghi mốc. |
| Đường tu | Kiếm, Pháp, Thể có nguồn lĩnh ngộ, một đạo chủ tu, võ học và trang bị tương thích. Vấn Đạo có xem trước và lượt thử cùng chỉ số mượn. Kiếm đạo có thanh riêng, năm võ học, Kiếm Thế và truyền thừa. |
| Dữ liệu | Bản lưu 0.3.9 đọc trực tiếp, có bản sao trước lần lĩnh ngộ đạo đầu tiên. Bậc Luyện Khí đã hiện trong 0.3.8 được ghi lại trước khi áp dụng cách đột phá mới. |

## Việc còn theo dõi

- Atlas vũ khí chiến đấu vẫn dùng hình trường kiếm chung. Thanh Phong Kiếm Bào ưu tiên Thanh Vân. Ngoại hình và trang phục có độ phủ hoạt ảnh khác nhau.
- Hồi quy chiến đấu kiểm soát nhịp bước cố định và va chạm. Cảm giác điều khiển tay, cảm ứng và hiệu năng trên điện thoại thật cần thêm nghiệm thu.
- Trúc Cơ thuộc lộ trình. Hồn đạo, Trận đạo, Ngự thú đạo và chuyên tinh đi theo lộ trình đường tu.

[Nguyên tắc phát triển](PROJECT_RULES.md) · [Bảng tổng quan hệ thống](SYSTEMS.md) · [Lộ trình](ROADMAP.md) · [Lịch sử cập nhật](CHANGELOG.md)
