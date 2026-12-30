---
id: TT-KM-009
ten: Sổ ngắn dò nhiều dấu thì dễ thấy quy luật giả
loai: gia-thuyet
ma_goc: ["KM-09", "D7"]
luan_diem: >-
  Với vài chục dòng sổ, hệ thống không đủ căn cứ để tuyên bố "quy luật của bạn". Nên đếm và dẫn lại, và chỉ nói về một mẫu khi đã khóa
  câu dự đoán trước rồi chờ kiểm.
nguon:
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/nghien-cuu-ii/D-co-hoi-tri-nho-ai.md#D7"
    commit: "d3d8562"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/nghien-cuu-ii/D-mophong.py"
    commit: "d3d8562"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/nghien-cuu-ii/PHAN-BIEN-HO-SO-11.md#3"
    commit: "8396029"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/11-NGHIEN-CUU-VA-TU-TUONG.md#bảng"
    commit: "8396029"
  - ref: "project:thien-tang/khao-sat/KIEN-MENH.md#KM-09"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      Mô phỏng của tác giả: 10 lần ghi, 15 dấu, không có quy luật thật, luật ngây thơ vẫn thấy "quy luật" ở 99% cuốn sổ.
    kieu: mo-phong
    nguon: "claude/peaceful-cannon-g3boju:docs/kien-menh/nghien-cuu-ii/D-mophong.py"
  - mo_ta: >-
      Phản biện chạy lại: 1 dấu ra 32%; 40 lần ghi với 5 dấu ra 24%; có đối chiếu và chờ kiểm thì còn 6%.
    kieu: mo-phong
    nguon: "claude/peaceful-cannon-g3boju:docs/kien-menh/nghien-cuu-ii/PHAN-BIEN-HO-SO-11.md#3"
  - mo_ta: "Tài liệu dẫn Guilbault 2004 (thiên lệch “biết trước mà”, d = 0,39)."
    kieu: tai-lieu-khoa-hoc
phan_chung:
  - "Con số cụ thể tùy tham số mô phỏng."
pham_vi: "Mọi lời Thiên Cơ nói về “mẫu” hay “quy luật” của người chơi từ dữ liệu ít."
do_tin_cay:
  muc: vua
  ly_do: "Hướng kết luận chắc về mặt thống kê; con số cụ thể tùy tham số."
  chua_biet: "Tỷ lệ báo động giả ở đúng ngưỡng của NC2 (≥ 12 lượt) và TN2."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Nháp trên nhánh, không có PR."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát KIEN-MENH (KM-09)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TC-003
    quan_he: mau-thuan
  - id: TT-TC-005
    quan_he: mau-thuan
gia_tri: "Căn cứ để đặt ngưỡng cho mọi “quẻ” và mọi suy luận thiên hướng của Thiên Cơ."
chuyen_hoa:
  kha_nang: cao
  huong: ["Luật “nói về mẫu” dùng chung cho Thiên Cơ: dự đoán khóa trước, đủ số lần chờ kiểm, báo tỷ lệ báo động giả"]
chung_thuc: "Chạy mô phỏng nhiễu trên ngưỡng của NC2 và TN2."
nhan: ["quy luật giả", "thống kê", "thiên cơ", "mô phỏng", "ngưỡng"]
---
Khảo sát gọi đây là "va chạm" với TT-TC-003 (NC2 hiện "quẻ" khi có ≥ 12 lượt) và TT-TC-005 (TN2 suy thiên hướng); quan hệ ghi `mau-thuan`.
Ngưỡng ≥ 12 lượt của NC2 chưa từng được thử bằng kiểu mô phỏng này.
Mọi con số ở đây là mô phỏng với tham số tự đặt; đừng trích như kết quả trên người.
