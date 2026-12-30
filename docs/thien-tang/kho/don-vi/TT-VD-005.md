---
id: TT-VD-005
ten: "Tương tác chỉ đáng có khi người chơi có lỗi hoặc có công thật; không gắn thưởng"
loai: quyet-dinh-thiet-ke
ma_goc: ["VD-05", "Văn Đạo PHAN-MOT #5"]
luan_diem: >-
  Trong Độ, điều người chơi đã nghe chỉ hiện ra thành câu có thể nói vào đúng lúc cần, và game không báo "đã có manh
  mối" (biết không tự thành làm). Bỏ lỡ là có thật nhưng không có đường cụt oan; không chấm điểm, không gọi kết nào là
  xấu. Gắn phần thưởng thì người chơi sẽ tra cách cứu bà Tám.
nguon:
  - ref: "claude/modest-cori-9m8j5s:docs/van-dao/PHAN-MOT-NHUNG-KHAM-PHA.md#5"
    commit: "fde5cfc"
  - ref: "claude/modest-cori-9m8j5s:docs/van-dao/README.md#Nếu muốn đưa vào game"
    commit: "fde5cfc"
  - ref: "claude/modest-cori-9m8j5s:docs/van-dao/TIEN-DO.md#Bằng chứng kiểm thử"
    commit: "fde5cfc"
  - ref: "claude/modest-cori-9m8j5s:lab/van-dao/nguon/do.js"
    commit: "fde5cfc"
bang_chung:
  - mo_ta: "Tài liệu nói kiem-tra.cjs đi hết 12.832 trạng thái, tới đủ 18 kết, không có chỗ cụt. Khảo sát không chạy lại."
    kieu: tu-thuat
  - mo_ta: "Mô phỏng bấm ngẫu nhiên qua 625 cách ngồi: bà Tám sống 44,9%, chết 37,8%, đò chìm 17,3%."
    kieu: mo-phong
  - mo_ta: >-
      Câu "có thưởng thì tra cách" là suy luận, nhất quán với Deci, Koestner & Ryan 1999 mà GR01 dẫn (khảo sát không kiểm).
    kieu: tai-lieu-khoa-hoc
phan_chung:
  - "Tài liệu tự nhận nhãn lựa chọn cứu bà Tám vẫn khá lộ."
  - "Chưa có người chơi thật."
pham_vi: "Mẫu kỳ ngộ kể chuyện không thưởng. Đưa vào main chạm chính sử nên cần chủ dự án."
do_tin_cay:
  muc: vua
  ly_do: "Cao về tính đúng kỹ thuật như tài liệu ghi; thấp về cảm nhận người chơi."
  chua_biet: "Người chơi có chơi lại tự nguyện khi biết không có thưởng."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Nháp trên nhánh, không có PR."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/VAN-DAO-THE-GIOI.md §4 (VD-05)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-TG-003, quan_he: ho-tro}
  - {id: TT-TG-004, quan_he: ho-tro}
gia_tri: "Phép thử rẻ nhất cho tranh chấp 'đời thực là tiền tệ hay chất liệu'."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "B: mẫu 'kỳ ngộ không thưởng' cho Thanh Trúc Lâm; do.js độc lập DOM, có thể nhúng"
    - "B: sự kiện ghi vào Thiên Địa Ký, một NPC nhắc lại về sau"
chung_thuc: >-
  5 người chơi thật mỗi người đi 2 lần; đo tỷ lệ chơi lại tự nguyện, thời gian ở lại màn kết, số người đi tìm lời giải
  bên ngoài và số người rời game ngay sau khi biết không có thưởng.
nhan: ["văn đạo", "độ", "kỳ ngộ", "không thưởng"]
---
Hồ sơ chuyển hóa: VAN-DAO §6 CH-2 (cùng TT-TG-003, TT-TG-004). Thực thi được ngay dạng lab tách rời; đưa vào main cần chủ dự án.
GAME_VISION §5 (đã thống nhất): trải nghiệm kể chuyện "không được tối ưu thành nơi phát thưởng". ENCOUNTER_DESIGN hiện có kỳ ngộ thưởng chỉ số.
Độ tin cậy `vua` là gộp "cao về kỹ thuật, thấp về cảm nhận" trong khảo sát.
