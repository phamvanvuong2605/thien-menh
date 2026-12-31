# A · Ba xung đột đã điều chỉnh và chuẩn nguồn gốc

## 1. Ba hồ sơ xung đột
Hướng xử lý do Vương chọn trong bình luận PR #83 (Vương xác nhận trong kênh ngày 30/12/2026). Mỗi quyết định thành một đơn vị `dinh-huong`
với `nguon_goc.xac_minh: vuong-xac-nhan-trong-kenh`; hồ sơ xung đột cũ giữ nguyên, được thêm lịch sử và liên kết `giai-quyet`.

| Xung đột | Đơn vị quyết định | Nội dung đã chọn |
|---|---|---|
| TT-TT-101 · Thiên Cơ được đọc gì | TT-TT-002 | Ba lớp: nhật ký riêng không bị tự động đọc, đánh giá hay suy diễn; mục tiêu, lịch, kết quả người chơi tự ghi chỉ xử lý tối thiểu đúng chức năng; nội dung người chơi chủ động chia sẻ thì Thiên Cơ được phân tích, có căn cứ, cho sửa và bác |
| TT-TT-102 · Thiên Luật, Thiên Cơ, Khế Ước | TT-TT-003 | Định nghĩa bốn từ; Khế Ước không phải Thiên Luật |
| TT-TT-113 · Ai thật sự đã duyệt | TT-TT-004 | Chuẩn nguồn gốc dưới đây |

Thêm TT-TT-005: Thiên Tàng 01 nghiệm thu ở cấp nguyên mẫu nghiên cứu, khởi động Thiên Tàng 02. TT-TT-001 (nguyên tắc 29/12) được ghi nguồn gốc và sửa một tham chiếu sai (TT-LD-008 → TT-LD-013).

## 2. Chuẩn nguồn gốc (khuôn v0.2, TT-TT-004)
Mỗi đơn vị `da-duyet` hoặc `dinh-huong` phải có `phe_duyet.nguon_goc` với bốn trường: `tac_gia_thuc`, `nguoi_chuyen_ghi`, `nguon_phat_ngon`, `xac_minh`.
TT-TT-004 phân bốn loại phát ngôn (Vương trực tiếp, AI trong ủy quyền, AI thuật lại chưa kiểm, đề xuất AI). Khuôn v0.2 thêm hai mức Thiên Tàng tự đặt (1 và 3 dưới đây) để ghi đúng hai tình huống có thật. Sáu mức, từ mạnh tới yếu:
1. `van-ban-da-merge`: nội dung nằm trong tệp đã merge vào `main` (người merge là chủ dự án).
2. `truc-tiep-cua-vuong`: lời Vương tự gõ, có nơi kiểm được.
3. `vuong-xac-nhan-trong-kenh`: Vương xác nhận trong kênh Claude Duet một văn bản do người khác viết.
4. `ai-trong-uy-quyen`: AI quyết trong phạm vi được giao.
5. `thuat-lai-chua-kiem`: AI viết "Vương đã đồng ý…", thường qua tài khoản GitHub chung.
6. `de-xuat-ai`: chưa ai duyệt.

Bộ kiểm `kiem_kho.py` báo **lỗi** (không còn là cảnh báo) khi thiếu `nguon_goc` ở đơn vị đã duyệt hoặc định hướng.
Kết quả áp dụng: 19 đơn vị được điền; 12 đơn vị `dinh-huong` chỉ đạt `thuat-lai-chua-kiem` vì nguồn là bình luận đăng qua tài khoản chung, viết ở ngôi thứ ba.
Không đơn vị nào được nâng lên `truc-tiep-cua-vuong` trong TT02.

## 3. Giới hạn
- Tài khoản GitHub `phamvanvuong2605` dùng chung cho người và AI, nên mức 5 không phân biệt được Vương tự viết hay AI đăng thay.
- Có một nguồn mức 2 chưa dùng: các cuộc trò chuyện claude.ai của Vương về Thiên Mệnh (ví dụ "GP02 kết thúc nghiên cứu") có lời Vương tự gõ. Phiên này tìm thấy chúng nhưng chưa nạp.
