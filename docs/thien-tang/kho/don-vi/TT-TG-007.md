---
id: TT-TG-007
ten: "Cổng chất lượng Q0–Q6 và một kết quả có thể bác bỏ"
loai: quyet-dinh-thiet-ke
ma_goc: ["TG-07", "Q0–Q6"]
luan_diem: >-
  Trước khi xây, viết hợp đồng chất lượng có mốc A/B/C. Có bảy cổng; không lấy trung bình bù lỗi trọng yếu; tự phản
  biện không được gọi là độc lập.
nguon:
  - ref: "docs/quality-gates-20261215:design/research/QUALITY_GATES_20261215.md#2–#5"
    commit: "4b319d1"
    ngay: "2026-12-15"
bang_chung: []
phan_chung:
  - "Tài liệu ghi rõ chưa chạy các bản Phá Giới/Thăng Hoa."
  - "Viết cho đồ họa, chưa áp cho văn."
pham_vi: "Khung hợp đồng chất lượng trước khi xây. Không thay thế GAME_VISION."
do_tin_cay:
  muc: vua
  ly_do: "Khung hợp lý, chưa được áp thử."
  chua_biet: "Áp lên công trình cũ có cho phân loại nhất quán không."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Tài liệu tự ghi: \"Chưa nghiệm thu, không thay thế GAME_VISION.md.\" Nhánh không có PR."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/VAN-DAO-THE-GIOI.md §4 (TG-07)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-VD-003, quan_he: ho-tro}
  - {id: TT-VD-004, quan_he: ho-tro}
gia_tri: "Ứng viên khung trạng thái cho mỗi đơn vị Thiên Tàng."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Khung trạng thái cho đơn vị Thiên Tàng: Đang nghiên cứu / Bảo lưu / Chạm giới hạn / Ứng viên"
chung_thuc: "Áp thử lên 3 công trình cũ xem có phân loại nhất quán không."
nhan: ["cổng chất lượng", "quy trình", "phản biện"]
---
Q1 hội tụ độc lập với phép thử "bỏ phép đi" của Văn Đạo (TT-VD-003); Q6 đặt câu hỏi về độ độc lập của người đọc máy cùng hệ (TT-VD-004).
Văn Đạo là ví dụ gần nhất đã tự làm theo tinh thần cổng này dù không dẫn nó.
Đọc tiếp: QUALITY_GATES_20261215 §2–5. Tài liệu viết cho đồ họa, chưa áp cho văn.
