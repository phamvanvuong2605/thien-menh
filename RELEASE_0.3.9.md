# Thiên Mệnh 0.3.9 · Công pháp, võ học và tu đạo

## Công pháp

Mở **Nhân vật → Công pháp** để lĩnh ngộ, vận chuyển, đổi hoặc ngừng. Chỉ một công pháp vận chuyển tại một thời điểm. Phiên Bế quan ghi nhớ công pháp đang vận chuyển lúc bắt đầu, kể cả qua lần tải lại hay đổi công pháp giữa phiên.

| Công pháp | Điều kiện học | Tác dụng |
| --- | --- | --- |
| Dẫn Khí Quyết | Gặp Người giữ đèn ở Khu tu luyện | Cộng 1 tu vi mỗi 5 phút Bế quan đã xác nhận, tối đa 6 tu vi theo ngày địa phương. Tu vi đã nhận được giữ khi đổi công pháp. |
| Thanh Mộc Dưỡng Khí Quyết | Tìm tàn quyển, hỏi An và lắng nhịp nước bên cầu | Lá Ngưng Lộ hồi 8 HP, thuốc hồi 14 HP. Sau 20 phút Bế quan với công pháp, tăng lên 9 và 15 HP. |
| Thiết Cốt Công | Thắng cả Thanh Lang và Trúc Lâm Yêu, gặp Đào | Cộng 1 phòng ngự. Sau 20 phút Bế quan với công pháp, tăng lên 2. |

Tu vi bằng EXP từ mục tiêu và cột mốc đủ ghi nhận, cộng hai lần số phút tập trung tròn, phần Tâm cảnh tối đa 18, Nhịp Tĩnh Vân 6 khi đủ điều kiện và phần cộng của Dẫn Khí. Cấp độ dùng EXP tổng. Linh lực dùng khi thi triển. Tâm cảnh dùng các mốc hành trình và lời cảm ngộ đã thiết kế.

## Võ học

Các mốc Sơ học, Nhập môn, Tiểu thành, Đại thành và Viên mãn cần lần lượt 0, 1, 2, 4 và 6 dấu. Mỗi chiêu nhận tối đa một dấu mỗi ngày khi thắng lượt tập hoặc thực chiến và có hành động tương ứng. Lượt tập dùng linh lực mượn và ghi dấu luyện võ, trong khi chiến lợi phẩm đến từ thực chiến. Dấu kiếm đã lĩnh ngộ và Thủy Tức có thể ghi một dấu cảm ngộ cho chiêu liên quan.

| Võ học | Dấu luyện võ | Mỗi bậc thêm |
| --- | --- | --- |
| Lạc Diệp Trảm | Đánh trúng đối thủ | Thu chiêu nhanh hơn 25 ms. Thanh Khê giảm thêm 40 ms. |
| Linh Khí Hộ Thể | Giảm sát thương của một đòn trúng | Hộ Thể kéo dài thêm 0,12 giây, cộng cùng Thủy Tức và Tĩnh Vân Ngọc. |
| Thanh Vân Bộ | Né một đòn đã báo | Hồi chiêu nhanh hơn 0,10 giây. |

## Cảnh giới và dữ liệu

Ngộ Linh mở Luyện Khí Sơ kỳ. Từ đó, chọn **Nhân vật → Cảnh giới → Mở nghi thức Khai Mạch**. Trung kỳ cần 240 tu vi, đang vận chuyển công pháp và đã ghi Dấu mạch Bạch Hoa. Hậu kỳ cần 390 tu vi và ít nhất một võ học Tiểu thành. Viên mãn cần 560 tu vi và hai võ học Tiểu thành. Các bậc sau dùng cùng điều kiện công pháp và Dấu mạch. Mỗi bậc thêm 1 phòng ngự. Hậu kỳ và Viên mãn mỗi bậc thêm 1 công kích. Nghi thức có lựa chọn bỏ qua hoạt ảnh.

Bản lưu v2 giữ công thức tu vi cũ và các bậc đã đạt. Giao dịch 0.3.9 đầu tiên có thể lưu bản gốc trong **Cài đặt → Tải bản trước tu đạo 0.3.9** nếu đủ chỗ. Mốc mã khôi phục là `pre-v0.3.9` tại `451241d`.

## Kết quả kiểm thử

- **Chrome desktop cục bộ** — Mở được hồ sơ thử 0.3.8 và cả ba công pháp từ tiến trình đã có. Đã bắt đầu Bế quan bằng Dẫn Khí, đổi sang Thiết Cốt và xác nhận đồng hồ vẫn ghi Dẫn Khí cho phiên đang chạy. Ghi Dấu mạch, đưa hồ sơ lên 251 tu vi và mở được cảnh Khai Mạch của Trung kỳ.
- **Logic và mô phỏng** — 175/175 kiểm thử đạt ở múi giờ mặc định và Asia/Bangkok. Bao phủ xác nhận Bế quan, giới hạn theo ngày, đổi công pháp giữa phiên, cộng tu vi qua tải lại, hồi phục, phòng ngự, điều kiện từng bậc và lưu tương thích. Chiến đấu mô phỏng 120 Hz xác nhận đòn Lạc Diệp Trảm thực sự trúng, Hộ Thể giảm sát thương và Thanh Vân Bộ né đòn đã báo. Các kết quả bãi thử đối chứng khớp 0.3.8.
- **DOM và Canvas mô phỏng** — Kiểm thử đi từ Người giữ đèn đến học công pháp, qua nghi thức, bấm xác nhận lặp, rồi tải lại vẫn ở Trung kỳ cùng Mộc Kiếm và Lạc Diệp Trảm đã gán. Một lượt luyện khác thắng và ghi đúng một dấu Hộ Thể, giữ phần thưởng và linh lực thật.
- **Phạm vi nghiệm thu** — Cổng xem trước Sites hết thời gian kết nối khi nối phiên. Xác nhận đủ thời gian Bế quan và đoạn tải lại sau nghi thức được kiểm tra tự động. Sprite vũ khí dùng chung atlas. Cảm ứng và hiệu năng trên điện thoại thật còn chờ nghiệm thu.

## Cách nghiệm thu

1. Gặp Người giữ đèn, học và vận chuyển Dẫn Khí Quyết, chạy Bế quan ít nhất 5 phút rồi xác nhận. Mở Cảnh giới để kiểm tra phần tu vi từ Dẫn Khí.
2. Tìm tàn quyển ở nhánh đông Thanh Trúc Lâm, hỏi An và đến ghế đá bên cầu. Học Thanh Mộc, vận chuyển và dùng một Lá Ngưng Lộ khi đang bị thương.
3. Vào **Bản đồ → Võ học**, gắn Lạc Diệp Trảm rồi thử một lượt luyện. Đánh trúng và thắng lượt để kiểm tra dấu. Nút kỹ năng gắn qua giao diện dùng thanh hiện có.
4. Khi đủ 240 tu vi và đã ghi Dấu mạch, vận chuyển một công pháp và chủ động Khai Mạch. Tải lại để xem bậc mới cùng các trang bị và võ học cũ.

[Trạng thái dự án](PROJECT_STATE.md) · [Bảng hệ thống](SYSTEMS.md)
