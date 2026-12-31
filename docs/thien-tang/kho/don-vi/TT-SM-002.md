---
id: TT-SM-002
ten: "Khớp nối: lưới lai quanh khớp, trộn góc, dải hẹp"
loai: phat-hien
ma_goc: ["SM-02", "GP01-A"]
luan_diem: >-
  Xoay cứng hở khớp; chồng lấp 30% (cách PRODUCTION_PACK định làm) kín mép nhưng lệch hoa văn đúng bằng góc gập, để lại
  "khớp búp bê"; LBS xẹp kiểu ống kẹo ở khuỷu. Nên dùng lưới chỉ quanh khớp, trộn góc, band ≈ 0,5·r, giữ nguyên điểm
  ảnh tranh ngoài dải. Bind pose phải là tư thế làm việc, không vẽ thẳng.
nguon:
  - ref: "research/gp01-sinh-menh:design/research/gp01-sinh-menh/A-hoat-anh-mem/README.md#Kết luận khớp nối 1–5"
    commit: "9ffb82d"
  - ref: "research/gp01-sinh-menh:design/research/gp01-sinh-menh/D-tich-hop/README.md#Kết quả các giai đoạn trước"
    commit: "9ffb82d"
bang_chung:
  - mo_ta: >-
      5 tư thế. Xoay cứng khe 16,2% ở khuỷu khi gõ nặng; chồng lấp lệch hoa văn 130°; LBS xẹp 13,5%; trộn góc band 0,5:
      khe 0–0,04% nhưng 7–16% diện tích tranh méo quá 10%. Dải hẹp tốt hơn dải rộng trên cả hai chỉ số.
    kieu: mo-phong
phan_chung:
  - "Tranh thử có sọc để lộ méo; tranh thật có thể che méo tốt hơn hoặc kém hơn."
  - "Cần WebGL; Canvas 2D để lộ đường nứt theo cạnh tam giác."
pham_vi: "Nhân vật cắt lớp có rig, kết xuất WebGL."
do_tin_cay:
  muc: vua
  ly_do: "Vừa–cao: hình học chắc, cảm nhận thị giác chưa ai duyệt."
  chua_biet: "Cảm nhận của chủ dự án khi xem cận khuỷu."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt; GP01 chỉ có nhánh, không PR."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-02)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-SM-005, quan_he: ho-tro}
  - {id: TT-SM-008, quan_he: ho-tro}
gia_tri: "Lời giải khớp nối đã đo, dùng lại được cho mọi nhân vật cắt lớp."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Thư viện lib/body.js dùng lại được cho mọi nhân vật cắt lớp"
chung_thuc: "measure.mjs trên tranh thật, cộng một lần chủ dự án xem cận khuỷu ở 0,25×."
nhan: ["đồ họa", "rig", "khớp nối", "gp01"]
---
Nhân Tướng dùng lưới trên tranh gốc nhưng không dẫn GP01; Sơn Hà dùng lưới affine 9×8 cho đầu Khuyết Mạch. Khảo sát ghi các công trình này không kế thừa nhau.
Đọc tiếp: GP01-A README, bảng khớp nối; GP01-D README "Kết quả các giai đoạn trước".
Thuộc hồ sơ HSCH-SM-A (quy chuẩn đặt tranh nhân vật có rig).
