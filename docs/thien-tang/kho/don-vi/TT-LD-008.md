---
id: TT-LD-008
ten: "Danh mục 127 mục với mã cố định: cơ chế đúng, đã dừng ở 27/12"
loai: phat-hien
ma_goc: ["LD-08", "HS-001…HS-127"]
luan_diem: >-
  CONG_TRINH gán mã HS-001…127 trỏ về đúng dòng của RESEARCH_INDEX tại SHA bất biến 441f1de, giữ ảnh chụp lịch sử và ghi thay đổi
  sau đó trong Sổ. Đây là mầm của Thiên Tàng, nhưng danh mục đã ngừng cập nhật sau 27/12.
nguon:
  - ref: "docs/lap-dao-so-phat-trien-2026-12-28:docs/CONG_TRINH.md"
    commit: "ac00e40"
    ngay: "2026-12-28"
  - ref: "docs/lap-dao-so-phat-trien-2026-12-28:SO_PHAT_TRIEN.md#Cập nhật sau mỗi lần bàn giao"
    commit: "ac00e40"
  - ref: "project:thien-tang/khao-sat/LAP-DAO.md#LD-08"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Khảo sát kiểm 10 neo dòng (L26, 27, 48, 66, 98, 108, 118, 160, 167, 181): tất cả khớp mục được đặt tên."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/LAP-DAO.md#LD-08"
  - mo_ta: >-
      Bảng cập nhật Sổ chỉ có một dòng "… | Chưa duyệt | …"; mọi công trình sau 27/12 (Luyện Tâm 4 vòng, Truyền Đạo 3 đợt, Hóa Đạo,
      Thiên Uy 01–03, Thế Cơ III, Khai Nguyên 01) không có mã HS, chỉ có đề xuất "dòng cập nhật Sổ" trong bình luận #60 mà không ai ghi vào.
    kieu: kiem-lai
phan_chung:
  - "Sổ tự thừa nhận “các bảng Markdown cần cập nhật thủ công”."
pham_vi: "Danh mục công trình đến 27/12/2026. Không bao phủ các công trình sau đó."
do_tin_cay:
  muc: cao
  ly_do: "Khảo sát kiểm trực tiếp neo dòng và bảng cập nhật."
  chua_biet: "Ai có quyền ghi Sổ sau 27/12."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Nằm trong PR #66 mở, nháp."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LAP-DAO (LD-08)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-LD-007
    quan_he: ho-tro
  - id: TT-HD-007
    quan_he: ho-tro
gia_tri: "Là hạ tầng kế thừa tốt nhất hiện có (khảo sát LAP-DAO §5(1)); Thiên Tàng nối tiếp thay vì làm lại."
chuyen_hoa:
  kha_nang: cao
  huong: ["Thiên Tàng nối tiếp mã HS-128 trở đi, giữ neo nhánh@SHA + dòng"]
chung_thuc: "Một AI mới tìm lại 10 công trình sau 27/12 trong ≤ 5 lượt tra."
nhan: ["danh mục", "HS", "neo SHA", "thiên tàng", "kế thừa"]
---
Khuôn TT-KU dùng id `TT-<CỤM>-NNN` và trường `ma_goc` thay vì nối tiếp HS-128; hiện chưa có bảng ánh xạ HS ↔ TT.
TT-HD-007 ghi bài toán cùng gốc từ phía Hóa Đạo: nhiều kho tri thức song song chưa có một nguồn sự thật.
Khảo sát nhắc: Thiên Tàng phải tránh trở thành thêm một bảng Markdown "cập nhật thủ công" rồi dừng (xem TT-LD-009).
