# Tiến độ Phiên 1

Thư mục ban đầu có Master Prompt và chưa có mã trò chơi hoặc dữ liệu người chơi trong dự án. Phiên này khởi tạo phiên bản 0.1.0.

- Hoàn thành vòng lặp mục tiêu → thưởng → trang bị → vượt ải → nhận chiến lợi phẩm.
- Có cốt truyện mở đầu, ba ngoại hình, tiến độ ngày, bốn chu kỳ mục tiêu, Pomodoro và nhật ký.
- Lưu tiến trình cục bộ, có phiên bản dữ liệu và bản sao JSON. Nhập phiên bản lạ hoặc dữ liệu lỗi giữ nguyên tiến trình hiện tại.
- 10 kiểm thử Node chạy qua. Kịch bản chính tạo nhân vật cấp 1, hoàn thành mục tiêu, trang bị Mộc Kiếm, đánh bại Vụ Hồ rồi nạp lại bản lưu qua mô-đun lưu trữ. Kiểm thử cũng đánh bại đủ bốn ải, kiểm tra giao ngày và tuần, hoàn tác, tiến độ dài hạn và Pomodoro.
- Kiểm tra cú pháp toàn bộ JavaScript và xác nhận máy chủ cục bộ trả HTTP 200 cho 10 đường dẫn, gồm trang chính, mã nguồn và tài sản. Bộ 10 bài kiểm thử cũng chạy qua với múi giờ Asia/Bangkok.
- Dịch vụ preview không mở được cổng chuyển tiếp. Chưa xác minh thao tác bấm, bố cục hoặc tải lại bằng trình duyệt cloud.

Phạm vi tiếp theo gồm bản đồ nhiều vùng, cảnh giới, cây kỹ năng, chế tạo, động phủ, linh thú, nơi tiêu linh thạch và cân bằng tiến độ dài hạn. Hoạt ảnh chiến đấu hiện ở mức phản hồi đòn đánh.

# Tiến độ Phiên 2

- Đánh giá ảnh Sites của Phiên 1 và cấu trúc từng màn hình. Cảnh mở đầu từng tách bảng tạo nhân vật khỏi ảnh nền, hành trang và chiến đấu dùng khung đồng dạng với sổ mục tiêu, còn khám phá thiếu bản đồ trực quan.
- Bản 0.2.0 dùng cảnh nhiều lớp, ba lữ khách toàn thân, NPC, bốn quái, bản đồ tương tác, minh họa tài nguyên và trang bị, rương, chuyển cảnh, thưởng bay và âm thanh điều chỉnh được.
- Bản lưu v1 dùng lại trực tiếp. Cả 14 bài kiểm thử qua với môi trường mặc định và Asia/Bangkok. Kiểm thử kiểm tra dựng từng màn từ bản v1, đường dẫn tài sản, hiệu ứng dựa trên chênh lệch trạng thái đã lưu, và chu kỳ theo giờ địa phương.
- Máy chủ cục bộ trả HTTP 200 cho cả 52 tệp ứng dụng và tài sản trong bản phát hành.
- Ảnh trước nâng cấp lưu tại `work/before.png` trong workspace. Bản xem trước không mở được cổng chuyển tiếp. Trang Sites riêng tư yêu cầu đăng nhập trong Chrome kiểm thử. Việc chụp ảnh sau, kiểm tra thao tác trực tiếp và nghe âm thanh trong trình duyệt vẫn chờ phiên duyệt có quyền.
- Nhịp thở dùng chuyển động lớp ảnh. Chưa dùng rig, hoạt ảnh từng khung hay đo tốc độ khung hình trên thiết bị thật.

# Bố cục màn hình chính 0.2.1

- Triển khai phần bố cục từ phác thảo SVG tại màn Thôn Khởi Nguyên, với cảnh làng, HUD có dữ liệu thật, bảng mục tiêu và thanh điều hướng.
- Kỹ năng và động phủ chưa có chức năng trong phiên bản hiện tại. Thanh điều hướng dùng các màn đã có. Mục tiêu, trang bị, chiến đấu và bản lưu v1 tiếp tục dùng mô-đun hiện có.
- Cổng xem trước vẫn lỗi chuyển tiếp. Kiểm thử tự động xác nhận HUD, điều kiện chiến đấu khi mở bản đồ sớm và các đường dẫn đồ họa. Chưa đo bố cục trực tiếp trên trình duyệt ở từng độ phân giải.

# Cảnh làng isometric 0.2.2

- Điểm khôi phục nguồn `pre-v0.2.2` giữ phiên bản trước. Đã chuyển riêng màn chính sang Canvas 2D, giữ mã nhiệm vụ, tiến triển và bản lưu JSON v1.
- Có tám điểm tiếp cận, ba NPC, hội thoại, điều khiển bàn phím/chạm, bóng chân, che khuất theo vị trí, camera, zoom và bản đồ nhỏ theo tọa độ.
- 20 kiểm thử tự động qua. Đã dựng bằng Canvas trong Node ở 1366 × 768 và 390 × 690, chạy cùng vòng lặp của cảnh, mô phỏng phím di chuyển, tìm đến bảng nhiệm vụ, đổi zoom và dừng vòng lặp. Ảnh kiểm tra riêng phần Canvas nằm trong `work/scene-1366.png` và `work/scene-390.png`.
- Cổng preview vẫn gặp lỗi chuyển tiếp. Ảnh Canvas không bao gồm HUD của trình duyệt. Chưa xác minh tương tác DOM, bố cục thật hoặc hiệu năng trên thiết bị di động.
- Chuyển động nhân vật dùng các khớp và bộ phận vẽ bằng Canvas. Thương nhân chỉ mở túi đồ, lò rèn chỉ mở trang bị; vị trí lưu trên trình duyệt, chưa mang theo khi xuất JSON.
