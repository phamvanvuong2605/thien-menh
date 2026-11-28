# Kỳ ngộ 0.3.4

| Kỳ ngộ | Cách tìm | Nhánh có thể đi |
| --- | --- | --- |
| Gặp gỡ bên dòng suối | Bờ tây Thanh Trúc Lâm, kể cả khi chưa có kiếm | Giúp đưa Tạ Vân về thôn, hỏi để biết dấu vết người giữ nước, chỉ lối cạn, hoặc rời đi. |
| Bia đá vô danh | Di tích trên triền bắc. Lời kể ở bờ suối là một gợi ý. | Tự đọc lời ước, chép bia để đối chiếu cùng An hoặc hỏi An về người dựng bia. Có thể đóng hộp thoại trước khi chọn. |
| Linh thảo trong sương | Mé đông sau 15 phút tập trung đã xác nhận, một cột mốc dài hạn có thưởng hoặc nhập Luyện Khí | Hấp thu 3 linh lực một lần, để cây sống và tìm Hõm Tĩnh Vân, hoặc báo Lâm để cùng giữ giống. |

Tự đọc bia cần 10 phút tập trung đã xác nhận, Trí tuệ từ 2 hoặc Luyện Khí. Mọi lữ khách có thể hoàn thành câu chuyện của bia qua An. Hõm Tĩnh Vân mở cùng manh mối tìm được khi chọn giữ cây. Phiên tập trung tại đây dùng cùng đồng hồ, bước xác nhận và quy tắc kế toán với Tập trung trên HUD.

## Viết một kỳ ngộ

Nội dung nằm trong `game/encounter-data.js` và được xuất qua `game/content.js`. Một địa điểm có tọa độ, gợi ý, điều kiện xuất hiện và mã kỳ ngộ tùy chọn. Mỗi kỳ ngộ có mã ổn định, loại, nút mở đầu, quy tắc mở lại và các nút hội thoại. Một nút có thể tiếp tục ở lối dạo hoặc với cư dân ghi trong `at`. Lựa chọn trỏ đến nút tiếp theo và có thể thêm manh mối, mốc nhân duyên, phần thưởng và lời ghi cho thế giới.

Điều kiện là các nhóm “một trong những nhóm sau”. Các yêu cầu trong cùng một nhóm phải cùng đạt. Phiên này có điều kiện theo thời gian tập trung đã xác nhận, Trí tuệ, cột mốc, cảnh giới và manh mối. Có thể thêm điều kiện mới bằng hàm đọc trạng thái khi tông môn, nghề nghiệp, linh thú, công pháp hoặc truyền thừa có dữ liệu thật. Khi khảo sát bài mới, thêm khóa ổn định cho nội dung mới và giữ các khóa của nhánh đã phát hành để tải lại được bản cũ.

Mã xử lý so trạng thái gặp hiện tại với nút từ giao diện trước khi ghi. Bản lưu lưu đường lựa chọn và thời điểm. Nhật ký, manh mối, lần tái ngộ và thưởng lấy từ đường đã ghi. Một nút đã đi qua có thể đọc lại kết quả theo quy tắc `read`. Các cuộc gặp không phụ thuộc giờ đăng nhập hay làm mới bản đồ. Dấu chân đã ghi vẫn còn khi điều kiện mở ban đầu thay đổi.

## Tham khảo thiết kế

- Kỳ ngộ theo ngữ cảnh và lựa chọn có thể dẫn sang một quan hệ mới. [Tale of Immortal](https://store.steampowered.com/app/1468810/Tale_of_Immortal/).
- Dùng tiến trình tu luyện và tài nguyên đang có để giải quyết tình huống trong thế giới. [Amazing Cultivation Simulator](https://store.steampowered.com/app/955900/Amazing_Cultivation_Simulator/).
- Đặt câu chuyện trong địa hình và dùng manh mối có hướng để người chơi tự tìm. [Skyrim](https://elderscrolls.bethesda.net/en-US/skyrim).
- Cho cư dân có quan điểm riêng, chuyện đời và những thay đổi có thể ghi nhớ qua mỗi lần gặp. [Stardew Valley](https://www.stardewvalley.net/about/).
- Dùng hậu quả quan sát được và nội dung tiếp nối cho từng lựa chọn chính. [Baldur’s Gate 3](https://baldursgate3.game/news/community-update-25-ain-t-no-party-like-a-withers-party_100).
- Thay lời chào dựa trên điều người chơi đã làm và những cuộc đối thoại đã diễn ra. [Hades](https://www.supergiantgames.com/blog/hades-updates/).

## 0.3.5b · Truyền thừa của Người giữ nước

Tiểu cơ duyên gồm những cuộc gặp và phần thưởng ngắn đã có. Trung cơ duyên Người giữ nước dùng một chuỗi điều tra với kết quả bền vững. Đại cơ duyên mở hướng phát triển và truyền thừa dài hạn thuộc lộ trình.

Đã ghé bờ suối và có **Lời ước chia nước** hoặc lời kể **Người sửa máng vô danh** thì có thể đưa ghi chép cho Trưởng làng An, sau một mục tiêu có ghi nhận, 10 phút tập trung đã xác nhận hoặc Luyện Khí. An dùng lời thoại riêng nếu đã hỏi Tạ Vân về đường giữ nước hoặc biết lối nước cạn. Chỉ dấu tiếp theo được đánh dấu trong Thiên Địa Ký. Có thể điều tra ngay với những lựa chọn đã lưu của phiên trước, kể cả đã rời bờ suối.

| Cách giải quyết | Kết quả |
| --- | --- |
| Đọc rãnh | Ghi thứ tự mở máng theo lời ước và dẫn lượt đầu cho ruộng mới gieo. An ghi lại cách mở máng. |
| Thử sức | Vào bãi trúc từ phiến đá, vượt Tinh Anh rồi trở lại ghi chứng tích. Chiến thắng Tinh Anh đã ghi cũng đủ bằng chứng. An ghi chuyện người canh lối. |

Cả hai mở cùng **Thủy Tức**, một truyền thừa Thể đạo tăng Hộ Thể từ 1,35 lên 1,80 giây. Mỗi lựa chọn tặng một manh mối và mốc gặp gỡ khác nhau. Chọn đọc rãnh đủ để lĩnh ngộ. Lượt chiến đấu đóng theo cơ chế cũ và giữ vị trí khi quay về phiến đá trong phiên chơi hiện tại.

Dữ liệu hội thoại có bậc cơ duyên, nơi bắt đầu, điều kiện, các bước, kết quả và khóa truyền thừa. Có thể đọc lại kết quả đã ghi. Nút lựa chọn và phần thưởng dùng ID ổn định, nên việc tải lại hay bấm lặp không phát thêm thưởng.

Tham khảo cách gắn cơ duyên với lựa chọn trên đường tu luyện và cho nhiều hệ thống cùng đóng góp vào căn cơ. [Tale of Immortal](https://store.steampowered.com/app/1468810/Tale_of_Immortal/) · [Amazing Cultivation Simulator](https://store.steampowered.com/app/955900/Amazing_Cultivation_Simulator/)
