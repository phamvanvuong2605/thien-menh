# Thiên Mệnh 0.4.1 · Lấy kiếm chứng đạo

## Vào Kiếm đạo

Ở **Hồ sơ nhân vật → Vấn Đạo**, chọn **Kiếm đạo → Thử Kiếm đạo**. Có thể thử với đồ mượn từ đầu trò chơi. Bấm **Bài luyện kiếm** trên HUD để xem bảy mục. Bộ đếm chỉ ghi các đòn thực sự trúng hoặc lần né thành công.

Để lĩnh ngộ, đọc **Dấu kiếm trên vách đá** ở Thanh Trúc Lâm rồi thực hành nhịp đã chép. Mộc Kiếm mở từ mục tiêu thực tế đầu tiên. Bài thực hành cũ cần có kiếm đang trang bị kèm 10 phút tập trung đã xác nhận hoặc thắng Thanh Lang. Bài học tại vách cho vào lượt mượn trước khi chọn lĩnh ngộ. Người đã học có thể mở thanh Kiếm đạo ngay khi chọn chủ tu trong Vấn Đạo. Quay lại vách đá để đọc **Thanh Phong Kiếm Truyền** và mở đường học **Thanh Phong Kiếm Quyết** trong Công pháp.

## Nhịp giao kiếm

| Phím mặc định | Võ học | Cách dùng |
| --- | --- | --- |
| 1 | Kiếm kích | Ba thức có tư thế, tầm và thu thế riêng. Đệm nhát kế tiếp cuối pha thu kiếm. |
| 2 | Thanh Phong Kiếm Khí | Tốn 2 linh lực. Kiếm khí bay theo hướng lấy lúc thi triển và dừng ở va chạm đầu tiên hoặc hết tầm. |
| 3 | Lạc Diệp Trảm | Tốn 2 linh lực. Quét các đối thủ hợp lệ trong cung phía trước. |
| Space hoặc 4 | Thanh Vân Bộ | Lướt theo hướng bấm. Canh cửa sổ né vào đòn đã báo rồi đáp bằng Kiếm kích. |
| 5 | Kinh Hồng Nhất Kiếm | Dùng hết ba nhịp Kiếm Thế khi bắt đầu. Đâm một đường hẹp sau 390 ms. Thêm sát thương khi đâm trúng đối thủ đang hở thế. |

Kiếm kích trúng cộng một nhịp. Phản công đúng địch sau khi né bằng Thanh Vân Bộ cộng hai. Nhịp chưa đầy tồn tại 4 giây, còn đủ ba nhịp mở Kinh Hồng trong 3 giây. Đòn đến sau khi đã đủ thế giữ nguyên hạn của cửa sổ. Đánh hụt hoặc nhận sát thương mất một nhịp. Đổi mục tiêu xóa thế chưa đầy. Dùng Kiếm Khí, Lạc Diệp hoặc bộ pháp ngắt chuỗi đánh thường nhưng giữ các nhịp Kiếm Thế còn hạn. Rời trận khởi tạo thế mới. Kinh Hồng đánh hụt vẫn mất thế và có thu đòn. Tự chiến chỉ dùng các chiêu đã cho phép và phải đáp ứng cùng điều kiện. Người chơi có thể tự ngắt tự chiến bằng di chuyển.

Thanh Phong Kiếm Quyết kéo dài cửa sổ 0,4 giây khi chủ tu Kiếm đạo. Sau 20 phút Bế quan đã xác nhận với công pháp này, mức kéo dài là 0,75 giây. Mộc Kiếm, Thanh Khê, Hắc Thiết và Kiếm Trấn Vụ dùng thông số vũ khí hiện có. Thanh Khê thu kiếm nhanh, Hắc Thiết đánh nặng với thu thế dài hơn. Các cấu hình hiện dùng hình trường kiếm chung trong atlas.

## Ngoại hình và lưu trữ

Thanh Vân có **Thanh Phong Kiếm Bào** sau khi lĩnh ngộ. Có thể xem trước từ **Vấn Đạo → Xem Thanh Phong Kiếm Bào**. Bộ này có chân dung, đứng trước/sau, thiền, bước và chạy hai góc, né, trúng đòn, gục, ba thức Kiếm kích và các chiêu kiếm. Các đòn mới ở góc ba phần tư có lật trái/phải. Mặc Vũ và Kim Diệp tiếp tục dùng trang phục và khung chiến đấu cũ, với khung tương thích cho Kinh Hồng.

Bản lưu v2 đọc trực tiếp từ 0.4.0a. Thiết lập riêng được lưu ở `martial.sword` khi người chơi sửa thanh hoặc tự chiến. Chuyển chủ tu phục hồi đúng cấu hình tương ứng cùng trang bị và dấu luyện. Đồ mượn và bài luyện dùng bộ nhớ lượt thử. Mốc nguồn `pre-v0.4.1` giữ bản 0.4.0a.

## Mô phỏng và cách xác minh

Hai hồ sơ kiểm thử được tạo bằng tiến trình cũ, cùng dùng Mộc Kiếm. Số trong ô là **giây / HP còn / né đúng / Kinh Hồng trúng**.

| Đối thủ | Phàm Nhân · 26 HP, 11 công, 2 thủ | Luyện Khí · 60 HP, 31 công, 9 thủ |
| --- | --- | --- |
| Tuần rừng gồm Thanh Lang và Trúc Lâm Yêu | 6,65 / 26 / 1 / 1 | 3,39 / 60 / 0 / 0 |
| Thanh Lang Tinh Anh | 9,17 / 3 / 3 / 2 | 3,50 / 59 / 1 / 1 |
| Thanh Lang Vương | 20,08 / 6 / 7 / 5 | 5,92 / 60 / 1 / 2 |

Kịch bản sử dụng Kiếm kích, bộ pháp và Kinh Hồng theo nhịp. Cả hai hồ sơ cho cùng kết quả khi đặt linh lực về 0. Chạy lại bằng `node tools/path-benchmark.js --sword-tiers --json` hoặc thêm `--no-spirit`. Đối chứng chuyển động của bãi thử giữ nguyên số đo 0.4.0a.

Trong Thử đạo, chọn **Tuần rừng** để tập đủ năm chiêu. Nhắm quái rồi bấm **2** để kiểm tra Kiếm Khí trúng và đợi hai quái áp sát để thử **3**. Canh **Space** lúc Thanh Lang sắp chạm rồi dùng **1** đáp lại. Khi ô **5** sáng, chọn hướng và dùng Kinh Hồng. Đổi qua Tinh Anh để tập đâm vào cửa sổ hở thế. Bộ nạp chờ giải mã hình và nền bãi trước khi nhận điều khiển. Cổng trình duyệt xem trước hết thời gian chờ. Ảnh dựng Canvas và kết quả mô phỏng xác nhận tài sản, điểm chạm và hành động. Độ mượt, cảm giác nút bấm và bố cục trên thiết bị thật còn chờ nghiệm thu.

## Nhánh phát triển

Khoái Kiếm nghiên cứu tốc độ và liên kích. Trọng Kiếm nghiên cứu phá thế có chủ đích. Ngự Kiếm mở vật thể điều khiển ở tầm xa. Kiếm Trận lên bố cục kiểm soát vùng bằng nhiều đường kiếm. Kiếm Ý mở lựa chọn đọc và khai thác sơ hở. Đây là lộ trình thiết kế chuyên tinh.
