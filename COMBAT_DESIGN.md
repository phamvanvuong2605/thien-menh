# Chiến đấu ở Thanh Trúc Lâm

## Kiểm tra nền 0.3.4a

Kiếm kích có ba nhịp ra đòn, cửa sổ giữ chuỗi và đệm lượt. Kiếm khí bay thật và dừng ở vật cản. Lạc Diệp Trảm quét cung phía trước. Thiên Lôi Quyết khóa điểm đất và ngắt chuẩn bị. Hàn Băng Quyết giảm tốc, làm mới thời hạn. Hộ thể giảm sát thương và Thanh Vân Bộ miễn trúng trong lúc lướt. Vùng báo đòn của hai quái dùng cùng hình tròn đặt ở vị trí đầu của người chơi. Bãi trống có điểm đầu riêng cho giao chiến. Tự chiến đã có danh sách chiêu cho phép và giới hạn 24 giây.

## Nhịp giao chiến 0.3.5a

| Võ học | Vai trò |
| --- | --- |
| Kiếm kích | Ba thế cận chiến. Sát thương phát lúc lưỡi kiếm chạm tầm đánh. |
| Thanh Phong Kiếm Khí | 2 linh lực. Đạn có đuôi và hướng theo đối thủ đã chọn hoặc điểm đất ngắm bằng chuột. |
| Lạc Diệp Trảm | 2 linh lực. Quét nhiều mục tiêu trong cung trước mặt. |
| Thiên Lôi Quyết | 3 linh lực. Sét giáng vùng khóa và cắt đòn đang chuẩn bị nếu đòn đó có thể bị ngắt. |
| Hàn Băng Quyết | 2 linh lực. Băng kết trên đất, giảm tốc đi và tốc độ lao của quái. |
| Linh Khí Hộ Thể | Miễn phí linh lực. Duy trì 1,35 giây, sát thương sau phòng ngự nhân 0,42 rồi làm tròn lên. |
| Thanh Vân Bộ | Miễn phí linh lực. Né trong 0,23 giây. Né đúng vùng báo đòn cho 1,15 giây để phản công với kiếm, cộng 4 sát thương đòn trúng đầu tiên. |

Thanh Lang tuần tra và dạt sườn khi vồ hụt. Trúc Lâm Yêu di chuyển chậm, xen Quật Rễ quanh thân. Tinh Anh vận dụng Rượt Trúc, báo một đường lao, rồi để hở thế. Thanh Lang Vương đổi giai đoạn ở nửa sinh mệnh. Vòng Chấn Sơn báo hình vành, cho phép đứng sát tâm hoặc chạy ra ngoài. Viền vàng cho biết đòn này không bị ngắt bằng choáng. Tự chiến giữ lựa chọn chiêu đã lưu, dừng dưới 23% sinh mệnh, khi mất tiêu điểm hoặc khi người chơi giành lại điều khiển.

Thắng Tinh Anh trao Ngọc Trúc, thắng Thanh Lang Vương trao Áo Huyền Lâm, đều là trang bị đã có công dụng. Tiến độ tuần rừng cũ mở lượt Tinh Anh. Mỗi lượt ghi EXP, linh thạch và trang bị một lần. Thua hoặc rời trận có thể thử lại và giữ thành tựu ngoài trận.

## Tham khảo nguyên lý

- Đọc hình báo, nhịp phản công và chức năng khống chế để tạo quyết định trong trận. [Lost Ark Academy](https://www.playlostark.com/en-us/news/articles/lost-ark-academy-etiquette)
- Tách bản sắc quái và phản hồi sát thương bằng chuyển động, âm thanh và dấu hiệu dễ đọc. [Diablo IV](https://news.blizzard.com/en-us/article/23189677/diablo-iv-feature-overview)
- Tạo nhiều tình huống từ một nhóm kỹ năng nhỏ. [Hades](https://www.supergiantgames.com/blog/hades-faq/)
- Dùng chuyển giai đoạn và vị trí an toàn để thử kỹ năng. [Path of Exile 2](https://store.steampowered.com/app/2694490/Path_of_Exile_2/)

## 0.3.5c · Nhịp vào đòn và tiếp đất

| Hiện tượng trên 0.3.5 | Điều chỉnh |
| --- | --- |
| Delta và hit-stop làm nhịp di chuyển thay đổi khi tốc độ vẽ thay đổi. | Chia bước mô phỏng 120 Hz, nội suy người và quái. Hit-stop 45 ms giữ tư thế người đánh và mục tiêu. Hồi chiêu, AI và tài nguyên vẫn theo đồng hồ trận. |
| Kiếm kích giữa hai tư thế, dễ hụt cửa sổ đệm sau một lần bấm. | Ba thế có khung vào đòn, chạm, thu, sẵn sàng. Bấm gần cuối động tác có thể đệm lượt tiếp theo. |
| Lướt có thể ngắt cả khoảnh khắc cần đọc là đã vung kiếm. | Kiếm kích được phép rút rất sớm trước khi vung. Từ lúc bắt đầu vung đến 52 ms sau khi chạm, nút lướt chờ cửa sổ thu đòn. |
| Giao dịch linh lực giữ cả thế giới đứng. Góc ngắm Kiếm Khí bị thay bằng chọn tự động. | Tư thế chuẩn bị bắt đầu ngay. Đòn trả phí chỉ gây sát thương sau khi giao dịch xác nhận. Chọn điểm đất giữ hướng ngắm. |
| Quái dùng chung ảnh bước và ảnh trúng đòn. | Bốn đối thủ có atlas đứng và hai bước riêng. Khung phản ứng, chuẩn bị, lao và choáng dùng theo trạng thái. |

Lạc Diệp Trảm vẽ cung trên đất theo cùng góc tấn công, còn tia kiếm vẽ cao hơn mặt đất. Kiếm Khí lấy mẫu đuôi theo quãng đường. Thiên Lôi có lôi tụ tại điểm khóa. Hàn Băng duy trì dấu tinh thể khi chậm. Hộ Thể có mặt khiên, tiếng hấp thụ và vòng tan. Thanh Vân Bộ giữ tàn ảnh theo hướng lướt. Chế độ nhẹ giữ cảnh báo và thời điểm chạm. Cài đặt rung độc lập với chuyển động.

HUD là một lớp trên Canvas với phím trong từng ô chiêu. Q chuyển mục tiêu, Shift chạy. Chọn đối thủ hoặc nhập di chuyển đặt lại tự chiến. Camera kéo nhẹ về mối đe dọa hiện diện. Cảnh người chơi và mối nguy dùng cùng phép chiếu với vùng va chạm.

Lượt tập ở Cổng làng dùng bãi tuần rừng và bảy võ học theo trang bị chiêu đã có. Có thể mượn một thanh kiếm cơ bản và 10 linh lực mỗi lượt. Lượt tập lưu sự kiện vào và ra. Chi phí và chiến lợi phẩm trong lượt tập chỉ nằm trong trạng thái của bãi.
