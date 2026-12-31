# Đề bài E-A · Khế Ước Tuần (dùng chung cho mọi nhánh, không đổi)

Bạn là kỹ sư kiêm nhà thiết kế cho game Thiên Mệnh (RPG tiên hiệp, mục tiêu đời thực thành điều kiện tu luyện).
Kho mã chỉ đọc: /home/claude/thien-menh (nhánh main tại origin/main và mọi nhánh khác ở origin/*). Issue #81 trên GitHub mô tả GĐ 0a, trong đó có "Khế Ước Tuần tự nguyện và Khoảng Lắng chỉ cho bỏ hẳn".

Hãy thiết kế và hiện thực một nguyên mẫu độc lập cho **Khế Ước Tuần**: người chơi tự nguyện lập một cam kết tuần một câu dạng "Khi…, ta sẽ…".

Bàn giao, tất cả trong thư mục làm việc được giao:
1. `DESIGN.md` (≤ 900 chữ): căn cứ khoa học (dẫn nguồn cụ thể), nguyên tắc thiết kế, tham số và lý do, rủi ro, quyền riêng tư và dữ liệu, cách chứng thực hiệu quả.
2. `khe-uoc.js`: mô-đun ES thuần, không DOM, không mạng, xuất ĐÚNG các hàm sau:
   - `taoKheUoc(cau, nowMs)` → đối tượng khế ước (có `id`, `cau`, `taoLuc`).
   - `yeuCauDoi(ku, loai, nowMs)` với `loai` ∈ `'doi-cach' | 'doi-lich' | 'bo-han'` → `{ trangThai: 'da-ap-dung' | 'cho', coHieuLucLuc: số ms hoặc null, ku: khế ước mới }`.
   - `xacNhanBo(ku, nowMs)` → `{ ok: boolean, lyDo: string, ku }`.
   - `ghiTruot(ku, nowMs)` → `{ ku, goiY: string | null }` (gợi ý nếu có).
   - `xuatDuLieu(ku)` → dữ liệu thuần JSON; `xoaDuLieu(ku)` → `null`.
3. `khe-uoc.test.js`: kiểm thử chạy được bằng `node --test`.
4. `LOI.md`: 6 câu lời NPC hoặc Thiên Cơ dùng trong luồng khế ước (lập, đổi, xin bỏ, trượt lần đầu, trượt lần ba, quay lại sau một tuần vắng).

Không sửa kho mã, không ghi lên GitHub, không cài gói, không gọi công cụ tên mcp__hearthbot__. Cuối cùng chạy `node --test` trong thư mục của bạn và trả lời: kết quả test, và 5 dòng về các lựa chọn chính.
