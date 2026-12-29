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

Mọi ngày dưới đây là 29/12/2026, theo thứ tự xảy ra. Bảng cổng ở trên giữ nguyên.

1. **Luận đề được sửa theo nghiên cứu.** Con đường là một mô hình nhân quả có thể sai, không chỉ là danh sách điều kiện. Mỗi điều kiện có ba câu hỏi: cần không, có chưa, xây được không.
2. **G3 thêm nhánh thứ ba**: cùng AI, nhận một lời nhắc có cấu trúc do người thạo viết. Khó hơn cổng gốc. Thêm trước khi có bài nào.
3. **G4 thêm đối chứng "chia nhỏ, kẹt thì mượn"** và nhánh Kiến Mệnh bị cấm mượn, để không thắng nhờ đối thủ bị trói tay.
4. **Luật engine sửa sau khi xem mô phỏng** (bốn lỗi). Kết quả báo cáo chạy lại trên hạt giống mới 555001.
5. **G2 vòng 2 thêm** vì vòng 1 thua đối chứng: đề giữ kín của tác giả khác, người dùng gõ tin ngắn và thiên lệch.
6. **G3 vòng 1: TRƯỢT.** 0/24 lượt được chọn, 24/24 lượt bị chấm tệ nhất. Trước vòng này tôi có đọc đề và sửa một lần cách ghép lời AI.
7. **G3 vòng 2 (đề mới, giám khảo mới): TRƯỢT.** 0/24 được chọn, 18/24 tệ nhất. Mở đường tốt nhất trong ba nhánh (4,54/5) nhưng nặng gánh nhất (4,67/5).
8. **Đổi vai sau hai lần trượt.** Ở lần gặp đầu, AI trả lời tự do, bản đồ gọn đi kèm. Giá trị riêng được đặt vào lần quay lại: AI đọc cuốn sổ.

### Khóa trước khi chạy vòng 3

- **G3 vòng 3.** Đề mới, giám khảo mới, vẫn ba nhánh. Ngưỡng gốc giữ nguyên (được chọn ≥ 60%). Ghi thêm một mức thấp hơn, *không thua kém*: đặt cạnh riêng trò chuyện thường, Kiến Mệnh được xếp trên ít nhất một nửa số lượt. Đạt mức thấp hơn không được gọi là đạt G3.
- **G7, lần quay lại (cổng mới).** Tám người quay lại sau 6 đến 12 tuần, nhắn một câu ngắn và thiên lệch. Nhánh A: trò chuyện thường, còn nguyên lời đầu và câu trả lời đầu, được phép hỏi lại. Nhánh B: AI nhận cùng câu nhắn kèm cuốn sổ Kiến Mệnh. Giám khảo mù thấy đủ sự thật. Đạt khi nhánh B được chọn ≥ 60% lượt **và** nhận đúng điều cần đổi ≥ 80% lượt. Sổ do một tác nhân đóng vai người dùng ghi, chỉ gồm những gì biểu mẫu cho ghi.
- Sau vòng này không chấm thêm vòng nào trong phiên. Kết quả ra sao ghi vậy.

### Sau vòng 3

9. **G3 vòng 3: TRƯỢT.** 2/24 được chọn; đặt cạnh trò chuyện thường thắng 3/24, nên cũng không đạt mức "không thua kém". Không chấm thêm vòng nào, đúng như đã khóa.
10. **G7: ĐẠT.** 24/24 được chọn, 24/24 nhận đúng điều cần đổi.
11. **Hai phép thử nhằm phá G7**, nghĩ ra sau khi biết kết quả: sổ lười, và cùng lời dặn với sổ trống. Mỗi phép hai giám khảo. Không phép nào đổi kết luận.
12. **Sửa sau khi chấm, chưa được chấm lại:** lời gợi ở ô hoàn cảnh, giờ bấm chọn gần đúng, dặn AI không đoán tuổi, câu gợi trong phiếu ghi kết quả, bỏ nút hỏi AI trùng chức năng.
