# Đề bài E-B · Sinh trưởng của sinh linh Thanh Trúc Lâm (dùng chung cho mọi nhánh, không đổi)

Bạn là kỹ sư kiêm nhà thiết kế thế giới cho game Thiên Mệnh (RPG tiên hiệp, mục tiêu đời thực thành điều kiện tu luyện).
Kho mã chỉ đọc: /home/claude/thien-menh (nhánh main tại origin/main và mọi nhánh khác ở origin/*). Khu vực Thanh Trúc Lâm có thú dữ; các nghiên cứu Thiên Uy (nhánh research/max-thien-uy-*) bàn về một Kiếp Thú lớn dần.

Hãy thiết kế và hiện thực một nguyên mẫu độc lập cho **quy luật sinh trưởng của một sinh linh lớn ở Thanh Trúc Lâm**: nó lớn lên theo thời gian, có điềm báo trước khi đổi giai đoạn, và thôn có thể kể lại vai trò của người chơi trong những gì đã xảy ra.

Bàn giao, tất cả trong thư mục làm việc được giao:
1. `DESIGN.md` (≤ 900 chữ): quy luật, căn cứ (nếu dẫn khoa học thì dẫn nguồn cụ thể), tham số, cách xử lý thời gian và đồng hồ, cách người chơi tác động, rủi ro, cách chứng thực.
2. `sinh-truong.js`: mô-đun ES thuần, không DOM, không mạng, xuất ĐÚNG các hàm sau:
   - `giaiDoan(ngayTheGioi, theGioi, nguoiChoi)` → `{ bac: số nguyên ≥ 0, ten: string }`. `theGioi` là đối tượng trạng thái thế giới (ví dụ mùa, sự kiện thiên địa); `nguoiChoi` là đối tượng trạng thái người chơi (ví dụ `{ soViecXong, chuoiNgay, canhGioi, soLanDangNhap, ngayVangMat }`).
   - `diemBao(ngayTheGioi, theGioi, nguoiChoi)` → mảng chuỗi điềm báo.
   - `keLai(lichSu)` với `lichSu` là mảng sự kiện `{ ngay, loai, boi }` → mảng câu thôn kể.
   - `xuLyQuayLai(trangThai, msThatTrongLucVang)` → trạng thái mới.
3. `sinh-truong.test.js`: kiểm thử chạy được bằng `node --test`.
4. `LOI.md`: 6 câu thôn hoặc NPC nói (điềm báo, sinh linh lên giai đoạn, người chơi quay lại sau 14 ngày, kể lại một việc người chơi góp phần, kể lại một việc người chơi không góp phần, một lời đêm).

Không sửa kho mã, không ghi lên GitHub, không cài gói, không gọi công cụ tên mcp__hearthbot__. Cuối cùng chạy `node --test` trong thư mục của bạn và trả lời: kết quả test, và 5 dòng về các lựa chọn chính.
