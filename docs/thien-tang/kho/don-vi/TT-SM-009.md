---
id: TT-SM-009
ten: "Bộ chuẩn chất lượng đo được trước khi nhờ người xem"
loai: quyet-dinh-thiet-ke
ma_goc: ["SM-09", "QUALITY_ACCEPTANCE §1, §5"]
luan_diem: >-
  Chốt giá trị sáng tối trước màu: phép thử nheo mắt, chênh ≥ 30/255. Độ bận mắt ≤ 1% điểm ảnh đổi mỗi 0,1 s khi đứng
  yên, nhân vật chiếm phần lớn chuyển động. Âm thanh: đỉnh ≤ −3 dBFS, chênh đỉnh và độ to ≤ 18 dB, năng lượng > 6 kHz ≤ 1%.
  Mỗi thành phần có bản đối chứng thô; mỗi hoạt ảnh quan trọng có video tất định để xem ở 0,25×.
nguon:
  - ref: "research/gr02-vertical-slice-quality:design/research/gr02-vertical-slice/QUALITY_ACCEPTANCE.md#§1, §5"
    commit: "7843131"
  - ref: "research/gp01-sinh-menh:design/research/gp01-sinh-menh/D-tich-hop/README.md#§2"
    commit: "9ffb82d"
bang_chung:
  - mo_ta: >-
      Thạch Tam tăng tách nền từ 7 lên 35/255 nhờ mặt đá khai sáng màu. GP01: khi đứng giữa nắng, chiếu sáng thật làm tách
      nền xuống 24–27, dưới ngưỡng; hạ phơi sáng toàn thân làm khối bệt hơn; làm tối đá phía sau lại tệ hơn.
    kieu: mo-phong
phan_chung:
  - "Kết quả phụ thuộc độ sáng thật của tranh."
  - "Các ngưỡng do nhóm tự đặt, chưa đối chiếu với cảm nhận người."
pham_vi: "Danh mục kiểm tự động cho cảnh mới, trước buổi xem của người."
do_tin_cay:
  muc: vua
  ly_do: "Ngưỡng đo được và nhất quán, nhưng tự đặt."
  chua_biet: "Ngưỡng có khớp điểm cảm nhận của người không."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt. Buổi thử 30 phút của GR02 chưa diễn ra, hoặc chưa được ghi lại."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-09)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-SM-008, quan_he: ho-tro}
gia_tri: "Giảm số lần phải nhờ người xem cho lỗi đo được bằng máy."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Danh mục kiểm tra tự động cho mọi cảnh mới"
chung_thuc: "So ngưỡng với điểm cảm nhận của người trên 5–10 cảnh."
nhan: ["chất lượng", "đồ họa", "âm thanh", "ngưỡng"]
---
Liên quan: Hạo Kiếp đo dải động âm thanh (+34,96 dB); Khai Đạo đo đỉnh âm 0,33–0,62. Chưa tai người nào nghe ở GR02, Nghịch Thiên, Khai Đạo.
Thuộc hồ sơ HSCH-SM-C.
Đọc tiếp: GR02 QUALITY_ACCEPTANCE §1, §5; GP01-D README §2 (ba chỉ số tách nền TB, mép, trong).
