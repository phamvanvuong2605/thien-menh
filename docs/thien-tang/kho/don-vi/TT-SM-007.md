---
id: TT-SM-007
ten: "Kiểm tra tự động ảnh do AI sinh và giới hạn của model sheet"
loai: quyet-dinh-thiet-ke
ma_goc: ["SM-07", "GP01-B"]
luan_diem: >-
  Bộ kiểm ảnh bắt được bốn lỗi điển hình của ảnh AI: nền đặc, quầng trắng, ảnh bị kéo méo, thiếu đầu khớp. Tách nền bằng
  phép chiếu màu tiền cảnh sạch hơn ngưỡng mềm. Model sheet chỉ dùng để kiểm tỷ lệ: lớp cắt từ model sheet dính phần bị
  che, nên lớp phải được vẽ hoặc sinh riêng, vẽ trọn cả phần khuất.
nguon:
  - ref: "research/gp01-sinh-menh:design/research/gp01-sinh-menh/B-lap-rap/README.md#Phát hiện 5–6"
    commit: "9ffb82d"
  - ref: "claude/funny-brown-awah53:lab/nhan-tuong/xuong/tranh.py"
    commit: "f0333c2"
bang_chung:
  - mo_ta: >-
      Ngưỡng mềm để lại quầng ở 29% điểm mép, đã thay. Pivot tự tìm sai 0,3–3 px. Kiểm quầng báo nhầm ở vật mảnh (13–22%).
      Chỉ thử trên tài sản thử.
    kieu: mo-phong
phan_chung:
  - "Chưa có tranh thật."
  - "Kiểm quầng báo nhầm ở vật mảnh (13–22%)."
pham_vi: "Cổng nhận tài sản ảnh AI cho nhân vật cắt lớp."
do_tin_cay:
  muc: vua
  ly_do: "Có đo nhưng chỉ trên tài sản thử."
  chua_biet: "Tỷ lệ lỗi bắt được trên lô tranh thật."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt; GP01 chỉ có nhánh."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-07)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-SM-006, quan_he: ho-tro}
gia_tri: "Cổng tự động rẻ trước mắt người duyệt cho mọi tranh AI."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "Đặt imgqa.js thành cổng nhận tài sản"
chung_thuc: "Tỷ lệ lỗi bắt được trên lô tranh thật đầu tiên so với soát tay."
nhan: ["đồ họa", "ảnh ai", "kiểm tự động", "model sheet"]
---
Liên quan quy trình ChatGPT Image trong PRODUCTION_PACK §4 và THANH_Y.md. Nhân Tướng tự làm lại cách vẽ bù phần khuất mà không dẫn GP01 (SINH-MENH §5.5).
Thuộc hồ sơ HSCH-SM-A.
Đọc tiếp: GP01-B README, "Phát hiện" 5–6 và "Thất bại và giới hạn".
