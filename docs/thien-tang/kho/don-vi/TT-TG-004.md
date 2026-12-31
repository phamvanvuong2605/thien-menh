---
id: TT-TG-004
ten: "Đời thực là chất liệu, không phải tiền tệ"
loai: gia-thuyet
ma_goc: ["TG-04", "GR01"]
luan_diem: >-
  Cây cầu sang đời thực đang vận hành như quầy đổi tiền: việc thật thành một đơn vị đồng nhất (EXP, ngọn đèn), đơn vị
  ấy mở nội dung viết sẵn có hạn. Vì thế truyện cạn vào ngày hoạt động thứ 20, và hai người chơi cùng cảnh giới gần như
  giống nhau.
nguon:
  - ref: "research/gr01-thien-menh-chi-lo:design/research/gr01/00_TONG_KET_GR01.md#1, #5"
    commit: "77114a7"
    ngay: "2026-12-11"
  - ref: "research/gr01-thien-menh-chi-lo:design/research/gr01/01_CHAN_DOAN.md#1"
    commit: "77114a7"
bang_chung:
  - mo_ta: >-
      GR01 ghi [Sự thật] luật trong tu-hanh.js: "Một chương mới cho mỗi ngày có ít nhất một ngọn đèn", 20 chương. Người
      khảo sát đếm đúng 20 tiêu đề chương (Quyển I–II) trong main:game/truyen-content.js; body PR #45 xác nhận luật này;
      SYSTEM_CONNECTIONS và GAME_DESIGN#Phiên 1 cho thấy mục tiêu → EXP, linh thạch, linh lực.
    kieu: kiem-lai
phan_chung:
  - "GR01 tự ghi luồng phản biện đọc cùng dữ kiện là 'thiếu nội dung và khóa sai chỗ'."
  - "Mẫu chỉ một người chơi; phép thử quyết định (người thử có hỏi 'ngồi đủ thì được gì?') chưa làm."
  - "Hội Thẩm 01 (PR #71) khen 'việc ngoài đời đổi thành ánh sáng' là phần có linh hồn nhất."
pham_vi: "Chẩn đoán cơ chế cây cầu đời thực của bản đang chạy. Nguyên lý thay thế chưa thử."
do_tin_cay:
  muc: vua
  ly_do: "Chẩn đoán cơ chế chắc (đã kiểm trên mã); nguyên lý thay thế chưa thử."
  chua_biet: "Tách truyện khỏi ngày có đèn có làm tăng quay lại sau ngày 20 không."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "GR01 tự ghi: \"Toàn bộ là đề xuất nghiên cứu. Không có gì được merge\". Nhánh không có PR."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/VAN-DAO-THE-GIOI.md §4 (TG-04)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-VD-005, quan_he: ho-tro}
  - {id: TT-KM-003, quan_he: ho-tro}
gia_tri: "Khung giải thích mạnh nhất cho các vấn đề tầm nhìn của cụm (đánh giá của khảo sát)."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Tách chương truyện khỏi điều kiện 'ngày có đèn' (GR01: nên làm dù chọn hướng nào)"
chung_thuc: "So tỷ lệ quay lại ngày 21–40 giữa hai bản, có người thật."
nhan: ["gr01", "cây cầu đời thực", "tiền tệ", "chất liệu"]
---
Ba nguồn mâu thuẫn và bản chạy nghiêng về "tiền tệ": GAME_VISION §3 nói nỗ lực "nuôi nhân vật" nhưng cảnh báo mẫu "Đạt đủ điểm để mở khóa"; ngày 10/12 PR #45 merge luật "mỗi ngày có đèn mở đúng một chương"; GR01 (11/12) gọi đó là quầy đổi tiền; Hội Thẩm 01 (27/12) khen nó. Mã đã merge đi trước tầm nhìn (khảo sát VAN-DAO §5.6).
TT-KM-003 dẫn chính khẩu hiệu "đời thực là chất liệu, không phải tiền tệ" của GR01.
Các tệp GR01 02–04 và `luong/` chưa được đọc.
