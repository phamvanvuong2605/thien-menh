---
id: TT-SM-003
ten: "Thứ tự giá trị của chuyển động thứ cấp và ngưỡng phân biệt 'sống' với 'rung'"
loai: phat-hien
ma_goc: ["SM-03", "GP01-A"]
luan_diem: >-
  Khi đứng chờ, chuyển trọng tâm đóng góp nhiều nhất, rồi đến khăn/vạt áo, rồi hơi thở. Tần số đảo chiều vận tốc phát
  hiện được quá đà: trên 1,5 lần/s là rung. Lò xo phải lặng trong khoảng 1 s. Quán tính không hơn trộn chéo 0,28 s trên
  rig này.
nguon:
  - ref: "research/gp01-sinh-menh:design/research/gp01-sinh-menh/A-hoat-anh-mem/README.md#Kết luận thứ cấp"
    commit: "9ffb82d"
bang_chung:
  - mo_ta: >-
      240 s ở 60 hình/s. Bỏ chuyển trọng tâm mất 13 điểm "sống" (96,1% xuống 83%). Cấu hình "quá đà" rung 3,64 lần/s, khăn
      lắc 9,6 s. Quán tính cho đỉnh gia tốc cao hơn 19%.
    kieu: mo-phong
phan_chung:
  - "Chỉ số 'sống' (một điểm di chuyển > 1,5 đơn vị/s) do nhóm tự đặt."
  - "Chớp mắt và phản lực không đo được bằng vị trí."
pham_vi: "Chuyển động chờ của nhân vật có rig. Ngưỡng chưa đối chiếu với cảm nhận người."
do_tin_cay:
  muc: vua
  ly_do: "Phép đo nhất quán, nhưng mối liên hệ giữa chỉ số và cảm nhận chưa kiểm."
  chua_biet: "Ngưỡng 1,5 lần/s có khớp cảm nhận 'rung' của người xem."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt; GP01 chỉ có nhánh."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-03)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
gia_tri: "Cho một ngưỡng tự động để chặn hoạt ảnh quá đà trước khi người xem."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Kiểm thử tự động chống rung cho mọi NPC: ≤ 1,5 lần/s, lặng ≤ 1,5 s"
chung_thuc: "Cặp đối chứng mù V3 gốc / vừa phải / quá đà với người xem."
nhan: ["đồ họa", "hoạt ảnh", "chuyển động thứ cấp", "gp01"]
---
Liên quan: GR3d (PR #8: lưới tóc/khăn/vạt, thở 3,4 s), Kiếp Thú `breath` chu kỳ 10,8 s, Thanh Y (tóc/dải buộc). Khảo sát chưa gán mã kho riêng cho các mục này.
Đọc tiếp: GP01-A README, bảng thứ cấp và "Kết luận thứ cấp".
Câu hỏi cần kiểm: ngưỡng 1,5 lần/s có phân biệt được "sống" và "rung" với người xem (SINH-MENH §5.4).
