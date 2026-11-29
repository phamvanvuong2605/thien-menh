# Thiên Mệnh 0.3.8 · Trang bị, pháp bảo và lối chơi

## Từ 0.3.7 đến 0.3.8

Phiên trước có năm món, ba ô, túi đồ và đường sửa Thanh Khê. Các nguồn gồm mục tiêu đầu tiên, ải làng, tuần rừng và lựa chọn cơ duyên. Số liệu trang bị theo món đang dùng. Lò rèn và sạp hàng mở túi, còn lò rèn đã sửa được kiếm mẻ qua hội thoại riêng. Phiên này mở giao dịch thật ở lò rèn và sạp, thêm giày cùng ô pháp bảo có điều kiện, mở rộng bảng so sánh và dùng một kho nguyên liệu cho cả thuốc lẫn chế tác.

## Danh sách trang bị đang hoạt động

| Món | Ô · Phẩm chất | Tác dụng | Nhận từ |
| --- | --- | --- | --- |
| Mộc Kiếm | Vũ khí · Phàm phẩm | +6 công kích | Mục tiêu thực tế đầu tiên |
| Kiếm Sắt Thanh Khê | Vũ khí · Tinh phẩm | +5 công kích, giảm tối đa 55 ms thu Kiếm kích | Tìm kiếm mẻ dưới rễ trúc, hỏi Đào và trả 6 linh thạch. Trang bị từ cấp 2. |
| Hắc Thiết Kiếm | Vũ khí · Tinh phẩm | +9 công kích, thêm tối đa 80 ms thu Kiếm kích | Đào bán với giá 14 linh thạch từ cấp 2. |
| Kiếm Trấn Vụ | Vũ khí · Linh phẩm | +12 công kích | Thắng Vụ Linh tại đỉnh đền |
| Thanh Y | Y phục · Phàm phẩm | +4 sinh mệnh tối đa | Lâm bán với giá 7 linh thạch. |
| Áo Huyền Lâm | Y phục · Linh phẩm | +4 phòng ngự | Thắng Thạch Vệ hoặc Thanh Lang Vương |
| Thanh Trúc Ngoa | Giày · Tinh phẩm | +12 đơn vị/giây khi bước hoặc chạy tự do trong bãi trúc | Đào chế tác từ 1 Nanh Thanh Lang, 1 Mộc tinh và 7 linh thạch. |
| Ngọc Trúc | Ngọc bội · Phàm phẩm | +2 phòng ngự | Thắng Ảnh Nha hoặc Thanh Lang Tinh Anh |
| Tĩnh Vân Ngọc | Pháp bảo · Linh phẩm | +0,25 giây cho Linh Khí Hộ Thể trong bãi trúc | Người giữ đèn trao tại Khu tu luyện khi đã nhập Luyện Khí, học Nhịp Tĩnh Vân bên cầu và có 10 phút tập trung đã xác nhận. |

## Chỉ số và giao dịch

- Cấp độ, thuộc tính và cảnh giới tạo chỉ số nền. Mỗi ô đóng góp hiệu ứng của đúng món sở hữu, đang đeo và đủ điều kiện. Công kích và phòng ngự truyền vào công thức đòn đánh. Thu thế Kiếm kích ở bãi trúc lấy thời gian của tư thế, trừ hiệu ứng vũ khí và 12 ms cho mỗi điểm Tốc độ trên 6, tối thiểu 200 ms. Tĩnh Vân Ngọc cộng thời lượng Hộ Thể cùng Thủy Tức khi cả hai đã mở.
- Sức chứa sinh mệnh thay đổi theo y phục. Khi mặc, sinh mệnh hiện tại giữ nguyên. Khi tháo, sinh mệnh hiện tại bị giới hạn bởi mức tối đa mới. Dưỡng thương tại làng vẫn lấp đầy mức đang có. Linh lực và mức tích lũy tối đa tiếp tục lấy từ sổ phần thưởng. Lượt luyện dùng 10 linh lực mượn, bãi thử riêng giữ trạng thái trong bộ nhớ.
- Đổi món khi ở ngoài trận. Nếu một lượt còn lưu sau khi đóng trình duyệt, dùng **Kết thúc lượt bãi trúc** từ Túi đồ, hồ sơ hoặc chỗ giao dịch. Rút lui giữ vết thương và linh lực đã dùng.
- Xem chỉ số, nguồn, điều kiện và chênh lệch trong **Túi đồ** hoặc **Nhân vật → Trang bị**. Vũ khí hiện ở hồ sơ, cạnh ảnh nhân vật. Ngoại hình tiếp tục chọn trong tab riêng. Sprite chiến đấu dùng atlas vũ khí chung. Nhóm Thuốc dưỡng thương hiện công thức tiêu hao và giá trị hồi trước khi dùng. Nanh và Mộc tinh có cùng số dư khi được dùng cho thuốc hoặc giày.
- Giao dịch ghi quyền sở hữu, số tài nguyên đã chi và nhật ký trong cùng lần lưu. Mỗi món giao dịch theo công thức hiện tại là một món duy nhất. **Mục tiêu → Nhập vai → Đồ nghề lữ khách** ghi các mốc mua, sửa và chế tác. Hoàn tác mục tiêu làm giảm số dư theo nguồn thưởng, còn món đã nhận tiếp tục thuộc túi đồ.
- Bản lưu v2 đọc trực tiếp dữ liệu 0.3.7, giữ ID trang bị cũ, ngoại hình, võ học, nhân quả và tiến trình nhân sinh. Khi thực hiện giao dịch trang bị 0.3.8 đầu tiên, trò chơi giữ bản trước giao dịch nếu trình duyệt đủ chỗ. Tải ở **Cài đặt → Tải bản trước trang bị 0.3.8**. Mốc mã khôi phục `pre-v0.3.8` trỏ tới `e80e11a`.

## Kiểm thử và nghiệm thu

- **Tự động** — 169/169 bài đạt với múi giờ mặc định và Asia/Bangkok. Bao phủ điều kiện mua/nhận, mở pháp bảo, cấp độ, thay và tháo, HP bằng 0, bảo toàn linh lực, chống nhận trùng, dùng chung nguyên liệu, bản sao 0.3.7, lưu và tải lại, DOM, nhiệm vụ, tu luyện và chiến đấu. Chạy đối chứng bãi thử cho kết quả khớp 0.3.7.
- **Mô phỏng chiến đấu 120 Hz** — Ở cấp 2, cùng vị trí và đòn Kiếm kích đầu lên Thanh Lang, Thanh Khê gây 11 sát thương và thu thế 217 ms. Hắc Thiết gây 15 sát thương và thu thế 352 ms. Sát thương khác nhau theo cấp và tình huống. Kiểm thử cũng đo dịch chuyển thực khi đeo giày và thời lượng trạng thái Hộ Thể khi đeo pháp bảo.
- **Chrome desktop cục bộ** — Đã sử dụng hồ sơ tạo ở 0.3.7, giữ Thanh Khê, võ học đã gán và tiến trình tu luyện. Qua hai lượt luyện cấp 3 cùng đối thủ, đòn đầu của Thanh Khê làm Thanh Lang từ 25 còn 11 HP. Hắc Thiết làm Thanh Lang từ 25 còn 7 HP. Đã mua kiếm và áo, chế giày, xác nhận trừ 28 linh thạch và nguyên liệu về 0, mặc/tháo áo thấy 36/40 và 36/36. Sau khi nhập Luyện Khí, đã nhận và đeo Tĩnh Vân Ngọc. Tải lại giữ kiếm, giày, ngọc và Lạc Diệp Trảm đã gán. Đã đổi nhóm túi đồ, mở tab Trang bị ở 388 px CSS và kiểm tra khung không tràn ngang. Console ứng dụng có 0 lỗi và cảnh báo trong luồng đã thử.
- **Cần người chơi nghiệm thu** — Thử cảm giác thu thế và bước chân khi điều khiển tay, độ dễ đọc của so sánh tiếng Việt và trải nghiệm cảm ứng trên điện thoại thật. Cổng xem trước của Sites hết thời gian kết nối. Các lượt Chrome trên dùng máy chủ phát triển cục bộ của dự án.

## Cách trải nghiệm

1. Hoàn thành một mục tiêu để nhận Mộc Kiếm. Mở **Túi đồ**, xem chỉ số rồi trang bị.
2. Thử **Thương nhân Lâm → Xem hàng của Lâm**. Khi có đủ 7 linh thạch, mua Thanh Y, xem sinh mệnh tối đa và dùng **Dưỡng thương tại làng** sau khi mặc.
3. Thử một lượt tuần rừng để lấy nanh và Mộc tinh. Về làng, mở **Lò rèn → Xem đồ ở lò rèn** và chọn chế Thanh Trúc Ngoa. Nếu đã đạt cấp 2, thử Hắc Thiết và Thanh Khê trong **Bản đồ → Luyện tập**.
4. Sau khi nhập Luyện Khí và ghi nhận Nhịp Tĩnh Vân, ghé **Khu tu luyện → Hỏi về Tĩnh Vân Ngọc**, nhận ngọc, trang bị rồi thử Hộ Thể.

Ưu tiên 0.3.9 là làm rõ điều kiện lĩnh ngộ và cách võ học, công pháp phối hợp với trang bị đang có. Giữ các phép thử kiếm nhanh và kiếm nặng để đối chiếu cân bằng giữa các lối chơi.

[Tổng quan hệ thống](SYSTEMS.md) · [Tiến độ](PROGRESS.md) · [Cách mở trò chơi](README.md)
