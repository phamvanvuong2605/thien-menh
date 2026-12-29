# TD-15 · Năng Lực Dẫn Đạo Ngay Từ Ngày Đầu (Lát Cắt 5 Phút Đầu Có Giá Trị Thực)

> **Mục tiêu:** Trong **5 phút đầu tiên**, dù chưa có hồ sơ dài hạn 14–30 ngày, người dùng vẫn nhận được **đúng 1 ích lợi hoặc 1 bước hành động làm được ngay** phục vụ mục tiêu thật — không bị bức tường ô nhập trắng, không bị khảo sát dài dòng, và luôn có quyền bỏ qua hướng dẫn 1 chạm.
> **Mã chạy thực đối chiếu:** `DAY1_DOORS` trong [`lab/truyen-dao/engine/scenarios.js`](../../lab/truyen-dao/engine/scenarios.js) và Bộ định tuyến tự nhập [`lab/truyen-dao/engine/query-router.js`](../../lab/truyen-dao/engine/query-router.js).

---

## 1. Bốn Cửa Vào Ngày Đầu (Chọn theo hoàn cảnh thật — Không áp 1 khuôn mẫu)

| Cửa vào | Chân dung người dùng | Điều cấm tuyệt đối ở Phút 1–5 | Giá trị trực tiếp nhận được trong <= 5 phút | Quyền bỏ qua (Zero-Friction) |
| :--- | :--- | :--- | :--- | :--- |
| **Cửa 1 · Đã biết việc cần làm hôm nay** (`know_task`) | Người đã rõ đầu việc (viết báo cáo, sửa bug, ôn bài, chuẩn bị gặp khách) | CẤM kéo vào bài trắc nghiệm định hướng hay giảng lý thuyết dài dòng làm đứt mạch làm việc chính | Gõ 1 dòng việc → chọn thẳng 1 trong 5 công cụ (*Tự Vấn / Chùy Luyện / Phân Tích Lỗi / Giảng Đạo / Phản Biện*) hoặc 1 câu If–Then → bắt tay vào việc ngay trong `< 60 giây` | Nút *"Bỏ qua hướng dẫn, mở ngay công cụ / vào thẳng Bước 3"* |
| **Cửa 2 · Chưa rõ đường đi / đang mông lung** (`lost_direction`) | Người mất phương hướng, cạn sức, sợ chọn sai hoặc không biết ghi gì vào ô mục tiêu | CẤM bắt buộc tự điền mục tiêu lớn cả đời; CẤM đưa danh sách 20 kỹ năng gây tê liệt | Kiểm tra nhanh trạng thái nghỉ ngơi (`0A` nếu tự khai cạn sức → hạ tải ngay) hoặc gợi ý đúng **1 phép thử nhỏ 25 phút** tạo sản phẩm nháp thật trong 48h (*Thử Đá Dò Đường*) | Có thể gõ 1 phiền toái có thật trong tuần thay vì mục tiêu lớn |
| **Cửa 3 · Khát vọng lớn nhưng thiếu nền tảng & phương pháp** (`big_goal_no_method`) | Người muốn học ngoại ngữ, lập trình/xây sản phẩm, kinh doanh/quản trị hoặc tự nhập mục tiêu mới | CẤM trả lời chung chung "hãy chia nhỏ mục tiêu và cố gắng mỗi ngày" | Chọn 1 trong 3 con đường chuyên môn (hoặc tự nhập) → nhận ngay **cây tri thức tiên quyết**, **nguồn mở \$0**, **phương án không cần AI trả phí** và **thao tác 15 phút đầu tiên ra đầu ra thật** | Có thể đi thẳng sang tab *Tàng Kinh Các v1* hoặc *3 Con Đường* |
| **Cửa 4 · Có chuyên môn cao nhưng gặp bình cảnh** (`plateau_automation`) | Người đã đi làm/thạo nghề nhiều năm, chững lại ở vùng quen tay hoặc tắc nút cổ chai | CẤM bắt học bài vỡ lòng nhập môn (*Expertise Reversal Effect*, Kalyuga 2007) | Bỏ qua pha vỡ lòng → chẩn đoán có giới hạn giữa *(a) Tắc 1 tiểu kỹ năng biên* vs *(b) Nút cổ chai hệ thống* + mở *Kỳ Đổi Cốt* + công cụ *Chùy Luyện / Phản Biện Giả Định* + biên giới cần chuyên gia ngoài | Trực tiếp phản biện/bác bỏ giả thuyết của Thiên Cơ ở ngay Bước 1 |

---

## 2. Cơ chế Thiên Cơ Nhận Diện Điểm Mù Ngày Đầu (Không Cần Hồ Sơ Dài Hạn)

Ở Ngày 1, Thiên Mệnh **chưa có 14 ngày lịch sử** nên tuyệt đối **CẤM phát ngôn ở Cấp 1 (`evidenced`)** đối với người dùng mới tự nhập! Thay vào đó, Thiên Cơ vận hành minh bạch ở **Cấp 2 (Giả thuyết khởi đầu có căn cứ từ dữ kiện tự khai)** và **Cấp 3 (Vùng chưa biết)**:

1. **Tín hiệu nguồn lực (4 câu gọn <= 20 giây):** Quỹ giờ tỉnh táo/tuần · Trạng thái nghỉ ngơi tự khai · Đã có nhân chứng/người phản hồi ngoài chưa · Ràng buộc cấu trúc (ca kíp, chăm gia đình, tài chính hẹp, môi trường ồn).
2. **Điểm mù được soi có căn cứ (kèm quyền bác bỏ 1 chạm):**
   - *Đang tự khai cạn sức nhưng lại muốn lập mục tiêu lớn:* Nhắc ranh giới `0A` (không chẩn đoán y khoa) và chuyển toàn bộ sang hạ tải.
   - *Quỹ giờ < 4h/tuần nhưng ôm mục tiêu lớn:* Cảnh báo không khớp quy mô thời gian → thu gọn lát cắt đầu ra thay vì đòi làm 15h/tuần.
   - *Học nhiều nhưng 0 đầu ra / 0 nhân chứng ngoại sinh:* Chỉ thẳng nguy cơ ảo giác đọc thụ động (*Tutorial Hell*) và gợi ý 1 phép thử 15–25 phút ra bản nháp thật.
   - *Vấn đề nằm ngoài kho v1:* Thừa nhận trung thực (Cấp 3), đặt 3 câu hỏi khoanh vùng và cấp mẫu câu hỏi trung lập để mang hỏi chuyên gia hoặc AI thực.

---

## 3. Tiêu chuẩn UX chống "gánh nặng ghi chép"

- **Ngân sách thao tác Ngày 1 `[Tham số thiết kế]`:**
  - *Cửa 1 (Đã biết việc):* `<= 3` lần bấm + `1` dòng mô tả việc để bắt đầu làm thật.
  - *Cửa 2–4:* `<= 5` lần bấm từ lúc mở trang tới khi cầm trên tay bước thực hành 15–25 phút cụ thể.
- **Không bắt ghi nhật ký dài dòng mỗi ngày:** Mọi trường ghi chép sâu (*Tự Vấn, Khám Mạch, Phản Biện*) chỉ mở khi đúng nút nghẽn cần dùng — không bao giờ là thủ tục bắt buộc trước khi làm việc chính.
- **Thử nghiệm tách biệt khỏi bản lưu chính:** Toàn bộ nguyên mẫu chạy trên bộ nhớ tạm (RAM), không đụng `thien-menh.save` hay bất kỳ khóa Web Storage nào (`TD-INV-06`).
