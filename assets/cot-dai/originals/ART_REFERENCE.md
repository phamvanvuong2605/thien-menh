# MD3a.2 — Kho ảnh gốc và định hướng mỹ thuật

Đọc cùng [ASSET_HANDOVER.md](../ASSET_HANDOVER.md), [manifest.json](../manifest.json) và [tầm nhìn Giáp Cốt Lục, PR #23](https://github.com/phamvanvuong2605/thien-menh/pull/23).

## Hai nguồn tài sản, một mục tiêu chất lượng

Người chơi đánh giá cao hình ảnh do ChatGPT trực tiếp sáng tạo. Lấy những hình ảnh gốc đẹp nhất làm chuẩn chất lượng hội họa, chiều sâu, bố cục và bản sắc; lấy bộ sản xuất đã chuẩn hóa làm nền tảng kỹ thuật. Claude có quyền lựa chọn, phối hợp, cải tiến, truy vấn và phản biện cả hai nguồn. Không hy sinh chất lượng mỹ thuật chỉ để thuận tiện lập trình.

- Nhóm sản xuất: 25 tệp đã được kiểm ở cấp tệp theo tài liệu bàn giao (8 tệp đặc tả, 7 Nguyên Cốt, 10 mask/depth); 11 tệp bổ sung là lựa chọn thử. Cần nghiệm thu trực tiếp trong renderer.
- Nhóm originals: 11 tệp người chơi đã tải lên tại commit a210d80. Giữ nguyên ảnh, không mặc định nạp vào runtime. Chỉ chuyển thành tài sản runtime khi kiểm tra alpha, ánh sáng vẽ sẵn, hình học, neo, dung lượng và khả năng tích hợp. Không thay thế cặp albedo/heightmap bằng ảnh xương minh họa.

## Chỉ mục ảnh gốc

Các nhận diện dưới đây dựa trên đối chiếu tên, kích thước byte hiển thị trong PowerShell với những ảnh nguồn ChatGPT đã tìm lại; chưa đối chiếu hash của từng tệp trên GitHub. Những ảnh không nhận diện chắc chắn được ghi rõ, cần xem trực quan trước khi dùng.

| Tệp | Định hướng sử dụng |
| --- | --- |
| [Giá treo.png](Gi%C3%A1%20treo.png) | Xà treo ngọc kim; chuẩn hội họa, cần chuẩn hóa neo, bỏ hiệu ứng vẽ sẵn nếu dùng runtime. |
| [Ảnh 01_06_03](%E1%BA%A2nh%20ChatGPT%2001_06_03%203%20thg%2012%2C%202026-1.png) | Sơn thủy Linh Cảnh, chiều sâu thiên địa; ứng viên nền sau khi kiểm vùng trời động và bố cục. |
| [Ảnh 01_06_06](%E1%BA%A2nh%20ChatGPT%2001_06_06%203%20thg%2012%2C%202026-2.png) | Tiền cảnh trúc và sen; ứng viên phân lớp sau khi kiểm alpha và ánh sáng. |
| [Ảnh 01_06_09](%E1%BA%A2nh%20ChatGPT%2001_06_09%203%20thg%2012%2C%202026-3.png) | Cốt Đài tam tầng ngọc kim; chuẩn kiến trúc, xem xét phiên bản hero hoặc tách hiệu ứng. |
| [Ảnh 01_06_11](%E1%BA%A2nh%20ChatGPT%2001_06_11%203%20thg%2012%2C%202026-4.png) | Đỉnh đồng; tham chiếu tạo hình và vật liệu, không đóng cứng khói/lửa. |
| [Ảnh 01_06_17](%E1%BA%A2nh%20ChatGPT%2001_06_17%203%20thg%2012%2C%202026-6.png) | Thiên Bàn; chuẩn vẻ đẹp pháp khí, phải bảo toàn vòng 24 giờ và Triệu tinh động. |
| [Ảnh 01_06_20](%E1%BA%A2nh%20ChatGPT%2001_06_20%203%20thg%2012%2C%202026-7.png) | Giáp Cốt linh ngọc; chuẩn chuyển hóa và khảm ngọc, không dùng dấu đóng sẵn cho dữ liệu thật. |
| [Nguyên tắc thiết kế phân lớp.jpg](Nguy%C3%AAn%20t%E1%BA%AFc%20thi%E1%BA%BFt%20k%E1%BA%BF%20ph%C3%A2n%20l%E1%BB%9Bp.jpg) | Tham chiếu phân lớp; cần xem nội dung. |
| [Ảnh 00_41_35](%E1%BA%A2nh%20ChatGPT%2000_41_35%203%20thg%2012%2C%202026-1.png) | Ảnh tham chiếu do người chơi bổ sung; cần nhận diện bằng mắt. |
| [Ảnh 00_41_40](%E1%BA%A2nh%20ChatGPT%2000_41_40%203%20thg%2012%2C%202026-2.png) | Ảnh tham chiếu do người chơi bổ sung; cần nhận diện bằng mắt. |
| [Ảnh 07_38_24](%E1%BA%A2nh%20ChatGPT%2007_38_24%203%20thg%2012%2C%202026.png) | Ảnh tham chiếu do người chơi bổ sung; cần nhận diện bằng mắt. |

## Lời mời sáng tạo MD3a.2 — Linh Cảnh Hóa Hình

Không đơn thuần thay thế hình vẽ Canvas bằng ảnh. Hãy tạo một không gian tu luyện sống động, hùng vĩ, huyền bí nhưng thanh tao, không tà dị. Bảo toàn những sáng tạo đã được đánh giá cao ở MD3a.1: Thiên Bàn, Triệu tinh, ánh sáng theo giờ, chuông gió Giáp Cốt Lục. Cải thiện trải nghiệm Gieo – Luyện – Khai – Hoán, Nhập định, sự dễ hiểu của Long Cốt và Cốt Văn theo hướng tự nhiên, tránh biến thành bảng nhập liệu.

Giáp Cốt Lục lưu giữ dấu vết độc nhất của hành trình trưởng thành; bảy ngày chỉ là cửa sổ. Giữ hình khắc và chuyển hóa từ dữ liệu động, không thưởng phạt máy móc. Thú vị — Hữu ích — Có chiều sâu.

Tự do sáng tạo giải pháp kỹ thuật, nghiên cứu và phản biện. Chỉ đọc tài liệu và ảnh thực sự cần; tránh tạo lại tài sản đã đạt hoặc chụp thử lặp lại không có mục đích. Nên thử nguyên mẫu trực quan ở kích thước game thực trước khi mở rộng. Kiểm tra cả desktop/mobile, chuyển giờ, âm thanh, tương tác, hiệu năng và bảo toàn bản lưu. Không đưa ảnh originals hoặc QA vào tải runtime mặc định.

Triển khai trên nhánh thử riêng từ gói bàn giao, bảo toàn MD3a.1 và nền Cốt đạo MD2c.1. Không đổi schema bản lưu thật khi chưa thống nhất, không merge trước nghiệm thu. Báo cáo Test kết quả – Nêu đề xuất qua PR mới, nêu hạn chế thật. Đây là định hướng, không phải checklist ép buộc mọi ý tưởng phải triển khai cùng lúc.
