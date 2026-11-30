# Thiên Mệnh – Hành Trình Trưởng Thành

Life RPG tiếng Việt. Bạn hoàn thành các mục tiêu ngoài đời, nhận linh lực và mở đường qua Hắc Vụ tại Thôn Khởi Nguyên.

## Mở trò chơi

1. Cài Node.js 22 trở lên.
2. Mở Terminal tại thư mục dự án `thien-menh`.
3. Chạy `npm run dev` và giữ cửa sổ Terminal mở.
4. Trong trình duyệt hiện đại, mở [trò chơi trên máy của bạn](http://localhost:4173). Luôn dùng cùng địa chỉ và hồ sơ trình duyệt để mở lại tiến trình.

Dự án có sẵn toàn bộ tài sản và chạy ngoại tuyến qua máy chủ cục bộ sau khi đã có Node.js. Có thể chơi mà không cần cài gói npm.

## Chơi lần đầu

Đặt tên, chọn một trong ba ngoại hình rồi tạo một mục tiêu nhỏ. Sau khi thực hiện việc đó, mở **Mục tiêu** và chọn **Hoàn thành**. Mở **Túi đồ**, trang bị **Mộc Kiếm**, đến **Khám phá** và khiêu chiến **Vụ Hồ**. Ba đòn thường đủ để thắng Vụ Hồ với Mộc Kiếm ở cấp 1. **Tập trung** dùng được ngay. **Nhật ký → Thiên Địa Ký** ghi lại khám phá và nhân duyên từ lần gặp đầu.

- Nhiệm vụ ngày mở kỳ mới lúc 0 giờ địa phương. Nhiệm vụ tuần mở kỳ mới vào thứ Hai.
- Chọn **Dài hạn** để cộng tiến độ từng phần. Hạn chót hiển thị nhắc việc, kể cả khi đã quá hạn.
- **Cài đặt → Xuất bản sao** lưu tệp JSON để chuyển trình duyệt hoặc phục hồi khi dữ liệu trình duyệt bị xóa.
- **Nhập bản sao** yêu cầu xác nhận, kiểm tra dữ liệu trước khi khôi phục và giữ một bản của tiến trình cũ.

Cài gói kiểm thử bằng `npm ci` rồi chạy `npm test`. Xem [thiết kế](GAME_DESIGN.md), [tiến độ](PROGRESS.md) và [lộ trình](ROADMAP.md).

Xem [quy trình phát triển và kiểm thử](DEVELOPMENT_WORKFLOW.md) để dựng game, chạy CI tương đương, kiểm thử Chromium và bàn giao Pull Request.

## Giao diện Phiên 2

Mở [Thiên Mệnh trên Sites](https://thien-menh-hanh-trinh.bolddragonfly2.chatgpt.site) và đăng nhập bằng tài khoản ChatGPT có quyền truy cập trang riêng tư. Trong **Cài đặt**, bật âm thanh trước khi chọn nhạc nền hoặc tiếng thiên nhiên. **Đồ họa → Nhẹ** giảm tải hiệu ứng môi trường. **Giảm chuyển động** tắt các hiệu ứng bay và chuyển cảnh.

Chạy `npm run build` để đồng bộ mã và tài sản vào thư mục phát hành tĩnh `dist/`.

## Di chuyển tại Thôn Khởi Nguyên

Dùng **WASD**, **phím mũi tên** hoặc **chạm vào mặt đất**. Giữ **Shift** để chạy; nhấn **Esc** để hủy đường đi đang chọn. Chạm nhãn địa điểm để đi tới và tương tác. Khi đến gần, nhấn **E** hoặc chọn **Tương tác**. Dùng **+ / −** để chỉnh zoom. Bấm tiêu đề **Mục tiêu hôm nay** để thu gọn bảng theo dõi.

Bảng nhiệm vụ, trang bị và tĩnh tu dùng bảng chức năng trong làng. Cổng làng dẫn đến bản đồ khám phá. Tiến trình v1 giữ theo cơ chế hiện tại; vị trí trong làng được nhớ riêng trên trình duyệt.

Trong làng, chọn nhãn **Bình minh**, **Ban ngày**, **Hoàng hôn** hoặc **Đêm trăng** ở mép trên để mở bảng thời gian và thời tiết. Bạn có thể chỉnh buổi thủ công, dùng giờ địa phương hoặc giảm riêng hiệu ứng thời tiết. **Cài đặt → Thôn Khởi Nguyên** có cùng tùy chọn.

**Quan sát gần** phóng vào lữ khách. **Ngắm cảnh** ẩn HUD và mở góc rộng trong cửa sổ trò chơi. Bạn vẫn có thể di chuyển. Chọn **Hiện giao diện** hoặc nhấn **Esc** để quay lại. Linh Thụ Bạch Hoa ở lối sang khu tu luyện dẫn đến sổ mục tiêu hoặc tĩnh tu đã mở khóa.

Mở **Nhân vật → Ngoại hình** để thử dáng, trang phục và các tư thế 2D. Chọn **Áp dụng ngoại hình** khi đã chọn xong. **Lam Ngọc Pháp Y** mở sau 30 phút tập trung hoàn thành. Mục **Trang bị** dùng các vật phẩm trong túi và áp dụng thay đổi chỉ số theo trang bị thực.

Mở **Mục tiêu** trên HUD để dùng Sổ hành trình. Chọn **Hôm nay** để ghi việc nhanh, **Thói quen** để quản lý lịch lặp, **Dài hạn** để đặt cột mốc, và **Nhật ký hành trình** để xem tổng kết hoặc ghi vài dòng. Trong **Cài đặt**, chọn **Tải bản trước chuyển đổi v2** nếu cần lấy bản 0.2.6 đã được giữ khi nâng cấp.

Mở **Tập trung** trên HUD để bắt đầu Bế quan ngay từ cấp 1. Chọn mốc Pomodoro hoặc Liên tục, liên kết nhiệm vụ nếu cần, rồi bấm **Xác nhận thời gian** sau khi kết thúc. Với phiên gián đoạn, game giữ mốc đã lưu và để bạn chọn phần thời gian thực sự đã tập trung. **Tĩnh dưỡng** ghi khoảng nghỉ mà không nhận thưởng.

## Dạo Thanh Trúc Lâm

Đến **Cổng làng → Dạo Thanh Trúc Lâm**, rẽ trái ở ngã rẽ và qua cầu đá về phía bờ suối, rồi nhấn **E** hoặc chạm **Tương tác** khi thấy dấu vết. Dùng WASD, phím mũi tên hoặc chạm vào đường để tự tìm lối. Giữ **Shift** để chạy. Có thể mở **Sổ hành trình**, **Tập trung**, **Nhật ký** và bản đồ nhỏ ngay trong rừng. Lối dạo mở từ cấp 1, kể cả khi chưa có kiếm.

**Nhật ký → Thiên Địa Ký** giữ địa điểm đã ghi, manh mối, các lựa chọn và câu chuyện còn dang dở. **Cài đặt → Tải bản trước Thiên Địa Ký** tải bản sao trước lần ghi đầu tiên nếu có đủ dung lượng khi nâng cấp. Mốc mã trước phiên này là `pre-v0.3.4`.

## Giao chiến ở Thanh Trúc Lâm

Hoàn thành một mục tiêu, đeo **Mộc Kiếm** trong **Túi đồ**, rồi đến **Cổng làng → Vào bãi giao chiến**. Bạn cũng có thể mở từ bảng **Khám phá**.

- **WASD / phím mũi tên** hoặc chạm đất để di chuyển. Bấm đối thủ hoặc tên đối thủ để chọn.
- **1** dùng Kiếm kích. **2** phóng Thanh Phong Kiếm Khí. **3** bật Linh Khí Hộ Thể. **Space / 4** dùng Bộ Pháp theo hướng đang di chuyển hoặc hướng nhìn.
- Trên điện thoại, giữ nút mũi tên và bấm các nút kỹ năng. **Tự chiến** hỗ trợ áp sát và đánh thường.
- Khi vùng đỏ xuất hiện, bước ra ngoài, dùng Bộ Pháp hoặc bật Hộ Thể. Đối thủ đánh trượt có thể hở thế để bạn đánh trả. Chọn **Về làng** hoặc **Về lối dạo** để rút lui.
- Thắng lượt tuần rừng lần đầu nhận EXP, linh thạch, **Nanh Thanh Lang** và **Mộc tinh**. Các lượt thắng sau có thể đem về một phần nguyên liệu mỗi ngày. Dùng một nanh và một Mộc tinh trong **Túi đồ** hoặc trên thanh chiến đấu để hồi tối đa 12 sinh mệnh.
- Khi trở về hoặc tải lại, vết thương và linh lực đã dùng vẫn được ghi. Chọn **Nhân vật → Dưỡng thương tại làng** để hồi sinh mệnh. Hoàn thành mục tiêu hoặc xác nhận phiên tập trung để tích lũy linh lực.
- **Sổ hành trình → Nhập vai** hiện tiến độ từ khám phá, chiến đấu, thu hoạch, dùng thuốc và nhập Luyện Khí.
- **Cài đặt → Tải bản trước chiến đấu 0.3.6** xuất bản sao trước lần đầu ghi phiên mới nếu bộ nhớ đủ chỗ. Mốc mã khôi phục là `pre-v0.3.6`.

### Võ học

Chọn **Khám phá → Võ học** để xem điều kiện học, hoán đổi phím của kỹ năng đã học và chọn chính sách tự chiến. **1** nối ba đòn Kiếm kích; **Space / 4** là Thanh Vân Bộ. Các phím còn lại theo ô bạn gắn. Khi dùng lôi hoặc băng, chọn tên đối thủ hoặc chạm điểm trên bãi đất rồi thi triển.

## Nhập Luyện Khí

Mở **Nhân vật → Cảnh giới** để theo dõi căn cơ và các đường nhập đạo. Khi đã đủ điều kiện, chọn **Gặp Người giữ đèn** hoặc nói chuyện tại **Linh Thụ Bạch Hoa**. Chọn một lời cảm ngộ và bấm **Chủ động đột phá**. Bạn có thể xem nghi thức hoặc bấm **Bỏ qua hoạt ảnh**. Mở lại tab Cảnh giới để thấy danh xưng và xem **Dấu mạch Bạch Hoa**.

## Lập kế hoạch tuần và dài hạn

Trong **Sổ hành trình → Nhiệm vụ tuần**, chọn tuần rồi bấm **Thêm nhiệm vụ tuần**. Dùng **Chi tiết** để xem nguồn đóng góp. Từ tuần đã qua, có thể sao chép cả kế hoạch hoặc chuyển phần còn lại sang tuần sau.

Trong **Dài hạn**, chọn khung thời gian và các cột mốc. Ví dụ, tạo mục tiêu năm **100 giờ**, tạo nhiệm vụ tuần **10 giờ** góp vào mục tiêu năm, rồi tạo nhiệm vụ hôm nay **60 phút** góp vào tuần. Chọn **Góp theo tiến độ cùng đơn vị** ở hai liên kết. Khi ghi 60 phút vào nhiệm vụ hôm nay, mỗi đích nhận một giờ. Có thể ghi qua Bế quan nếu liên kết phiên với nhiệm vụ thời gian.

**Cài đặt → Tải bản trước nâng cấp Sổ** xuất bản sao được giữ trước lần đầu lưu dữ liệu kế hoạch mới, khi còn đủ dung lượng cục bộ. Mốc mã nguồn trước bản này là `pre-v0.3.3b`.

## Kiểm tra phiên 0.3.5

- **Giao chiến**. Hoàn thành một mục tiêu, trang bị Mộc Kiếm, vào **Cổng làng → Vào bãi giao chiến**. Sau khi hạ Thanh Lang và Trúc Lâm Yêu, mở **Thử thách ở bãi trúc** để gặp Tinh Anh. Hạ Tinh Anh mở Thanh Lang Vương. Né ra ngang khỏi đường lao màu đỏ. Đến giai đoạn II, đứng sát tâm hoặc xa khỏi Vòng Chấn Sơn khi thấy vành vàng.
- **Truyền thừa**. Ghé bờ suối và hoàn thành câu chuyện bia đá. Có thể dùng một mục tiêu đã hoàn thành, 10 phút tập trung đã xác nhận hoặc cảnh giới Luyện Khí làm dấu trưởng thành. Mở **Nhật ký → Thiên Địa Ký → Đang theo dấu**, gặp Trưởng làng An và theo manh mối tới phiến đá cạnh cầu. Chọn đọc rãnh hoặc thử sức với Tinh Anh. Xem **Truyền thừa đã nhận** và dùng Hộ Thể để kiểm tra thời gian mới.
- **Dữ liệu cũ**. Bạn có thể tiếp tục bằng hồ sơ đang chơi. Mốc mã đã kiểm tra trước thay đổi là `pre-v0.3.5`. Dùng hồ sơ trình duyệt thử riêng nếu muốn xem cả hai kết quả.

## Kiểm tra phiên 0.3.5c

Vào **Cổng làng → Luyện tập** để thử bằng 10 linh lực mượn. Nhấn **1** ba lần theo nhịp sau khi kiếm chạm để xem đủ ba thế, **Q** để chọn mục tiêu, **Shift** để chạy và **Space** để lướt khỏi vùng báo đòn. Có thể dùng chuột hoặc chạm nút võ học trên màn hình. Một lần chạm mục tiêu lấy lại điều khiển từ tự chiến.

Trong **Cài đặt → Đồ họa**, bỏ chọn **Rung camera chiến đấu** để giữ hiệu ứng kiếm mà tắt rung. **Giảm chuyển động** cũng giảm tàn ảnh phụ. Nếu thử trên điện thoại, mở trận và xác nhận thanh chiêu, nút lướt và nút trở về đều nằm trong màn hình.

## Kiểm tra phiên 0.3.5d

Trong **Cổng làng → Luyện tập**, nhấn **Q** hoặc chạm tên quái để xem loại, cấp và HP. Quan sát Thanh Lang hạ thân rồi vồ, và Trúc Lâm Yêu giơ tay trước khi đập. Rời vùng báo, dùng **Space** để lướt hoặc **3** để dựng Hộ Thể. Nhấn **1** để đánh thường.

Trong **Cổng làng → Thử thách ở bãi trúc**, Tinh Anh và Vương mở theo chiến thắng đã lưu. Đánh lúc hiện **Hở thế** hoặc đánh sau lưng khi đối thủ đang thủ thế. Khi Vương gầm và đổi giai đoạn, đứng giữa tâm hoặc ra ngoài vành vàng của Vòng Chấn Sơn.

## Bãi thử chiến đấu 0.3.5e

Chọn **Cổng làng → Mở bãi thử chiến đấu** hoặc mở trực tiếp `/combat-sandbox.html`. Chọn **0.3.5d** hay **Nguyên mẫu** rồi dùng **Chạy mẫu** để xem cùng một kịch bản. **Toàn cảnh** cho xem đường, bờ suối và vật cản. Bật **Hai đối thủ** để thử tình huống Thanh Lang và Trúc Lâm Yêu cùng áp sát.

Đi bằng **WASD**, phím mũi tên hoặc chạm đất. **1** ra đòn và nối kiếm, **Space** cộng phím hướng để né. Bảng **Điều khiển và số đo** hiển thị FPS, p95 khoảng khung, p95 thời gian gửi lệnh vẽ Canvas và khoảng cách đĩa chân nhỏ nhất trong lượt mở hiện tại. Số đo phụ thuộc thiết bị và tần số màn hình.

Để chạy từ thư mục dự án bằng Node, dùng `npm run dev` rồi mở `http://127.0.0.1:4173/combat-sandbox.html`. Bãi thử dùng một trạng thái trong bộ nhớ và có nút về trang game.

## Bãi thử chiến đấu 0.3.5f

Mở **Cổng làng → Mở bãi thử chiến đấu**. Chọn **0.3.5e** hoặc **0.3.5f**, chọn tình huống rồi dùng **Chạy mẫu** trên mỗi bản. Có thể chơi tay bằng **WASD**, giữ **Shift** để chạy, **1** để nối kiếm và **Space** kết hợp hướng để né. **Điều khiển và số đo** hiện FPS, p95 khoảng khung, thời gian vẽ và khe chân.

Trên trình duyệt hỗ trợ ghi WebM, bấm **Ghi clip**, chạy lần lượt hai phiên bản rồi bấm **Dừng ghi → Tải clip**. Clip chỉ ghi Canvas trò chơi, ghi tên phiên bản và tình huống ở góc. Dữ liệu lượt thử và video lưu theo phiên hiện tại.

## Bãi thử 0.3.5g

Vào **Cổng làng → Mở bãi thử chiến đấu → 0.3.5g**. Chọn **Chạy qua đá** để thử hướng và nhả phím, hoặc **Quan sát tuần tra** để xem Thanh Lang và Trúc Lâm Yêu trong cùng bãi. **Chạy mẫu** chạy tình huống đã chọn. Dùng **0.3.5f** để đối chiếu chuyển động cũ.

Bật **Gỡ lỗi chuyển động** để xem phím giữ, nguồn điều khiển, vận tốc, tọa độ, FPS và các đĩa va chạm. Thử bấm đất rồi gõ một phím hướng thật nhanh. Nguồn chuột phải chuyển về dừng sau khi nhả phím. Tiếp theo giữ phím trong 5 giây, thả, giữ lại và chuyển tab. Khi quay lại, đợi một nhịp trước khi nhấn phím mới. Tọa độ mô phỏng phải giữ nguyên khi không có lệnh hoặc hiệu ứng chiến đấu.

Khi gặp bất thường, chọn **Đánh dấu và tải nhật ký** để lưu JSON của phiên hiện tại. **Ghi clip** tạo WebM từ Canvas trên trình duyệt hỗ trợ. Nhật ký ghi thời gian giữa sự kiện và lần vẽ đầu tiên đứng yên khi có lần dừng đủ điều kiện. Để chạy bản cục bộ, dùng `npm run dev` rồi mở `http://127.0.0.1:4173/combat-sandbox.html`.

## Bãi thử 0.3.5h

Vào **Cổng làng → Mở bãi thử chiến đấu** và chọn **0.3.5h**. Thử lần lượt **Thanh Lang**, **Trúc Lâm Yêu** và **Hai đối thủ**. Rời dấu báo bằng phím hướng hoặc dùng **Space**. Khi đối thủ hiện **Hở thế**, áp sát và dùng **1** để phản công. Chọn **0.3.5g** và **Chạy mẫu** để đối chiếu cùng tình huống.

Dùng **Chạy qua đá** và **Gỡ lỗi chuyển động** để kiểm tra đổi nguồn điều khiển. Bấm đất, nhấn một phím hướng rồi nhả. Giữ phím khi chuyển tab và kiểm tra nhân vật đứng yên khi quay lại. Bãi thử dùng phiên riêng trong bộ nhớ. Trận Thanh Trúc Lâm trong hành trình vẫn dùng máy chiến đấu 0.3.5d.

## Cơ duyên 0.3.7

Chọn **Bản đồ → Dạo Thanh Trúc Lâm**. Đi lên từ cổng, tìm Vạt Ngưng Lộ và gốc trúc bật rễ ở dốc nam. Dùng **E** hoặc nút **Tương tác**. Kiếm nhặt tại gốc có thể đem tới Thợ rèn Đào. Lò rèn thu sáu linh thạch. Kiếm Sắt Thanh Khê có thể trang bị từ cấp 2.

**Mục tiêu → Nhập vai** ghi tóm tắt các cơ duyên đã gặp. **Nhật ký → Thiên Địa Ký** lưu lựa chọn và chỉ dẫn đã biết. **Cài đặt → Tải bản trước cơ duyên 0.3.7** lấy bản trước lần ghi nội dung mới nếu bản sao được tạo thành công.

[Danh sách sự kiện và cách nghiệm thu](RELEASE_0.3.7.md) · [Tổng quan các hệ thống](SYSTEMS.md)

## Trang bị và pháp bảo 0.3.8

Tới **Sạp hàng** để mua Thanh Y hoặc **Lò rèn** để mua Hắc Thiết Kiếm và chế Thanh Trúc Ngoa. Giày cần một Nanh Thanh Lang, một Mộc tinh và bảy linh thạch. Hắc Thiết gây nhiều sát thương hơn và thu thế lâu hơn Thanh Khê. Xem chênh lệch từ **Túi đồ** hoặc **Nhân vật → Trang bị**. Lượt luyện ở bãi trúc dùng linh lực mượn để bạn thử cả hai kiếm.

**Khu tu luyện** có Tĩnh Vân Ngọc cho nhân vật đã nhập Luyện Khí và ổn định Nhịp Tĩnh Vân bên cầu. Ngọc kéo dài Linh Khí Hộ Thể. **Cài đặt → Tải bản trước trang bị 0.3.8** lấy bản trước giao dịch trang bị mới đầu tiên nếu trình duyệt đã lưu được bản sao.

[Trang bị, kiểm thử và cách nghiệm thu 0.3.8](RELEASE_0.3.8.md)

## Tu đạo 0.3.9

Mở **Nhân vật → Công pháp**, hoặc hỏi Người giữ đèn về Dẫn Khí Quyết. Đọc điều kiện học, chọn công pháp rồi vận chuyển trước khi Bế quan hoặc xuất phát. **Võ học** hiện dấu luyện và hiệu ứng từng bậc. Sau Ngộ Linh, mở **Cảnh giới → Mở nghi thức Khai Mạch** để xem điều kiện bậc tiếp theo.

[Cách chơi và nghiệm thu 0.3.9](RELEASE_0.3.9.md) · [Nguyên tắc dự án](PROJECT_RULES.md) · [Trạng thái dự án](PROJECT_STATE.md)

## Vấn Đạo 0.4.0

Mở **Hồ sơ nhân vật → Vấn Đạo**. Có thể thử Kiếm đạo, Pháp đạo hoặc Thể đạo bằng đồ mượn ngay từ đầu. Theo manh mối của mỗi đạo để lĩnh ngộ, rồi chuyển chủ tu khi đã rời trận. Tiến trình tu luyện, công pháp và võ học đã học dùng tiếp từ bản lưu hiện tại.

[Cách lĩnh ngộ, dùng chiêu và đối chiếu ba cấu hình](CULTIVATION_PATHS.md)

## Bản vá 0.4.0a

Bãi trúc chờ tải nền và hoạt ảnh rồi mới nhận điều khiển. Trong **Vấn Đạo**, chọn đối thủ thử từ các lượt có sẵn. [Các bước nghiệm thu và bảng cân bằng](CULTIVATION_PATHS.md#nghiệm-thu-040a)

## Kiếm đạo 0.4.1

Vào **Hồ sơ nhân vật → Vấn Đạo → Kiếm đạo** để thử năm võ học. Chọn **Xem Thanh Phong Kiếm Bào** để xem ngoại trang Thanh Vân. [Phím điều khiển, truyền thừa và nghiệm thu](RELEASE_0.4.1.md)

## Xưởng hoạt ảnh độc lập

Nguyên mẫu Blender đối chiếu atlas Canvas 2D với GLB trên Babylon.js. [Mở hướng dẫn xưởng hoạt ảnh](toolchain/README.md)

Mẫu duyệt Thanh Vân 0.4.1-G1 có tệp Blender và ảnh đối chiếu ở nhiều góc. [Xem mốc tạo hình Thanh Vân](toolchain/THANH_VAN_G1.md)

[Bãi thử G1c có điều khiển trong Thanh Trúc Lâm](toolchain/THANH_VAN_G1C.md) đối chiếu cùng một rig và bốn động tác ở ba mức camera.

## Bản thử đồ họa 0.4.1-GR

Chạy `npm run dev -- --port 4197`, mở [bản thử cục bộ](http://127.0.0.1:4197/?gr=1), vào **Nhân vật → Vấn Đạo → Kiếm đạo → So sánh đồ họa GR**. [Hướng dẫn, ảnh và gameplay](GRAPHICS_RENAISSANCE.md)
