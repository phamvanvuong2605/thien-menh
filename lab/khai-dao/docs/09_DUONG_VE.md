# 09 · Đường về trò chơi chính

Hồ sơ này là **đề xuất**. Chưa có dòng nào của trò chơi chính bị sửa. Mỗi bước dưới đây chỉ làm khi chủ dự án đồng ý, trên nhánh riêng, và tách khỏi phần việc của các nhóm khác.

## Hai bên đang khác nhau ở đâu

| Chuyện | Trò chơi chính | Khai Đạo | Đề xuất |
|---|---|---|---|
| Lên cảnh giới | Luyện Khí cần 145 tu vi từ mục tiêu và phút tập trung (`game/realms.js`, `game/content.js:122`), rồi bốn bậc Sơ, Trung, Hậu kỳ, Viên mãn | Tự thở được dưới thác, trong gió rồng | Trò chơi chính **giữ quyền quyết định** cảnh giới. Việc ngoài đời vẫn là nền móng. Nghi thức thở chỉ là cách bước qua khi đã đủ tu vi, không thay tu vi |
| Tên bậc | Phàm Nhân, Luyện Khí | Phàm nhân, Luyện Khí, Trúc Cơ, Ngự Kiếm | "Ngự Kiếm" ở đây là một **khả năng**, không nên là tên cảnh giới. Khi đưa về thì đổi thành khả năng của bậc cao, để dành tên cảnh giới cho hệ chính |
| Kiếm | Kiếm đạo, Thanh Phong Kiếm Quyết (`game/dao-content.js`) | 4 ý × 4 thế | Ý có thể thành lớp bên trong Kiếm đạo. Không dựng hệ thứ hai song song |
| Thanh Lang Vương | Có máu, rơi Áo Huyền Lâm (`game/content.js:23,62`) | Thua thì nhường đường, không chết, không rơi đồ | Giữ sói của trò chơi chính. Chỉ mang về **cách đánh**: rình, vồ, gượng lại, xuống tấn |
| Sức mạnh | Có chỉ số và trang bị | Chỉ có động từ mới | Hai bên sống chung được: chỉ số cho trận đánh, động từ cho thế giới |
| Ngày | Có nhật ký, mục tiêu, Pomodoro, Thiên Cơ | "Khi…, tôi sẽ…" nằm yên trong am | Câu ấy nên trỏ sang mục tiêu thật của người chơi, không thành danh sách thứ hai |

## Mang về theo thứ tự nào

1. **Phép di chuyển**: chạy, nhảy, bám mép, bật vách. Không đụng dữ liệu lưu, đo được bằng `npm test` và bãi thử `combat-sandbox.html`. Theo quy tắc của kho, phải để người chơi đối chiếu bằng mắt trước khi vào trận chính.
2. **Một thử thách đứng riêng**: đề xuất Khe Gió, vì nó không cần cảnh giới mới và không đụng hệ vật phẩm.
3. **Điều còn chắn ở giữa**: thay danh sách bằng một câu, trỏ vào mục tiêu thật đang mở.
4. **Mở động từ mới theo cảnh giới thật**: Luyện Khí của trò chơi chính mở nhảy trên không. Việc ngoài đời khi ấy đổi được cách người ta đi trong thế giới, đúng vòng lặp gốc.
5. **Con rồng**: sau cùng, và chỉ khi chủ dự án duyệt hình tượng. Tranh thân và đầu đều là của Khai Đạo, không vướng nguồn của nhóm khác.

## Phải giữ khi mang về

- Bản lưu thật đi qua `game/storage.js`, có kiểm tra và đường chuyển đổi. Bản lưu Khai Đạo **không** nhập vào bản lưu thật.
- Phần thưởng của trò chơi chính vẫn ghi một lần theo kỳ. Không thử thách nào của Khai Đạo phát tu vi.
- Trò chơi không tuyên bố người chơi đã trưởng thành hay giác ngộ.

## Câu hỏi cho chủ dự án

1. Việc ngoài đời có nên tiếp tục đổi thành tu vi ở trò chơi chính không, hay chỉ mở đường như bước 4?
2. Tên cảnh giới sau Luyện Khí là gì?

Đã quyết ngày 27/12/2026: con rồng có mặt riêng, vẽ mới, không dùng nét Quy Lão.
