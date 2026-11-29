# Tổng quan hệ thống Thiên Mệnh 0.3.8

| Hệ thống | Trạng thái | Chức năng đã hoạt động | Khoảng trống | Ưu tiên tiếp theo | Phụ thuộc |
| --- | --- | --- | --- | --- | --- |
| Nhân vật và chỉ số | Hoạt động | Danh tính, ngoại hình, cấp, HP, linh lực, thuộc tính và nhịp thu kiếm theo vũ khí | Thêm cách biểu đạt lối chơi trong hồ sơ | Trung bình | Mục tiêu, trang bị, cảnh giới |
| Tiến trình và cảnh giới | Có nền | Phàm Nhân, bốn giai đoạn Luyện Khí, Ngộ Linh và Nhịp Tĩnh Vân | Tầng cảnh giới tiếp theo | Trung bình | Căn cơ, tập trung, nhật ký |
| Trang bị | Hoạt động ở phạm vi khởi nguyên | Chín món ở năm ô. Xem, so sánh chỉ số thực, gắn, tháo, điều kiện cấp và cảnh giới, thu thế, thân pháp và HP | Đồ trang bị theo công pháp, hình vũ khí riêng trong trận | Trung bình | Túi đồ, nhân vật, chiến đấu |
| Pháp bảo | Có nền | Tĩnh Vân Ngọc mở ở Luyện Khí qua Nhịp Tĩnh Vân và kéo dài Hộ Thể | Luyện hóa, truyền thừa, trưởng thành theo chủ nhân | Trung bình | Tu luyện, cơ duyên, chiến đấu |
| Túi đồ | Hoạt động ở phạm vi khởi nguyên | Lọc, sắp xếp, xem nguồn và chênh lệch. Tách nguyên liệu, thuốc, linh dược, đồ cơ duyên và pháp bảo | Kho và phân nhóm khi có thêm vật phẩm | Thấp | Phần thưởng, chế tác |
| Võ học | Hoạt động | Bảy võ học, gán ô, giao dịch linh lực và đường lĩnh ngộ Lạc Diệp Trảm | Độ thuần thục có tác động dài hạn | Cao | Cơ duyên, tiến trình, chiến đấu |
| Công pháp | Có nền | Truyền thừa Thủy Tức có tác dụng với Hộ Thể | Công pháp nhiều tầng | Cao | Thiên Địa Ký, cảnh giới |
| Chiến đấu | Hoạt động | Bãi trúc 120 Hz, ải theo lượt, tự chiến, lưu tiêu hao, vũ khí có nhịp riêng | Hoạt ảnh và số đo điện thoại | Trung bình | Trang bị, võ học, tài nguyên |
| Khám phá | Hoạt động | Hai khu vực, va chạm, lối dạo an toàn, điểm mới theo đường hiện có | Chiều sâu tương tác ở các điểm cũ | Trung bình | Địa hình, Thiên Địa Ký |
| Cơ duyên và nhân quả | Hoạt động ở phạm vi khởi nguyên | Tám sự kiện mới, lựa chọn, chờ, thu hoạch theo ngày, hai tuyến nhân quả có tiếp nối và Thủy Tức từ bản cũ | Theo dõi hậu quả dài hơn qua nhiều giai đoạn | Trung bình | Khám phá, NPC, lưu trữ |
| Nhiệm vụ nhập vai | Có nền | Mốc kiểm tra theo sự kiện, tóm tắt cơ duyên, mua, sửa và chế tác | Nhiệm vụ nhiều chương | Trung bình | Thiên Địa Ký, chiến đấu, trang bị |
| Nhân sinh | Hoạt động | Ngày, tuần, dài hạn, tiến độ, thói quen, tập trung, nhật ký và giới hạn phần thưởng | Cân bằng dài hạn và nghiệm thu cảm ứng | Trung bình | Sổ hành trình, lưu trữ |
| Tài nguyên và kinh tế | Có nền | EXP, linh lực, linh thạch, vật phẩm từng nguồn. Giao dịch một lần ở lò rèn, sạp hàng và Khu tu luyện | Giao thương tổng quát và vòng tuần hoàn chi tiêu | Trung bình | Phần thưởng, chế tác |
| Chế tác | Có nền | Thuốc dưỡng thương và Thanh Trúc Ngoa dùng chung nguyên liệu. Sửa Thanh Khê qua cơ duyên | Danh mục công thức và quy trình luyện khí dài hơn | Trung bình | Nguyên liệu, kinh tế, NPC |
| Hồi phục | Hoạt động | Lá Ngưng Lộ, thuốc, dưỡng thương ở làng. Vết thương giữ qua tải lại | Quan sát mức dùng hồi phục trong chuyến đi dài | Thấp | Túi đồ, HP, giao dịch |
| NPC và quan hệ | Có nền | Lịch sinh hoạt, lựa chọn làm đổi thoại An và Đào, ký ức có nguồn sự kiện | Vai trò theo từng giai đoạn và đối thoại dài hạn | Trung bình | Cảnh làng, cơ duyên |
| Nhật ký | Hoạt động | Nhật ký nhân sinh riêng, Thiên Địa Ký, mốc nhập vai, nơi quay lại và lựa chọn đã biết | Bộ lọc khi số lượng kỳ ngộ tăng | Thấp | Khám phá, cơ duyên, mục tiêu |
| Lưu trữ | Hoạt động | Bản v2 đọc trực tiếp 0.3.7, chuyển đổi v1, giữ ID cũ và sao lưu trước giao dịch trang bị mới | Di chuyển dữ liệu giữa nhiều thiết bị qua cơ chế chia sẻ | Trung bình | Tất cả giao dịch |
| Cài đặt | Hoạt động | Âm thanh, đồ họa, thời tiết, xuất và nhập bản sao | Đo bố cục trên thiết bị thật | Thấp | Trình duyệt, lưu trữ |
