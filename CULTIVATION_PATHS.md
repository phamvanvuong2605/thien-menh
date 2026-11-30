# Vấn Đạo trong Thiên Mệnh 0.4.0

Kiếm đạo dùng cơ chế và thanh võ học mới kể từ 0.4.1. [Hướng dẫn Kiếm đạo hiện tại](RELEASE_0.4.1.md)

Vào Hồ sơ nhân vật và mở **Vấn Đạo**. Ba nút đầu bảng cho xem trước mỗi cơ chế. Chọn **Thử** để vào cùng bãi trúc và thử cả võ học chưa lĩnh ngộ. Sau khi học qua cơ duyên, có thể chọn chủ tu hoặc trở về lối tu tự do từ bảng này khi đã rời trận.

| Đạo | Nguồn lĩnh ngộ | Cách chơi tại bãi trúc | Đánh đổi |
| --- | --- | --- | --- |
| Kiếm | Vách đá có dấu kiếm. Chép dấu, thực hành nhịp thu kiếm rồi lắng nghe bài tiếp nối. Điều kiện thực hành cũ là trang bị kiếm và đã tập trung 10 phút hoặc thắng Thanh Lang. | Ba Kiếm kích liên tiếp thực sự trúng, hoặc một Kiếm kích phản công sau né, mở Kiếm Thế trong 2,4 giây. Đòn chạm đầu tiên của Lạc Diệp hoặc Kiếm Khí được 5 sát thương cộng thêm trước thế thủ. | Hồi mở thế 5 giây. Cần vào tầm để mở thế và dùng thêm một chiêu trả linh lực để tận dụng. |
| Pháp | Linh Thụ Bạch Hoa. Sau Ngộ Linh, ghi Dấu mạch Bạch Hoa rồi học bài dẫn lôi tại bia. | Hàn Băng làm chậm, Thiên Lôi tiêu chậm và cộng 0,26 giây choáng trước kháng. Cả hai chiêu tốn 5 linh lực. | Hồi riêng 6 giây trên mỗi mục tiêu. Thiên Lôi vẫn theo hồi chiêu gốc. Đòn không thể ngắt giữ nguyên, và tiêu sương sớm bỏ phần làm chậm còn lại. |
| Thể | Lò rèn. Thắng tuần rừng, gặp Đào, học Thiết Cốt Công rồi hỏi Đào về cách giữ thế. | Hộ Thể thực sự giảm sát thương trong 0,7 giây từ lúc kích hoạt thì mở 1,65 giây phản kích. Kiếm kích đầu tiên lên đúng kẻ tấn công được 4 sát thương cộng thêm trước thế thủ. | Hồi 5,5 giây. Phần sát thương lọt qua vẫn trừ HP. Kéo dài Hộ Thể bằng pháp bảo hay thuần thục không kéo dài cửa sổ canh đòn. |

Kiếm Sắt Thanh Khê giảm thời gian thu Lạc Diệp. Thanh Trúc Ngoa hỗ trợ giữ cự ly. Tĩnh Vân Ngọc kéo dài Hộ Thể, còn Thiết Cốt Công tăng phòng ngự. Dẫn Khí Quyết vẫn tích tu vi qua tĩnh tu và Thanh Mộc Dưỡng Khí Quyết hỗ trợ hồi phục qua vật phẩm đã có. Dùng một công pháp và một chủ tu cùng lúc. Võ học tương thích vẫn có thể học và gắn theo điều kiện cũ. Các chỉ số nền trước và sau đổi đạo giống nhau, vì tác dụng của chủ tu nằm ở điểm chạm và thời cơ.

## Lưu trữ và thử nghiệm

`paths.learned` giữ toàn bộ đạo đã học và `paths.active` giữ một lựa chọn chủ tu. Bản lưu v2 trước đó được đọc trực tiếp. `Cài đặt → Tải bản trước Vấn Đạo 0.4.0` xuất dữ liệu trước lần lĩnh ngộ đầu tiên. Mốc nguồn `pre-v0.4.0` trỏ tới 0.3.9.

Thử đạo dùng 38 HP, 13 công kích, 4 phòng ngự, 8 tốc độ, 12 linh lực và cùng bảy ô võ học mượn trên bãi trúc hiện có. Lượt thử tồn tại trong bộ nhớ. Các giao dịch thưởng, tiêu hao, vết thương và độ thuần thục thuộc tiến trình thật.

## Đối chiếu mô phỏng

Chạy `node tools/path-benchmark.js` để xem 18 lượt ở 120 bước/giây. Mỗi cặp dùng cùng bản đồ, chỉ số và chiến thuật tương ứng, bật hoặc tắt chủ tu. Script tự điều khiển theo dấu báo đòn và có thể chọn hành động theo trạng thái cơ chế. Đây là số đo của mô phỏng.

| Cấu hình có chủ tu | Tuần rừng · giây / HP / linh lực đã dùng | Tinh Anh · giây / HP / linh lực đã dùng | Vương · giây / HP / linh lực đã dùng |
| --- | --- | --- | --- |
| Kiếm | 5,15 / 36 / 2 | 6,32 / 22 / 2 | 16,87 / 26 / 6 |
| Pháp | 4,63 / 36 / 5 | 7,13 / 32 / 5 | 18,81 / 30 / 10 |
| Thể | 5,58 / 36 / 0 | 6,73 / 22 / 0 | 17,08 / 18 / 0 |

- Script thắng mọi lượt, gồm Thanh Lang và Trúc Lâm Yêu trong cùng lượt tuần. Kiếm Thế xảy ra 1, 1, 3 lần ở ba kịch bản có chủ tu. Thể đạo phản kích 1, 1, 2 lần và chặn 12 sát thương bằng Hộ Thể khi đấu Vương.
- Choáng liên tục dài nhất của Pháp là 0,99 giây ở Tinh Anh. Đấu Vương, cộng hưởng đổi lợi thế làm chậm lấy thêm tổng cộng 0,35 giây choáng và hoàn thành chậm hơn phép đối chứng. Giữ sương hay dẫn lôi là một quyết định theo thời điểm và đối thủ.
- Hộ Thể giảm đòn và phản kích tạo cơ hội tiết kiệm linh lực. Trong kịch bản canh Hộ Thể trước Vương, cấu hình Thể còn ít HP hơn hai cấu hình né chủ động. Hiệu ứng mở thế của ba đạo không cộng dồn. Không có hồi sinh mệnh hay hoàn linh lực từ các hiệu ứng mới.

## Phạm vi tiếp theo

Hồn đạo, Trận đạo và Ngự thú đạo thuộc lộ trình. Cấu hình hiện tại tách sổ lĩnh ngộ, công pháp, võ học, trang bị và quy tắc chạm trong trận để sau này thêm chuyên tinh, kiêm tu và truyền thừa. Chất lượng hoạt ảnh, bố cục trên điện thoại và cảm giác điều khiển cần nghiệm thu trực tiếp.

## Nghiệm thu 0.4.0a

Trong **Hồ sơ nhân vật → Vấn Đạo**, chọn một đạo và **Đối thủ thử đạo**. Tuần rừng, Tinh Anh và Vương dùng chung cảnh, hoạt ảnh, điều khiển và đánh dấu đòn với trận chính. Nếu tải ảnh chậm, chờ thanh chuẩn bị hoàn tất. Nếu có lỗi ứng dụng sẽ hiện **Thử tải lại** và nút quay về.

1. Với Kiếm đạo, chọn **Tuần rừng**. Đánh trúng ba Kiếm kích liền mạch, hoặc né và đáp lại bằng Kiếm kích. Quan sát bộ đếm Kiếm Thế rồi dùng ô Lạc Diệp hoặc Kiếm Khí đang sáng.
2. Với Pháp đạo, chọn **Tinh Anh**. Chọn đối thủ, dùng ô 7 để làm chậm rồi dùng ô 6. Quan sát Chậm chuyển sang **Choáng Băng Lôi** và linh lực mượn giảm từ 12 xuống 7.
3. Với Thể đạo, chọn **Vương**. Bấm ô 3 gần thời điểm đòn chạm. Quan sát sát thương đã chặn và vạch vàng dưới chân kẻ tấn công. Chọn kẻ này, đánh trả bằng ô 1 trước khi hết giờ.
4. Về Vấn Đạo. Kiểm tra đạo chủ tu và tài nguyên thật. Vào trận từ cổng làng, quay về và tải lại. Trong lần mở mới, kiểm tra mặt đất và hình thể quái đều xuất hiện trước khi điều khiển.

### Cân bằng trong mô phỏng

Mỗi ô theo thứ tự **giây / HP còn / linh lực đã dùng / DPS hiệu dụng / số lần dùng cơ chế thành công**. Ba cấu hình dùng cùng một bộ chỉ số. Kết quả 12 linh lực khớp số đo trước bản vá. Các giao dịch và thông số chiến đấu giữ nguyên.

| Cảnh và linh lực ban đầu | Kiếm | Pháp | Thể |
| --- | --- | --- | --- |
| Tuần rừng · 12 | 5,15 / 36 / 2 / 12,62 / 1 | 4,63 / 36 / 5 / 14,05 / 1 | 5,58 / 36 / 0 / 11,66 / 1 |
| Tinh Anh · 12 | 6,32 / 22 / 2 / 11,08 / 1 | 7,13 / 32 / 5 / 9,82 / 1 | 6,73 / 22 / 0 / 10,40 / 1 |
| Vương · 12 | 16,87 / 26 / 6 / 8,30 / 3 | 18,81 / 30 / 10 / 7,44 / 2 | 17,08 / 18 / 0 / 8,20 / 2 |
| Tuần rừng · 0 | 5,58 / 36 / 0 / 11,66 / 0 | 5,58 / 36 / 0 / 11,66 / 0 | 5,58 / 36 / 0 / 11,66 / 1 |
| Tinh Anh · 0 | 6,73 / 22 / 0 / 10,40 / 0 | 6,73 / 22 / 0 / 10,40 / 0 | 6,73 / 22 / 0 / 10,40 / 1 |
| Vương · 0 | 17,41 / 22 / 0 / 8,04 / 0 | 17,41 / 22 / 0 / 8,04 / 0 | 17,08 / 18 / 0 / 8,20 / 2 |

Pháp hoàn thành lượt hai quái nhanh nhất khi có linh lực, còn Kiếm nhanh nhất với hai thủ lĩnh trong lần đo này. Thể vẫn mở được phản kích ở 0 linh lực và hoàn thành lượt Vương nhanh hơn hai cấu hình kia, với HP còn thấp hơn. Thiết kế Kiếm đòi hỏi nối nhịp và chọn chiêu tiêu thế. Pháp phải giữ hai phép đủ gần nhau, chi đúng 5 linh lực và chọn vị trí. Thể phải đọc đòn, bật Hộ Thể gần lúc chạm rồi chọn lại đúng kẻ tấn công. Độ khó khi điều khiển tay còn chờ nghiệm thu.

Chạy `node tools/path-benchmark.js --json` và `node tools/path-benchmark.js --no-spirit --json` để lặp lại 36 lượt. Kết quả chỉ ghi mô phỏng engine, còn ảnh atlas là Canvas ngoại tuyến. Cổng xem trước không mở được cổng chuyển tiếp. Bản triển khai trên Chrome kiểm thử ở màn hình đăng nhập.
