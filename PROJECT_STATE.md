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

## Lean AI Studio v0.2 (đề xuất, chưa kích hoạt)

PR #29 chuyển sang Lean sau Pilot 01: Standard v0.1 không đạt ngưỡng đề xuất trong một cặp Claude A/B; bàn giao Claude → Codex khả thi ở cấp lập kế hoạch, chưa chứng minh tiết kiệm chi phí. Không kích hoạt v0.1 hoặc v0.2 mặc định. Giữ quy tắc game, ba Skill và tiêu chuẩn nghiệm thu hiện hành. V0.2 chỉ thử theo nhiệm vụ riêng được chủ dự án giao; chờ thử trên công việc sản xuất nhỏ, phản biện phù hợp và quyết định tích hợp/kích hoạt riêng. Xem [quy trình Lean](studio/WORKFLOW.md), [kết quả Pilot 01](studio/PILOT.md).


## Việc còn theo dõi

- Atlas vũ khí chiến đấu vẫn dùng hình trường kiếm chung. Thanh Phong Kiếm Bào ưu tiên Thanh Vân. Ngoại hình và trang phục có độ phủ hoạt ảnh khác nhau.
- Hồi quy chiến đấu kiểm soát nhịp bước cố định và va chạm. Cảm giác điều khiển tay, cảm ứng và hiệu năng trên điện thoại thật cần thêm nghiệm thu.
- Trúc Cơ thuộc lộ trình. Hồn đạo, Trận đạo, Ngự thú đạo và chuyên tinh đi theo lộ trình đường tu.
- Xưởng độc lập có mẫu Thanh Vân G1b ghép thử mặt và tà lót từ Fab, đối chiếu Canvas với G1, G1a và sprite 0.4.1. Tạo hình vẫn ở mốc A. [Báo cáo và ảnh đối chiếu](toolchain/THANH_VAN_G1B.md)
- Xưởng G1c có bãi thử điều khiển Canvas/Babylon trên Thanh Trúc Lâm, dùng mẫu cổ trang Oedo TIME! và bốn clip. Camera mặc định 132 px trong bãi thử. Mẫu Oedo phục vụ đối chứng kỹ thuật. Các nguồn được ghi lại làm khảo sát của G1c. [Báo cáo G1c](toolchain/THANH_VAN_G1C.md)

- Bản thử GR tiếp tục từ sprite Thanh Vân 0.4.1 và nằm trong Thử Kiếm đạo. Đổi đồ họa tại cùng trận với một Thanh Lang. Tạo hình và chuyển động được nghiệm thu riêng trước khi áp dụng vào bản ổn định. [Mốc GR](GRAPHICS_RENAISSANCE.md)

[Nguyên tắc phát triển](PROJECT_RULES.md) · [Bảng tổng quan hệ thống](SYSTEMS.md) · [Lộ trình](ROADMAP.md) · [Lịch sử cập nhật](CHANGELOG.md)
