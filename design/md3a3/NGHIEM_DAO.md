# Nghiệm Đạo — Cổng kiểm duyệt MD3a.3

## Cách đánh giá
Tách **bảo toàn bắt buộc** khỏi **mục tiêu thử nghiệm**. Không tự tuyên bố thành công vì test tự động xanh. Báo Tốt/Khá/Chưa đạt/Chưa kiểm; ghi bằng chứng và giới hạn. Dùng dữ liệu mẫu hoặc bản lưu kiểm thử, không đưa mục tiêu cá nhân lên GitHub.

## Cổng bảo toàn (bắt buộc trước nghiệm thu)
| ID | Ca kiểm | Điều kiện đạt |
|---|---|---|
| B1 | So sánh ?khac=3 và nguyên mẫu mới cùng giờ, cùng dữ liệu | Mỹ thuật, chiều sâu, Thiên Bàn/Triệu tinh, ánh sáng và chuông gió không suy giảm đáng kể; ?khac=3 còn truy cập |
| B2 | Mở trang, xem thành quả, đổi thiết lập UI | Không đổi bản lưu chính; xóa thiết lập UI không mất tiến trình |
| B3 | Bế quan thật trên bản lưu kiểm thử, xác nhận, tải lại, thao tác lặp | Chỉ đúng thay đổi dự kiến qua luồng game hiện có, mỗi focus grant một lần; không bộ thưởng thứ hai |
| B4 | Đối chứng v2, tab song song, phiên qua nửa đêm, bản lưu thiếu dữ liệu | Không ghi đè hoặc suy diễn dữ liệu; giữ quy tắc v2; nếu có migration phải duyệt riêng, chưa thuộc pha A |
| B5 | Test, build, check build; desktop/mobile, reduced motion, thiết bị thật nếu có | Không lỗi mới; không che điều khiển chính; báo số liệu hiệu năng với điều kiện đo, phân biệt giả lập và máy thật |

## Cổng trải nghiệm
| ID | Ca kiểm | Mục tiêu |
|---|---|---|
| E1 | Người mới mở Cốt Đài, chọn việc, bắt đầu | Hiểu mục đích và bước tiếp theo không cần hướng dẫn ngoài; mốc tham khảo 60 giây |
| E2 | Người quen, dùng lại lời khấn | Tối đa 3 thao tác chính trong luồng quen là mục tiêu, không đánh đổi quyền sửa; không sao chép kết quả hôm qua |
| E3 | Tập trung ngay không khấn; đổi mục tiêu/giờ/thời lượng; xem Hoán Cốt | Có lối trực tiếp, không khóa theo nghi thức; tuân thủ luật phiên chạy |
| E4 | Đầy đủ/Gợi ý/Im lặng, bỏ qua lời Quy Lão | Lời dẫn ngắn, đúng ngữ cảnh, không tự xuất hiện khi đang tập trung |
| E5 | Đọc dấu và tiến trình | Người chơi giải thích được ý nghĩa Gieo/Luyện/Khai/Hoán bằng lời của mình; số liệu và quyền lợi khớp dữ liệu thật |
| E6 | Nghe nhạc, chuyển trạng thái, mute/volume, ẩn tab | Nhạc hợp cảnh, không gây xao nhãng, không phát chồng; đánh giá bằng tai trên máy thật |
| E7 | Tự trải nghiệm vòng trọn vẹn | Người chơi muốn quay lại, thấy hữu ích; không khẳng định cải thiện thói quen dài hạn trước khi thử nhiều ngày |

## Ca dữ liệu tối thiểu (tham chiếu KHAC_COT.json)
- Hẹn 08:00, bắt đầu 08:10, 45 phút: Chân Thời nếu đủ điều kiện; nói đúng khoảng giờ chứ không đúng từng phút.
- Hẹn 08:00, bắt đầu 09:00: không Chân Thời. Thiếu giờ hẹn/giờ thật: không chấm dự đoán.
- Hẹn 23:45, bắt đầu 00:20: xử lý vòng 24h và ngày phiên theo v2.
- Phiên 4 phút: vết xém; không nứt, Chân Thời hay Cốt Dư.
- Gặp trở ngại nhưng chưa nghiệm: không tự điền kết quả; đã đáp không đồng nghĩa đã hiệu quả.
- Ngày nghỉ, ngày trống, dữ liệu cũ bị cắt tỉa: không phạt; không hứa có lịch sử đầy đủ; bảo toàn Ấn ký trong giới hạn luật hiện có.
- Nếu giao diện dùng tự do bỏ qua nghi thức, thành quả chính vẫn tuân theo Bế quan và nhiệm vụ hiện có.

## Báo cáo bàn giao
PR nháp mới từ nhánh tài sản thiết kế, không merge. Nêu commit nền, đường dẫn chạy, thao tác thử, thay đổi chính, ca test và kết quả, kiểm tra trực quan/âm thanh, giới hạn chưa thử, rủi ro bản lưu, mức ngữ cảnh (token và mẫu số) và hạn mức nếu người chơi có số liệu. Không tạo nhiều ảnh/video chỉ để tăng bằng chứng; chọn ảnh có giá trị so sánh.

Phiếu người chơi: mỹ thuật bảo toàn; thuận tiện Gieo; thuận tiện Luyện; ý nghĩa Khai; rõ ràng Hoán; lời dẫn; âm nhạc; tùy chỉnh; giá trị quản lý mục tiêu/thời gian; hiệu năng; tổng thể. Mỗi mục Tốt/Khá/Chưa đạt/Chưa đánh giá; ghi điểm muốn giữ, điểm gây cản trở và mức tiêu hao thực. Pha B là quyết định sau nghiệm thu/duyệt dữ liệu riêng, không mặc nhiên triển khai.
