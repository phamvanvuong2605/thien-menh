# Thiết kế trò chơi

## Phiên 1

Hắc Vụ tràn xuống Thôn Khởi Nguyên. Người giữ đèn trao cho lữ khách một cuốn sổ để ghi những việc ngoài đời. Mỗi mục tiêu hoàn thành tạo kinh nghiệm, linh thạch, linh lực và tăng thuộc tính của lĩnh vực tương ứng. Phần thưởng đầu tiên cấp Mộc Kiếm. Người chơi trang bị kiếm để mở cổng làng, đánh bại Vụ Hồ rồi đi qua rặng trúc, chân đền và đỉnh đền.

Mỗi lần thắng một đối thủ mới mở điều kiện cho ải kế tiếp. Ải muốn mở phải thỏa điều kiện cấp độ. Chiến đấu theo lượt với đánh thường, Kiếm Khí, thủ thế và rút lui. Thắng lần đầu nhận thưởng theo ải. Các ải sau Vụ Hồ cấp ngọc, giáp và kiếm mới. Người chơi quay lại sổ mục tiêu để tích lũy sức mạnh và linh lực cho ải sau.

Mục tiêu có chu kỳ ngày, tuần, một lần hoặc dài hạn. Lĩnh vực, độ khó, ưu tiên, ngày bắt đầu, hạn chót và ghi chú có thể chỉnh sửa. Mục tiêu xuất hiện ngay trong sổ nhưng chỉ ghi nhận từ ngày bắt đầu. Thời hạn là nhắc việc. Mục tiêu dài hạn nhận thưởng khi chạm chỉ tiêu, và hoàn tác quay về tiến độ trước lần cập nhật cuối.

## Tiến trình và lưu trữ

- Mỗi khoản thưởng gắn với ID mục tiêu và kỳ, ID phiên tập trung hoặc ID ải.
- Sửa nội dung không đổi khoản thưởng đã ghi. Chu kỳ và chỉ tiêu được khóa sau khi đã ghi tiến độ. Xóa mục tiêu giữ thưởng lịch sử. Hoàn tác kỳ đang hiển thị thu hồi thưởng của kỳ đó và cập nhật lại cấp độ, thuộc tính và hành trang.
- Nếu hoàn tác sau khi dùng linh lực, chi phí trận đấu vẫn còn. Số có thể dùng tối thiểu bằng 0, và linh lực kiếm tiếp bù phần đã tiêu trước. Chiến thắng và chiến lợi phẩm giữ nguyên. Hoàn tác thưởng và đổi trang bị được khóa trong trận.
- Pomodoro dùng thời điểm kết thúc tuyệt đối. Khi mở lại sau khi hết giờ, phiên tập trung được ghi và thưởng một lần. Phiên nghỉ theo thời lượng riêng.
- Bản lưu JSON v1 ghi bằng LocalStorage sau mỗi thay đổi. Web Locks tuần tự hóa thao tác giữa các tab khi có hỗ trợ. Dùng trình duyệt hiện đại để có khóa liên tab. Khi lỗi đọc, người chơi có thể tải dữ liệu thô hoặc nhập bản sao.
- Tệp nhập được kiểm tra phiên bản, hình dạng, miền giá trị, dữ liệu nội dung và liên kết trang bị. Cấu trúc có điểm mở rộng cho bộ chuyển đổi phiên bản khi có định dạng mới.

## Kiến trúc

`game/engine.js` áp dụng lệnh lên bản sao trạng thái. `tasks.js` xử lý vòng lặp và dữ liệu mục tiêu, `economy.js` tính thưởng, `character.js` tính chỉ số và hành trang, `combat.js` giải lượt, `storage.js` xử lý bản lưu, `content.js` giữ dữ liệu nội dung. `ui/` điều khiển màn hình, nhập liệu, hoạt ảnh và âm thanh. `assets/` giữ đồ họa cục bộ. `tests/` kiểm thử các quy tắc và vòng lặp.

Bản đầu dùng JavaScript ESM, HTML và CSS thuần để chạy cục bộ bằng một lệnh và tránh phụ thuộc lúc chạy. Chuyển sang IndexedDB khi lịch sử dài hạn hoặc dữ liệu nhiều hồ sơ cần truy vấn và lưu theo bảng. Phiên bản hiện tại có một nhân vật cho mỗi hồ sơ trình duyệt.

## Phiên 2

Các lớp cảnh, hình nhân vật, bản đồ, biểu tượng và âm thanh nằm trong `ui/`. Bản đồ đánh dấu các địa điểm đã vượt qua, các điểm mốc đưa người chơi đến thông tin và nút khiêu chiến tương ứng. Khi trận đấu trao chiến lợi phẩm, trò chơi ghi nhận phần thưởng rồi mới hiển thị rương. Bỏ qua hộp thoại rương vẫn giữ vật phẩm và mở lại hộp thoại không phát sinh giao dịch.

Cài đặt âm lượng, âm nền, giảm chuyển động và hiệu ứng lưu riêng với mã khóa `thien-menh.visual`. Tiến trình vẫn dùng bản lưu JSON v1.

## Cảnh chơi Thôn Khởi Nguyên 0.2.2

Phiên 0.2.1 dùng HTML, CSS, tranh nền, ảnh nhân vật và parallax. Cảnh làng 0.2.2 dùng Canvas 2D và vòng lặp `requestAnimationFrame` trong `ui/world/`; HUD, hộp thoại và các màn kết nối vẫn dùng HTML. Địa hình là lưới 22 × 22, chiếu bằng `project`; sự kiện chuột dùng phép chiếu nghịch. Nhà, cây và nhân vật được xếp theo tọa độ y chân sau phép chiếu. Va chạm dùng chân nhân vật, biên bản đồ, ô ao và vật cản. Đường đi bằng chuột tìm trên lưới, còn phím điều khiển di chuyển theo trục màn hình. Camera bám theo nhân vật, có giới hạn bản đồ và mức zoom.

Tám địa điểm nối với hội thoại hoặc tính năng có sẵn. Nhà mở hồ sơ nhân vật; quảng trường giải thích đường đi; trưởng làng giới thiệu nhiệm vụ; bảng nhiệm vụ mở mục tiêu; lò rèn mở trang bị; thương nhân cho xem túi đồ; khu tu luyện kết nối Pomodoro; cổng làng mở bản đồ khám phá. Điều kiện mở Pomodoro và chiến đấu được giữ. Thương nhân chưa có mua bán và lò rèn chưa có chế tạo.

Vị trí lưu riêng theo hồ sơ tại `thien-menh.position.*`. Khi đọc lại, tọa độ sai hoặc rơi vào ô bị chặn trở về điểm xuất phát. Tọa độ cục bộ chưa được đưa vào tệp sao lưu JSON; cấu trúc và khóa lưu v1 của tiến trình giữ nguyên.

## Môi trường 0.2.3

Phép chiếu isometric, tọa độ lữ khách và luồng tương tác tiếp tục dùng cảnh Canvas. Địa hình nhìn thấy được dựng vào bộ đệm từ tranh nền núi, mặt đất, đường cong, suối và bờ đá. Vật thể alpha, bóng chiếu, nhân vật, nước động, sương và HUD tiếp tục chia lớp. Pha trộn ở rìa giúp rừng và núi tiếp nối ngoài biên di chuyển. Vật thể gần có thể bán trong suốt khi đè lên vị trí lữ khách.

Dãy mốc bờ suối trong `ui/world/layout.js` chia sẻ với phép va chạm. Khoảng đá đi được trên cầu có kiểm thử riêng. Thợ rèn Đào có hội thoại dẫn tới cùng bảng trang bị. Các hệ thống kinh tế, chiến đấu, nhiệm vụ và định dạng lưu v1 giữ nguyên.

## Môi trường 0.2.4

Nút thời gian ở mép trên màn làng mở bảng chọn buổi, thời tiết và cường độ hiệu ứng. Mặc định lấy giờ địa phương. Chọn buổi thủ công chỉ đổi cảnh và lịch cư dân. Ngày nhiệm vụ, hạn chót và Pomodoro tiếp tục dùng thời gian thật. Các tùy chọn cảnh ghi chung với cấu hình đồ họa trong `thien-menh.visual`.

Cư dân di chuyển qua các vị trí dự kiến theo buổi, dùng chung kiểm tra va chạm với lữ khách và đổi hoạt động khi mưa lớn. Hội thoại phản ánh buổi tối hoặc trời mưa. Sổ mục tiêu, trang bị và các chức năng đã mở tiếp tục truy cập qua HUD.

## Danh tính lữ khách 0.2.6

Hồ sơ mở từ thanh chức năng hoặc Nhà lữ khách. Ba ngoại hình có tiểu sử và dùng cùng tài sản đứng, quay lưng và thiền trong bản xem. Trang bị giữ nguyên vai trò tính sức mạnh. Tủ trang phục đổi sprite và chân dung. Khi xác nhận ngoại hình, bản lưu v1 chỉ thêm các trường hồ sơ tùy chọn, gồm trang phục và ngoại hình gốc để tiếp tục đọc vị trí cũ.

Lam Ngọc Pháp Y mở khi tổng thời gian tập trung hoàn thành đạt 30 phút. Điều kiện đọc từ tiến trình đã ghi, nên người chơi đủ điều kiện trong bản lưu cũ dùng được ngay. Danh hiệu và mốc hiển thị phản ánh mục tiêu đã được ghi nhận, lần vượt cổng và thời gian tập trung. Nghỉ ngơi vẫn dùng cơ chế vốn có.

Cảnh giới hiển thị Phàm Nhân theo hệ thống hiện hành. Trí tuệ, Tâm cảnh, Tài phú và Tốc độ có nhãn ghi nhận, kèm giải thích ngay tại hồ sơ. Nhóm trang bị có tác dụng hiện gồm vũ khí, áo và pháp bảo. Phụ kiện tóc, giày, nhẫn và dây chuyền có nhãn chưa có cơ chế.

## Sổ hành trình 0.2.7

Bản lưu v2 kế thừa mã nhiệm vụ và khóa giao dịch v1. Tiến độ lặp dùng kỳ lịch địa phương. Ngày và thứ dùng ngày ghi, tuần bắt đầu thứ Hai, tháng bắt đầu ngày 1. Khoảng N ngày tính từ ngày bắt đầu hoặc ngày tạo. Thời hạn dùng để nhắc. Khoảng nghỉ miễn lịch lặp, còn tiến độ một lần và dài hạn vẫn mở. Tiến độ và tài sản đã ghi được giữ qua ngày nghỉ.

Một nhiệm vụ có thể góp một lượng đã định cho một mục tiêu dài hạn theo số lượng, phút hoặc tỷ lệ. Mỗi lần hoàn thành góp đúng một lần. Tổng tiến độ là phần nhập trực tiếp cộng các bản ghi đóng góp hiện hành. Khi mục tiêu cha còn mở, giao dịch con ghi việc đã làm mà phần thưởng đến từ các mốc của cha. Sau khi cha hoàn thành, những kỳ mới của nhiệm vụ con nhận thưởng riêng. Xóa mục tiêu giữ các giao dịch đã ghi. Hoàn tác khoản đóng góp dưới mốc thu hồi phần thưởng mốc tương ứng. Nhóm người chơi tạo nối tới một thuộc tính trong game.

Bản cũ được đọc và chuyển đổi trong bộ nhớ. Lần ghi v2 đầu lưu thêm chuỗi JSON v1 dưới khóa `thien-menh.save.v1`. Tiến trình v2 tiếp tục ở khóa chính. Sơ đồ bản lưu cũ và mốc khôi phục mã hỗ trợ quay về 0.2.6 bằng bản sao v1.

Thống kê tuần dùng các kỳ lặp đã đến lịch từ thứ Hai đến hôm nay. Ngày nghỉ, buổi bỏ qua và thời gian tạm dừng được loại khỏi lịch dự kiến. Số việc theo ngày tính các lần đã ghi trong sổ thưởng, kể cả mục tiêu một lần. Thời gian tập trung v2 lấy số phút đã hoàn thành theo phiên. Với phiên cũ có EXP chạm trần, tổng kết ngày có thể chỉ xác định mức tối thiểu. Tổng phút toàn hành trình vẫn lấy từ số giây đã lưu.

Các hàm thống kê đọc theo ngày và kỳ từ sổ giao dịch, có thể dùng lại cho báo cáo tháng và năm. Các hệ thống chiến đấu, khám phá và tu luyện tiếp tục đọc tài nguyên hiện có. Bí cảnh, chế tạo và đột phá có thể dùng cùng nguyên tắc ghi thưởng và đọc điều kiện khi các tính năng đó được triển khai.

## Tu luyện 0.2.8

**Bế quan** mở từ HUD ngay khi tạo nhân vật, cũng như ở Linh Thụ Bạch Hoa và khu tu luyện. Pomodoro dùng các mốc 15, 25, 45, 60, 90 phút hoặc mốc tùy chỉnh. Chế độ Liên tục đếm lên và dừng khi người chơi kết thúc hoặc chạm 120 phút. Người chơi chủ động bắt đầu nghỉ và có thể điều chỉnh 1–30 phút. **Ngộ đạo**, **Luyện thể** và **Dưỡng tâm** mở mẫu nhiệm vụ Học tập, Sức khỏe và Tinh thần với các thuộc tính hiện có. **Tĩnh dưỡng** mở đồng hồ nghỉ.

Mỗi lần chạy có mã phiên và mã tab điều khiển. Thời gian lấy từ đồng hồ thực, với mốc lưu khoảng 5 giây khi trình duyệt có thể chạy. Mức dung sai tối đa 75 giây cho nhịp tab nền thông thường. Khi trình duyệt ngắt lâu hoặc một tab khác mở phần khôi phục, phiên giữ thời gian đã lưu và đưa chênh lệch vào phần chờ xác nhận. Phiên 0.2.7 còn dang dở cũng đi vào bước xem lại. Người chơi có thể xác nhận, tiếp tục từ mốc đã lưu hoặc bỏ phiên. Khi đóng trang, ứng dụng thử lưu và tạm dừng phiên. Web Locks tuần tự hóa giao dịch ở trình duyệt hỗ trợ. Mỗi mã phiên có đúng một khóa thưởng.

Một lần Bế quan có thể gắn với một nhiệm vụ. Mục tiêu đo theo phút nhận số phút thực sự xác nhận, giới hạn bởi tiến độ còn thiếu trong kỳ chọn khi bắt đầu. Nhiệm vụ khác ghi liên kết trong lịch sử để người chơi tự ghi số lượng, tỷ lệ hoặc bước. Tài nguyên thưởng tiếp tục đi vào sổ hiện có. Linh lực có thể dùng ở các hành động chiến đấu hiện hành. Công pháp, bí cảnh và đột phá có thể đọc cùng nguồn tài nguyên khi được triển khai.

Danh hiệu thời gian tích lũy mở ở 1, 5, 10, 25, 50, 100, 250, 500 và 1.000 giờ. Danh hiệu hiển thị trong hồ sơ dựa trên tổng thời gian đã xác nhận. Lam Ngọc Pháp Y giữ điều kiện 30 phút. Nghỉ ngơi không làm giảm tổng thời gian hoặc thành quả.

## Phiên 3.0 · Thanh Trúc Lâm

Từ cổng Thôn Khởi Nguyên hoặc bản đồ Khám phá, lữ khách đã đeo kiếm có thể vào bãi đất bên suối. Đi bộ bằng WASD hoặc phím mũi tên và chọn quái bằng con trỏ hoặc tên trên HUD. Hỗ trợ bốn nút di chuyển giữ tay và bốn kỹ năng bấm được trên màn hình cảm ứng. Tự chiến chỉ áp sát và dùng Kiếm kích. Người chơi quyết định thời điểm hộ thể, phóng kiếm khí hoặc né.

Thanh Lang đuổi nhanh và vồ sau một khoảng báo đòn ngắn. Trúc Lâm Yêu chịu đòn tốt và báo lâu trước cú quét diện rộng. Cả hai khóa vùng tấn công tại vị trí lữ khách khi bắt đầu báo đòn. Rời vùng báo hoặc dùng Bộ Pháp trước khi trúng đòn. Hộ thể giảm sát thương còn nhận khi đứng trong vùng.

Mỗi quái chỉ thưởng EXP và linh thạch ở lần hạ đầu tiên, kể cả khi sau đó rút lui hoặc thua. Có thể về làng ở bất kỳ thời điểm nào. Mỗi lần vào bắt đầu với sinh mệnh đầy và dùng chỉ số trang bị hiện tại. Vị trí trong trận, đối thủ và thời gian hồi được dựng lại khi vào. Nếu tải lại trang, lữ khách trở về làng với phần thưởng đã ghi và linh lực đã dùng. Các ải theo lượt vẫn truy cập từ bản đồ.

## Phiên 3.1 · Võ học và pháp thuật

Liên kích theo nhịp chuẩn bị, chạm đòn, thu chiêu. Người chơi có thể đệm đòn khi đang thu kiếm. Né ngắt nhịp và hủy đòn chưa chạm; chi phí của chiêu đã khởi động vẫn được ghi. Thanh Phong Kiếm Khí dừng ở vật cản hoặc mục tiêu đầu tiên. Hộ Thể hiện thời gian và phần đỡ đòn. Lạc Diệp Trảm đánh nhiều mục tiêu trong cung. Thiên Lôi Quyết và Hàn Băng Quyết hiện pháp trận tại điểm đã khóa; có thể chọn đất hoặc chọn quái. Choáng ngắt gồng đòn và làm chậm kéo dài bước tiếp cận.

Mở Võ học từ bản đồ để học và gắn chiêu. Kiếm kích và Thanh Vân Bộ giữ ô 1 và 4; các ô khác có thể hoán đổi. Tự chiến có bốn chính sách và chỉ dùng chiêu được cho phép. Bấm di chuyển hoặc ra chiêu để giành lại điều khiển.

Tham khảo nguyên lý từ [phản hồi và khả năng đọc hiệu ứng Diablo IV](https://news.blizzard.com/en-us/article/23746639/diablo-iv-quarterly-updatedecember-2021), [nhịp võ học Lost Ark](https://www.playlostark.com/en-us/news/articles/breaker-breakdown) và [ngắt động tác trong Where Winds Meet](https://www.wherewindsmeetgame.com/news/official/1113PathBalance.html). Tư thế, quy tắc và hình ảnh của Thiên Mệnh được xây dựng riêng.

## Phiên 0.3.3 · Ngộ Linh và cảnh giới

Căn cơ dùng EXP từ công việc đã ghi nhận, số phút Bế quan xác nhận và đóng góp nhỏ của Tâm cảnh. Tu vi giữ nguyên khi tiêu linh lực. Cấp độ giữ công thức EXP tổng. Các đường nhập đạo dùng mục tiêu, tập trung hoặc kết hợp. Phàm Nhân dùng các hệ thống hiện có và chủ động chọn thời điểm nhập đạo.

Người giữ đèn dẫn lữ khách đến Linh Thụ Bạch Hoa. Lời cảm ngộ ghi ý định Sức mạnh, Tri thức, Tự do hoặc Hòa hợp. Chọn chủ động đột phá khi đủ căn cơ luôn thành công. Cảnh giới, lựa chọn và số tu vi lúc nhập đạo được ghi trước khi chạy trình diễn. Bỏ qua, tải lại hoặc xác nhận trùng vẫn giữ một dấu mốc. Cảnh giới đã đạt được lưu kể cả khi hoàn tác mục tiêu về sau.

Luyện Khí thêm sinh mệnh và phòng ngự, danh xưng, lớp linh khí, lời thoại và Dấu mạch Bạch Hoa. Dấu mạch cho phép ghi manh mối và tiếp cận Hàn Băng Quyết qua Võ học. Lối Tĩnh tu dẫn khí dùng chung tài nguyên và cách xác nhận của Bế quan. Bốn giai đoạn Luyện Khí biểu thị các mốc tu vi. Trúc Cơ về sau sẽ cần một trải nghiệm riêng.

## Phiên 0.3.3b · Lịch Tuần và mục tiêu dài hạn

Từ **Nhiệm vụ tuần**, lữ khách tạo chỉ tiêu trong tuần đang xem. Ngày bắt đầu và hạn nằm trong tuần đã chọn. Các lịch tuần lặp từ bản cũ vẫn có kỳ riêng. Khi xem tuần đã qua, tiến độ và khoản ghi vẫn hiển thị. Sao chép lập một kỳ mới, còn chuyển phần việc chưa làm lập chỉ tiêu bằng phần còn lại hoặc chỉ giữ những bước chưa đánh dấu. Cả hai bắt đầu ở 0.

Từ **Dài hạn**, lữ khách chọn tháng, quý, năm, nhiều năm, hạn tùy chỉnh hoặc không thời hạn. Khi tạo mới, có thể nhập cột mốc hoặc dùng các mức 25%, 50%, 75% và đích. Mỗi mốc có ngân sách theo công thức đang dùng. Màn chi tiết hiển thị lý do, ghi chú, tiến độ, nguồn góp và khoản đã nhận.

Nhiệm vụ định lượng nhận đóng góp theo kiểu đo tương thích. Giờ và phút quy về phút trong bản lưu. Công việc ngày có thể góp một số đơn vị cố định khi hoàn thành hoặc chuyển số đo thực tế theo từng lần ghi. Tuần chuyển tiến độ cùng đơn vị lên Dài hạn. Nhiệm vụ có các bước vẫn ghi bằng đánh dấu từng bước. Mỗi nguồn có một tuyến đi lên. Đổi liên kết áp dụng cho lần ghi mới. Sổ giữ các tuyến cũ để xem và hoàn tác đúng nguồn.

Ở Thôn Khởi Nguyên, mô phỏng chuyển động chạy bước 1/120 giây và dựng khung hình nội suy. Gia tốc ngắn vào tốc độ đi hoặc chạy. Thả phím dừng ngay. Chạm địa điểm làm mới đường, phím điều hướng ngắt đường tự đi và khoảng ngắt tab được bỏ khỏi chuyển động. Đường đi ưu tiên đoạn thẳng khi kiểm tra được toàn bộ đường tránh vật cản.

## Phiên 0.3.4 · Khám phá và nhân duyên

Từ Cổng làng, **Dạo Thanh Trúc Lâm** mở lối đi tự do trên địa hình hiện có. Người chơi theo tiếng suối, tìm dấu vết hoặc quay về thôn qua nút **Về làng**. Bản đồ lối dạo chỉ hiện tên địa điểm khi đã quan sát và ghi vào Thiên Địa Ký. Manh mối cho một vùng tìm kiếm gần đúng.

Tạ Vân, bia cổ và vạt cây có kết quả lưu theo lựa chọn. Giúp Tạ Vân mang lại một lần gặp mới ở làng. Bia mở thêm đối thoại với An. Thảo mộc nối với Hõm Tĩnh Vân, nguồn linh lực nhỏ hoặc câu chuyện giữ giống của Lâm. Xem [Kỳ ngộ](ENCOUNTER_DESIGN.md), [Nhân duyên](RELATIONSHIP_DESIGN.md) và [Bối cảnh Tây Lĩnh](WORLD_LORE.md).

## Phiên 0.3.4a · Ba nhánh Thanh Trúc Lâm

Từ cổng làng, lối dạo đi qua sườn đất hẹp đến một ngã rẽ. Nhánh tây qua cầu đá tới bờ suối dưới cây cổ thụ. Nhánh bắc men vách đến nền di tích và bia. Nhánh đông luồn qua trúc tới vạt linh thảo và chỗ nghỉ kín gió. Cổng làng có lối vào bãi giao chiến với nhãn cảnh báo riêng.

Đi bộ bằng bàn phím hoặc bấm vào đường để tự tìm lối. Khi tới đủ gần và có đường tiếp cận, nút tương tác xuất hiện. Lần phát hiện đầu tiên hiện dấu ghi vào Thiên Địa Ký. Sổ hành trình, Tập trung, Nhật ký và bản đồ mở ngay trên lối dạo, giữ nhân vật ở chỗ đang đứng.

## Phiên 0.3.5 · Chiều sâu trong hai khu vực

Bãi giao chiến có tuần rừng, lượt Tinh Anh và Thanh Lang Vương. Đọc hình báo đòn là cơ sở để chọn né, Hộ Thể hay khống chế. Người chơi đã có thành quả thực tế và mở khám phá có thể học Thủy Tức qua câu chuyện bên dòng nước. Kỹ năng làm dày thêm lựa chọn chiến đấu mà vẫn giữ được giá trị của điều tra và nhân duyên.

- [Thiết kế chiến đấu](COMBAT_DESIGN.md)
- [Thiết kế cơ duyên](ENCOUNTER_DESIGN.md)

## Phiên 0.3.6 · Chuyến đi và trưởng thành

Mục tiêu nhân sinh và thời gian tập trung tiếp tục cung cấp nền sức mạnh. Vào rừng bằng lối dạo an toàn để mở địa điểm và kỳ ngộ. Người chơi tự chọn vào bãi giao chiến từ lối dạo hoặc cổng làng. Các đối thủ tuần tra từ điểm xuất phát của bãi và chỉ xuất hiện lại khi vào một lượt mới.

Vượt cả lượt mới ghi chiến lợi phẩm. Thanh Lang cho Nanh Thanh Lang và Trúc Lâm Yêu cho Mộc tinh. Hai nguyên liệu pha thuốc hồi tối đa 12 sinh mệnh tại chỗ. Người chơi cũng có thể về làng dưỡng thương. Vết thương và linh lực tiêu hao đi theo nhân vật khi rút lui, thất bại hoặc tải lại. Lần đầu thắng vẫn là nguồn EXP, linh thạch và trang bị theo từng đối thủ.

Sổ hành trình có mục Nhập vai riêng. Chuyến đi đầu tiên lấy tình trạng từ Thiên Địa Ký và mốc thắng Thanh Lang, Trúc Lâm Yêu. Chuẩn bị đường dài lấy từ nguyên liệu từng thu, lần dùng thuốc và đột phá Luyện Khí. Trang này chỉ đọc dấu mốc phát sinh từ hành động trong game.

## Phiên 0.3.7 · Cơ duyên và nhân quả

Các cuộc gặp tiếp tục đi qua cùng dữ liệu địa điểm, lựa chọn và Thiên Địa Ký. Địa điểm gần nhân vật mở hội thoại. Một lựa chọn có thể ghi vật phẩm, ký ức, manh mối, điều kiện quay lại hoặc rời đi. Các nhánh dùng dấu mốc cụ thể như kiếm đã nhặt và Thanh Lang đã được giúp. Nhân vật có thể về làng, tải lại, rồi tiếp tục từ đúng bước hội thoại.

Mỗi lần sửa, nhặt hoặc dùng vật phẩm cập nhật một giao dịch. Khoản chi sửa kiếm trừ từ linh thạch đã ghi. Hoàn tác một mục tiêu đã tài trợ việc sửa không thu hồi kiếm. Số linh thạch dùng được tính từ tổng thu sau chi phí và không xuống âm. Nanh, Mộc tinh và thuốc dưỡng thương tiếp tục dùng công thức hiện có.

Lá Ngưng Lộ chia số lượng giữa hai mục đích là dưỡng thương và giúp Thanh Lang. Người đã ghi dấu kiếm cần một thanh kiếm đang dùng, cùng mười phút tập trung hoặc chiến thắng Thanh Lang để thực hành. Lạc Diệp Trảm tiếp tục học và gắn từ bảng Võ học. Nhịp Tĩnh Vân dùng mốc tu vi hiện có.

## Phiên 0.3.8 · Trang bị và pháp bảo

Vũ khí cho lựa chọn giữa lực đòn và thời gian thu thế. Y phục có thể tăng phòng ngự hoặc giới hạn sinh mệnh. Giày tác động bước thường ở bãi trúc. Ngọc bội và pháp bảo có ô riêng. Ô pháp bảo xuất hiện khi nhập Luyện Khí. Điều kiện nhận Tĩnh Vân Ngọc nối lời chỉ của An, Nhịp Tĩnh Vân và phiên tập trung đã xác nhận với Hộ Thể.

Sạp của Lâm bán Thanh Y, Đào rèn Hắc Thiết và dùng nguyên liệu tuần rừng làm giày. Người chơi chọn dùng nanh và Mộc tinh cho hồi phục tức thời hay chế tác để sử dụng lâu dài. Khi một giao dịch hoàn tất, túi đồ và Sổ hành trình đọc từ cùng dữ liệu đã lưu. Các chương về trang bị trong [báo cáo 0.3.8](RELEASE_0.3.8.md) ghi nguồn từng món và điều kiện sử dụng.

## Phiên 0.3.9 · Tu đạo

Công pháp thay đổi cách nhân vật vận dụng thành quả đang có. Dẫn Khí hỗ trợ căn cơ, Thanh Mộc tận dụng vật phẩm hồi phục và Thiết Cốt hỗ trợ chịu đòn. NPC và tàn quyển mở đường học, hồ sơ cho chọn một công pháp. Bế quan khóa lựa chọn từ đầu phiên và ghi tu vi khi thời gian được xác nhận. Người chơi giữ tu vi đã ghi khi đổi sang lối khác.

Luyện võ đòi hỏi hành động có tác dụng trong tình huống chiến đấu. Dấu luyện theo ngày và dấu cảm ngộ khóa vào dữ liệu chiến thắng hoặc kỳ ngộ. Khai Mạch xét công pháp, Dấu mạch, tu vi và các bậc thuần thục theo giai đoạn. Bậc đã đạt lưu riêng với chỉ số căn cơ hiện tại. [Báo cáo 0.3.9](RELEASE_0.3.9.md)

## Vấn Đạo 0.4.0

Đường tu trưởng thành qua cơ duyên và được chọn trong hồ sơ sau khi lĩnh ngộ. Mỗi chủ tu đem một lựa chọn chiến thuật vào Thanh Trúc Lâm. Người chơi vẫn phối hợp công pháp, võ học và trang bị đã có. [Điều kiện và quy tắc ba đạo](CULTIVATION_PATHS.md)

## Bản vá 0.4.0a · Khôi phục hình ảnh bãi trúc

Cảnh bãi trúc chờ tải và giải mã đủ nền, cảnh vật và atlas hoạt ảnh của trận rồi mới mở lệnh điều khiển, có thanh tiến độ, nút thử lại khi ảnh lỗi và đường thoát. Thử đạo trong Vấn Đạo chọn được Tuần rừng, Tinh Anh hoặc Vương và dùng chung bộ nạp, renderer, camera, điều khiển, AI và va chạm với trận chính. Bổ sung ký hiệu Hàn Băng và tín hiệu HUD cho liên kích, Kiếm Thế, Choáng Băng Lôi và mục tiêu Hộ Thể Phản Kích.

## Kiếm đạo 0.4.1 · Lấy kiếm chứng đạo

Chủ tu Kiếm đạo dùng thanh năm võ học và tùy chọn tự chiến riêng (`martial.sword`), giữ nguyên cấu hình chung và dấu luyện khi đổi đường tu. Kiếm kích trúng tích một nhịp Kiếm Thế, phản công sau né bằng Thanh Vân Bộ tích hai nhịp; đủ ba nhịp mở Kinh Hồng Nhất Kiếm. Bài học tại vách đá cho vào lượt thử mượn trước khi lĩnh ngộ, có bảng bảy mục thực hành đọc trực tiếp từ sự kiện trúng/né thật. Thanh Phong Kiếm Truyền tại vách đá mở công pháp **Thanh Phong Kiếm Quyết** (kéo dài cửa sổ Kiếm Thế theo Bế quan đã xác nhận), còn Thanh Vân mở ngoại trang **Thanh Phong Kiếm Bào** sau khi lĩnh ngộ Kiếm đạo. [Chi tiết và số đo 0.4.1](RELEASE_0.4.1.md)
