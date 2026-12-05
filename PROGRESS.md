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

# Đại tu mỹ thuật 0.2.3

- Điểm khôi phục nguồn `pre-v0.2.3` trỏ tới 0.2.2. Hệ thống nhiệm vụ, thưởng, chiến đấu và khóa lưu không đổi.
- Thôn dùng lớp nền núi, mặt đất dựng sẵn, đường cong, sân đình, bờ nước, cầu, bậc đá, vườn, bóng chiếu và sương. Nhà và cây tiếp tục che nhân vật theo tọa độ chân. Nhãn mở khi đến gần hoặc rê chuột.
- Đã đối chiếu bản Canvas 0.2.2 và bản mỹ thuật mới. Đã chỉnh tỷ lệ bề mặt đá, giảm số nhãn cùng lúc, làm mềm ranh giới cảnh quan và kết nối đường phía dưới cổng. Ảnh kiểm tra Canvas có trong `work/scene-v023-1920.png`, `work/scene-v023-1366.png`, `work/scene-v023-390.png` và `work/scene-v023-board.png`.
- 21 kiểm thử qua, gồm đường đi qua cầu, va chạm dưới suối, tiếp cận các điểm và đọc bản lưu. Kiểm tra riêng vòng lặp dựng hình Canvas ở 1920 × 1080, 1366 × 768 và 390 × 690, có mô phỏng phím, mở tương tác và đổi zoom.
- Cổng Sites preview vẫn hết thời gian chờ chuyển tiếp. Ảnh dựng Canvas không gồm HUD trình duyệt. Chưa xác minh đầy đủ hiệu năng trên thiết bị thật hoặc chụp ảnh giao diện toàn trình duyệt.
- Chu kỳ bước lữ khách có hai khung ở hướng ba phần tư phía trước; hướng sau và NPC lúc đi dùng tư thế kết hợp chuyển động nhẹ. Chạy dùng chung khung đi. Phiên này ưu tiên nghỉ, đi và thiền; chưa thêm bộ rút kiếm hoặc tấn công riêng.

# Phiên 2.4 · Mốc sửa cảnh làng

- `pre-v0.2.4` trỏ tới bản 0.2.3. Tiếp tục phần Canvas, thời tiết, âm nền, HUD và địa hình của phiên trước.
- Cầu đá đã nhận bảng ánh sáng theo buổi. Đổi điểm trực đèn của thợ rèn sang lối cạnh băng ghế; kiểm tra 25 lần chuyển giữa ca ngày, đêm và trú mưa, đồng thời xác nhận va chạm từng bước.
- 23 kiểm thử qua. Kịch bản Canvas chạy di chuyển, mở bảng mục tiêu, đổi zoom và dựng lại ở ba kích thước. Nhóm hoạt ảnh lữ khách sẽ được kiểm tra và nối vào cảnh ở mốc tiếp theo.

## Mốc hoạt ảnh và ánh sáng nhân vật

- Đã nối 13 atlas WebP vào Canvas. Mỗi ngoại hình có tám khung đi và tám khung chạy theo từng hướng nhìn trước/sau ba phần tư, lật trái/phải để có bốn hướng. Mỗi chu kỳ kết hợp bốn tư thế vẽ và bốn khung trung gian. Nhịp bước lấy từ quãng đường thực sau va chạm. Tư thế chào là ảnh riêng, tư thế thiền dùng lớp áo chuyển động nhẹ và đổi hướng dùng chuyển tiếp ngắn.
- Bốn cư dân có hai tư thế bước, hai khung giữa và một tư thế theo vai trò. Cư dân dùng cùng góc ba phần tư được lật trái/phải. Lữ khách cao khoảng 96–98 đơn vị khi đứng và di chuyển, so với 81 ở 0.2.3. Ánh sáng theo buổi và đèn gần tác động trên sprite, cùng bóng tiếp xúc và bóng tán mềm theo hướng sáng.
- Kiểm tra bằng ảnh Canvas `work/actors-qa-v024.png` và `work/v024-final-review.jpg`. Bộ QA đối chiếu 48 ảnh đi/chạy, các tư thế đứng, chào, thiền và ánh sáng ban đêm. Đã sửa quầng alpha ở atlas chạy Mặc Vũ.
- 25 kiểm thử qua với múi giờ Asia/Bangkok, gồm ca thợ rèn, bước chuyển động, thiết lập thời tiết độc lập và chuỗi cấp 1 → mục tiêu → Mộc Kiếm → Vụ Hồ → nạp lại tiến trình v1. Mã trong `game/` khớp bản 0.2.3.
- Cổng Sites preview hết thời gian chờ chuyển tiếp lần nữa. Kiểm tra hình ảnh và mô phỏng tương tác dùng Canvas trong Node. HUD trong Chrome, âm thanh qua loa và tốc độ khung hình trên thiết bị thật còn chờ xác minh.

# Phiên 2.5 · Mốc cảnh quan và hoạt ảnh

- Mốc khôi phục `pre-v0.2.5` lưu bản 0.2.4. Linh Thụ Bạch Hoa đặt đúng vùng va chạm của cây cũ, có hoa ngà, lụa đỏ, cánh rơi và ánh ngọc nhẹ. Tương tác mở mục tiêu hoặc bảng tĩnh tu khi đã mở khóa.
- Giữ atlas 0.2.4, tách pha bước khỏi pha đứng, giữ hướng trên đoạn ngang và dùng khung bước thật trong lúc đổi hướng. Thu bóng sát chân và giữ màu trang phục dưới ánh sáng ban ngày. Chỉnh màu nước, sương và bóng nền công trình tại chỗ.
- Kiểm tra đường đến linh thụ, điều kiện tĩnh tu và toàn bộ hồi quy. Ảnh dựng Canvas trước/sau lưu trong `work/`.

## Mốc HUD, camera và phản hồi

- Khung chân dung vát góc, thanh sinh mệnh và EXP dạng rãnh, viền bản đồ nhỏ và thanh chức năng bằng bảng màu ngọc và vàng cổ. Nút camera dùng biểu tượng có nhãn, tooltip khi rê chuột hoặc nhận focus và trạng thái nhấn.
- Quan sát gần phóng tới nhân vật. Ngắm cảnh chiếm vùng hiển thị, ẩn HUD và mốc tên, giữ điều khiển di chuyển. Có nút **Hiện giao diện** hoặc **Esc** để khôi phục. Chế độ giảm chuyển động áp dụng trực tiếp mức zoom.
- Tương tác có âm báo riêng cho cư dân và linh thụ. Bảng mục tiêu hiển thị EXP, linh thạch, linh lực và cấp độ từ phần thưởng vừa ghi.
- 27 kiểm thử đạt ở múi giờ Asia/Bangkok. Kịch bản Canvas đã chạy di chuyển trong chế độ ngắm cảnh, thoát bằng Esc, tới linh thụ và mở bảng nhiệm vụ. Đã đối chiếu ảnh Canvas 0.2.4 và 0.2.5 ở 1366 × 768 và xem thêm cảnh rộng ở 1920 × 1080 và điện thoại 390 × 690. Ảnh đối chiếu nằm trong `work/v025-comparison.jpg`.
- `sites-preview` báo cổng chuyển tiếp 4173 hết thời gian chờ và trả trạng thái stopped. Trang riêng tư trên Chrome mở tới màn đăng nhập. Kiểm tra HUD, thao tác cảm ứng và tốc độ khung hình trên thiết bị thật còn chờ phiên trình duyệt truy cập được trò chơi. Mã `game/` và định dạng bản lưu v1 được bảo toàn.

# Phiên 2.6 · Hồ sơ, ngoại hình và trang bị

- `pre-v0.2.6` lưu bản 0.2.5. Hồ sơ mới có bốn mục, bản xem nhân vật 2D theo các tư thế thật, thông tin nguồn/công dụng của chỉ số và tiến độ hành trình. Tiểu sử ngắn đi theo ba ngoại hình.
- Lam Ngọc Pháp Y mở ở 30 phút tập trung hoàn thành. Bộ pháp y có cùng khung đứng, đi, chạy, quay lưng, chào và thiền với từng lữ khách. Xem thử và xác nhận riêng. Lúc đổi ngoại hình, tùy chọn v1 lưu chung với tiến trình và khóa vị trí vẫn dùng diện mạo gốc.
- Ba loại ô hiện có thể trang bị, so sánh và tháo vật phẩm. Bốn loại ô còn lại hiện trạng thái chưa có cơ chế. Thang phẩm chất mô tả đủ bảy tên và màu viền. Kho trang bị thật hiện dùng Phàm phẩm và Linh phẩm.
- Cập nhật phản hồi tăng cấp và mốc mới từ chính chênh lệch bản lưu. Pháp trận Canvas chạy ngắn dưới chân, thông báo phân biệt cấp độ và dấu mốc có thể đóng.
- 30 kiểm thử qua, gồm đổi ngoại hình giữ đồ, chỉ số và vị trí, mốc tập trung không ghi lại, đọc bản v1, khôi phục tệp và các đường dẫn ảnh. Cổng preview 4173 hết thời gian chờ; kiểm tra DOM và Canvas bổ sung được ghi ở mốc phát hành.

## Mốc kiểm tra và đóng gói 0.2.6

- Chế độ Quan sát gần lấy mẫu sprite ở mật độ cao hơn và bù sáng nhẹ cho nhân vật về đêm. Bộ kiểm thử Canvas dùng tài sản Lam Ngọc thực, kết xuất 48 ảnh bước/chạy và các tư thế nghỉ, chào, thiền. Kịch bản làng dựng ở 1920 × 1080, 1366 × 768 và 390 × 690, với thao tác đổi chế độ camera, di chuyển, tiếp cận địa điểm và tăng cấp. Kết quả trong `work/actors-qa-v026.png` và `work/scene-v026-*.png`.
- 31 kiểm thử tự động qua với múi giờ Asia/Bangkok. Mô phỏng DOM chạy mã ứng dụng thật để xác nhận mở/đóng hồ sơ, xem trước, áp dụng, giữ tọa độ, tháo và trang bị lại. Bố cục hồ sơ, thao tác cảm ứng và chất lượng hoạt ảnh khi chạy trên trình duyệt thật còn chờ kiểm tra do cổng preview không mở được chuyển tiếp 4173.
- Các bộ Trúc Cơ trở lên hiện có trong lộ trình mỹ thuật. Cảnh giới chơi được là Phàm Nhân, và các phẩm chất cao hơn Linh phẩm hiện có mẫu trình bày.

# Phiên 2.7 · Dữ liệu nhiệm vụ

- Mốc `pre-v0.2.7` lưu bản 0.2.6. Dữ liệu v1 đọc bằng bộ chuyển sang v2, bảo toàn mã nhiệm vụ, kỳ hoàn thành, thưởng, trang bị và ngoại hình. Lần ghi v2 đầu giữ bản v1 riêng ở cùng hồ sơ trình duyệt.
- Lịch bổ sung theo thứ, tháng và mỗi N ngày. Có khoảng nghỉ chung, bỏ qua trong ngày, tạm dừng, sao chép và ghi tiến độ theo từng kỳ. Mục tiêu dài hạn có khung tuần, tháng, quý, năm và cột mốc.
- Công việc liên kết ghi đóng góp vào mục tiêu cha khi mục tiêu còn mở. Mốc trả một phần ngân sách của mục tiêu. Hoàn tác nguồn đóng góp tính lại mốc, thu hồi phần thưởng liên quan và giữ khoản linh lực đã chi. Mốc kiểm thử dữ liệu có 36 bài qua.

## Mốc sổ hành trình và tổng kết

- Hoàn thành sáu trang Hôm nay, Thói quen, Nhiệm vụ tuần, Dài hạn, Đã hoàn thành và Nhật ký hành trình. Nút Mục tiêu trên HUD mở trực tiếp. Các ngày nghỉ, nhóm riêng, thao tác ghi tiến độ, hoàn tác và bản trước chuyển đổi có đường dẫn trong giao diện.
- Tổng kết ngày dùng giao dịch đã ghi để hiện số việc, EXP, linh thạch, thuộc tính, mốc và tiến độ nhân vật. Trang Nhật ký có ghi chép tự do và thống kê theo tuần, nhóm và mục tiêu dài hạn. Thời gian tập trung v1 ở các phiên có EXP chạm trần được ghi là mức tối thiểu.
- 38 bài qua ở múi giờ Asia/Bangkok. Mô phỏng DOM chạy các luồng tạo mục tiêu, liên kết nhiệm vụ, mốc thưởng, tổng kết, lưu nhật ký, hoàn tác và hồi quy hồ sơ/trang bị. Cổng Sites preview 4173 hết thời gian chờ. Bố cục và thao tác thật trên trình duyệt còn chờ xác minh.

# Phiên 2.8 · Đồng hồ và giao dịch Bế quan

- Mốc `pre-v0.2.8` lưu mã 0.2.7. Đồng hồ dùng thời gian thực và mốc lưu định kỳ. Thời gian tạm dừng và nghỉ không tính vào thành quả. Khi gián đoạn, phiên chuyển sang xem lại và cần xác nhận phần thời gian thực sự đã tập trung.
- Phiên 0.2.7 đang chạy được đưa vào trạng thái xác nhận. Bản lưu v2 và các khoản đã ghi trước đây tiếp tục đọc được. Mỗi phiên chỉ ghi thưởng qua một khóa trong sổ.
- Nhiệm vụ theo phút được cộng vào kỳ đã chọn. Phần thời gian đã tính vào nhiệm vụ không được dùng lại để tính thưởng riêng. Công thức lũy tiến theo tổng phút một ngày giới hạn lợi ích của việc chia phiên.

## Mốc không gian tu luyện và kiểm tra phát hành

- Nối Bế quan cấp 1 với HUD, khu tu luyện, Linh Thụ và từng công việc còn mở trong Sổ hành trình. Có đồng hồ đếm ngược và đếm lên, chỉnh nghỉ, ẩn điều khiển và lịch sử. Lam Ngọc và các danh hiệu tích lũy dùng tổng thời gian đã xác nhận.
- Dùng tư thế thiền và pháp trận hiện có, chuyển camera gần hơn, thêm nền thay theo buổi, linh khí nhẹ và bảng tổng kết có thể đóng. Âm thanh lấy từ bộ tổng hợp của dự án, với công tắc riêng cho suối, mưa, gió, chim và chuông. Nhạc nền có thể bật riêng.
- 46 bài kiểm thử qua với múi giờ Asia/Bangkok. Mô phỏng DOM qua luồng cấp 1, liên kết nhiệm vụ, ẩn điều khiển, tạm dừng, kết thúc sớm, xác nhận và lưu khi rời trang. Kiểm thử Web Audio mô phỏng xác nhận bật từng lớp, chuyển độ yên tĩnh và tắt chuông. Bộ dựng Canvas chạy tư thế thiền và pháp trận ở 1366 × 768, thu nhỏ ở 390 × 690.
- Sites Preview hết thời gian chờ khi chuyển tiếp cổng 4173. Giao diện và âm thanh trên trình duyệt thật, thao tác cảm ứng và hành vi hệ điều hành treo tab chưa được kiểm tra trực tiếp.

## Phiên 3.0 · Combat Foundation

- Mốc khôi phục `pre-v0.3.0` trỏ tới mã phát hành Web 0.2.8 (commit `2cfe370`). Bản lưu vẫn dùng cấu trúc v2. Lần đầu vào Thanh Trúc Lâm giữ một bản sao trước trận. Sau khi tải lại, lữ khách ở làng và giữ khoản EXP, linh thạch, linh lực đã ghi.
- Thanh Trúc Lâm có lối vào từ cổng làng. Hai quái có bán kính, tốc độ, báo đòn và thời gian hồi riêng. Bốn hành động dùng chỉ số và tài nguyên từ tiến trình hiện tại. Tự chiến áp sát và đánh thường. Phím kỹ năng bị chặn ở trường nhập liệu hoặc khi hộp thoại đang mở.
- Hoàn tất bộ ảnh môi trường, quái, tư thế công và thủ cho 3 ngoại hình × 2 trang phục. Tư thế giao chiến dùng góc nhìn chéo trước và hình kiếm chung. Hướng đi giữ từ phiên trước.
- 52 kiểm thử Node đạt. Mô phỏng cấp 1 hoàn thành mục tiêu, trang bị Mộc Kiếm, hạ Thanh Lang và Trúc Lâm Yêu, đạt cấp 2 và đọc lại bản lưu với đủ thưởng. Có kiểm tra hồi chiêu, va chạm khi né, đường bay bị chặn, giảm sát thương, chống thưởng trùng, bản sao trước trận và phần thưởng Bế quan 120 phút.
- Kiểm tra kết hợp DOM và Canvas xác nhận vào từ cổng, chặn phím trong ô nhập và modal, chọn mục tiêu, nút chạm, ghi chi phí, tự chiến và trở về làng. Kết xuất Canvas riêng ở 1366 px và 390 px để kiểm tra cảnh, đòn đánh, kiếm khí và tư thế khuỵu gối. Dịch vụ preview hết thời gian chờ cổng chuyển tiếp 4173. Bố cục và thao tác trên trình duyệt hoặc điện thoại thật vẫn cần kiểm tra trực tiếp.

## Phiên 3.1 · Nhóm 1

- Tag `pre-v0.3.1` trỏ tới `f13bb86`. Bộ 52 bài kiểm thử của 0.3.0 đã chạy qua trước khi sửa.
- Đã bổ sung liên kích ba đòn với nhịp trúng khác nhau, đệm phím và ngắt khi né. Kiếm khí dò va chạm theo từng đoạn ngắn. Hộ thể có thời gian hiệu lực, phản hồi đỡ đòn và khi tắt. Tàn ảnh né dùng lại khung hình Thanh Vân Bộ.
- 53 kiểm thử Node. Cổng xem trước Sites hết thời gian chờ relay 4173, nên chưa thử trực tiếp trên trình duyệt.

## Phiên 3.1 · Nhóm 2

- Lạc Diệp Trảm có tư thế riêng, cung đánh rộng và kiểm tra từng mục tiêu trước khi trừ sinh mệnh. Thiên Lôi Quyết khóa vị trí khi bắt đầu, hiện pháp trận rồi giáng sét, cắt đòn đang gồng và choáng ngắn.
- Sổ linh lực lấy chi phí từ kỹ năng và giữ tương thích giao dịch Kiếm Khí cũ. Kiểm tra tầm thi triển trước khi ghi chi phí. Hai bài kiểm thử mới nâng tổng lên 55.

## Phiên 3.1 · Nhóm 3

- Hàn Băng Quyết tạo tinh thể và hiệu lực làm chậm di chuyển. Hộ thể, choáng và làm chậm dùng cùng cơ chế thời hạn. Áp dụng lại giữ thời hạn xa hơn, không nhân mức tác động. Choáng cắt hành động đang gồng, còn làm chậm vẫn đếm thời gian.
- 56 kiểm thử Node, gồm kiểm tra tốc độ chạy thực tế khi làm chậm, quy tắc làm mới và hết hạn.

## Phiên 3.1 · Nhóm 4

- Giao diện Võ học có tầm, hiệu quả, thời gian hồi, chi phí và điều kiện học. Lĩnh ngộ được lưu. Thanh kỹ năng có bảy ô, trong đó 1 và 4 giữ đánh thường và né.
- 57 kiểm thử Node. Có kiểm tra từ chối chiêu chưa học ở sổ linh lực, khóa ô, hoán đổi và đọc lại cấu hình từ bản lưu.

## Phiên 3.1 · Nhóm 5

- Tự chiến chỉ dùng chiêu đã chọn và gắn. Dừng khi điều khiển tay, rời tab hoặc quá 24 giây. Tiết kiệm giữ 4 linh lực. Phòng thủ ưu tiên Hộ Thể khi đòn đang tới.
- Âm thanh chiến đấu tổng hợp chạy tại thời điểm phát sự kiện, tuân thủ âm lượng, quyền phát và tắt tiếng. 58 kiểm thử Node; giới hạn cổng xem trước được ghi ở Nhóm 1.
- Ngự Kiếm Thuật để lại cho một phiên có đủ ngân sách hoạt ảnh và cân bằng.

## Phiên 0.3.3 · Nhóm 1

- Kho mã có bản 0.3.0 và các commit Võ học 0.3.1. Không tìm thấy bản 0.3.2 hoặc ba tệp tầm nhìn ở mốc kiểm tra. Tag `pre-v0.3.3` giữ nền 0.3.1.
- Tách căn cơ khỏi EXP quái và linh lực tiêu hao. Khai báo Phàm Nhân và Luyện Khí, công thức tu vi và các đường đạt điều kiện. 60 kiểm thử Node.

## Phiên 0.3.3 · Nhóm 2

- Bản lưu v2 chấp nhận hồ sơ cũ và kiểm tra hồ sơ cảnh giới mới. HUD dùng danh xưng tính từ hồ sơ. Tab Cảnh giới cho thấy tu vi, từng đường đủ căn cơ và mốc nhỏ tiếp theo khi đã nhập đạo.
- 61 kiểm thử Node.

## Phiên 0.3.3 · Nhóm 3

- Ngộ Linh mở từ Linh Thụ Bạch Hoa, Người giữ đèn và tab Cảnh giới. Lữ khách chọn lời cảm ngộ, chủ động xác nhận và nhận thuộc tính đúng một lần. Sau đó có thể ghi Dấu mạch, dùng lối Dẫn khí và học Hàn Băng nếu muốn.
- 62 kiểm thử Node, gồm hành trình không giao chiến, đọc lại, nhận một lần và phản hồi trong nhật ký.

## Phiên 0.3.3 · Nhóm 4

- Nghi thức phát trong Canvas tại Linh Thụ Bạch Hoa với sprite ngồi thiền, camera, vòng linh khí, cánh hoa và danh xưng. Nút bỏ qua và Escape bỏ qua phần trình diễn. Tải lại giữ kết quả đã ghi. Người giữ đèn đổi lời thoại; vòng linh khí nhỏ đi theo lữ khách trong làng.
- 63 kiểm thử Node. Chất lượng hoạt ảnh trên trình duyệt còn cần kiểm tra trực tiếp vì relay preview không mở.

## Phiên 0.3.3 · Nhóm 5

- 66 bài kiểm thử Node ở múi giờ mặc định và Asia/Bangkok. Ba mô phỏng dùng giao dịch nhiệm vụ và Bế quan, đạt điều kiện ở ngày hoạt động thứ 8, 4 và 2. Bản lưu cũ đủ thời gian có thể nhập đạo trực tiếp. Kịch bản thua Thanh Trúc Lâm kết thúc đúng và không ghi thưởng mới.
- Kiểm tra DOM và Canvas chạy luồng Võ học, đổi ô, thi triển bằng số, chặn trong ô nhập và hộp thoại, giành lại điều khiển. Luồng Ngộ Linh đi qua các khung hình, đổi danh xưng, đọc dữ liệu đã ghi giữa nghi thức, bỏ qua, giảm chuyển động và mở Dẫn khí.
- Preview Sites báo quá hạn mở relay 4173. Kết quả trên không thay cho duyệt trực quan hoặc thao tác trên điện thoại thật. Hướng dẫn chạy bản phát hành nằm trong README.

## Phiên 0.3.3a · Bảng nhiệm vụ

- Mốc `pre-v0.3.3a` trỏ tới Web 0.3.3 ở `7858586`. Phạm vi mã phát hành nằm ở UI, Canvas tương tác và xử lý âm báo. Dữ liệu người chơi, cảnh giới và công thức thưởng dùng cùng cấu trúc và cơ chế.
- Tái hiện đúng triệu chứng trên nền 0.3.3 bằng cách đi tới gần Bảng nhiệm vụ rồi nhấn E. Sổ chưa mở vì phát sinh `TypeError: d.getFullYear is not a function`. Bộ dựng màn hình từ commit `2cfe370` của 0.2.8 chuyển `focusUI` vào tham số ngày của Sổ hành trình. Bản 0.2.7 đã đối chiếu chưa truyền tham số này.
- Sổ ở làng và trang riêng dùng cùng đường dựng, với đúng tham số cho Mục tiêu và Tập trung. Thống nhất bán kính tương tác, giữ mức thu phóng qua lần dựng lại HUD và bảo vệ bảng vừa mở khỏi sự kiện đóng cũ. Hai tình huống kiểm tra bổ sung phát hiện lỗi âm báo có thể chặn tương tác và vòng lặp Canvas cũ còn chạy khi tự đi qua cổng. Cả hai đã có kiểm thử.
- Bộ kiểm tra gồm 80 bài. Kiểm thử tích hợp DOM và đầu vào Canvas dựng Sổ thật, thấy mục tiêu thật, ghi mục tiêu, đóng rồi di chuyển tiếp. Các đường E, nút Tương tác, nhãn chuột/chạm, HUD, Mục tiêu hôm nay, tải lại và các điểm tương tác liên quan đều có xác nhận. Điểm rà soát gồm Trưởng làng, Sạp hàng, Lò rèn, Nhà lữ khách, Người giữ đèn tại Khu tu luyện, Linh Thụ Bạch Hoa, Cổng làng và Dấu mạch Bạch Hoa.
- Relay xem trước trên cổng 4173 hết thời gian chờ, trạng thái dịch vụ đã dừng. Chrome tới trang đăng nhập của bản Sites riêng tư. Kiểm tra đầu vào trình duyệt và hit-test cảm ứng trên thiết bị thật vẫn cần thực hiện sau khi mở trang bằng tài khoản có quyền.

## Phiên 0.3.3b · Nhiệm vụ tuần, dài hạn và bước chân lữ khách

- Mốc `pre-v0.3.3b` trỏ tới `784b419`. 80 kiểm thử đã chạy qua trước khi sửa. Kỳ tuần và đường đi được mở rộng trên engine Web và bản lưu v2 hiện có.
- Tab Tuần có tuần đã qua, tuần này, tuần sau, nút thêm theo ngữ cảnh và thao tác lập tuần kế tiếp. Tab Dài hạn có bộ lọc, lý do, mốc, chi tiết và theo dõi phần đã nhận. Giờ và phút cùng dùng phút nguyên trong dữ liệu. Bản đầu sử dụng cấu trúc kế hoạch mới giữ một ảnh chụp dữ liệu cũ nếu trình duyệt đủ dung lượng.
- Một lần ghi có mã riêng, kỳ gốc và các đích đã nhận. Dùng lại thưởng cột mốc từ hệ thống cũ, chặn liên kết theo cấp sai và cho hoàn tác đúng lịch sử. Tiến độ và thưởng lưu trước phiên này vẫn đọc được. Hoàn tác phần việc trong khoản góp cố định chỉ nhận khi hoàn thành thu hồi khoản góp đó.
- Trước khi sửa, delta time bị cắt ở 40 ms và đường click đi qua các tâm ô. Cập nhật lên bước cố định 120 Hz, nội suy khi vẽ, giới hạn khoảng ngắt, quét va chạm và làm gọn đường sau tìm đường. Đo lại điểm chân trên sáu atlas đi và chạy, kiểm tra alpha của hai phục trang và bù độ lệch tối đa 4 pixel gốc ở những khung cần chỉnh.
- 92 bài kiểm thử. Kiểm thử tích hợp mở Sổ trong làng, tạo 100 giờ → 10 giờ → 60 phút, ghi tiến độ và xem lịch sử. Các kiểm tra khác gồm Bế quan, hoàn tác, đổi liên kết, chuyển tuần, bản sao, 15–144 FPS mô phỏng, qua cầu, va chạm, đổi đích và dừng khi thả phím. Smoke DOM với Canvas raster kiểm tra Bảng nhiệm vụ, Võ học và Ngộ Linh.
- Relay của Sites hết thời gian chờ trên cổng 4173. Kết quả mô phỏng và kiểm thử DOM/Canvas chưa xác nhận chất lượng hiển thị trên trình duyệt hoặc thao tác của thiết bị cảm ứng thật.

## Phiên 0.3.4 · Nhóm 1 · Lối dạo và kỳ ngộ bên suối

- 92 kiểm thử của 0.3.3b đạt trước thay đổi. Mốc `pre-v0.3.4` trỏ tới `e6248e4`. Sổ tuần, mục tiêu dài hạn và di chuyển đã có kiểm thử hồi quy trên mốc này.
- Cổng làng có lối dạo dùng địa hình và camera Thanh Trúc Lâm hiện có. Lối dạo mở từ cấp 1, không cần trang bị. Gặp Tạ Vân ở bờ suối có bốn kết quả được lưu theo nhánh hội thoại. Có thể đóng hộp thoại rồi quay lại trước khi chốt lựa chọn.
- Thiên Địa Ký dùng một phần tùy chọn trong bản lưu v2. Lần ghi đầu tiên giữ bản sao trước thay đổi nếu còn dung lượng. Kiểm tra dữ liệu đối chiếu từng bước của nhánh và tài nguyên với nội dung đã định nghĩa.
- 96 bài đạt. Kiểm thử tích hợp đi từ cổng tới bờ suối, nhấn E, đóng và mở lại bằng nút, chọn giúp Tạ Vân rồi về làng và tải lại. Nhóm tiếp theo bổ sung lần gặp lại trong làng.

## Phiên 0.3.4 · Nhóm 2 · Nhân duyên và lần gặp lại

- Giúp Tạ Vân bên suối khiến ông xuất hiện gần Linh Thụ Bạch Hoa. Lần tái ngộ và lời chào về sau được ghi riêng. Lựa chọn từ chối, hỏi chuyện hoặc chỉ đường có kết quả khác.
- Trưởng làng An và Thương nhân Lâm có chuyện riêng, lời chào khi đã quen và phản hồi theo Luyện Khí hoặc cột mốc dài hạn. Các nút Sổ hành trình và Túi đồ vẫn ở đúng cuộc thoại hiện có.
- 98 bài đạt. Luồng tích hợp từ cổng làng đến bờ suối rồi trở về đã thấy Tạ Vân trong cảnh làng, đến gần để nói chuyện và nghe lời chào mới sau khi tải lại. Kiểm tra logic xác nhận từ chối không làm Tạ Vân chuyển về thôn.

## Phiên 0.3.4 · Nhóm 3 · Bia, linh thảo và Thiên Địa Ký

- Bia đá có nhánh tự đọc và hai hướng hỏi Trưởng làng An. Vạt Linh Thảo có nhánh hấp thu 3 linh lực một lần, đường tìm Hõm Tĩnh Vân và đường giữ giống cùng Thương nhân Lâm. Hõm dùng chức năng Tập trung hiện có.
- Bản đồ theo dõi vị trí trên lối dạo, hiển thị dấu chân đã ghi và vùng có manh mối. Thiên Địa Ký giữ thời điểm khám phá, lựa chọn, việc còn dang dở và lịch sử nhân duyên. Tên những bí mật chưa biết được che.
- 101 bài đạt. Kiểm thử tích hợp dùng đầu vào chạm mô phỏng để tới bia, thấy dấu vị trí thay đổi, sao văn tự, đọc việc còn dang dở rồi hoàn thành qua Trưởng làng. Các nhánh khác, tiến trình tập trung đã xác nhận và thưởng linh lực sau khi tải lại có kiểm thử logic.

## Phiên 0.3.4 · Nhóm 4 · Mỹ thuật, cân bằng và nghiệm thu

- Tạ Vân có tư thế bị thương bên suối, sprite đứng ở làng và chân dung nhất quán. Bia và linh thảo dùng tài sản WebP riêng. Linh thảo hiện khác sau khi hái hoặc để dành giống. Hiệu ứng nhỏ ở bia, vạt cây, dấu tương tác và hội thoại dùng tùy chọn chuyển động.
- 104 bài kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok. Các luồng tích hợp gồm đi dạo từ cổng không trang bị kiếm, dừng giữa cuộc thoại, Tạ Vân tái ngộ ở làng sau khi giúp, mở lại dữ liệu, chạm vào bia và nối chuyện với An, vào Tập trung từ Hõm Tĩnh Vân. Bài kiểm thử hai tab mô phỏng Web Locks và sự kiện storage, xác nhận khoản 3 linh lực và lựa chọn chỉ ghi một lần.
- Hồi quy chạy cùng bộ kiểm thử hiện có cho Bảng nhiệm vụ, Sổ tuần, mục tiêu dài hạn, Bế quan, chiến đấu, cảnh giới, camera, đường đi và bản lưu cũ. Canvas raster ở khổ ngang và dọc đã kiểm tra tài sản, thay đổi khung khi Tạ Vân rời đi, hiệu ứng linh thảo và giảm chuyển động.
- `npm run build` đã tạo gói Web 0.3.4. Relay quản lý của Sites quá hạn ở cổng 4173. Trình duyệt thật và thiết bị cảm ứng thật chưa được xác minh trong phiên này.

## Phiên 0.3.4a · Hoàn thiện bản đồ khám phá

- Mốc khôi phục `pre-v0.3.4a` trỏ tới `88b0228`. Cả 104 bài kiểm thử của mốc này đã đạt trước khi chỉnh sửa.
- Lối dạo tách bố cục khỏi mặt đất bãi giao chiến. Bố cục mới có đường uốn chia ba nhánh, lối đá qua suối, bờ dưới cổ thụ, di tích sát vách và vạt cây ở phía đông. Các lớp trúc che nhân vật được làm mờ theo vị trí. Ánh nước và sương dùng cài đặt hiệu ứng hiện có.
- Va chạm liên tục dùng cùng bán kính chân khi chạy phím, tìm đường và đến tương tác. Các tuyến tính từ cổng tới bốn điểm đều dưới bảy giây ở tốc độ đi thường trong kiểm thử. HUD dùng chân dung, cảnh giới và tài nguyên hiện có. Sổ hành trình, Tập trung, Nhật ký và bản đồ mở tại chỗ.
- 107 bài đạt ở múi giờ mặc định và Asia/Bangkok. Đã xác minh đi qua cầu, chặn lòng suối và dốc đá, hủy đường tự đi bằng phím, tạo mục tiêu và bắt đầu Bế quan ở ngã rẽ, trở lại đúng vị trí, gặp Tạ Vân rồi tải lại, mở nhánh bia ở làng và giữ phần thưởng linh thảo một lần. Bản dựng sản xuất đã tạo thành công.
- Đã đối chiếu tâm lối và vùng cầu với nền vẽ. Canvas raster ở 800 × 515 và 390 × 640 cho thấy đủ ba địa điểm, kiểm tra hiệu ứng thường và giảm chuyển động. Relay Sites hết thời gian chờ trên cổng 4173, nên giao diện trên trình duyệt và thiết bị cảm ứng thật chưa được xác minh trong phiên này.

## Phiên 0.3.5a · Chiến đấu

- Mốc `pre-v0.3.5` trỏ tới `e731eb3`. 107 bài kiểm thử 0.3.4a đã qua trước khi thay đổi.
- Tái kiểm tra sát thương, bảy võ học, trạng thái quái, thanh đòn và giao dịch linh lực. Đã chỉnh ngắm kiếm khí, hồi thân sau vung kiếm, né phản công, camera và dừng tự chiến ở sinh mệnh thấp. Đòn báo trước có hình tròn, đường lao và vành với tâm an toàn.
- Tinh Anh và Thanh Lang Vương dùng cùng bãi, lượt riêng. Sprite bốn tư thế, đòn lao và giai đoạn II có kiểm thử. Phần thưởng dùng Ngọc Trúc và Áo Huyền Lâm hiện có.
- 111 bài đạt trước khi chuyển sang cơ duyên, gồm mô phỏng thắng Tinh Anh và Thanh Lang Vương bằng điều khiển chủ động với chỉ số đầu game.

## Phiên 0.3.5b · Cơ duyên, bản dựng và kiểm thử

- Ba kỳ ngộ 0.3.4 tiếp tục bằng đúng dữ liệu trước khi nâng cấp. Dùng cả phiên bản mã ở mốc `pre-v0.3.5` để sinh hồ sơ thử với ba lựa chọn đã hoàn thành. Bản mới đọc được và lĩnh ngộ Thủy Tức, giữ nguyên các lựa chọn, mục tiêu và khoản thưởng trước đó.
- Người giữ nước nối dấu chân bên suối và ghi chép ở bia qua Trưởng làng An tới phiến đá bên cầu. Có thể đọc rãnh hoặc thử sức với Tinh Anh. Cả hai tăng Hộ Thể lên 1,80 giây và ghi câu chuyện riêng. Đã xác minh nhánh chiến đấu có thể quay về đúng phiến đá. Khi rời bãi chưa thắng, người chơi vẫn chọn được nhánh đọc.
- Thiên Địa Ký chỉ ra chuyện đang theo dấu, hướng điều tra, truyền thừa đã nhận và NPC có thể trao đổi. Sáu nhánh đạo là phân loại nội dung. Các cơ duyên dài hạn khác ở trong lộ trình.
- 115 bài kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok. Có kiểm thử lưu và tải lại, nhấn lặp, đánh thường, bảy võ học, tự chiến, thất bại, phần thưởng và cả hai giai đoạn Boss. Đã kiểm tra DOM và Canvas raster cho hồ sơ thử, điều khiển, cảnh báo đòn ở khung ngang/dọc và lối trở về. `npm run build` hoàn tất, nền lối dạo giống từng byte với 0.3.4a.
- Relay xem trước của Sites hết thời gian chờ trên cổng 4173. Chưa xác minh thao tác bằng trình duyệt thật và thiết bị cảm ứng thật. Có tuyến kiểm tra thủ công trong README.

## 0.3.5c · Mốc 1 · Điều khiển và liên kích

- Tag `pre-v0.3.5c` lưu Web 0.3.5 ở `6e27cbf`. 115 bài hồi quy đã qua trước khi sửa.
- Chẩn đoán thấy nhịp bước và HUD bám vào delta khung hình, hit-stop trừ thời gian mô phỏng, giao dịch linh lực giữ lại cả vòng lặp, chọn quái bằng chuột chưa luôn tắt tự chiến và tọa độ ngắm tay bị bỏ khi gửi Kiếm Khí trả phí.
- Trình diễn dùng bước cố định 120 Hz và nội suy vị trí. Giao dịch bắt đầu tư thế ngay, chỉ chờ xác nhận trước lúc gây sát thương. Hệ thống đệm thao tác gần cuối đòn, khóa hủy né trong khoảng chạm, tách hit-stop thị giác khỏi đồng hồ hồi chiêu, hỗ trợ Q và chạy bằng Shift.
- Kiếm kích dùng thêm ba tư thế thu đòn mỗi ngoại hình, kèm phong cách Lam Ngọc Pháp Y. 118 bài đạt, gồm các mức nhịp mô phỏng 15–144 và trạng thái trả giao dịch.

## 0.3.5c · Mốc 2 · Hiệu ứng, chuyển động quái và camera

- Quái dùng atlas riêng cho nhịp đứng và hai chân di chuyển. Khung báo đòn, lao, choáng và bị đánh tách khỏi bước. Phản ứng va chạm dịch tư thế rất nhẹ trong trình diễn.
- Cung hiển thị Kiếm kích và Lạc Diệp bám góc và bán kính thực. Kiếm Khí lấy mẫu đuôi trong bộ đệm cố định, Thiên Lôi có điện tụ, Hàn Băng có tinh thể và Hộ Thể có lớp khiên. Hiệu ứng có ngân sách 72 ô tái dùng.
- Camera đặt tâm gần người chơi và mối đe dọa đang hiện diện. Tắt rung ở Cài đặt giữ nguyên vị trí theo dõi và cảnh báo. Tùy chọn giảm chuyển động tắt rung và tàn ảnh phụ.

## 0.3.5c · Mốc 3 · HUD, chiến trường và âm thanh

- HUD đặt trực tiếp trên Canvas. Có thanh tài nguyên và sinh mệnh, chân dung, thanh thủ lĩnh, trạng thái, phím tắt, báo thiếu linh lực và mặt che hồi chiêu. Bảng trợ giúp có thể mở theo nhu cầu.
- Bãi trúc có nền cỏ, đất và lối mòn mới, bóng tiếp xúc và vệt nước. Cây, đá và ranh đi được giữ tọa độ cũ. Lối dạo 0.3.4a vẫn dùng nền và hình học riêng.
- Thêm tiếng chân, khiên trúng đòn và lướt bằng Web Audio, hạn chế tiếng lặp cùng loại. HUD lưu sẵn tham chiếu nút và ghi theo nhịp khoảng 50 ms.

## 0.3.5c · Mốc 4 · Luyện tập, hồi quy và xem trực quan

- Lượt tập bãi tuần rừng vào được ở cấp 1, mượn 10 linh lực và kiếm cơ bản nếu thiếu trang bị. Đã xác minh bằng giao diện để thi triển Kiếm Khí, giảm thanh mượn từ 10 xuống 8 và rời sân. Bản lưu giữ linh lực thật, trang bị và chiến lợi phẩm. Hạ đối thủ trong tập không ghi thưởng.
- 125 bài kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok. Hồ sơ thử tạo từ đúng mã 0.3.5 giữ ô Thiên Lôi, lựa chọn kỳ ngộ, trang bị và linh lực thật. Có kiểm thử các nhánh cũ, bảy chiêu, chế độ tự chiến, cấp 1, thủ lĩnh, va chạm, âm thanh và lưu trữ.
- Đã raster hóa khung Canvas tại 1920 × 1080, 1366 × 768 và 390 × 844. Clip 8,2 giây chạy cùng thao tác trên mã cũ và mới, gồm liên kích, Kiếm Khí, lướt và vòng thủ lĩnh. Chạy thêm tích hợp DOM với Canvas cho ô chiêu, khóa phím trong hội thoại và lấy lại tự chiến.
- Relay Sites hết thời gian chờ trên cổng 4173. Clip là mô phỏng Canvas, chưa phải video trình duyệt. Chưa xác nhận bố cục thực tế trên điện thoại hay FPS trên thiết bị.

## 0.3.5d · Mốc 1 · Chẩn đoán và chuyển động

- Mốc khôi phục `pre-v0.3.5d` trỏ tới `b4aa775`. 125 bài kiểm thử 0.3.5c đã qua trước khi thay đổi.
- Chẩn đoán thấy đuổi quái thử lại góc né từng bước, viền chọn và thanh máu theo bước vật lý trong khi sprite đã nội suy, và đòn vồ cũ kiểm tra sát thương trước khi thân bắt đầu lao.
- Bước đi ưu tiên véc-tơ thẳng và chỉ trượt dọc mép khi vướng. Khi hai quái áp sát, mỗi con chọn một sườn. Hướng đi né được giữ ngắn thay vì đổi liên tiếp. Neo chân, chỉ dấu và trạng thái dùng cùng tọa độ trình diễn. 127 bài đạt, gồm kiểm tra hai quái không xuyên bán kính.

## 0.3.5d · Mốc 2 · Thanh Lang

- Tám khung cắn và vồ đã được ghép lên nền rừng để kiểm tra bóng dáng và neo chân. 128 kiểm thử đạt trước khi áp dụng lịch đòn sang ba đối thủ khác, gồm xác nhận sát thương ở mốc chạm và bước né khỏi dấu vồ.

## 0.3.5d · Mốc 3 · Bộ đòn, trạng thái và cân bằng

- Triển khai cấu hình riêng cho 11 đòn, bảng sát thương cấp 1–3, kháng hiệu ứng, thủ thế và cửa sổ sơ hở của Tinh Anh và Vương. Bản lưu, tiến độ mở thử thách và phần thưởng dùng cùng dữ liệu hiện hành.
- Đã kiểm tra từng atlas trên nền rừng và dựng clip Canvas bốn đối thủ. Trận thử có bước đi, lấy đà, đòn va chạm, khoảnh khắc né, thu thế và thất bại. Cảnh quay dùng tình huống dàn dựng để thấy đủ 11 đòn và giai đoạn II.
- Relay Sites hết thời gian chờ trên cổng 4173. Đã dùng bộ kiểm thử logic, tích hợp DOM và kết xuất Canvas ngoại tuyến. Chưa xác minh bố cục, độ mượt hay thao tác trên trình duyệt thật.
- 133 kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok. Sát thương thực nhận của Phàm Nhân cấp 3 khớp các dải thử. Lượt tuần cấp 1 thắng với 0 linh lực bằng tay và tự chiến. Thời lượng tối ưu ngắn hơn dải thiết kế, kết quả chi tiết nằm trong BALANCE.md.

## 0.3.5d · Mốc 4 · Bản dựng

- Bản dựng tĩnh hoàn thành. Tích hợp DOM và Canvas chạy qua chọn mục tiêu, phím võ học, chặn phím trong cửa sổ nhập, điều khiển thủ công, thưởng và về làng.
- Clip ngoại tuyến dài 23,8 giây lưu tại `work/v035d-bon-doi-thu.mp4`. Đã kết xuất thêm ảnh dọc 390 × 844. Sai khác giữa mô phỏng và thao tác trực tiếp vẫn cần số liệu trình duyệt có quyền.

## 0.3.5e · Mốc A · Kiểm toán

- Mốc khôi phục `pre-v0.3.5e` tại `a11aad0`. Đọc các mô-đun vòng lặp, điều khiển, AI, va chạm, kỹ năng, tài sản, camera và giao diện. 133 bài đối chứng đạt.
- Xác định các đường mã chuyển vận tốc tức thời, trượt theo trục, ghép tư thế 98/106 px, recoil lệch điểm chân và camera lấy đe dọa ở thời điểm khác với chân. Bảng kiểm toán trong COMBAT_DESIGN.md.
- Xác nhận có Blender 4.3.2 và dữ liệu hiện có là sprite. Sites relay cổng 4173 vẫn hết thời gian chờ.

## 0.3.5e · Mốc B · Trận thử Thanh Vân và Thanh Lang

- Bãi thử độc lập có hai chế độ dùng cùng Thanh Vân cấp 1, Mộc Kiếm, điểm bắt đầu và đòn vồ của Thanh Lang. Có chạy mẫu, nút thử lại, chạm để đi hoặc chọn mục tiêu, và phép thử với hai đối thủ. Kết quả chỉ giữ trong bộ nhớ.
- Thay chuyển vận tốc tức thời bằng điều chỉnh vận tốc có giới hạn. Quét đĩa chân theo đoạn ngắn, chiếu phần vận tốc hướng vào vật cản lên tiếp tuyến và neo chân lúc chuẩn bị. Sói chậm dần khi vào tầm, có ngưỡng vào/ra khác nhau, giữ hướng vòng khi thực sự bị cản.
- Thanh Vân có tám tư thế vẽ riêng cho hai hướng vung kiếm, căn theo độ cao dáng đi. Thanh Lang có bốn tư thế chạy nhìn trước và bốn nhìn sau. Tư thế ra đòn, va chạm và thu thế bám thời gian mô phỏng. Phản ứng trúng dùng tư thế và dừng riêng đối tượng.
- Số đo cùng chuỗi phím ở 120 Hz cho thấy bước đổi vận tốc lớn nhất từ 243,24 xuống 36,67 đơn vị/giây. Bước đầu phản hồi 21,67 đơn vị/giây và phanh sau khi nhả phím thêm 2,68 đơn vị. Hai bản đều không có đĩa chân chồng ở kịch bản mẫu.

## 0.3.5e · Mốc C · Cảnh chiến đấu thử

- Cảnh mới dùng biên hoạt động của bãi hiện tại, đường phân nhánh, suối và bờ dốc thay cho bãi đất vòng. Cây, trúc và đá có atlas riêng, xếp lớp và bóng theo chân. Đã xem cả ảnh toàn cảnh và khung dọc.
- Clip Canvas `work/v035e-doi-chieu.mp4` ghi cùng kịch bản ở hai phiên bản. Có đổi hướng, sói tiếp cận và vồ, lướt né, ba thế kiếm, phản ứng trúng, hai đối thủ và toàn cảnh cuối clip. Đây là kết xuất ngoại tuyến.

## 0.3.5e · Mốc E · Hồi quy cho bản thử

- Đạt 138 kiểm thử ở múi giờ mặc định và Asia/Bangkok. Bộ mới xác nhận lần vồ, mốc kiếm, né, va chạm hai thân, bước 120 Hz dưới ba tốc độ kết xuất, chuyển bản trong DOM và thao tác phím 1. Bài DOM đặt bộ lưu ở chế độ báo lỗi khi đọc hoặc ghi, bãi thử vẫn chạy hết lượt.
- Kết quả `node tools/grove-balance.js` của các lượt chính khớp từng dòng với mã đối chứng. Đã đối chiếu tệp tập trung, nhiệm vụ, bản lưu, giao dịch trận, cảnh làng và lối dạo với mốc khôi phục. Bản dựng tĩnh chứa trang bãi thử và bản sao tương ứng của tệp ứng dụng.
- Mốc D chờ nghiệm thu trực tiếp. Trình duyệt kiểm thử chưa đo được FPS thực tế vì lỗi mở relay. Các số đo hiển thị trong bãi thử dành cho trình duyệt của người chơi. Mọi thay đổi điều khiển và mỹ thuật mới chạy trên ngả nguyên mẫu. Bản phát hành này là bãi thử, còn trận chính tiếp tục dùng 0.3.5d.

## 0.3.5f · Bãi thử độc lập

- Mốc khôi phục `pre-v0.3.5f` tại `f7f621b`. Mã tiến trình và điều khiển trận chính tiếp tục dùng 0.3.5d.
- Tách bộ giải đĩa chân và vùng nhận đòn, chạy 120 Hz. Đã kiểm tra cùng đường chạy ở 30, 60, 120 và 144 FPS mô phỏng. Kịch bản hai đối thủ không chồng đĩa chân sống; khe nhỏ nhất đo được 0,081 đơn vị sau khi trừ tổng bán kính.
- Kiểm tra Thanh Lang, Trúc Lâm Yêu, hai đối thủ, vòng đá, đòn trượt, né, phản công, trúng đòn và gục. Ảnh khung và clip so sánh 0.3.5e–0.3.5f được dựng từ Canvas ngoại tuyến ở `work/v035f-doi-chieu.mp4`.
- Cầu nối Sites 4173 hết thời gian chờ. Chromium CLI dừng vì cấu hình sandbox của máy. Chrome kiểm thử mở URL chính thức đến màn hình yêu cầu đăng nhập. Chưa có video gameplay đo trên trình duyệt thực hoặc kết quả FPS thiết bị. Bãi thử có nút ghi Canvas qua MediaRecorder cho người chơi đang đăng nhập.
- 143 kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok, gồm chuyển phiên bản, chọn tình huống, mốc va chạm, né, phản công và giao diện thu WebM với MediaRecorder giả lập. Bản dựng tĩnh khớp nguồn. Kết quả kiểm tra cân bằng của trận chính khớp từng dòng với mốc khôi phục.

## 0.3.5g · Ổn định điều khiển và chuyển động

- Mốc `pre-v0.3.5g` tại `33f3374`. Tái hiện trường hợp nhấn/thả trước bước mô phỏng khiến mục tiêu chuột 0.3.5f còn sống. Quán tính sau khi nhả và tự chạy mẫu còn bật sau mất focus là hai nguồn di chuyển riêng.
- Đã thử lệnh từng phím, giữ 5 giây, đảo hướng, đường chéo, chuột ↔ phím, hai ngón trên nút hướng, mất capture và đóng lệnh khi mất focus. Kiểm thử DOM phát sự kiện đổi tab, click ngoài sân, blur, focusout và gián đoạn khung. Kiểm thử tổ hợp cũng chạy quanh đá, tuần tra 34 giây, truy đuổi vào tầm và giao chiến một/hai đối thủ.
- Trong 30 vị trí nhả phím theo đồng hồ giả lập ở 60 FPS, lần đứng yên đầu tiên tới sau tối đa 16,111 ms ở 0.3.5g so với 49,444 ms ở 0.3.5f. Dịch thêm sau khi nhả từ tối đa 2,5 xuống 0 đơn vị. Đã chạy ở 30, 60, 120, 144 FPS mô phỏng. Đây là số đo theo khung giả lập, chưa tính đường vào của hệ điều hành, độ trễ kết xuất thật hoặc màn hình.
- Kịch bản hai quái giữ khe chân tối thiểu 0,160 đơn vị sau khi trừ tổng bán kính. Va chạm, sát thương và chỉ số 0.3.5f tiếp tục dùng trong bãi thử. Kết quả cân bằng của bản chính khớp với trước thay đổi.
- Nhật ký chạy lại bằng `node tools/grove-movement-benchmark.js`. Bằng chứng phiên này nằm ở `work/v035g-nhat-ky.json` và video Canvas `work/v035g-doi-chieu.mp4`.
- Sites relay 4173 hết thời gian chờ. Tab Chrome của trang chính thức hiển thị yêu cầu đăng nhập. Kiểm tra quyền sandbox của Chromium cục bộ cũng bị chặn. Chưa nghiệm thu bàn phím, focus, mốc dừng 50 ms hoặc video ở trình duyệt thật. Bãi thử có bảng gỡ lỗi, đánh dấu nhật ký và tùy chọn ghi WebM để đo trực tiếp.
- Toàn bộ 151 kiểm thử đạt với múi giờ mặc định và Asia/Bangkok. Bản dựng tĩnh khớp thư mục mã nguồn và tài sản. Clip Canvas dài 48 giây, có đối chiếu nhả phím, vòng đá, giao chiến hai quái và một đoạn tuần tra liên tục 34 giây.

## 0.3.5h · Combat Experience & Polish

- Mốc khôi phục `pre-v0.3.5h` trỏ tới `c0d3011`. Người chơi đã nghiệm thu nhấn/nhả, đổi hướng và chuyển động Thanh Lang ở 0.3.5g. Trước thay gameplay đã chạy 13 bài mô phỏng/DOM cho năm mục còn lại, gồm đổi nguồn, vòng đá, Trúc Lâm Yêu, hai đối thủ và chuyển tab. Phép thử 20 giây có một vị trí đứng cho thấy hai đòn cách nhau 36,7 ms.
- Thêm quy tắc giãn đòn 600 ms ở 0.3.5h và cửa sổ phản công định theo quái vừa đánh hụt. Phép thử cũ đo được 601,7 ms sau sửa. Vòng chạy mẫu qua cả tám điểm quanh đá, và khe chân hẹp nhất ở trận hai quái là 0,16 đơn vị. Sát thương và chỉ số cơ bản, điều khiển, vùng va chạm, bản đồ và Debug Movement tiếp tục dùng dữ liệu hiện có. Kết quả kiểm tra cân bằng bản chính khớp từng dòng với 0.3.5d của mốc khôi phục.
- Hai atlas mới có tổng cộng 16 khung. Bốn khung né và bốn khung phản ứng/gục của Thanh Vân dùng một góc ba phần tư lật trái/phải. Tám khung bước của Trúc Lâm Yêu chia đều cho góc trước và sau. Tư thế đầu/cuối, bóng chân, đường kiếm và độ sáng báo đòn được kiểm tra trong cảnh hiện tại.
- Chrome trên desktop dùng máy chủ phát triển cục bộ. Đã thử nhả phím và đảo hướng, hủy đích chuột khi gõ phím, chạy qua đá rồi đổi hướng bằng tay, quan sát hai quái tuần tra, dùng Space để né và chuyển tab khi giữ A. Nhật ký ghi hủy do gián đoạn khung khi A còn giữ. Sau khi quay lại, tọa độ giữ ở (716,83, 562,00) qua hai lần đọc. Mẫu chiến đấu thực chạy trên Chrome kết thúc ba trận với 26 / 26 / 18 HP. Một lượt ghi đo 51–60 FPS, thời gian vẽ Canvas p95 từ 1,1–2,6 ms. Số đo chỉ áp dụng cho desktop này.
- `work/thien-menh-035g-035h-chrome.webm` là clip đối chiếu cùng trận hai quái ghi trực tiếp bằng MediaRecorder trong Chrome. `work/v035h-chrome-input.json` giữ nhật ký gỡ lỗi. Sites relay 4173 vẫn hết thời gian chờ. Chrome đã kiểm thử từ localhost. Cảm giác điều khiển trên điện thoại và nhịp chiến đấu do người chơi tự nghiệm thu vẫn là hai mục cần quan sát.
- 155 kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok. Kiểm thử mới bao gồm giãn đòn, phản công khi bước né, cả ba trận mẫu, vòng đá và chọn đúng khung sprite. Các thử nghiệm DOM tìm thao tác đọc hoặc ghi bản lưu và xác nhận bãi thử không truy cập nó.

## 0.3.6 · Chiến đấu chính thức và tiến trình

- Mốc khôi phục `pre-v0.3.6` trỏ tới `b0bbd4f`. Bản đối chứng 0.3.5h có 155 kiểm thử đạt trước khi chỉnh. Bản yêu cầu nhận được kết thúc giữa mục XII. Phần giao diện dùng HUD, túi đồ và Sổ hành trình hiện có.
- Kết nối điều khiển, 120 Hz, va chạm, vùng nhận và gây sát thương, né, hoạt ảnh và nhịp hai quái với Thanh Trúc Lâm. Bãi thử 0.3.5d–h vẫn mở riêng. Võ học đang gắn, điểm thuộc tính, trang bị, Linh Khí Hộ Thể, Tinh Anh và Vương dùng dữ liệu chính thức.
- Bản lưu v2 có trường tùy chọn cho vết thương, nguyên liệu đã dùng, lượt đang diễn ra và mốc kết quả. Lượt thắng mới ghi đủ chiến lợi phẩm một lần. Thua hoặc rút lui giữ số HP và linh lực đã mất. Chuyển ngày mở lượt nguyên liệu mới. Khoản thưởng, túi đồ, nhiệm vụ và dữ liệu cũ tiếp tục được đọc. Bản sao trước lần ghi lượt 0.3.6 có trong Cài đặt nếu bộ nhớ cho phép.
- 159 bài kiểm thử logic và DOM đạt với hai múi giờ. Kiểm thử mới chạy nhân vật cấp 1 từ mục tiêu đến hoàn tất lượt, sau đó lưu và tải lại. Các trường hợp khác gồm rút lui, thất bại, thiếu linh lực, chống ghi trùng, nguyên liệu đổi ngày, thuốc, nhiệm vụ tự cập nhật và nhịp chạm giữa hai quái. Chạy lại đối chứng bãi thử.
- Chrome desktop cục bộ đã chạy tạo nhân vật, hoàn thành mục tiêu, trang bị Mộc Kiếm, đổi từ chuột sang phím, dùng Kiếm Khí, tắt tự chiến bằng phím và thắng lượt tuần rừng. Linh lực đi từ 8 xuống 6 và thắng đầu ghi đúng 90 EXP, 29 linh thạch cùng hai nguyên liệu. Sau khi tải lại, cấp 2 còn 25/31 HP. Thuốc hồi lên 31/31 và trừ một nguyên liệu mỗi loại. Đã thử rút về lối dạo, thua rồi tải lại còn 0/31 HP, dưỡng thương và thắng lại trong ngày mà không nhận trùng thưởng. Sửa trường hợp khung chậm hủy tự chiến trong tab đang mở và chạy thắng lại trên Chrome.
- Kết quả Chrome tập trung vào desktop cục bộ. Tinh Anh, Vương và phần nhập Luyện Khí có hồi quy mô phỏng. Hiệu năng trên điện thoại và bố cục chạm vẫn cần nghiệm thu trực tiếp. Tư thế mới của người chơi áp dụng cho Thanh Vân mặc Lữ khách. Các ngoại hình và trang phục còn lại dùng atlas hiện có.

## 0.3.7 · Cơ duyên và tương tác thế giới

- Mốc mã `pre-v0.3.7` tại `bfeb872`. Rà soát các hệ thống trước chỉnh sửa và chạy đủ 159 kiểm thử gốc. Bảng trạng thái sau triển khai nằm trong SYSTEMS.md. Báo cáo RELEASE_0.3.7.md liệt kê tám sự kiện, cách chơi và phần cần nghiệm thu.
- Tám sự kiện dùng chung Thiên Địa Ký. Sáu điểm trên lối dạo có tuyến đi được. Đào và An nối lựa chọn ở rừng với gặp gỡ ở làng. Cơ duyên chờ, tái thu hoạch, đã bỏ lỡ và đã khép lại có trạng thái riêng. Hồ sơ lưu lựa chọn và phản hồi NPC theo nguồn.
- Thêm so sánh, yêu cầu cấp, lọc và sắp xếp túi. Thanh Khê tác động thời gian thu kiếm trong lượt chính. Dấu kiếm mở đường học Lạc Diệp Trảm. Tĩnh tâm bên cầu góp sáu tu vi sau mười phút tập trung đã xác nhận. Bản v2 giữ nguyên dữ liệu cũ và tạo thêm bản sao trước lần ghi cơ duyên mới.
- 164/164 kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok. Đối chứng bãi thử khớp từng dòng với 0.3.6. Kiểm tra hồi quy gồm nhiệm vụ ngày, tuần, dài hạn, hồ sơ, tập trung, va chạm, chiến đấu, rút lui, thất bại, hồi phục và khôi phục.
- Chrome desktop cục bộ đã thử mục tiêu, hái lá, nhặt kiếm, đối thoại Đào, tải lại giữa sự kiện, sửa và trang bị. Đã kiểm tra bộ lọc, so sánh và tải lại giữ vũ khí. Với Thanh Khê thắng lượt tuần rừng, về làng dùng lá đến đầy 36/36 HP và mở trang Nhập vai để kiểm tra ba sự kiện đã ghi.
- Trong phiên nối lại, đã dùng Chrome đi từ bản gốc tàn quyển đến lời chỉ của An và hoàn thành Bế quan 10 phút tại ghế đá. Hồ sơ hiển thị +6 tu vi từ Nhịp Tĩnh Vân. Nhánh thắng Thanh Lang mở thực hành rồi cho học và gắn Lạc Diệp Trảm vào ô 2. Trong lượt luyện, chiêu tiêu hai linh lực mượn và một lần trúng làm Thanh Lang từ 25 còn 7 HP. Tải lại giữ nguyên kỹ năng đã gán.
- Trên bản build với hồ sơ cấp 1, đã hoãn hái Lá Ngưng Lộ, tải lại và thấy mốc chờ vẫn được lưu. Đủ năm phút thực, thu được một lá và vạt cây báo nghỉ đến ngày địa phương tiếp theo. Mang lá giúp Thanh Lang rồi về gặp An mở lời thoại riêng và cùng manh mối ghế đá. Console ứng dụng ghi 0 lỗi và cảnh báo trong ba tab kiểm thử.
- Sửa nhãn nút ở thanh lối dạo do giới hạn chiều rộng kế thừa từ thanh điều hướng chung. Chrome xác nhận năm nhãn nằm trọn trong vùng bấm ở 1165 và 388 px CSS, với chiều cao lần lượt 44 và 65 px. Mở Sổ hành trình được ở 388 px. Cảm ứng và hiệu năng trên điện thoại thật còn mở.

## 0.3.8 · Trang bị, pháp bảo và lối chơi

- Mốc `pre-v0.3.8` trỏ tới `e80e11a`. Rà soát năm món và ba ô cũ, chi phí cơ duyên, thưởng ải, nguyên liệu, túi đồ, hồ sơ và đường truyền chỉ số vào hai hệ chiến đấu. Ngọc Trúc tiếp tục dùng ID ô `charm`, hiển thị là Ngọc bội. Ô giày hoạt động và ô pháp bảo mở theo Luyện Khí.
- Đào bán Hắc Thiết Kiếm và chế Thanh Trúc Ngoa. Lâm bán Thanh Y. Người giữ đèn trao Tĩnh Vân Ngọc theo tiến độ Nhịp Tĩnh Vân, 10 phút tập trung đã xác nhận và Luyện Khí. Mỗi giao dịch ghi một lần kèm chi phí, nhật ký và chính sách phục hồi bản v2. Mặc/tháo y phục giới hạn HP hiện tại theo HP tối đa mới. Bốn hình WebP có ghi nguồn trong ASSET_LICENSES.md.
- 169/169 kiểm thử ở môi trường mặc định và Asia/Bangkok. Hai đòn đầu cùng vị trí ở 120 Hz cho Thanh Khê 11 sát thương, thu thế 217 ms, Hắc Thiết 15 sát thương, 352 ms. Mô phỏng xác nhận giày tăng quãng bước, pháp bảo tăng thời lượng Hộ Thể, trang bị giữ linh lực, áo giữ HP tuyệt đối và dữ liệu sai bị từ chối. Kết quả đối chứng bãi thử khớp bản 0.3.7.
- Chrome dùng hồ sơ 0.3.7 tạo cho kiểm thử. Đã kết thúc lượt tập còn lưu, mua kiếm và áo, chế giày, kiểm tra cả hai nguyên liệu về 0. Mặc Thanh Y từ 36/36 lên 36/40 và tháo về 36/36. Cùng trận luyện cấp 3, Thanh Khê đưa Thanh Lang từ 25 còn 11 HP và Hắc Thiết còn 7 HP sau đòn đầu. Đã nhập Luyện Khí, nhận và đeo Tĩnh Vân Ngọc. Tải lại giữ cấp, vũ khí, giày, ngọc và Lạc Diệp Trảm đã gán. Console ứng dụng có 0 lỗi và cảnh báo trong luồng đã thử.
- Túi đồ và tab Trang bị vừa khung 388 px CSS trên Chrome desktop. Bộ lọc Nguyên liệu/Pháp bảo hoạt động. Relay Sites cổng 4173 hết thời gian chờ. Chrome kiểm thử từ máy chủ cục bộ đang có. Điện thoại thật và cảm giác chơi tay còn chờ người dùng nghiệm thu. [Báo cáo 0.3.8](RELEASE_0.3.8.md)

## 0.3.9 · Công pháp, võ học và tu đạo

- Mốc `pre-v0.3.9` trỏ tới `451241d`. Bản gốc có 169 kiểm thử đạt. Bản lưu v2 gắn bậc Luyện Khí đã có trước khi đổi sang đột phá chủ động, giữ dữ liệu nhân sinh, cơ duyên, võ học và trang bị. Cài đặt lấy bản sao trước lần ghi tu đạo đầu tiên nếu đủ dung lượng.
- Dẫn Khí cộng tu vi từ phút xác nhận, Thanh Mộc tăng hồi phục bằng vật phẩm, Thiết Cốt tăng phòng ngự. Công pháp chỉ có một lựa chọn đang vận chuyển. Phiên Bế quan ghi lựa chọn lúc bắt đầu, kể cả khi đổi trong hồ sơ giữa phiên.
- Ba chiêu có dấu luyện khi hiệu quả được ghi nhận trong lượt thắng, tối đa mỗi chiêu một dấu mỗi ngày. Thêm Khai Mạch Trung kỳ, Hậu kỳ và Viên mãn cùng các điều kiện, hiệu ứng và tiến độ trong hồ sơ. Sổ hành trình ghi các mốc tu đạo.
- Chrome desktop cục bộ đã dùng hồ sơ thử 0.3.8 để học cả ba công pháp, bắt đầu Bế quan với Dẫn Khí rồi đổi sang Thiết Cốt. Đồng hồ vẫn hiển thị Dẫn Khí cho phiên đang chạy. Đã ghi Dấu mạch và mở Khai Mạch Trung kỳ từ 251 tu vi. Phần xác nhận sau Bế quan, bấm đột phá lặp, tải lại và ghi dấu luyện được kiểm tra bằng logic và DOM có Canvas mô phỏng. Relay Sites cổng 4173 hết thời gian chờ khi nối phiên.
- 175/175 kiểm thử ở múi giờ mặc định và Asia/Bangkok. Bản dựng tĩnh khớp mã nguồn và tài sản. Bãi thử đối chứng cho kết quả khớp 0.3.8. Hạn chế về atlas vũ khí và thiết bị thật được ghi cùng lộ trình. [Báo cáo 0.3.9](RELEASE_0.3.9.md) · [Trạng thái dự án](PROJECT_STATE.md)

# Phiên 0.4.0 · Mốc A và B

- Điểm khôi phục `pre-v0.4.0` trỏ tới 0.3.9. Toàn bộ 175 bài kiểm thử mốc gốc đạt.
- Thêm sổ đạo tùy chọn vào bản lưu v2, tách khỏi công pháp và võ học. Giữ bản sao gốc trước lần ghi đạo đầu tiên.
- Kiếm đạo nối dấu kiếm trên vách đá, chủ tu trong Vấn Đạo, Kiếm Thế tại đòn chạm thật và lượt thử với chỉ số mượn. Kiểm thử đòn thứ ba, một lần thưởng sát thương trên Lạc Diệp và giữ mốc cũ đạt. Pháp đạo và Thể đạo là bước tiếp theo của phiên.

## Mốc C · Pháp đạo và Thể đạo

- Tiếp nối Dấu mạch Bạch Hoa bằng bài dẫn lôi và cuộc gặp Đào sau khi học Thiết Cốt Công bằng bài giữ thế. Cộng Hưởng Băng Lôi tiêu trạng thái làm chậm để gia hạn choáng theo kháng. Hộ Thể Phản Kích thưởng một lần lên đúng đối thủ.
- Đã kiểm tra bằng logic và DOM/Canvas mô phỏng cả ba nguồn lĩnh ngộ, công pháp độc lập, chọn chủ tu, và bản lưu giữ nguyên sau khi dùng linh lực mượn, thắng lượt thử rồi trở về đúng chỗ.

## Mốc D · Cấu hình và lượt thử độc lập

- Vấn Đạo hiện cơ duyên, công pháp hiện tại, võ học phù hợp và đã gắn, chỉ số trước và sau cùng hiệu ứng đổi theo chủ tu. Nút đổi chỉ có hiệu lực ngoài trận. Lượt thử vào cùng bãi với 38 HP, 13 công kích, 4 phòng ngự, 8 tốc độ và 12 linh lực mượn cho cả ba cấu hình.
- Tách toàn bộ thao tác ghi thưởng, tiêu hao và luyện võ khỏi lượt thử. Khi quay về sẽ mở Vấn Đạo tại vị trí cũ. Thanh đối thủ đánh dấu riêng kẻ có thể bị Hộ Thể Phản Kích.

## Mốc E · Đối chiếu và phát hành

- Cả 183 bài kiểm thử đạt với múi giờ mặc định và Asia/Bangkok. Bộ mới kiểm tra điều kiện học từ cơ duyên, đổi chủ tu sau tải lại, điểm chạm thật, kết thúc lượt thử và đối chiếu nguyên văn bản lưu trước và sau.
- Mô phỏng 18 lượt với cùng ngân sách, ba chiến thuật và đối chứng tắt chủ tu. Các lượt dùng Tuần rừng, Tinh Anh và Vương. Bản đối chứng chuyển động `node tools/grove-benchmark.js` cho kết quả trùng bản 0.3.9. [Số đo và hướng dẫn chạy lại](CULTIVATION_PATHS.md)
- `npm run build` thành công. Sites Preview hết thời gian chờ mở cổng chuyển tiếp 4173. Chưa xác minh bố cục, hoạt ảnh hoặc điều khiển tay trên Chrome hay điện thoại thật.

# Phiên 0.4.0a · Mốc A

- Mốc `pre-v0.4.0a` trỏ tới 0.4.0. Đối chiếu Git cho thấy nền bãi trúc và bốn bộ sprite WebP có mặt trong bản 0.3.9 và 0.4.0. Bộ nạp dùng ảnh ngay sau khi đặt đường dẫn, Canvas bỏ qua từng lớp chưa tải và phiên chiến đấu vẫn chạy. Ảnh tải lỗi bị giữ trong cache của trang. Ô số 7 trỏ tới ký hiệu `martial-frost` chưa tồn tại.
- Cảnh chính giờ chờ giải mã nền, cảnh vật và atlas của trận, rồi vẽ được khung đầu mới nhận lệnh. Hiện tiến độ tải, lựa chọn thử lại khi lỗi và đường thoát. Đã vẽ biểu tượng Hàn Băng. Kiểm thử mô phỏng tài sản đến lệch thời điểm và lỗi ảnh xác nhận hồi phục, thứ tự vẽ và chỉ trừ linh lực sau khi sẵn sàng.

## Mốc B · Chung cấu hình cảnh

- HUD và bộ điều khiển dùng cùng thông số cấu hình trận. Thử đạo chọn lại Tuần rừng, Tinh Anh hoặc Vương ở Vấn Đạo và nhận chung cảnh đồ họa, bộ nạp, renderer, camera, AI, điều khiển và va chạm của trận chính.
- Kiểm thử DOM và lệnh vẽ Canvas xác nhận nền và cả bốn quái đi qua đường vẽ chung. Kết thúc lượt chính về làng. Rời ba lượt thử giữ đối thủ đã chọn và bản lưu nguyên văn.

## Mốc C · Tín hiệu chiến đấu

- Kiếm đạo có ba dấu liên kích, bộ đếm Kiếm Thế và viền kỹ năng có thể tiêu thế. Pháp đạo đổi nhãn sang Choáng Băng Lôi ngay trên mục tiêu khi cộng hưởng thành công. Thể đạo hiện sát thương đã chặn, đánh dấu kẻ tấn công trên đất và HUD, rồi báo khi trả đòn trúng.
- Kiểm thử cơ chế đường tu và biểu tượng đạt. Phần hiệu ứng chỉ phản ánh các lần chạm đã được engine xác nhận. Ngưỡng sát thương, chi phí, thời điểm chạm và va chạm giữ các thông số 0.4.0.

## Mốc D · Kiểm thử bản dựng và phát hành

- `npm run build` thành công. Bộ 187 kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok. Bao gồm mô phỏng tải lần đầu, thử lại ảnh lỗi, cảnh chung cho cả bốn quái trong trận chính và Thử đạo, phản hồi Băng Lôi và tải lại rồi đưa Pháp đạo đã chọn vào trận thật.
- Canvas ngoại tuyến đọc từ `dist/`, giải mã 88 WebP cho ba ngoại hình, hai bộ đồ và ba lượt. Kiểm tra 28 ô atlas không rỗng, từ đứng, bước, lấy đà, chạm đòn, trúng đòn và thu thế đến gục của bốn đối thủ. Ảnh kiểm tra `work/v040a-atlas-qa.jpg`. Đây là hình dựng ở các tư thế kiểm thử, chưa đo FPS thiết bị thật.
- Cả 36 lượt mô phỏng cân bằng đạt chiến thắng, gồm cặp đối chứng và cấu hình bật đạo ở 12 và 0 linh lực. Số đo 12 linh lực và đối chứng chuyển động khớp 0.4.0. [Bảng cân bằng và kịch bản nghiệm thu](CULTIVATION_PATHS.md#nghiệm-thu-040a)
- Relay Sites Preview hết thời gian chờ ở 4173. Chrome vào được địa chỉ Thiên Mệnh và dừng ở màn hình đăng nhập của site riêng tư. Chưa chạy gameplay, xác minh nguyên nhân tải tài nguyên trên phiên trình duyệt người chơi hoặc quay video gameplay trên bản triển khai.

# Phiên 0.4.1 · Mốc A–C

- Mốc `pre-v0.4.1` trỏ tới bản 0.4.0a với 187 kiểm thử gốc đạt. Kiếm đạo có thanh võ học và tự chiến riêng. Trận, lệnh gán và giao dịch chỉ chấp nhận bộ chiêu và kiếm tương thích. Cấu hình chung, võ học đã học và dấu luyện được giữ khi đổi đạo.
- Kiếm kích trúng và phản công thật mở Kiếm Thế. Kinh Hồng tiêu thế khi bắt đầu và chỉ gây sát thương ở mốc chạm. Kiểm thử riêng đã xác nhận hướng, tác dụng, thời điểm và nạp lại cấu hình. Mô phỏng tuần rừng ghi một cú né và một Kinh Hồng trúng, hoàn thành trong 6,52 giây với chỉ số mượn.
- Thử đạo có bảy mục thực hành dựa trên sự kiện chiến đấu. Bài học ở vách đá cho thử trước khi lĩnh ngộ. Người đã lĩnh ngộ vào Thử đạo từ Vấn Đạo.

## Mốc D–E · Ngoại hình, truyền thừa và nghiệm thu

- Hoàn thiện Thanh Phong Kiếm Bào của Thanh Vân, nối chân dung, cảnh làng, thiền, trận và hai góc di chuyển. Bản dựng đã giải mã và kiểm tra 31 ô WebP của ngoại trang. Khung chạm Kinh Hồng được kiểm tra trong Canvas Thanh Trúc Lâm. Hình dựng ngoại tuyến nằm ở `work/v041-kiem-bao.jpg` và `work/v041-kinh-hong.jpg`.
- Thanh Phong Kiếm Truyền mở công pháp mới sau lĩnh ngộ. Kiếm Quyết kéo dài hạn Kiếm Thế và tiến triển bằng Bế quan đã xác nhận. Đã kiểm tra mở khóa, thay ngoại hình, đổi đạo, giữ dữ liệu, điều kiện trận và trả về đúng vách đá sau lượt mượn.
- `npm run build` thành công. Cả 189 kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok. Hai hồ sơ mô phỏng Phàm Nhân và Luyện Khí vượt qua ba lượt thử ở mức linh lực thường và 0. Đối chứng chuyển động khớp 0.4.0a. [Hướng dẫn và số đo 0.4.1](RELEASE_0.4.1.md)
- Relay Sites Preview vẫn hết thời gian chờ ở cổng 4173. Cảm giác điều khiển, hiệu năng thiết bị thật và bản quay gameplay còn chờ nghiệm thu trên trình duyệt.

## Xưởng hoạt ảnh độc lập

- Dựng thư viện nguồn, bản Blender chỉnh sửa được và bản xuất cho game. Hai phương án thử dùng cùng rig 43 khớp, kiếm ở khớp `Palm2.R` và năm clip. Đã tái tạo GLB và atlas WebP 85 khung từ CLI Blender.
- Chromium WebGL 2 qua SwiftShader đã tải trang cục bộ, chạy cả hai bản dựng, kiểm tra pha chuyển, điểm nắm kiếm, điều khiển và bố cục 390 px. Cần thêm kiểm tra GPU và điện thoại thật trước khi tích hợp. [Báo cáo và bằng chứng](toolchain/REPORT.md)

## 0.4.1-G1 · Thanh Vân, mốc A

- Đã đối chiếu nguồn Sketchfab, Fab và MPFB. Dựng mẫu Blender từ lưới người và rig MakeHuman CC0 với gương mặt tùy chỉnh, tóc, kiếm bào và trường kiếm riêng. Lưu tệp nguồn tự chứa texture, mã dựng lại, ảnh cận mặt, ba góc toàn thân và hai góc sprite tĩnh.
- Đã mở lại tệp không cần MPFB và thử đổi bốn góc cổ tay. Kiếm giữ nguyên điểm gắn `hand_r`. Bộ 189 kiểm thử hồi quy của bản game đạt. Mốc A còn thiếu độ giống Thanh Vân, dáng vai và độ rủ vải so với mẫu 0.4.1. Chưa sản xuất clip hoặc tích hợp. [Ảnh và điểm tiếp tục](toolchain/THANH_VAN_G1.md)

## 0.4.1-G1a · Tạo hình và nguồn tài sản

- Refitting từ G1 cho ra mẫu Blender riêng với gương mặt chỉnh bằng shape key, búi tóc, tà áo lệch vai và bốn bản đồ vải 1K CC0 của Poly Haven. Đã đối chiếu tĩnh bằng Canvas Thanh Trúc Lâm ở camera chuẩn và ×1,5. Bộ 189 kiểm thử hồi quy của 0.4.1 đạt.
- Giữ mốc A vì mặt, tóc và đường áo vẫn thiếu chất lượng để sản xuất. Đã lưu URL, hình xem trước, giá và điều kiện tải của các nguồn xem xét. Mẫu GLB công khai của TRELLIS.2 đã nhập Blender và xác nhận cần retopology, tách lớp, rig và skin để áp dụng kiểu quy trình đó cho Thanh Vân. [Tài sản, ảnh và điều kiện tiếp tục](toolchain/THANH_VAN_G1A.md)

## 0.4.1-G1b · Tiếp nhận mẫu thư sinh

- Đã tải `tj.glb` gốc sau xác nhận của người dùng. Blender và Babylon.js cùng đọc 225.000 tam giác, một đối tượng lưới, 0 rig và 0 hoạt ảnh. Tóc, mũ, thân và y phục không có đối tượng tách riêng. [Trang tài sản CC BY](https://www.fab.com/listings/2549154a-a3dc-444a-89e7-125157b58980)
- Đã thử cắt vùng mặt và tà lót sang tệp G1b riêng, giữ UV và gắn vào rig 53 khớp. Trọng số và điểm gắn kiếm đã qua kiểm tra theo khớp. Đã đối chiếu bốn mẫu ở 85 và 128 px. Mốc tạo hình còn vướng đường nối gáy/cổ, vai và phom tay áo. Chưa phát triển bộ động tác. [Báo cáo, ảnh và tệp Blender](toolchain/THANH_VAN_G1B.md)

## 0.4.1-G1c · Bãi thử hoạt ảnh có điều khiển

- Rà lại Hanfu Hero và bộ áo MetaHuman từ G1b. Dùng mẫu Oedo TIME! hoàn chỉnh và ba clip Quaternius CC0 để xác nhận quy trình miễn phí. Đã xem bốn động tác trong Blender, thay bản lộn thử bằng lướt né để giảm sai khác độ cao khi retarget.
- Bãi thử dùng cùng một nhân vật, bốn clip, va chạm và cùng renderer cảnh Thanh Trúc Lâm. Có Canvas 2.5D, Babylon.js và ba mức camera. Tài sản mô hình lưu riêng. Trình duyệt so sánh ở địa chỉ loopback. [Báo cáo G1c](toolchain/THANH_VAN_G1C.md)
- Đã kiểm chứng Chromium ở 92, 132 và 168 px, điều khiển, bốn động tác, nút cảm ứng và so sánh cùng khung giữa Canvas/Babylon. Hồi quy đạt 189/189 và Xưởng cũ đạt kiểm thử riêng. Mẫu chibi được lưu làm đối chứng kỹ thuật. Đã ghi ba lựa chọn bán hiện thực, ưu tiên DiziA và chờ người dùng chọn nguồn. [Danh sách và bằng chứng](toolchain/THANH_VAN_G1C.md#danh-sách-chọn-mô-hình-thanh-vân)

## 0.4.1-GR · Mỹ thuật dẫn dắt công nghệ

- **A.** Chốt Thanh Vân, Thanh Phong Kiếm Bào, Thanh Lang, cảnh Thanh Trúc Lâm và HUD 0.4.1 làm chuẩn. Kế thừa cách so sánh camera, điểm gắn kiếm và phép thử của Xưởng G1c. Tạo ba bảng tư thế từ hình tham chiếu dự án và lưu bản nguồn.
- **B.** Dựng dáng thủ, chu kỳ chạy trước/sau, ba thức Kiếm kích và né từ atlas bổ sung. Vệt kiếm theo nắm tay và đầu lưỡi, điểm chạm lấy từ engine. Thêm ánh sáng nền, bóng tiếp xúc, Kiếm Khí, tàn ảnh và phản hồi âm thanh riêng cho GR.
- **C.** Nối nguyên mẫu vào Thử Kiếm đạo với Thanh Vân và một Thanh Lang. Có chuyển 0.4.1/GR trong trận, camera dùng chung và Đấu lại. Lượt thử chỉ dùng bộ nhớ tạm. [Bản thử và cách mở](GRAPHICS_RENAISSANCE.md)
- **D.** Chromium đã thắng Thanh Lang, đổi 0.4.1/GR trong trận, đấu lại và giữ nguyên bản lưu. Cùng camera thủ kiếm 132,47 px, góc rộng 93,76 px. Hồi quy 189/189. Đầu ra đối chứng chuyển động trùng 0.4.1. [Ảnh và video 35 giây](GRAPHICS_RENAISSANCE.md#c-và-d--bài-thử-chơi-được-và-đối-chiếu)

## Development Infrastructure 1.0

- Chuẩn hóa ba Skill dự án, luồng Pull Request vào `develop` và GitHub Actions cho cài đặt, kiểm thử và bản dựng. Kiểm tra đường dẫn tài sản chạy riêng khi cần. [Quy trình phát triển](DEVELOPMENT_WORKFLOW.md)
- Bản clone sạch trên Debian với Node.js 24 đạt 189/189 kiểm thử và dựng lại game từ nguồn. Đã kiểm tra 148 đường dẫn ở nguồn và bản dựng, gồm thử loại một atlas GR khỏi nguồn và một biểu tượng khỏi `dist/` để xác nhận phát hiện lỗi.
- Chromium 156 đã thao tác trên bản dựng cục bộ với hồ sơ tạm. Luồng tạo hồ sơ, ghi mục tiêu, đi trong làng, né trong Thử Kiếm đạo, quay về và nạp lại đạt. Chưa kiểm tra thiết bị thật trong phiên hạ tầng.

## 0.4.1-GR2 · Chuyển động và nhịp Kiếm đạo

- GR2 mở ở `?gr=2`. Hoàn thiện chu kỳ bước, ba thức Kiếm Kích, Thanh Vân Bộ và phản hồi chạm ở Thanh Trúc Lâm. Bản GR ở `?gr=1` dùng làm đối chứng.
- Chromium 156 quay hai lượt thử liên tục ở cùng camera và một Thanh Lang. Đã xác minh chạy, đảo hướng, chặn và vòng đá, nối ba thức, né, phản công lên 2/3 Kiếm Thế, thắng và giữ nguyên bản lưu. Thi triển Kinh Hồng đã qua mô phỏng với fixture nhiều HP hơn. Nghiệm thu thiết bị thật còn bỏ ngỏ. [Cách chơi thử, số liệu và video](GRAPHICS_RENAISSANCE_2.md)
- Hồi quy Node đạt 194/194. Kết quả benchmark đối chứng trùng từng byte với mốc trước GR2.

## 0.4.1-GR2 · Benchmark Hoành Trảm

- Lát cắt `?gr=3` giới hạn Hoành Trảm và Thanh Vân Bộ. Atlas nội suy toàn thân theo mốc, lưỡi kiếm theo nắm tay và đoạn va chạm, kiểm tra trên một Thanh Lang. [Cách mở và video](GR2_QUALITY_BENCHMARK.md)
- Chromium đối chiếu 0.4.1, GR và GR2. Mỗi lượt gây 11 sát thương, né và giữ nguyên bản lưu. Hồi quy đạt 195/195, benchmark đối chứng trùng đầu ra cũ. Còn chờ nghiệm thu điều khiển trên thiết bị thật.

## 0.4.1-GR2.1a · Phục hồi điều khiển sau Hoành Trảm

- Chỉ áp dụng khi đòn thuộc GR2 (`swordMotion`). Khi người chơi giữ hướng sau khoảng ngưng lúc chạm (cùng mốc cho phép Thanh Vân Bộ hủy đòn), phần thu kiếm còn lại được nén vào 0,06 s. Đòn vẫn kết thúc qua `resolveAttack`. Thời điểm và lượng sát thương, `cooldown.strike` và lệnh đệm giữ nguyên. Khi có lệnh đệm hoặc không giữ hướng, đòn diễn đủ. Hoạt ảnh, lưỡi kiếm, sprite, né và va chạm không đổi.
- Logic, mô phỏng 120 Hz với nhát chém sang phải rồi giữ trái ngay, có và không có Thanh Lang, ở `?gr=2` và `?gr=3`: dịch 4 px theo hướng mới giảm từ 0,442 s xuống 0,350 s, lật hướng từ 0,408 s xuống 0,317 s, đòn kết thúc từ 0,492 s xuống 0,375 s. Sát thương ở 0,226 s, đúng 1 lần trúng, hồi chiêu 0,486 s và nhát chém kế tiếp sớm nhất ở 0,492 s đều giữ nguyên.
- Hồi quy Node: 164/166 tệp đạt. Hai tệp cần `linkedom` (`grove-sandbox-ui`, `village-interaction`) lỗi giống hệt ở mốc `6924ced` vì môi trường chưa cài phụ thuộc. `grove-benchmark`, `grove-duel-benchmark` và `grove-movement-benchmark` trùng từng byte với mốc trước.
- Chromium 1280 × 720 ở `?gr=3`, chém rồi giữ hướng: cả hai bản bàn giao cùng cặp tư thế từ ô thu kiếm cuối sang chu kỳ chạy. Bản mới bàn giao sớm hơn khoảng 100 ms, phát nhanh phần thu kiếm và bỏ qua một ô. Bước chuyển từ tư thế thu kiếm sang chạy là giới hạn có sẵn của GR2, không tăng thêm. Cảm giác tay trên thiết bị thật chờ người chơi nghiệm thu.

## GR3a · Kiếm quang Hoành Trảm (nguyên mẫu A/B)

- Thêm `ui/grove/gr3-sword-light.js`. Cả hai kiểu dùng chung phần hình học: lấy mẫu lại quỹ đạo lưỡi kiếm từ hàm tư thế GR2 (`benchmarkStrike`, nay cho phép tính ở thời điểm quá khứ), vẽ vệt liềm theo đường đi của mũi kiếm, chia ba tầng sau thân, trước thân và trên lưỡi thép. Ánh sáng chỉ phát từ ngay trước mốc xuất đòn tới giữa khoảng ngưng lúc chạm, đạt đỉnh trong khoảng ngưng rồi tan tại chỗ. Công tắc Gốc/A/B nằm trong thanh đối chiếu của `?gr=3` (`?vfx=`).
- Logic chiến đấu chỉ thêm cờ hiển thị `action.connected` (có trúng hay không). Sát thương, hồi chiêu, di chuyển, né và va chạm không đổi. Ba benchmark đối chứng trùng từng byte với `0c327d0`.
- Kiểm thử Node 167/169 tệp đạt. Hai tệp cần `linkedom` (`grove-sandbox-ui`, `village-interaction`) không chạy được trong môi trường này, giống các mốc trước. Ba kiểm thử mới xác nhận: không sáng ở pha kéo kiếm về; đầu vệt trùng lưỡi kiếm đang vẽ trước, trong và sau lúc chạm; chớp sáng dùng đúng lưỡi kiếm đã trúng; vệt còn lại tại chỗ sau khi GR2.1a rút ngắn đòn rồi biến mất; cả hai kiểu vẽ đủ mọi pha, còn bản Gốc không vẽ thêm gì.
- Chromium 1280 × 720 (DPR 2), `?gr=3`: thử từng kiểu khi chém vào chỗ trống và khi chém trúng Thanh Lang (11 sát thương, không lỗi trang). Qua bốn vòng chỉnh, vệt chuyển từ dải dày (đọc thành lá cờ vì lưỡi kiếm chủ yếu trượt ngang) sang vệt liềm mảnh, đọng tại chỗ sau khi chạm. Chưa đo chi phí vẽ trên thiết bị thật. Cảm nhận thẩm mỹ chờ người chơi nghiệm thu.

## GR3b · Kiếm thế mới (nguyên mẫu)

- Nguyên nhân: 17 khung atlas Hoành Trảm giữ gần nguyên một dáng đứng, chỉ có nắm tay dịch chuyển. Vì vậy thân không có tích lực, không lao tới, còn lưỡi kiếm chỉ trượt ngang và kéo theo kiếm quang.
- Thêm `ui/grove/gr3b-kiem-the.js`: biên đạo góc kiếm theo màn hình, uốn thân ở thắt lưng không đường nối, hạ trọng tâm, lao tới, trường kiếm mới có tua kiếm, bóng đổ theo hình. Không tạo tranh mới. `game/` không đổi so với GR3a, nên sát thương, hồi chiêu, di chuyển và va chạm giữ nguyên.
- Kiểm thử Node 168/170 tệp đạt. Hai tệp cần `linkedom` không chạy được trong môi trường này. Kiểm thử mới xác nhận: cung quét giữa lúc tích lực và lúc chạm lớn hơn 2 rad; đầu kiếm quang trùng trường kiếm đang vẽ; lúc chạm dừng ở đúng lưỡi kiếm đã trúng.
- Chromium 1280 × 720 (DPR 2), `?gr=3`, kiếm quang A: so sánh GR3a/GR3b khi chém vào chỗ trống và khi chém trúng Thanh Lang (11 sát thương ở cả hai, không lỗi trang). Chỉ chạy một vòng, không tinh chỉnh thêm. Chưa đo chi phí vẽ của bóng đổ có `filter` trên máy yếu.

## GR3c · Kiếm thức Trực Thích và Tà Trảm (nguyên mẫu)

- Phản biện: không thể biến dạng tranh Hoành Trảm thành một ngôn ngữ hình thể khác, vì dáng đứng của nó gần như cố định. Thay vào đó, dùng các tư thế khóa đã có sẵn trong `teal-combat` (đâm, giơ cao qua đầu, kết thúc thấp chéo) với `ui/grove/gr3c-kiem-thuc.js`: căn gót chân sau, vẽ đè trường kiếm GR3b theo đường lưỡi của tranh, nối các tư thế bằng xoay kiếm và hòa hình.
- Bãi thử `?gr=3` có thêm nhóm Kiếm thức. `game/` không đổi so với GR3b; cả ba kiếm thức dùng chung thời điểm, sát thương và vùng trúng của Hoành Trảm.
- Kiểm thử Node 169/171 tệp đạt, hai tệp cần `linkedom` không chạy được. Kiểm thử mới xác nhận mỗi kiếm thức dùng ít nhất ba tư thế khóa khác nhau có tranh `teal-combat`; kiếm quang trùng trường kiếm; Trực Thích vươn xa hơn thế thủ trên 15 px; Tà Trảm kết thúc thấp hơn thế thủ trên 20 px.
- Chromium 1280 × 720 (DPR 2): ghi lại ba kiếm thức khi chém vào chỗ trống, không lỗi trang. Chỉ làm một vòng, có một lần đổi tư thế khóa. Giới hạn còn lại: lưỡi kiếm cũ vẽ liền trong tranh đôi khi lộ cạnh trường kiếm GR3b (rõ nhất ở Tà Trảm). Chuyển giữa hai tư thế khóa là hòa hình, chưa có khung trung gian. Mặt sau (quay lưng) dùng chung tranh mặt bên.

## GR3d · Sức sống khi đứng yên (nguyên mẫu)

- Thêm `ui/grove/gr3d-idle.js`. Không biến dạng cả hình mà xử lý theo vùng: lưới biến dạng cho tóc, khăn và vạt áo theo trường gió; nhịp thở chỉ ở ngực và vai; một lớp chiếu sáng riêng gồm ánh sáng trên, tối dần ở chân, bóng phía khuất sáng và viền sáng; bóng tiếp xúc cho từng bàn chân. Chỉ áp dụng cho tranh thế thủ mặt bên `gr2-strike:0` khi đứng yên. `game/` không đổi.
- Kiểm thử Node 169/171 tệp đạt, hai tệp cần `linkedom` không chạy được. Chromium 1280 × 720 (DPR 2): ghi lại 40 khung trong 3 giây cho GR3c và GR3d tại cùng vị trí, không lỗi trang. Thanh đối chiếu bị tràn ở 1280 px nên đã cho xuống dòng.
- Giới hạn: vùng tóc và khăn được khoanh bằng công thức trên một bức tranh phẳng. Vì vậy phần thân nằm dưới mép tóc hoặc khăn cũng xê dịch nhẹ theo, và biên độ phải giữ thấp. Mặt sau và các kiếm thức chưa có hiệu ứng sống. Chưa đo chi phí vẽ trên máy yếu (khoảng 600 lần vẽ ô nhỏ cộng 1 bộ lọc mỗi khung).

## GR3e · Nền tảng kết xuất nhân vật (nguyên mẫu)

- Phản biện: các bước GR3a–GR3d xử lý từng khung tranh một. Nguyên nhân gốc của cảm giác tranh dán gồm: 7 atlas khác đợt vẽ (độ sáng, độ bão hòa, vị trí bàn chân khác nhau); không có siêu dữ liệu nhân vật; và tranh vẽ ngang tầm mắt trong khi sân đấu nhìn chéo khoảng 45°.
- Thêm công cụ `tools/gr3e-manifest.py` và tệp sinh ra `ui/grove/gr3e-manifest.js`. Bộ kết xuất `ui/grove/gr3e-character.js` áp dụng cho mọi khung của Thanh Vân ở `?gr=3`: cân màu, chiếu sáng trên lớp riêng, bóng tiếp xúc theo bàn chân đo được. Tư thế khóa của GR3c được cắt thẳng thay vì hòa hình. Có công tắc **Nhân vật GR3d / GR3e** (`?character=`). `game/` không đổi.
- Kiểm thử Node 170/172 tệp đạt, hai tệp cần `linkedom` không chạy được. Kiểm thử manifest xác nhận mọi khung mà các kiếm thức vẽ đều có bàn chân chạm đất và hệ số cân màu trong giới hạn. Chromium 1280 × 720: tự đánh giá thế đứng, Trực Thích và Tà Trảm ở GR3d và GR3e, không lỗi trang. Ở camera chuẩn, nhân vật cao khoảng 100 px nên khác biệt về màu và ánh sáng nhỏ; khác biệt rõ nhất là hết lộ hai cặp chân khi đổi tư thế.
- Giới hạn: góc nhìn và sự nhất quán của tài sản chỉ giải quyết được bằng tranh mới. Đặc tả nằm trong `GR2_QUALITY_BENCHMARK.md`, mục GR3e. Ghi nhận thêm: bản ghi khung bằng `createImageBitmap` không thu được khung nào ở chế độ GR3e. Chưa rõ nguyên nhân; trò chơi vẫn chạy khoảng 55 khung/giây.

## MD1 · Ma đạo: Bạch Cốt Khai Sinh

- Mở `/?md=1`. `ui/boot.js` nạp bài thử thay cho ứng dụng chính, nên không đọc hay ghi bản lưu. Lướt bằng WASD, phím mũi tên hoặc chạm mặt đất. Phím 1 dùng Khởi Cốt (tối đa 3 cốt binh, hồi 3,2 giây), phím 2 dùng Tán Cốt, phím T chạy chậm ×0,25, phím P tạm dừng.
- Hướng đi: tạo hình lấy tranh khái niệm trong `design/concepts/ma-dao/` làm chuẩn. Nền U Cốt Lâm và Bạch Cốt Đạo Nhân dẫn xuất từ tranh (`tools/md1-assets.py`). Lửa hồn, đèn, sương, hạt hồn, tia nắng và nước được làm động trên tranh. Đạo Nhân lướt trên âm khí. Áo và tóc biến dạng theo hàng trên một lớp riêng, rồi được chiếu nắng, hồn hỏa và bóng đất trên chính lớp đó.
- Bạch Cốt Binh là 18 mảnh xương 3D chiếu xuống góc nhìn của tranh (`game/ma-dao/bone-rig.js`). Chân dùng IK và bước chân có trọng lượng. Lắp ghép và Ragdoll Verlet thay đổi cùng các điểm đó. Bộ vẽ (`ui/ma-dao/bone-paint.js`) tô khối từng xương: lồi cầu, sọ xoay theo hướng mặt, lồng ngực 3D có hồn hỏa bên trong, giáp vai vuốt xương và vải Verlet. Mọi phần được sắp theo chiều sâu, kết xuất lên lớp riêng rồi chiếu sáng trên lớp đó (nắng, hồn hỏa, bóng chân, hạt sơn).
- Chu trình: âm khí từ Đạo Nhân chảy tới dấu triệu hồi, đất nứt, xương trồi lên xoáy, sọ khớp sau cùng rồi bừng mắt. Cốt binh đi bước, vung kiếm xương có vệt sáng, gây mảnh xương bắn ra và ngưng đòn khi trúng. Khi hết âm khí, vỡ hoặc bị thu hồi, hồn hỏa tắt, khớp rời dần, xương đổ, hóa tro, còn hồn hỏa bay lên.
- Kiểm thử Node: 211/211 (8 bài mới trong `tests/md1-cot-dao.test.js`: IK, lắp ghép, ragdoll, bước chân, chu trình và tách khỏi bản lưu). `npm run check:build` đạt 168 đường dẫn. `dist/` không commit. `npm run test:smoke` không chạy vì `toolchain/` chưa cài Playwright.
- Chromium (Playwright) 1280 × 720 và iPhone 13: điều khiển bằng phím và chạm, triệu hồi đủ 3, hạ Thanh Lang, Tán Cốt, không lỗi trang, `localStorage` vẫn trống. Trang chính `/` vẫn nạp ứng dụng. Chromium headless kết xuất bằng CPU: cảnh trống 3,3 ms/khung, ba cốt binh khoảng 20 ms/khung (khoảng 23 khung/giây). Chưa đo trên GPU và điện thoại thật.
- Giới hạn: Đạo Nhân chỉ có một tư thế tranh (mặt trước, lật trái/phải). Thi pháp và lướt là biến dạng cộng ánh sáng, chưa có tư thế mới. Cốt binh là hình vẽ thủ tục nên nét gọn hơn chất sơn của tranh. Thanh Lang dùng atlas cũ.
- Mốc proof of concept đã đạt. Bước tiếp theo là tài sản vẽ tay theo [Đặc tả tài sản Ma đạo](design/concepts/ma-dao/DAC_TA_TAI_SAN.md). Rig, lắp ghép và Ragdoll giữ nguyên.

## MD1a · Bạch Cốt Đạo Nhân P1

- P1 do ChatGPT tạo: khung 1254 × 1254 RGBA, alpha sạch (ngoài vùng trong suốt, phần mờ dưới 10 đã dọn). Tạo hình, y phục và chất sơn khớp tranh khái niệm. Phối cảnh trước 3/4 nhìn hơi từ trên, chân sau cao hơn chân trước 167 px nên đọc được chiều sâu. Lệch so với đặc tả: khung không phải 1024, đường chân không đặt ở y = 920, giày trước cách đáy 6 px, và có lửa hồn vẽ sẵn.
- `tools/md1-assets.py` (`p1_hero`) gỡ lửa hồn theo sắc và độ bão hòa ngọc, giữ tua ngọc thật, thu ảnh về 702 px. Xuất `assets/ma-dao/dao-nhan/P1.webp` và bản giữ lửa gốc `P1-lua-goc.webp` để đối chiếu. Ảnh gốc lưu ở `design/concepts/ma-dao/chatgpt/2026-12-01/P1.png`.
- `?md=1` dùng P1 mặc định: cao khoảng 165 px nền, neo giữa hai đế giày, có bóng tiếp xúc dưới từng chân. Hồn hỏa động đặt ở lòng bàn tay trái. Kiếm thủ tục chỉ còn dùng cho tạo hình cũ, nhiễu alpha của tạo hình cũ không còn áp lên P1. Phím H, nút **Tạo hình** hoặc `?hero=p1|p1-lua|cu` chuyển giữa P1, P1 giữ lửa và tạo hình cũ. Khởi Cốt, rig và Ragdoll không đổi.
- Kiểm thử Node 212/212 (thêm kiểm tra tệp và neo của từng tạo hình). Chromium 1280 × 720 DPR 2: so ba tạo hình cùng vị trí, lướt sang phải (lật hướng), triệu hồi, không lỗi trang. Bản giữ lửa cho thấy lửa vẽ sẵn chồng lên hồn hỏa động và đứng yên, nên mặc định là bản đã gỡ.
- Giới hạn: vẫn chỉ có một tư thế. Khi lật sang phải, kiếm đổi sang tay kia. Lửa vẽ sẵn đè trên lưỡi kiếm sau khi gỡ để lại lớp sương xám nhạt. Đạo Nhân giờ có chất sơn rõ hơn hẳn Cốt binh, nên bộ mảnh xương (mục II của đặc tả) trở thành giới hạn mỹ thuật chính.

## MD1b · Hoạt ảnh thi pháp Khởi Cốt

- Tiếp nhận: `chatgpt/2026-12-01b/P5-P7-to.png` (tờ ba tư thế, nền trắng 252 ± 2) và `P5-don.png` (P5 đơn lẻ, alpha sạch). Bản `Cot_dao_M2.1` có alpha nhòe thành khối và quầng trắng nên không dùng, không lưu. Chọn ba tư thế trên cùng tờ để chuỗi nhất quán. `tools/md1-assets.py` (`cast_poses`) tách nền trắng (loang từ biên cộng vùng nền kín, khử ám trắng ở mép), kéo tông về P1 55%, đưa về cùng tỉ lệ ảnh với P1. Điểm neo giữa hai đế giày và vị trí bàn tay thi pháp được đo trên lưới.
- `?md=1` có chuỗi P1 → P5 tụ khí (0–0,55 s, hồn hỏa lớn dần giữa hai tay, hạt khí bị hút vào) → P6 dẫn cốt (dấu triệu hồi tụ âm khí, lòng bàn tay bùng lửa, thân lướt cao hơn, áo bay mạnh hơn) → P7 phát (1,15 s, đúng lúc xương trồi: tia dẫn cốt từ lòng bàn tay xuống dấu, thân nén nhẹ, rung máy) → P1 (tới 2,15 s). Chuyển tư thế bằng mặt nạ hòa tan dâng từ chân lên, có viền ngọc. Mỗi điểm ảnh chỉ thuộc một tư thế nên không có bóng chồng. Hướng thi pháp quay về điểm triệu hồi và giữ nguyên tới khi người chơi lướt. Lướt sau lúc triệu hồi sẽ thu thế về P1 trong 0,24 s. Logic sim, rig, Ragdoll và thời điểm triệu hồi không đổi.
- Phím C, nút **Thi pháp** hoặc `?cast=cu` chuyển sang thi pháp cũ (P1 nâng lên cộng ánh sáng). Tạo hình cũ (H) không có chuỗi tư thế.
- Kiểm thử Node 213/213 (thêm kiểm tra dòng thời gian liền mạch và P7 trùng mốc xương trồi). Chromium 1280 × 720 DPR 2 ở ×0,12: chụp chín mốc của chuỗi, triệu hồi về bên trái (lật đúng), ngắt bằng lướt, chế độ cũ, đổi tạo hình giữa chừng. Không lỗi trang, bản lưu trống.
- Giới hạn: tông áo P5–P7 vẫn hơi be và hoa văn dày hơn P1, kiếm có răng cưa khác P1, nên khi chuyển P1 ↔ P5 và P7 ↔ P1 vẫn thấy đổi áo. P6 lướt cao nên chân hở khỏi đất (đã chấp nhận là đặc trưng). Chưa có mặt sau.

## MD1d · Bạch Cốt Tướng F2

- Nhánh `exp/md1d-cot-tuong-f2` (từ MD1b). Phím 3 hoặc nút **Cốt Tướng** triệu hồi F2 (tối đa 1, hồi 6 giây), dùng chung chuỗi thi pháp P5–P7. F1 giữ nguyên ở phím 1 để đối chứng, hai loại triệu hồi được song song.
- Tạo hình: `tools/md1-assets.py` (`f2_general`) tách hình chính của bảng khái niệm (đa giác bao, loang nền tối và khói ngọc từ ngoài vào, bỏ chữ và mảnh vụn) thành `assets/ma-dao/f2/bach-cot-tuong.webp` (770 × 672).
- Kết xuất mới `ui/ma-dao/skinned.js`: tranh vẽ tay được chia lưới và biến dạng theo khung xương 2D (11 xương, FK, mỗi đỉnh 2 trọng số, vùng ép buộc cho đầu, giáp vai và vải) bằng WebGL. Kiếm là lớp lưới và kết cấu riêng nên vung mạnh không kéo giãn vải. Shader xử lý hiện hình dâng từ chân, bóng ma ngọc, chớp trúng đòn, tro hóa và tan từ đầu xuống, tất cả có mép ngọc. Sau đó lớp chiếu sáng 2D của MD1 phủ lên. Khoảng 2400 tam giác, độ phân giải kết xuất giới hạn ở mức tranh gốc có.
- Triệu hồi F2 (3,9 s): Khởi pháp (đại trận gấp đôi, cột sáng, nứt đất) → Tụ cốt (xương bay xoắn ốc kèm vệt ngọc) → Thành hình (bóng ma ngọc dâng từ chân) → Ngưng giáp (màu thật hiện ra, khí tụ vào kiếm) → Hiện thế (mắt bừng, gầm, sóng xung kích, bụi, rung máy).
- Chiến đấu (`game/ma-dao/md1-sim.js`): 260 HP, 26 giây, đi 50, tầm 92. Đại cốt kiếm giơ 0,62 s, chém 0,16 s, thu 0,72 s, gây 30 sát thương trong cung trước mặt, đánh văng Thanh Lang và choáng lâu hơn. Đòn chạm đất tạo sóng xung kích, nứt đất, bụi và mảnh vỡ, ngưng hình 0,1 s. F2 không bị ngắt đòn khi trúng cắn (F1 thì bị). Bước đi nặng có bụi và rung nhẹ. Tán Cốt: hồn hỏa tắt, gối khuỵu, thân đổ, kiếm rơi, tro hóa rồi tan từ đầu xuống, mảnh xương văng ra, hồn bay lên.
- Kiểm thử Node 214/214 (thêm bài F2: hiện thế, chém quét, đánh văng, không bị ngắt, giới hạn 1, tan rã). `check:build` đạt 176 đường dẫn. Chromium 1280 × 720 DPR 2: chụp các pha triệu hồi, giơ kiếm, chém, dư lực và tan rã. DPR 1: điều khiển bằng phím 3, 1 và 2, F1 cùng F2 giao chiến, không lỗi trang, bản lưu trống. iPhone 13: HUD sáu nút xuống dòng, không cuộn ngang. Trang chính vẫn nạp.
- Hiệu năng (Chromium headless, WebGL và Canvas đều bằng CPU): cảnh trống khoảng 5,6 ms/khung, F2 cùng hai F1 khoảng 37 ms/khung. Chưa đo trên GPU và điện thoại thật.
- Giới hạn: tranh nguồn là bảng trình bày 1536 × 1024 (hình chính cao khoảng 615 px, nền có khói), nên mép áo choàng tím bị cắt bớt, vải rách bên trái không còn, và tranh hơi mềm khi phóng to. Chỉ có góc trước 3/4 (lật cho hướng còn lại), không có mặt sau. Đòn chém dùng biến dạng lưới nên vùng vai co giãn khi giơ kiếm cao.

## MD1e · Cốt Tướng: sinh động và uy lực

- Phản biện MD1d: F2 cứng vì bốn lý do.
  - Khớp chân xoay theo hàm sin trong khi thân trượt đều, nên bàn chân trượt.
  - Trọng số trải rộng và vùng vải chồng lên chân, nên giáp và chân bị giãn khi gối gập.
  - Đòn chém chỉ xoay cánh tay.
  - Ánh sáng tô bằng 2D trên một lớp lớn mỗi khung.
- Hướng lai (`ui/ma-dao/f2.js`, `f2Motion`): giữ tranh F2, đi theo cách F1.
  - Bàn chân là xương riêng, đặt cố định trên đất, mỗi lần nhấc một chân.
  - IK 2 đoạn trong mặt phẳng tranh giải hông, gối, cổ chân. Bàn chân phẳng khi chạm đất, mũi chúc khi nhấc.
  - Thân nhún theo khoảng cách hai chân và nảy khi chân chạm đất. Thân nghiêng theo gia tốc.
  - Tay cầm kiếm có lò xo quán tính, tay kia đánh ngược chân, đầu ổn định ngược chiều nghiêng thân.
  - Khi quay người, bàn chân giữ nguyên chỗ, chỉ hoán đổi chân.
  - Rig thêm hai bàn chân, khớp chân đo lại trên tranh. Cẳng chân, bàn chân và giáp vai gắn cứng, vải không còn phủ lên vùng chân.
- Đại cốt kiếm có năm nhịp:
  1. Tích lực: hạ trọng tâm 16 px làm gối gập qua IK, dồn về sau, ngả thân, giơ kiếm, run nhẹ ở đỉnh.
  2. Chém: gia tốc dần, gập thân, chân trước lao bước.
  3. Chạm: chân lao chạm đất đúng lúc lưỡi kiếm chạm đất. Sát thương trong sim dời về cuối pha chém. Sóng xung kích đặt tại mũi kiếm thật, ngưng hình 0,07–0,1 s vẫn giữ ở chế độ giảm chuyển động.
  4. Dư lực: kiếm cắm đất 0,2 s, thân dội.
  5. Thu thế, chân sau tự bước lấy lại thăng bằng.

  Thanh Lang bị đánh văng ngay lúc chạm. Mỗi bước nặng có bụi và rung nhẹ.
- Kết xuất (`ui/ma-dao/skinned.js`): ánh sáng chuyển vào shader (nắng, lõi hồn hỏa, đất tối dần, hạt sơn), khung kết xuất ôm sát dáng hiện tại, chỉ còn một lần chép sang Canvas. `?gl=0` (hoặc thiếu WebGL) vẽ tranh tĩnh dự phòng.
- Đối chiếu: phím M, nút **Cốt Tướng** hoặc `?f2=md1d` dùng nguyên rig, chuyển động và đường kết xuất MD1d.
- Kiểm thử Node 215/215 (thêm bài: không trượt, không nhấc hai chân cùng lúc, bước lao trùng lúc chạm). `check:build` đạt.
- Chromium: bàn chân chạm đất trượt 0 px (90 khung, 5 bước). Chụp sáu nhịp đòn và chế độ không WebGL, không lỗi trang.
- Hiệu năng cùng kịch bản, Chromium headless kết xuất bằng CPU, trung vị ms/khung, MD1d gốc → MD1e:
  - F2 đơn lẻ: DPR 1 27,7 → 22,8; DPR 2 34,7 → 24,2.
  - F2 cùng hai F1: DPR 1 30,3 → 26,9; DPR 2 46,6 → 39,6.
  - Không WebGL: khoảng 7,3.
- Giới hạn: vẫn là một tranh trước 3/4, nên khi giơ kiếm cao vùng vai dưới giáp vai co giãn, và đi về phía camera hay xa camera chỉ thể hiện bằng bước chân. Muốn hết hẳn co giãn cần tranh tách lớp (cánh tay cầm kiếm có vai vẽ đầy đủ, áo choàng sau thân).

## MD2a · Cốt Thứ (骨刺)

- Nhánh `exp/md2a-cot-thu` (từ MD1e). Công pháp chủ động của Đạo Nhân, phím **E** hoặc **Space**, hoặc giữ nút **Cốt Thứ**. Ba bảng khái niệm lưu ở `design/concepts/ma-dao/cot-thu/`.
- Chọn hình thái: một nút, hai cách dùng, không thêm phím.
  - **Nhấn nhanh:** Cốt Châm, một mũi ghim 12 sát thương, hồi 0,85 s.
  - **Giữ:** kết Cốt Thứ Liên. 0,45 s thành 2 mũi, 0,85 s thành 3 mũi tỏa hẹp, mũi giữa là Cốt Lao xuyên thấu, hồi 1,5 s. Quá 1,6 s tự phóng.
  - Không làm Cốt Thứ Địa và Cốt Vấn.
- Ngắm: theo chuột nếu có. Không có chuột hoặc trên cảm ứng thì tự khóa Thanh Lang trong nón 0,62 rad và tầm 560, có đón đầu theo vận tốc sói. Khi tụ có vệt dẫn trên đất và vòng khóa mục tiêu.
- Logic (`game/ma-dao/md1-sim.js`, `stepThu`):
  - Mũi bay 980 px/s ở độ cao tay.
  - Va chạm theo khoảng cách và chạm vật cản hoặc rìa vùng chơi thì cắm đất.
  - Trúng thì làm chậm sói 1,4 s, đánh lùi nhẹ, sói giật mình (trừ khi đang vồ).
  - Mũi ghim đọng trên sói tối đa 3, tan sau 7 s.
  - **Phối hợp:** đòn đại cốt kiếm F2 trúng sói sẽ kích nổ mọi mũi ghim (9 sát thương mỗi mũi). F1 hưởng lợi từ hiệu ứng làm chậm.
- Thi pháp bốn nhịp, dùng lại P1/P5/P6 đã nghiệm thu và mặt nạ hòa tan của MD1b:
  - **Tụ Ý:** P1 → P5 trong 0,1 s, hồn hỏa trong tay.
  - **Kết Thứ:** mảnh xương xoáy vào trước tay, thành mũi lớn dần. Tầng 2 và 3 thêm mũi, đủ lực thì mũi rung.
  - **Phóng Thứ:** P5 → P6 trong 0,06 s, thân giật lùi, gió khí bật ngược. Mũi bay từ vị trí ngưng tụ về đường bay trong 0,07 s.
  - **Dư Âm:** trúng có tia ngọc tỏa theo hướng xuyên, mảnh xương bắn, ngưng hình 0,025–0,04 s. Ghim thì mũi cắm lại trên sói và âm ỉ ngọc. Trượt thì cắm đất, rung, hóa tro, vỡ vụn.
  - Toàn chuỗi 0,3–1 s, nhanh hơn Khởi Cốt (2,15 s). Đạo Nhân chậm lại khi tụ và gần như đứng yên lúc phóng.
- Mỹ thuật (`ui/ma-dao/cot-thu.js`): mũi xương vẽ thủ tục gồm đuôi tước xơ, bụng phình, thân thuôn thành kim, bốn gai ngược so le, sống gờ sáng theo hướng nắng, vân xương. Thân xương, hồn hỏa quấn mũi, dải hồn khí và va chạm là các lớp riêng, vận động độc lập.
- HUD: bốn nút chiến đấu ở giữa (Cốt Thứ hiện số tầng tụ ●●○ và trạng thái khóa), các nút đối chiếu thu nhỏ ở góc. Nhấn rất nhanh vẫn được ghi nhận.
- Kiểm thử Node 216/216 (bài MD2a: tầng, khóa, ghim, hồi chiêu, xuyên thấu, F2 kích nổ). `check:build` đạt.
- Chromium:
  - Chụp từng nhịp ở ×0,15.
  - Chơi thật: chuột ngắm, Space nhấn và E giữ, cùng F1 và F2, có `thuBurst`, hạ sói, bản lưu trống.
  - iPhone 13: chạm nút phóng một mũi, không cuộn ngang. Không lỗi trang.
- Hiệu năng cùng kịch bản (F2 cùng hai F1, CPU, DPR 1): MD1e 25,9–27,9 ms, MD2a 27,4–30 ms, MD2a phóng liên tục 29 ms. Chênh lệch nằm trong biên dao động giữa các lượt đo.
- Giới hạn: mũi xương là hình thủ tục nên nét gọn hơn chất sơn của bảng khái niệm. Mũi ghim lật theo hướng sói nhưng không bám theo khớp. Tư thế phóng mượn P6 (lòng bàn tay ngửa) thay vì động tác vung tay riêng.

## MD2a.1 · Cốt Thứ — Hư Không Ngự Cốt

- Nhánh `exp/md2a1-cot-thu-than-niem` (từ `exp/md2a-cot-thu`). Mở `?md=1`. Phím **V** hoặc nút góc "Cốt Thứ" chuyển giữa MD2a.1 và MD2a để đối chiếu, hoặc mở thẳng bản cũ bằng `?md=1&thu=md2a`.
- **Phản biện MD2a:** thi pháp mượn P5/P6, nên mỗi lần tụ hay phóng lại chồng thêm một lớp hình nhân vật. Đạo Nhân đứng khựng khi phóng. Ba tầng chỉ khác nhau ở số mũi. Ngắm theo điểm thế giới lưu từ lúc rê chuột nên lệch khi camera trôi. Lệnh nhấn trong lúc hồi chiêu được giữ lại rồi tự phóng. Lực đẩy `knock` không bao giờ được xóa nên hiệu ứng làm chậm chỉ chạy ở lần trúng đầu.
- **Triết lý mới:** Đạo Nhân giữ nguyên P1 và vẫn lướt. Một khe hư không mở ra ở **ngự vị**, cách thân 58, cao ngang vai, và lượn quanh người theo hướng ngắm. Mũi xương trồi ra từ khe về phía trước nên không đè lên nhân vật.
- **Ba tầng tiến hóa hình thái** (`TUNING.ct`), cùng một phím, nhấn rồi giữ:
  - **I · Cốt Châm** (nhấn, < 0,32 s): kim xương mảnh, phóng ngay khi nhả, bay 1500, sát thương 7, hồi 0,3 s. Ghim lại trên sói, làm chậm, **cắt thế vồ** khi sói đang lấy đà, thêm 1 tầng Cốt Ấn. Kim sau tự bẻ hướng nhẹ về mục tiêu đang mang ấn.
  - **II · Cốt Lao** (0,32 s): ba đốt sống và hai ngạnh chui ra từ những khe nhỏ, lượn vào chỗ lắp rồi **khớp** (giật lùi, mảnh vụn bật, một đường sáng chạy dọc sống xương). Khi nhả, mũi co một phần vào khe 0,07 s rồi phóng. Bay 1180, sát thương 19, xuyên thấu, đẩy lùi 170, thêm 2 tầng ấn, hồi 0,75 s.
  - **III · Cốt Mệnh** (0,88 s): đổi hình thể thành đại cốt mâu với lưỡi có hốc, vương miện vuốt, chạc đuôi. Hồn văn bừng trong thân, hồn hỏa đổi khí chất sang lõi trắng viền ngọc sẫm, ba **phụ thứ** quay quanh trục, mũi kéo căng dần khi giữ. Khi nhả, mũi co 0,13 s rồi phóng với tốc độ tăng dần từ 620 lên 1900, kéo theo một **vết phá không** đen viền ngọc và khép dần từ đuôi. Sát thương 32 (+4 cho mỗi tầng ấn có sẵn), choáng 0,55 s, xuyên thấu, cắm đất xa phía sau làm nứt đất, đặt **Cường Ấn**, hồi 1,9 s.
  - Không có tự phóng: giữ bao lâu cũng được. Tầng thấp có giá trị riêng: Châm để phản đòn và nối ấn, Lao để giữ khoảng cách và xuyên.
- **Cốt Ấn** (`target.status.cotAn`): trạng thái chung `{stacks, strong, t, dur}` có thể dùng lại cho các công pháp sau. Tối đa 3 tầng, kéo dài 6 s (Cường Ấn 7,5 s).
  - Hiển thị dưới chân mục tiêu bằng ba móc xương ngà, móc đã nạp có viền hồn hỏa. Một cung mảnh cho biết thời gian còn lại và nhấp nháy khi sắp hết. Cường Ấn có thêm vòng hồn hỏa quay. Kim và ngạnh gãy cắm lại trên thân sói.
  - **F2 chém trúng → Nổ Cốt:** gai xương bung ra từ thân, gây 8 sát thương mỗi tầng và choáng 0,35 / 0,6 / 0,85 s. Với Cường Ấn thì thành **Cốt Hoa**: thêm 24 sát thương, choáng 1,3 s, bảy đại gai đâm lên từ đất và đất nứt.
  - **F1 chém trúng:** làm mới thời gian ấn và ghìm chân 0,9 s, không tiêu ấn. Nhờ vậy F1 giữ được thời cơ chờ F2 hồi chiêu.
  - **Lựa chọn chiến thuật:** kích ngay để lấy choáng, hoặc tích lên Cường Ấn rồi mới kích (dùng Cốt Mệnh, chậm, dễ bị vồ).
- **Điều khiển:**
  - Hướng ngắm tính từ thân Đạo Nhân. Chuột được ưu tiên: điểm ngắm quy đổi lại theo camera ở từng bước, và con trỏ được hiểu là chỉ vào thân mục tiêu. Có chuột thì chỉ tự khóa khi sói nằm trong nón 0,26 rad quanh hướng ngắm. Không có chuột: đang lướt thì ngắm theo hướng lướt (nón 0,7), đứng yên thì nhắm sói trong tầm. Khóa có đón đầu theo tốc độ của tầng.
  - Nhấn chỉ được đệm trong 0,14 s cuối của hồi chiêu; nhấn sớm hơn thì bỏ. Nhấn và nhả trong cùng một bước vẫn ra Cốt Châm.
  - Khởi Cốt có ưu tiên: hủy mũi đang tụ (mũi tan về hư không) hoặc phóng ngay mũi đang co. Không tụ được trong lúc Khởi Cốt.
  - Tụ lực giữ 85 % tốc độ lướt, lúc co mũi giữ 70 %.
- **Một nguồn sự thật cho vị trí:** ngự vị, mũi bay (x, y, z) và điểm chạm `bx/by/bz` đều do logic tính. Đầu mũi là điểm va chạm, được quét theo đoạn 10 px để mũi nhanh không lọt qua thân sói. Lúc vừa phóng, logic quét cả đoạn từ thân Đạo Nhân tới đầu mũi để mục tiêu áp sát vẫn trúng. Cao độ hạ tuyến tính từ 122 xuống 46 (tầm thân sói) tại điểm ngắm. Qua điểm ngắm, Lao và Mệnh hạ chậm hơn nên xuyên thấu rồi cắm đất xa phía sau. Góc vẽ lấy theo vận tốc màn hình, có tính cả độ hạ.
- **Va chạm theo tầng:**
  - Châm: lỗ thủng nhỏ, có vòng sáng khi cắt thế vồ.
  - Lao: tia lõi xuyên qua thân, vành xuyên vuông góc, vụn xương và hồn khí phụt ra sau lưng mục tiêu, ngưng hình 0,065 s.
  - Mệnh: như Lao nhưng lớn gấp rưỡi, ngưng hình 0,1 s.
  - Chớp trắng trên sói giảm còn 0,07–0,13 s.
  - Mũi cắm đất nghiêng theo tầng, rung, hóa tro rồi vỡ. Cốt Mệnh để lại hồn khí bay lên.
- Mã: logic `game/ma-dao/cot-thu-sim.js` (thuần, không DOM), tham số trong `TUNING.ct`, mỹ thuật `ui/ma-dao/cot-thu-than-niem.js`. Bản MD2a giữ nguyên trong `stepThu` và `cot-thu.js`, chỉ thêm bộ lọc `b.ct`. Đặc tả tài sản vẽ tay ở `DAC_TA_TAI_SAN.md` mục I.5.
- **Kiểm thử Node 218/218.** Bài MD2a chạy ở chế độ `md2a`. Bài MD2a.1 kiểm tra:
  - ngưỡng tầng, phóng tức thì, điểm chạm nằm trên mặt thân ở tầm cao thân;
  - vẫn lướt khi tụ, Châm cắt thế vồ, Lao xuyên rồi cắm đất;
  - Cường Ấn, nhấn sớm trong hồi chiêu không tự phóng, đệm cuối hồi chiêu;
  - Khởi Cốt hủy mũi tụ, chuột không bị tự khóa kéo lệch;
  - F1 làm mới ấn, Nổ Cốt và Cốt Hoa, chuỗi thật Cốt Mệnh → F2 → `ctBurst`, ấn hết hạn;
  - trúng mục tiêu áp sát ở cự ly 26 và 60.
- **Chromium:**
  - Chụp cận từng nhịp tụ ba tầng, bay, chạm và Nổ Cốt.
  - Chơi thật bằng chuột và phím: lướt khi giữ E, Space liên tục, F1 và F2. Thấy `ctBurst`, F1 giữ ấn (`ctMarkKeep`), hạ sói, Khởi Cốt P5–P7 vẫn chạy, bản lưu trống, không lỗi trang.
  - iPhone 13: chạm nút ra Cốt Châm trúng trong 60 ms, giữ lên Cốt Mệnh, không cuộn ngang.
- **Hiệu năng** (F2 và F1, phóng liên tục, CPU, DPR 1): thời gian vẽ khung MD2a 10,9–11,1 ms, MD2a.1 8,6–8,9 ms. MD2a.1 nhẹ hơn vì không trộn tư thế P5/P6.
- **Giới hạn:**
  - Hình xương vẫn là thủ tục nên nét gọn hơn chất sơn của bảng khái niệm.
  - Khung `hurt` trong atlas Thanh Lang có màu sáng hơn, nên lúc choáng sói trông nhạt đi.
  - Kim ghim chỉ lật theo hướng sói, chưa bám theo khớp.

## MD2a.2 · Bạch Cốt Hóa Hình

- Nhánh `exp/md2a2-bach-cot-hoa-hinh` (từ `ef606e3`). Phím **B**, nút góc "Mỹ thuật" hoặc `?art=thu` đối chiếu MD2a.2 (tranh kết hợp kết xuất động) với MD2a.1 (thủ tục). Gameplay, logic, va chạm và thời điểm không đổi.
- Tài sản: năm tranh ChatGPT lưu ở `design/concepts/ma-dao/cot-thu/md2a2/`. `tools/md2a2-assets.py` dựng 31 tệp WebP (khoảng 0,5 MB) và `ui/ma-dao/cot-thu-art-manifest.js`.
  - Tách lớp xương (gỡ hồn hỏa vẽ sẵn, khử ám ngọc ở mép, bỏ khói mờ) và lớp hồn văn (chỉ phần ngọc nằm trong thân xương).
  - Xoay theo trục chính để mũi quay +x, cắt sát.
  - Cốt Mệnh tách đại mâu và ba phụ thứ thành ảnh riêng.
  - Cốt Ấn tách ba móc cùng khung quanh tâm xoáy.
  - Cốt Hoa: cắt đại gai trung tâm và đại gai cong bằng đa giác tay, có điểm gốc. Lớp đá vụn tách riêng. Các gai khác trong tranh chồng lẫn nhau nên không tách sạch được; gai phụ dùng tranh Cốt Lao, Cốt Mệnh và phụ thứ.
- Kết xuất (`ui/ma-dao/cot-thu-art.js`, nối vào `drawBoneSpear` của MD2a.1):
  - Mũi bay, mũi tụ, mũi cắm đất, kim ghim và gai Nổ Cốt dùng tranh. Ảnh được kéo đúng chiều dài thân trong logic nên hình và điểm va chạm (đầu mũi) vẫn trùng nhau. Mũi lăn thì ảnh dẹt theo trục, mũi sắp vỡ dùng bản tro.
  - **Khóa hình:** khi lên tầng, tranh tầng mới hiện từ đuôi tới mũi theo tiến độ khớp. Phần chưa khóa vẫn là hình thủ tục đang biến đổi, có vạch sáng tại ranh giới. Mảnh xương bay tới lắp và khe hư không giữ nguyên.
  - Hồn văn là lớp cộng, sáng dần theo tụ lực Cốt Mệnh, bùng lúc nhả. Hồn hỏa, vệt bay, vết phá không và va chạm vẫn là hiệu ứng động của MD2a.1, nên không chồng hai lớp lửa.
  - Phụ thứ Cốt Mệnh dùng ba ảnh phụ thứ thật, quay quanh trục, độc lập với thân.
  - **Cốt Ấn:** ba móc tranh có nền tối mờ, móc chưa nạp mờ đi, móc đã nạp sáng hồn văn. Cường Ấn sáng đầy. Cung thời gian và vòng Cường Ấn giữ nguyên.
  - **Cốt Hoa:** 11 gai, mỗi gai là một diễn viên riêng, sắp theo chiều sâu cùng sói và Đạo Nhân, nên có gai trước và gai sau mục tiêu.
    - Đại gai cong hai bên đâm lên trước, đại gai trung tâm theo sau 0,06 s kèm rung và ngưng hình, rồi tám gai phụ lần lượt tỏa vòng.
    - Mỗi gai trồi khỏi đất trong 0,11 s, được cắt tại mặt đất, rung khi vừa trồi, lún xuống từ 0,78 s, vỡ vụn và tan.
    - Đá vụn tranh, bụi, đất bắn và hồn khí bốc từ khe nứt phản ứng theo nhịp.
- Kiểm thử Node 219/219 (thêm bài tài sản: tệp, hướng mũi, gốc gai, gai trung tâm cao nhất, có gai trước và sau). `check:build` đạt 181 đường dẫn.
- Chromium DPR 2: chụp tụ ba tầng (khóa hình, phụ thứ), bay, trúng, Cốt Ấn 2 tầng và Cường Ấn, bốn nhịp Cốt Hoa. Không lỗi trang. Chế độ giảm chuyển động và iPhone 13 không lỗi, không cuộn ngang, bản lưu trống.
- Hiệu năng (F2 cùng F1, phóng liên tục và Cốt Hoa mỗi 2,3 s, CPU, DPR 1, hai lượt):
  - MD2a.1: trung vị 27,2 và 28,1 ms, p90 29,5 và 29,1 ms.
  - MD2a.2: trung vị 27,0 và 27,7 ms, p90 28,1 và 30,8 ms.
- Giới hạn:
  - Ở thu phóng chuẩn, Cốt Châm và Cốt Lao chỉ dài 40–82 px nên chi tiết tranh khó thấy hơn khi đứng yên.
  - Gai cong tách từ tranh Cốt Hoa có vài vệt khói ngọc mờ còn dính ở mép.
  - Cốt Hoa vẫn ghép từ hai đại gai và tranh mũi, chưa có bộ gai riêng.


## MD2c.1 · Củng cố nền Cốt đạo (Bạo Cốt ổn định)

Nhánh `exp/md2c1-cot-dao-stable`, tạo từ MD2a.2 (`9d88270`). Đây là bước củng cố sau nghiệm thu MD2c (9/10; Trảo Bạo chưa đạt). Không cân bằng lại, không đổi mỹ thuật.

- **Cách tích hợp:** chuyển chọn lọc theo tệp từ `b94b73e` thay vì cherry-pick, vì commit đó dựa trên MD2b.2 và mọi xung đột đều nằm ở phần Ma Trảo. Lấy nguyên `bao-cot-sim.js` và `bao-cot.js`, cùng `detonateMark` và `takeCotDu` trong `cot-thu-sim.js`. Hai tệp `md1-sim.js` và `md1.js` chỉ nhận các điểm nối của Bạo Cốt.
- **Gỡ khỏi bản mặc định:**
  - Ma Trảo: `cot-trao*`, `TUNING.tr`, `stepTrao`, nút R/Y, tư thế né và bị nắm của sói.
  - Trảo Bạo: `traoMult`, `traoStun`, nhãn và hitstop riêng, điều kiện `w.held`.
  - Nhánh `e.held` trong `detonateMark`.
  - Nguyên mẫu đầy đủ vẫn ở PR #19.
- **Giữ nguyên thông số:** Dẫn Bạo, Chân Bạo, Khiên Cốt, Hấp Cốt/Cốt Dư, F2 nén ấn và phím G đối chiếu giữ đúng thông số MD2c. F1, F2, Cốt Thứ, Khởi Cốt và bản đồ không đổi.
- **Logic (Node, 221/221):**
  - Đã chuyển bài kiểm thử MD2c sang, bỏ phần Trảo Bạo.
  - Bài mới: vòng liên chiêu không có F2. E gieo ấn → F nổ → Cốt Dư → E phóng tầng ≥ 2 và gieo lại ấn. Sau đó F2 thật chém trúng chỉ nén ấn (`baoFeed`), không sinh `ctBurst`.
  - `npm run build` và `npm run check:build` đạt.
- **Trình duyệt (Chromium, 1280×760):**
  - Không có nút Ma Trảo.
  - E→F gây 8 sát thương, có Cốt Dư.
  - Giữ F: sói ở trạng thái `dragged`, nhãn "Khiên Cốt · buông để nổ", bị kéo 138 px rồi nổ 55.
  - Bấm F bằng bàn phím thật khi nút sáng "Cộng hưởng!": 5/5 lần ra Chân Bạo (26 = 16 × 1,6, lệch đỉnh nhịp ≤ 0,025 s).
  - Cốt Dư 2 → Cốt Thứ phóng tầng 2.
  - F2 thật nén ấn từ 1 lên 2.
  - Không có lỗi trang.
  - iPhone 13: nhãn "Chưa có ấn", không cuộn ngang.
- **Chưa kiểm:**
  - Người chơi chưa nghiệm thu.
  - Không tạo ảnh hay video mới.
  - Chưa đo lại hiệu năng; phần kết xuất giống MD2c, đã đo ở PR #19.

## MD3a · Cốt Đài (Khắc Cốt Bốc)

Nhánh `exp/md3a-cot-dai`, tạo từ MD2c.1 (`694e591`). Đây là nguyên mẫu K1 theo đề xuất Cốt Đài và phản biện của ChatGPT trong PR #20. Mở bằng `/?khac=1`. U Cốt Lâm (`?md=1`) và game chính không đổi; `ui/boot.js` chỉ thêm đường vào.

- **Vòng chơi:** bốn bước trên một mảnh xương bả vai mỗi ngày.
  - **Gieo Cốt:** chạm chọn tối đa ba việc trong Sổ hôm nay. Mỗi việc khoét một cặp toản–chước ở mặt sau. Thời Triệu chọn giờ theo nấc 15 phút. Chướng Triệu chọn một trở ngại và một cách đáp. Mọi phần đều tùy chọn.
  - **Luyện Cốt:** chạm lỗ rồi chọn thời lượng. Phiên chạy bằng đúng Bế quan của game; việc tính phút vẫn cộng vào nhiệm vụ. Lỗ và hốc than nóng dần theo phút.
  - **Khai Cốt:** xác nhận phiên, xương lật sang mặt trước và nứt "Bốc!", kèm âm, rung và hạt. Hình vết nứt sinh từ khoản thưởng. Thân nứt dài theo căn bậc hai số phút, có trần. Cứ 15 phút thêm một nhánh. Bắt đầu đúng khung giờ thì có nhánh ngọc (Chân Thời). Buổi tối, một chạm đáp Chướng Triệu. Chọn "Đến, đã đáp" thì khắc Chân Văn. Không lựa chọn nào gây thiệt.
  - **Hoán Cốt:** Căn cốt tính theo số ngày đã khắc, gồm sáu bậc từ Phàm Cốt đến Huyền Cốt. Không tính phút, không suy giảm. Hồn văn bằng số Chân Văn, tối đa hai mỗi ngày. Mỗi vết nứt hôm nay cho một Cốt Dư, tối đa hai, kèm xem trước tác dụng Cốt Lao. Việc nối vào trận để dành cho K2.
  - **Giáp Cốt Lục:** bảy mảnh xương gần nhất. Ngày nghỉ có Vân Nghỉ. Ngày không làm gì để "xương lặng", không bị đánh dấu thất bại.
- **Quyết định so với đề xuất:**
  - **Không thêm `startedAt` vào bản lưu thật.** Giờ bắt đầu và ảnh chụp triệu lúc nung lưu ở khóa riêng, theo mã phiên. Phiên mở ngoài Cốt Đài không được xét Chân Thời; không suy đoán ngược.
  - **Chống lạm dụng:** chỉ được Chân Thời khi đã gieo trước lúc nung. Đổi giờ đoán sau đó không viết lại vết nứt cũ. Phiên dưới 5 phút chỉ để lại vết xém: không nứt, không Cốt Dư, không tính ngày.
  - **Không có sổ thưởng thứ hai:** Căn cốt, Hồn văn và Cốt Dư được tính lại từ khoản thưởng `focus:<id>` đã ghi một lần, cộng với khóa nghi thức. Mệnh từ đã Ứng (việc tích xong) cũng tính là ngày đã khắc.
  - Lực Triệu và Tâm Triệu được bảo lưu như ChatGPT đề xuất, nên giao diện không có ô chết. Phong cách: ngà ấm, đài sen đá ngọc, hổ phách khi nung chuyển sang ngọc khi thành. Không dùng sọ hay máu.
- **Ranh giới dữ liệu:**
  - **Dữ liệu mẫu (mặc định):** bảy ngày dựng sẵn qua `engine.apply`. Toàn bộ khóa mang tiền tố `thien-menh.cot-dai.mau:`. Có nút dựng lại.
  - **Sổ thật:** bật sau hộp thoại xác nhận. Gieo và đáp triệu chỉ ghi `thien-menh.cot-dai`. Nung, tạm dừng, kết thúc, Khai Cốt và bỏ phiên gọi `engine.apply` rồi `storage.write`, cùng khóa `navigator.locks` như ứng dụng chính. Khóa nghi thức hỏng được bỏ qua, và bản gốc được giữ ở `.hong` khi ghi lần sau.
- **Ảnh bằng chứng:** `design/md3a/` (Gieo, Luyện, Khai, Hoán, Vân Nghỉ, iPhone 13).
- **Mã:** `game/cot-dai.js` (logic, không DOM), `game/cot-dai-sample.js`, `ui/cot-dai/page.js`, `ui/cot-dai/altar.js` (Canvas thủ tục), `ui/cot-dai/cot-dai.css`, `tests/cot-dai.test.js`.
- **Logic (Node, 234/234, thêm 13 bài):**
  - Dữ liệu mẫu qua `decode`; kho mẫu không chạm `thien-menh.save`.
  - Lỗ và phiên gắn đúng; phút cộng vào nhiệm vụ.
  - Chân Thời đúng khung, kể cả khi gieo sau lúc nung hoặc phiên mở ngoài Cốt Đài.
  - Vết xém dưới 5 phút. Căn cốt theo ngày, Cốt Dư ≤ 2, Hồn văn ≤ 2 mỗi ngày.
  - Mệnh từ đã Ứng. Khoản thưởng ghi một lần.
  - Giới hạn gieo và đáp triệu. Khóa nghi thức hỏng. Vết nứt tất định, có trần.
  - `npm run build` và `npm run check:build` đạt (189 đường dẫn). Không commit `dist/`.
- **Trình duyệt (Chromium, Playwright, đồng hồ giả):**
  - 1440×900, dữ liệu mẫu: gieo → nung (lỗ hổ phách, đồng hồ chạy) → tua 30 phút (phiên chuyển sang chờ, xác nhận 25 phút chưa chắc chắn) → Khai Cốt (nứt 卜 có nhánh ngọc Chân Thời) → Hoán Cốt → tải lại vẫn giữ.
  - Ngày nghỉ hiện Vân Nghỉ. Không có lỗi trang.
  - Sổ thật: chuyển nguồn và gieo không đổi một byte bản lưu chính. Một phiên thêm đúng một khoản `focus:<id>` cùng cấu trúc, không thêm khóa cấp cao. Game chính mở và tải lại bình thường.
  - iPhone 13: không cuộn ngang. Nút lật mặt xương chuyển xuống dưới tiêu đề. Chế độ giảm chuyển động bỏ rung, hạt và chữ "Bốc!".
- **Chưa kiểm:**
  - Người chơi chưa dùng 5–7 ngày thật, tiêu chí nghiệm thu K1.
  - Chưa nghe thử âm thanh trên thiết bị.
  - Chưa đo hiệu năng trên điện thoại thật.
  - Mỹ thuật là thủ tục tạm, chờ người chơi chốt rồi mới mời ChatGPT làm tài sản (nền đài không chữ, xương hai mặt cùng điểm neo).

## MD3a.1 · Cốt Đài Linh Cảnh

Nhánh `exp/md3a1-linh-canh`, tạo từ MD3a (`d41aec3`, PR #21). Mở bằng `/?khac=2`. MD3a (`?khac=1`) được giữ nguyên làm đối chứng; hai trang dùng chung `game/cot-dai.js` và cùng dữ liệu.

- **Ý tưởng:** MD3a là biểu mẫu đặt cạnh một bức tranh. MD3a.1 biến cảnh thành nơi thao tác, còn Linh Quyển chỉ giữ phần chữ cần đọc.
  - **Thiên Bàn:** một vòng đồng 24 giờ quanh mảnh xương, chia mười hai canh giờ (Tý… Hợi). Mặt trời hoặc trăng chạy theo giờ thật: nửa đêm ở đáy, chính ngọ ở đỉnh. Thời Triệu là chạm hoặc kéo Triệu tinh trên vành, khung Chân Thời hiện thành cung ngọc. Phiên Bế quan hôm nay là cung sáng theo giờ bắt đầu: ngà khi xong, ngọc khi Chân Thời, hổ phách khi đang nung kèm nét đứt tới mốc dự định. Người chơi nhìn thấy cách mình dùng thời gian trong ngày.
  - **Xương có ánh sáng thật:** lỗ, vết nứt và Chân Văn được vẽ vào bản đồ độ cao. Shader WebGL2 chiếu sáng theo hướng mặt trời trên Thiên Bàn (trăng ở phía đối diện về đêm), nên rãnh khắc có bóng thật. Sáng sớm xương màu ngà lạnh, hoàng hôn ánh cam, đêm ánh trăng lam. Khi nung, lỗ phát sáng hổ phách xuyên qua thân xương. Khi nứt, ánh trắng lọt qua khe rồi tắt, nhánh ngọc phát sáng. Không có WebGL2 thì dùng họa sư 2D của MD3a.
  - **Giáp Cốt Lục là chuông gió:** bảy mảnh xương treo trên xà, đung đưa. Chạm để xem ngày đó, mỗi ngày ngân một nốt ngũ cung.
  - **Hoán Cốt kéo màn đêm:** trời tối lại để thấy chòm **Long Cốt**, ba mươi đốt sống rồng. Mỗi ngày đã khắc thắp một đốt, các mốc bậc (Khai, Ngưng, Ngọc, Linh, Huyền Cốt) là sao lớn có tên. Hồn văn là vảy ngọc và vàng quanh các đốt. Hai tinh thể Cốt Dư sáng bên đài.
  - **Thiên Cơ:** ấn "卜" đầu Linh Quyển nói một câu về bước nên làm tiếp. Câu được suy từ phiên, giờ thật, Triệu tinh và Chướng Triệu còn nợ, và không bao giờ trách người chơi. Bước mở đầu của trang theo Thiên Cơ.
  - **Nhập định:** ẩn Linh Quyển, chỉ còn cảnh và đồng hồ linh hỏa. Đỉnh lửa trước chân xương cháy lam ngọc khi chờ, bùng hổ phách khi nung. Âm thanh tổng hợp tại chỗ: nứt "bốc", lửa bùng, chuông xương. `?gio=19.5` xem trước cảnh ở giờ khác mà không đổi giờ ghi phiên.
- **Dữ liệu (đáp phản biện của ChatGPT trên PR #21):**
  - **Ấn ký, nghi thức v2:** thêm `marks: {ngày: 'c'|'t'|'g'}` chỉ thêm. `c` là ngày đã khắc, `t` là Chân Thời, `g` là Chân Chướng. Căn cốt và Hồn văn lấy hợp của dấu đang quan sát và Ấn ký, nên không giảm khi chi tiết bị cắt (120 ngày/400 phiên) hoặc việc gốc bị xóa. Ấn ký giữ tối đa 3660 ngày. Bản v1 được nâng lên v2 khi đọc (`migrated`), dấu được đóng lại từ dữ liệu còn giữ ở lần ghi đầu. Ấn ký sai định dạng bị coi là hỏng và bản gốc được giữ ở `.hong` như MD3a.
  - **Chân Thời qua nửa đêm:** `trueTime` so khoảng cách vòng trên đồng hồ 24 giờ, khớp `windowLabel` (đoán 23h45, bắt đầu 00h20 vẫn là Chân Thời).
  - **Ghi nghi thức giữa các tab:** Linh Cảnh ghi trong khóa Web Locks riêng (`<khóa bản lưu>:cot-dai`), đọc lại bản mới nhất rồi áp thay đổi (`noteStart`, gieo, đáp triệu, đóng Ấn ký). Trang MD3a giữ cách ghi cũ.
  - Ranh giới không đổi. Dữ liệu mẫu là mặc định, ở tiền tố riêng. Sổ thật chỉ ghi Bế quan qua `engine.apply` + `storage.write`. Schema bản lưu chính không đổi.
- **Mã:** `game/cot-dai-sky.js` (Thiên Bàn, cung phiên, Thiên Cơ; không DOM), `game/cot-dai.js` (v2, Ấn ký, Chân Thời vòng), `ui/cot-dai/linh-canh/` (`page.js`, `scene.js`, `maps.js`, `bone-gl.js`, `linh-canh.css`). `ui/boot.js` thêm `?khac=2`. `ui/cot-dai/altar.js` chỉ xuất thêm `OUTLINE`.
- **Logic (Node, 238/238, thêm 4 bài):** Chân Thời qua nửa đêm. Nâng v1 lên v2, đóng Ấn ký, giữ Căn cốt và Hồn văn khi chi tiết và việc bị xóa, từ chối Ấn ký sai. Góc Thiên Bàn và canh giờ, cung phiên theo giờ bắt đầu. Thiên Cơ dẫn đúng bước. `npm run build` và `npm run check:build` đạt (195 đường dẫn). Không commit `dist/`.
- **Trình duyệt (Chromium headless, Playwright, WebGL2 qua SwiftShader, đồng hồ giả):**
  - 1440×900, dữ liệu mẫu, đi trọn vòng: chọn mệnh từ, đặt Triệu tinh (nút và chạm vành), gieo (lỗ khoét có bóng), nhóm lửa, tua 32 lần × 50 giây, Khai Cốt (nứt có nhánh ngọc, ấn 卜, cung ngọc trên Thiên Bàn), rồi Hoán Cốt (màn đêm, Long Cốt 5 đốt, bậc Ngưng Cốt). Chụp ở 07h20, 08h30, 14h20, 16h50, 18h40, 20h10 và 21h40 để xem ánh sáng đổi theo giờ.
  - Sổ thật: bản lưu có nghi thức v1. Mở trang nâng lên v2 và đóng 5 Ấn ký. Mở trang và gieo không đổi một byte bản lưu chính. Một phiên thêm đúng một khoản `focus:<id>` và không thêm khóa cấp cao. Ấn ký hôm nay là `ct`. Game chính mở và tải lại bình thường.
  - `?khac=1` (MD3a) mở với nghi thức v2 không lỗi. Chế độ giảm chuyển động không có rung, hạt và ấn. iPhone 13 (390×844) không cuộn ngang, Linh Quyển thành tấm dưới đáy. Không có lỗi trang.
- **Ảnh:** `design/md3a1/` gồm Gieo lúc bình minh, Luyện về đêm, Khai lúc hoàng hôn, Hoán Long Cốt và iPhone 13.
- **Chưa kiểm:**
  - Người chơi chưa nghiệm thu, chưa dùng nhiều ngày thật.
  - Chưa nghe âm thanh trên thiết bị.
  - Chưa đo khung hình trên điện thoại thật; WebGL chỉ chạy bằng SwiftShader. Bản đồ xương chỉ dựng lại khi dữ liệu đổi, và ánh nung được lượng tử hóa theo 1/60.
  - Kéo Triệu tinh bằng cảm ứng thật.
  - Mỹ thuật cảnh vẫn là hình thủ tục tạm. Đặc tả tài sản cho ChatGPT ở `design/md3a1/DAC_TA_MY_THUAT.md`.

## MD3a.2 · Linh Cảnh Hóa Hình

Nhánh `claude/md3a2-linh-canh-hoa-hinh`, tạo từ `assets/md3a2-production` (`420986f`). Mở bằng `/?khac=3`. MD3a.1 (`?khac=2`) và MD3a (`?khac=1`) giữ nguyên làm đối chứng; cả ba dùng chung `game/cot-dai.js`, dữ liệu mẫu và Sổ thật.

- **Phản biện hai nguồn tài sản:** ảnh ghép thử của bộ sản xuất (`qa/ghep-thu-linh-canh.webp`) đúng kỹ thuật nhưng phẳng: nền xa trơn, xà gỗ mảnh, xương một khối màu. Tranh gốc ChatGPT (sơn thủy hồ, giá ngọc kim, Cốt Đài tam tầng, Thiên Bàn bát quái) đẹp hơn hẳn nhưng vẽ sẵn ánh sáng ban ngày. MD3a.2 lấy tranh gốc làm thân cảnh và để mã chỉ làm phần tranh tĩnh không làm được. Bộ sản xuất được dùng ở chỗ nó mạnh hơn: Nguyên Cốt, mặt nạ/độ sâu Cốt Văn, albedo và heightmap xương.
- **Đường ống `tools/md3a2-assets.py`:** chạy lại xác định, sinh `assets/cot-dai/linh-canh/` (9 tệp, 2,0 MB) và `ui/cot-dai/linh-canh/art-manifest.js`.
  - **Bản đồ khí** tách từ sơn thủy: kênh R là trời và sương, kênh G là mặt hồ. Trời theo giờ chỉ thay vùng khí, nên sao mọc giữa sương và bị núi che; sương nhuộm hồng lúc bình minh, cam lúc hoàng hôn, lam lúc đêm.
  - **Bản đồ tự sáng** (đèn lầu, kim tuyến đài) cộng sáng khi tối, nên đêm có đèn chứ không chỉ tối đi.
  - Thiên Bàn gốc được khoét lõi (mặt trời/trăng vẽ sẵn), giữ vành bát quái và sao tứ phương. Bảy móc của giá ngọc kim được đo từ alpha để buộc đúng bảy chuông. Tiền cảnh chỉ giữ phần sen, đá và nước; mép trên làm mờ để không lộ đường cắt.
  - Không nạp `originals/` hay `qa/` khi chạy.
- **Cảnh (`scene-hoa-hinh.js`):** sơn thủy + trời, sương trôi, vách núi, vệt nhật/nguyệt trên hồ theo vị trí trên Thiên Bàn, Thiên Bàn (24 vạch, 12 canh giờ, cung phiên, Triệu tinh), giá và chuông, bóng đài gợn sóng trên nước, đài, xương WebGL, lửa sen, tiền cảnh, đom đóm và lá phong. Mỗi lớp tranh nhân sắc giờ, đệm sẵn và chỉ dựng lại khi đổi khung hoặc sau 6 phút.
- **Xương:** shader nhận `xuong-albedo.webp` (màu, giảm bão hòa để ra ngà). Mặt sau dùng `xuong-cao.webp`; mặt trước vẫn dựng riêng vì đã mài phẳng. Thêm độ phồng theo mặt nạ để mép có khối, viền hổ phách xuyên sáng và linh quang sau lưng. MD3a.1 truyền tham số 0 nên không đổi.
- **Cốt Văn (`game/cot-van.js`, không DOM, không ghi dữ liệu):** mỗi ngày đọc thành các lớp có nghĩa:
  - Mệnh Ấn là ý định đã đặt. Hành Văn là số phiên đủ để nứt. Chân Văn là Chân Thời hoặc trở ngại đã đáp; trở ngại gặp mà chưa đáp để lại nét mờ.
  - Linh Văn đánh dấu ngày căn cốt bước sang bậc mới (ngày khắc thứ 1, 3, 7, 14, 30). Vân Nghỉ là ngày nghỉ.
  - Ngày lặng để trống và không bị trừ. Nguyên Cốt chọn theo băm ngày, cố định.
  - Hồn quang theo độ dày ngày và sáng thêm khi tổng căn cốt lớn lên, nên xương cũ cũng "lớn" theo chủ nhân.
  - Chuông nhỏ chỉ khắc dấu chính (đọc được ở 34–60 px) và hạt màu cho các lớp phụ. **Giáp Cốt xem cận** ở đầu Khai Cốt khắc đủ lớp, có chú giải nghĩa từng dấu và lời kể ngắn của ngày.
- **Hoán Cốt:** Long Cốt thành chòm rồng cuộn quanh Thiên Bàn, nghĩa là những ngày đã khắc ôm lấy vòng giờ. Đầu rồng ở đốt mới nhất. Khi mở Hoán Cốt, hồn quang theo màu dấu chính bay từ từng chuông lên đầu rồng, cho thấy ngày thường nuôi Long Cốt ra sao. Ban đêm rồng mờ hiện như chòm sao.
- **Nhập định:** Linh Quyển ẩn, cảnh tối viền, vòng thở trên đài sen (4 giây hít, 6 giây thở) cùng chữ "Hít vào / Thở ra". Âm nền tổng hợp gồm gió qua trúc, nền trầm và chuông gió ngũ cung rải thưa. Từ Linh Cốt (bậc 4), xương tự ngân đầu mỗi hơi thở ra, đúng lời bậc "tự ngân khi chủ nhân nhập định".
- **Dữ liệu:** không đổi schema bản lưu chính hay khóa nghi thức. `game/cot-dai.js` chỉ tách `allMarks` (dùng chung cho `growthOf` và Cốt Văn); kết quả `growthOf` không đổi.
- **Logic (Node, 243/243, thêm 5 bài `tests/cot-van.test.js`):**
  - Cốt Văn không sửa state/ritual, biến thể cố định, dấu chính đúng thứ tự.
  - Mỗi lớp khớp dữ liệu ngày. Linh Văn rơi đúng ngày lên bậc. Ngày lặng để trống.
  - Trở ngại chưa đáp cho Chân Văn mờ và không thêm Hồn Văn.
  - `npm run build` và `check:build` qua; `dist/` không đưa vào nhánh.
- **Trình duyệt (Chromium headless, Playwright, WebGL2 qua SwiftShader):**
  - 1440×900, dữ liệu mẫu: gieo, nhóm lửa 15 phút, kết thúc, Khai Cốt. Phiên ngắn thành vết xém, khoản `focus:` ghi một lần, tải lại giữ nguyên. Khóa bản lưu thật giả lập giữ nguyên từng byte.
  - Chụp sáu cảnh: bình minh, chính ngọ, hoàng hôn kèm Giáp Cốt xem cận, đêm Hoán Cốt, Nhập định và iPhone 13 (390×844). Không có lỗi trang.
  - Giảm chuyển động: qua bốn bước và Nhập định không lỗi, không cuộn ngang. `?khac=2` vẫn mở như cũ.
  - Thời gian khung trên SwiftShader (CPU) tương đương MD3a.1: khoảng 99 ms so với 103 ms. Ban đầu bản này mất 186 ms; đã bỏ `filter` mỗi khung và đệm chuông theo giờ.
- **Ảnh:** `design/md3a2/` (6 ảnh).
- **Chưa kiểm:**
  - Người chơi chưa nghiệm thu trực quan và chưa dùng nhiều ngày thật.
  - Chưa nghe âm Nhập định trên thiết bị.
  - Chưa đo khung hình trên GPU thật hay điện thoại thật. Tải lần đầu khoảng 2 MB tranh.
  - Mặt trước xương vẫn là bề mặt thủ tục.
  - Hình xương giữa (OUTLINE) vẫn là xương bả vai cũ, khác dáng lá của Giáp Cốt tranh gốc.
  - Trên điện thoại, nút mặt xương che một phần đèn đá bên trái.

## MD3a.3 · Cốt Đài Ngộ Đạo (pha A)

Nhánh `claude/md3a3-ngo-dao`, tạo từ nhánh bàn giao `design/md3a3-ngo-dao` (`2b8ec7a`, nền MD3a.2 `c83cd6a`). Mở bằng `/?khac=4`. `?khac=3` giữ nguyên làm đối chứng: trang mới là bản tách `ui/cot-dai/ngo-dao/page.js`, không sửa trang MD3a.2. Tài sản lập luận: `design/md3a3/DESIGN_HANDOVER.md`.

- **Đạo Trình** (`game/ngo-dao.js`, không DOM, chỉ đọc):
  - Bốn động từ thay bốn trạm: Khấn, Nung, Đọc, Hoán. Tên cũ (Gieo, Luyện, Khai, Hoán Cốt) vẫn hiện nhỏ bên dưới.
  - `daoState` gợi một bước kế (chưa khấn, đã khấn, đang nung, chờ xác nhận, đã có dấu, ngày nghỉ) và không khóa gì. Bước gợi ý thở sáng trên thanh bước. Nút hành động ở đầu Đạo Trình chỉ hiện khi người chơi đang ở bước khác.
  - Nghiệm chỉ lên trước khi đó là lời dự liệu của hôm qua (hạn chót hết hôm nay, đúng giới hạn `judge` v2) hoặc sau 18h. "Để sau" không ghi gì.
- **Lời Khấn:**
  - Bước Gieo thành một câu trên dải xương ngà, chỗ trống là nút chạm: *"Hôm nay, ta muốn khắc [việc]. Ta dự kiến bắt đầu lúc [giờ]. Nếu [trở ngại] đến, ta sẽ [cách đáp]."*
  - Chỉ vế đầu là chính; kéo Triệu tinh trên Thiên Bàn mở luôn chỗ trống giờ.
  - "Tập trung ngay" luôn có, không cần khấn.
  - "Khấn như hôm [ngày]" lấy lời khấn gần nhất trong bảy ngày, chỉ giữ việc còn trong lịch hôm nay. Nó chỉ điền nháp để sửa; không sao chép verdict, phiên, thưởng hay dấu.
- **Câu giáp cốt bốn phần ở bước Đọc:** Tiền từ, Mệnh từ, Chiêm từ, Nghiệm từ, chỉ dựng từ dữ liệu thật, phần thiếu để trống.
  - Chiêm từ từng vết nứt nói theo khoảng giờ ("bắt đầu 08h10, trong khoảng hẹn 07h45–08h45"), không nói "đúng giờ".
  - Phiên mở ngoài Cốt Đài, không hẹn giờ, hoặc khấn sau khi nhóm lửa đều có câu riêng.
  - Giáp Cốt xem cận của MD3a.2 giữ nguyên ở đầu bước.
- **Thiên Bàn học giờ:**
  - Chấm sương ngoài vành Thiên Bàn ở những giờ thật đã bắt đầu trong 14 ngày (chỉ hiện ở bước Khấn). Đây là tham số tùy chọn `habit` của `scene-hoa-hinh.js`; `?khac=3` không truyền nên không đổi.
  - Từ ba ngày có hẹn giờ trở lên, Hoán và Quy Lão nói số lần bắt đầu trong khoảng hẹn và độ lệch trung vị nếu từ 20 phút. Chỉ đọc phiên đầu ngày đã hẹn trước khi nhóm lửa.
- **Quy Lão** (`game/ngo-dao-content.js`):
  - Hiện diện tối giản: một rùa SVG nổi ở mép hồ, không cần tài sản ảnh mới.
  - Tối đa một câu tự nói mỗi lần đổi bước, không bao giờ tự nói khi đang nung. Câu giải nghĩa (Chân Thời) chỉ tự nói một lần.
  - Ba mức: Đầy đủ / Gợi ý / Im lặng. Chạm rùa để hỏi thì luôn có câu, kể cả khi Im lặng.
  - Biến chỉ điền từ dữ liệu đã xác thực; thiếu biến thì dùng câu chung hoặc im. Không có từ gán phẩm chất (đã có bài kiểm).
- **Cốt Đài Khúc** (`ui/cot-dai/ngo-dao/khuc.js`): nhạc nguyên bản sinh tại chỗ, không tải tệp.
  - Dây gảy Karplus–Strong có "nhấn" (uốn cao độ) và "luyến" (nốt láy), cùng vang tổng hợp và nền trầm rất nhẹ.
  - Ngũ cung điệu Bắc ban ngày, điệu Nam chiều tối và đêm. Năm motif gọi và bốn motif đáp nguyên bản, khoảng lặng 6–20 giây.
  - Theo bước: Khấn, Đọc, Long Cốt (thêm tiêu), Nhập định (thưa). Khi nung mặc định tắt nhạc; tùy chọn "nền rất nhẹ, không giai điệu".
  - Điểm nhấn một lần cho khấn xong, vết nứt, đã đáp và mốc căn cốt.
  - Âm thanh mở theo cờ tắt âm của game chính (bản lưu thật chưa có thì tắt) và chỉ dựng sau thao tác. Âm lượng nhạc nhân với âm lượng chung của game.
  - Tab ẩn thì cắt câu nhạc và ngừng lịch; quay lại không phát bù. Mỗi câu có nút gain riêng nên tắt là cắt ngay, không chồng.
- **Thiết lập** (`thien-menh.cot-dai.ui`):
  - Gồm mức lời dẫn, âm lượng nhạc, nhạc khi nung, tiếng hiệu ứng và số lần đã nghe từng câu. Khóa không chứa tiến trình.
  - Trường hỏng về mặc định, khóa lời lạ bị bỏ. Có nút "Đặt lại thiết lập".
- **Dữ liệu:**
  - Không đổi schema bản lưu chính hay nghi thức v2.
  - Thay đổi duy nhất ngoài trang mới là tham số `habit` (thêm) trong `scene-hoa-hinh.js` và tuyến `?khac=4` trong `ui/boot.js`.
- **Logic (Node, 254/254; thêm 11 bài `tests/ngo-dao.test.js`):**
  - Các ca của `KHAC_COT.json`: hẹn 08:00 bắt đầu 08:10, hẹn 08:00 bắt đầu 09:00, không hẹn giờ, phiên 4 phút, trở ngại chưa nghiệm, khấn lặp lại.
  - Qua nửa đêm: hẹn 23:45 và bắt đầu 23:35 cùng ngày thì trong khoảng. Hẹn 23:45 hôm trước nhưng bắt đầu 00:20 hôm sau thì **không** chấm, vì v2 chụp lời khấn của ngày bắt đầu (ghi nhận là giới hạn v2, chưa sửa ở pha A).
  - Đạo Trình, giới hạn nghiệm, Quy Lão theo mức lời dẫn, đọc thiết lập hỏng.
  - Mọi hàm Ngộ Đạo không sửa state hay nghi thức.
  - `npm run build` và `check:build` qua; `dist/` không đưa vào nhánh.
- **Trình duyệt (Chromium headless, Playwright, WebGL2 qua SwiftShader):**
  - Người mới, dữ liệu mẫu (1440×900 và 390×844): chọn việc, hẹn giờ, trở ngại, cách đáp, khấn, nhóm lửa = 8 chạm, khoảng 10 giây với kịch bản máy. Đường tối thiểu (chọn việc, Khấn, Nhóm lửa) là 3 chạm.
  - Người quen: Khấn như hôm trước, Khấn, Nhóm lửa = **3 chạm**; phiên tự gắn đúng việc đã khấn.
  - Bản lưu thật giả lập (dữ liệu hư cấu dựng bằng engine, `?nguon=that`, đồng hồ giả): xem bốn bước và đổi thiết lập thì bản lưu chính giữ nguyên từng byte.
  - Cùng bản lưu đó, phiên 7 phút bấm xác nhận hai lần liên tiếp ghi đúng **một** khoản `focus:`; tải lại vẫn một.
  - Xóa khóa thiết lập: số khoản thưởng không đổi.
  - Âm thanh: bật, tắt, ẩn tab và hiện lại đổi đúng trạng thái lịch. Khi nung (mặc định) không còn lịch nhạc.
  - Giảm chuyển động: đi qua bốn bước và Nhập định không lỗi, không cuộn ngang. `?khac=3` vẫn mở (`md3a.2`). Không có lỗi trang.
  - Khung hình trên SwiftShader (CPU), cùng giờ 18h30, cùng dữ liệu: `?khac=3` 85,1 ms, `?khac=4` 88,6 ms.
- **Bằng chứng:**
  - `design/md3a3/bang-chung/`: bốn ảnh (bình minh Khấn, hoàng hôn Đọc, đêm Hoán, điện thoại).
  - `cot-dai-khuc-mau.mp3`: 93 giây thu từ chính trang, ngày rồi đêm, đã chuẩn hóa độ to để nghe. Trong trang, nhạc nhỏ hơn: âm chung 55% × nhạc 60%.
- **Chưa kiểm:**
  - Chưa có người chơi nghiệm thu, chưa nghe trên loa hay tai nghe thật, chưa dùng nhiều ngày thật.
  - Chưa đo GPU thật hay điện thoại thật.
  - Rùa SVG là hiện diện tạm; lai lịch và hình Quy Lão chưa chốt.
  - Trên điện thoại, Đạo Trình (lời dẫn + thanh bước) chiếm khoảng một phần ba tấm dưới đáy.

## Lab01 · Ba mươi ngày (`?khac=5`)

Nhánh thử nghiệm `claude/lab01-ba-muoi-ngay`, tạo từ `docs/md3-chiem-cot-research` (`79360e7`). Hiện thực phương án §4 của [LAB01_BAO_CAO.md](design/research/md3-chiem-cot/LAB01_BAO_CAO.md) theo các quyết định đã duyệt: hai cửa, v3 chỉ là giả thuyết thử. Mở bằng `/?khac=5`, thêm `&cua=ha` hoặc `&cua=rieng` để vào thẳng một cửa. Đã xong cả **Mốc A** (bộ máy, cảnh 1–6, Cửa riêng) và **Mốc B** (cảnh 7–10).

- **Bộ máy** (`game/lab01/`, không DOM, không tự đọc ghi bộ nhớ):
  - `lich.js`: can chi, tuần mười ngày, mười hai thời, 24 tiết khí. Mọi thời điểm là giờ tường `YYYY-MM-DDTHH:MM`, cho cùng kết quả ở mọi múi giờ.
  - `manh.js`: mỗi lời một mảnh, mỗi ngày một móc. Giới hạn ba mảnh một móc (`MAX_MOC`) chỉ để thử.
    - Bốn lớp sự thật lưu tách: Ý, Chiêm, Hành, Quả.
    - Hốc có ba trạng thái. Lửa đo bằng hẹn giờ hoặc ghi tay; dưới một phút thì không ghi.
    - Mực lam chỉ người chơi viết.
    - Thế chỉ gãy khi người chơi giữ để bẻ.
    - Có Lệ (đoán theo chữ, người chơi giữ hoặc hất), mai tuần ở ngày Giáp, Bốc Tuần ở ngày Quý (cần từ hai mảnh), ấn Dụng, bả cốt chí và chỉ đỏ, Thu Mệnh, khắc lại, trở về đất.
    - `dauOf` dựng mọi dấu kèm dữ kiện nguyên văn.
  - `quy-lao.js`: nhịp sống theo giờ (ngủ dưới nước giờ Tý, phơi nắng, ngóc đầu…) và luật lời.
  - `noi-dung.js`:
    - Năm chữ mờ, lời mở đầu, lời Quy Lão, truyện.
    - Chín thẻ Cốt Kinh ba mặt (Thần, Văn, Nghiệm), bốn ấn Sử, Giải, Truyện, Nghiệm.
    - Mười nguồn còn dấu \* hiện ấn Sử rỗng, ghi "chưa đối chiếu nguyên văn".
  - `ha.js`: hành trình của Hạ, 114 nhịp trên 26 ngày (24 đời thật, 21 việc Hạ tự làm, 67 lượt người chơi làm, 2 nhịp giao diện), mười cảnh, N61 hậu ký.
    - Trạng thái dựng lại bằng `replay(lựa chọn)`, nên nhảy ngày nào cũng nhất quán.
  - `kho.js`: khóa riêng `thien-menh.lab01`, có phiên bản, kiểm từng mảnh, xuất và nạp. Dữ liệu hỏng thì không ghi đè.
- **Trang** (`ui/cot-dai/lab01/`): bản tách nhập cảnh MD3a.2 (`scene-hoa-hinh.js`, bả cốt giữa, Thiên Bàn) mà không sửa chúng.
  - Lớp phủ Canvas vẽ mảnh đang cầm lên bả cốt, cùng hốc, cung lửa, chấm chu sa và tro, khe mai hôm nay, vạch Đông chí, vòng Bốc Tuần.
  - Chạm xương mở dấu nguyên văn. Kéo trên Thiên Bàn để khoan hốc. Giữ 1,1 giây để bẻ Thế.
  - Năm ngăn: Mảnh, Móc, Tuần, Kinh, Chí.
  - Quy Lão, bó Cốt Kinh, mai tuần, bả cốt chí và vệt nước là SVG tạm (`the-gioi.js`).
  - Chế độ Quy Lão: lời đầy đủ hoặc im lặng.
- **Cửa Hạ:**
  - Thẻ nhịp ghi rõ người chơi đang làm gì, có dải can chi để nhảy ngày.
  - Mỗi lượt *làm* chấp nhận bản của người chơi: sửa lời, đổi phút, đổi Quả/Khác, đổi trạng thái hốc, bỏ qua.
  - Thao tác khác ý Hạ được ghi thêm, không bị ép theo kịch bản.
  - Lời Quy Lão và dấu suy ra từ trạng thái sau replay, không từ kịch bản. Đổi phút ở N02 thì N08 đọc đúng số mới. Bỏ khoan ở N02 thì không có vệt hốc.
  - Chạy trong bộ nhớ; đóng trang là mất.
- **Cửa riêng:** ngày thật, việc thật.
  - Có lời mở đầu, khắc, hẹn giờ lửa (HUD), đọc, mực lam, khoan, bẻ Thế, Bốc Tuần và mai khi đến ngày.
  - Ghi sau mỗi thao tác; đồng bộ giữa các tab bằng sự kiện `storage`.
  - Có nút Xuất, Nạp bản xuất và "Trả xương về đất" (xóa khóa).
  - Dữ liệu hỏng mở hộp thoại; xuất được nguyên văn và không bị ghi đè.
- **Thay đổi ngoài thư mục mới:** chỉ thêm tuyến `?khac=5` (+4 dòng) trong `ui/boot.js`. Tuyến 1–4 và trang chính giữ nguyên.
- **Cổng bảo toàn:**
  - **B1, logic:** spy bộ nhớ ghi nhận Cửa Hạ chạy trọn 0 lần đọc ghi. Cửa riêng chỉ chạm `thien-menh.lab01`; các khóa `thien-menh`, `thien-menh.cot-dai`, `thien-menh.cot-dai.ui` giữ nguyên.
  - **B1, trình duyệt:** spy `Storage.prototype` cho kết quả như trên. Trả xương về đất chỉ xóa khóa Lab01.
  - **B2:** `git diff 79360e7` chỉ gồm `game/lab01/`, `ui/cot-dai/lab01/`, `tests/lab01.test.js`, `ui/boot.js` (+4) và tài liệu. Không đổi `assets/`, các trang `?khac=1–4`, mô-đun cảnh hay `dist/`.
  - **B3:** `npm test` qua 275/275 (21 bài mới trong `tests/lab01.test.js`). `npm run build` và `check:build` qua (216 đường dẫn); `dist/` đã hoàn nguyên, không đưa vào nhánh.
  - **B4, lint lời Quy Lão:** mọi câu chỉ ở thì TỪNG / ĐANG / NẾU hoặc hỏi, không "sẽ" về đời người chơi; tự nói tối đa một câu mỗi ngày; im sau Quả.
    - Câu có biến chỉ nói khi đủ dữ liệu.
    - 8 câu mặc định rơi đúng ngày trong hành trình Hạ.
    - Fuzz 40 hạt giống ngẫu nhiên không vi phạm.
  - **B5:**
    - Mọi dấu có văn bản nguyên văn.
    - Hốc "không rõ" không sinh dấu nối.
    - Đêm sốt N20 là "Nhánh lệch"; Thế không tự gãy.
    - Thay lời ở N08 bằng câu không liên quan thì không có Lệ.
  - **B6:**
    - Can chi (gồm mốc 01/01/2000 Mậu Ngọ), ngày Quý 15/12 và 25/12.
    - Đông chí 22/12/2026 03:49, Lập xuân 04/02/2027 08:43, đủ 24 tiết năm 2026.
    - Cùng kết quả dưới bốn múi giờ (UTC, Hồ Chí Minh, Los Angeles, Kiritimati).
- **DOM:** kiểm trên trình duyệt thật (dưới đây), chưa có bài kiểm DOM riêng bằng linkedom.
- **Canvas ngoại tuyến:** không có. Bằng chứng hình chỉ từ trình duyệt.
- **Trình duyệt (Chromium headless, Playwright, WebGL2 qua SwiftShader, 1366×820 và 390×844):**
  - Cửa Hạ chạy trọn 114 nhịp bằng kịch bản máy, không lỗi trang, khoảng 200 giây. Đây không phải thời gian người chơi (E8).
  - Quy Lão nói đúng lời đúng ngày: N02, N08 "35, 30 và 25", N10, N17 khi chạm, N27, N30, N61.
  - Cửa riêng:
    - Khắc, kéo hốc 21:00–22:00, hẹn giờ lửa rồi dừng dưới một phút (không ghi), ghi tay 25 phút, đọc Khác.
    - Chạm xương hiện dấu nguyên văn; tải lại giữ dữ liệu.
    - Xuất tệp `lab01-YYYY-MM-DD.json`.
    - Dữ liệu hỏng hiện hộp thoại; Trả xương về đất.
  - Điện thoại 390×844: cả hai cửa dùng được.
  - `?khac=3`, `?khac=4` và trang chính vẫn mở, không lỗi.
  - Ảnh: `design/research/md3-chiem-cot/lab01-bang-chung/` (Đông chí sau khi bẻ Thế, Bốc Tuần III, Cửa riêng sau khi đọc, điện thoại).
- **Chưa kiểm, giới hạn:**
  - **Cổng trải nghiệm E1–E10 chưa có người chơi chấm.** Các bài kiểm trên chỉ là cổng kỹ thuật.
  - Chưa dùng Cửa riêng qua ngày Quý thật, chưa đo GPU hay điện thoại thật.
  - Hình Quy Lão, mai tuần, bả cốt chí, bó Cốt Kinh và vệt nước là SVG tạm.
  - Chữ Hán phụ thuộc phông của máy (chưa có bộ con Noto Serif CJK).
  - Chưa có âm thanh.
  - Lệ đoán theo từ khóa.
  - Thao tác thêm trong Cửa Hạ chỉ ở bộ nhớ.
  - Mỗi bước Cửa Hạ dựng lại từ đầu (đủ nhanh với 114 nhịp, chưa tối ưu).
  - Trên điện thoại, tấm dưới chiếm 56% chiều cao.
