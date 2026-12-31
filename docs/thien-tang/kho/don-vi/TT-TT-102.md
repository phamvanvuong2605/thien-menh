---
id: TT-TT-102
ten: '"Thiên Luật" mang ít nhất bốn nghĩa trên các nhánh'
loai: mau-thuan
ma_goc:
- KHAO-SAT LAP-DAO §5.6
- LD-04
luan_diem: Thiên Luật được dùng như tầng điều luật của thế giới (Lập Đạo), cơ chế cam kết người chơi tự ký (Luyện
  Tâm), vùng dữ liệu cấm ghi (Hóa Đạo) và văn bản được ban hành (lời chủ dự án). Main không có chữ này; việc đặc
  tả Thiên Luật được giao nhưng chưa kích hoạt.
nguon:
- ref: docs/lap-dao-so-phat-trien-2026-12-28:docs/LAP_DAO.md#3
  pr: 66
- ref: research/luyen-tam-vong-4:docs/luyen-tam/EVIDENCE.md:133
  pr: 79
- ref: research/luyen-tam-vong-4:docs/luyen-tam/LT-03/ky-luat-va-thien-luat.md
- ref: research/hoa-dao-01:docs/hoa-dao/SP-06
  pr: 82
- ref: 'PR #79 issuecomment-8187232404'
  ngay: '2026-12-29'
- ref: 'PR #76 issuecomment-8177228385'
- ref: 'issue #60'
- ref: project:thien-tang/khao-sat/LAP-DAO.md#LD-04
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Khảo sát grep toàn bộ 100 nhánh: main không có lần xuất hiện nào của "Thiên Luật" trong tệp .md; bốn nghĩa
    có trên các nhánh nêu ở nguồn.'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LAP-DAO.md#LD-04
phan_chung:
- 'Nghĩa (a) và (d) có thể là một: luật của thế giới chính là thứ được ban hành. Nghĩa (b) và (c) thì khác loại.'
pham_vi: Mọi văn bản, mã, tên biến dùng chữ Thiên Luật hoặc thien_luat.
do_tin_cay:
  muc: cao
  ly_do: Bốn cách dùng đều trích được nguyên văn từ nguồn.
  chua_biet: Chủ dự án định nghĩa Thiên Luật thế nào; câu "Ngươi có quyền viết lại thiên luật" của Văn Đạo được
    khen theo nghĩa nào.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Hồ sơ do Thiên Tàng lập từ các tệp khảo sát; chưa có quyết định nào của chủ dự án về mâu thuẫn này.
lich_su:
- ngay: '2026-12-30'
  su_kien: 'Tạo trong Thiên Tàng 01 (Việc: hồ sơ mâu thuẫn liên cụm)'
  boi: Claude (Thiên Tàng 01, hồ sơ mâu thuẫn liên cụm)
- ngay: '2026-12-30'
  su_kien: Vương xác nhận định nghĩa; hồ sơ đã có hướng, chưa ban hành điều luật | thêm liên hệ giai-quyet → TT-TT-003
  boi: Claude (Thiên Tàng 02)
lien_he:
- id: TT-LD-004
  quan_he: lam-ro
- id: TT-LT-002
  quan_he: cung-ten-khac-nghia
- id: TT-TT-003
  quan_he: giai-quyet
gia_tri: Nếu không chốt, Thiên Luật sẽ được định nghĩa ngược từ mã Luyện Tâm khi GĐ 0a (#81) được làm.
han_ra_soat: '2027-01-31'
nhan:
- thiên luật
- thuật ngữ
- lập đạo
- luyện tâm
- hóa đạo
---
**Các bên và nghĩa.**
- (a) LAP_DAO §3 (PR #66 nháp): tầng "quy định điều kiện, hậu quả và quyền hạn", "không được tự ý thay đổi những tư tưởng cốt lõi" — TT-LD-004. Câu sau được thêm ở commit `a1ba004` sau khi issue #60 đăng; không thấy lời duyệt riêng.
- (b) Luyện Tâm (`LT-03/ky-luat-va-thien-luat.md`, `EVIDENCE.md:133`): cơ chế cam kết người chơi tự ký, opt-in, Khoảng Lắng, "Thiên Luật 3 Tầng", chính sách mô phỏng `C_ThienLuat` — TT-LT-002.
- (c) Hóa Đạo `SP-06`: vùng dữ liệu cấm ghi `thien_luat`.
- (d) Vương, PR #79: "không ban hành Thiên Luật từ Tầng 1"; PR #76: "không phải phê duyệt các tham số tạm thành Thiên Luật".

**Hệ quả nếu không giải.** Khế Ước Tuần và Khoảng Lắng đã được đồng ý vào GĐ 0a (#81); nếu mã gọi chúng là Thiên Luật thì nghĩa (b) thành sự thật trên sản phẩm trước khi tầng (a) được đặc tả.

**Quyền quyết.** Chủ dự án (thuật ngữ thuộc tư tưởng). Việc "Claude đặc tả Thiên Luật" (#60) đang chờ kích hoạt.

**Đề xuất / câu hỏi.** Giữ "Thiên Luật" cho (a)+(d) và gọi (b) bằng tên đã có là "Khế Ước" (Khế Ước Tuần), (c) bằng tên kỹ thuật riêng. Xem `THUAT_NGU.md`. Đây chỉ là đề xuất; chủ dự án chọn.
