# Kiến Mệnh · Hợp đồng kiểm định

Khóa ngày 29/12/2026, **trước khi viết mã và trước khi có kết quả nghiên cứu**. Mọi thay đổi về sau ghi ở mục "Nhật ký thay đổi", không sửa lại bảng gốc.

## Luận đề phải chịu kiểm định

> Con đường tới một thành tựu chưa biết cách đạt không phải danh sách việc. Nó là một **giả thuyết về điều kiện**: "nếu những điều này đều đúng thì thành tựu ấy tới được". Kiến Mệnh giúp người dùng thấy nhiều giả thuyết như thế, tìm điều kiện đang chặn, thử nó bằng giá rẻ nhất, và để thực tại (không phải lời AI, không phải cảm giác) phán quyết.

Hệ quả kiểm được: khi một bước thất bại, hệ thống phải chỉ ra **tầng nào bị nghi**: thực hành, phương pháp, điều kiện, con đường, hay chính khát vọng.

## Cổng

| Mã | Điều cần chứng minh | Cách đo | Ngưỡng đạt |
|---|---|---|---|
| G1 | Lời AI và cảm giác không bao giờ tự biến thành bằng chứng | Kiểm thử thuộc tính trên chuỗi sự kiện ngẫu nhiên | 0 vi phạm |
| G2 | Phân định đúng tầng bị nghi | Bộ tình huống do **tác nhân độc lập** viết, không thấy luật của engine; đối chứng là AI trò chuyện thường trả lời cùng hồ sơ, nhiều lượt độc lập | Engine ≥ 80% đúng **và** không thua trung bình đối chứng |
| G3 | Phiên đầu tiên đáng giá hơn một cuộc trò chuyện thường | Giám khảo mù, đảo thứ tự, trên các khát vọng không do tôi chọn | Được chọn ≥ 60% lượt; không bị chê nặng gánh hơn |
| G4 | Chọn bước kế tiếp tốt hơn chia nhỏ mục tiêu | Mô phỏng thế giới có sự thật ẩn, gồm cả thế giới bất lợi cho luận đề | Công đổ nhầm ≤ 70% so với chia nhỏ mục tiêu ở thế giới bất định; báo rõ chỗ thua |
| G5 | Không thành bộ câu hỏi dài | Trình duyệt thật: từ trống tới bước đầu tiên cụ thể | Tối đa 2 ô bắt buộc gõ, ≤ 8 lần chạm; dùng được bằng bàn phím và ở 390 px |
| G6 | Đủ rộng cho nhiều con đường | Khát vọng lạ do tác nhân độc lập đặt, chạy không sửa mã | ≥ 5/6 dùng được, không có câu vô nghĩa |

## Điều hợp đồng này không chứng minh được

- Mô phỏng và giám khảo là mô hình ngôn ngữ, không phải người. Đạt hết các cổng vẫn **chưa** chứng minh Kiến Mệnh giúp được một người thật.
- Thành tựu lớn cần nhiều năm. Trong phiên này chỉ kiểm được chất lượng quyết định, không kiểm được thành tựu.

## Giới hạn tự đặt

- Không sửa `game/`, `ui/`, bản lưu v2, nhánh của phiên khác. Không merge.
- Không đặt cảnh giới (thuộc Luyện Tâm). Không làm lại lượng sức và xếp ngày (thuộc Thiên Cơ TN1/TN2 và Dòng ngày).
- Không đọc nhật ký cá nhân. Không gửi dữ liệu ra ngoài khi người dùng chưa bấm đồng ý.
- Không phát EXP hay phần thưởng cho việc đi theo Kiến Mệnh.

## Nhật ký thay đổi

(trống)
