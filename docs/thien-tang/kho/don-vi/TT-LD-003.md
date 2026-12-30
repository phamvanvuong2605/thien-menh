---
id: TT-LD-003
ten: Ranh giới tu luyện tâm và cá nhân hóa
loai: tu-tuong
ma_goc: ["LD-03", "PR #31 quyết định 3–4"]
luan_diem: >-
  Tu luyện thân đo được, tu luyện tâm không đo. Game và AI không bao giờ tự xác nhận người chơi đã trưởng thành hay giác ngộ;
  sự tự hiểu nằm ngoài cơ chế; không đọc nhật ký; không suy diễn cảm xúc, động cơ từ dữ liệu hoạt động.
nguon:
  - ref: "main:GAME_VISION.md#4"
    commit: "8b89d65"
    ngay: "2026-12-09"
  - ref: "main:GAME_VISION.md#7"
    commit: "8b89d65"
  - ref: "PR #31"
    pr: 31
  - ref: "PR #79 issuecomment-8187232404"
    ngay: "2026-12-29"
  - ref: "project:thien-tang/khao-sat/LAP-DAO.md#LD-03"
    ngay: "2026-12-30"
bang_chung: []
phan_chung:
  - >-
    LAP_DAO §1 muốn người đạt Luyện Khí "có những thay đổi khiến người quen kinh ngạc"; G-07 §2 biến điều này thành bảng 10 câu
    với "4 dấu hiệu thấy bằng mắt thường", Thiên Cơ "chấm hiệu chuẩn dự đoán". G-07 tránh vi phạm bằng cách chuyển xác nhận ra ngoài
    (tạo tác T0/T1, người xác nhận ngoài đời).
  - >-
    TD-01 của Truyền Đạo tự ghi LAP_DAO "còn căng thẳng chưa hợp nhất với main:GAME_VISION.md §1, §5, §7"
    (research/truyen-dao-03:docs/truyen-dao/TD-01…md:129).
  - "Cách hiểu “không đọc nhật ký” đang tách thành ba trên các nhánh (TT-TC-004)."
pham_vi: >-
  Mọi cơ chế tiến triển, mọi tính năng Thiên Cơ và lời thoại. Không cấm ghi sự kiện; cấm phán định nội tâm và suy diễn từ dữ liệu hoạt động.
do_tin_cay:
  muc: cao
  ly_do: "Đã merge main, được Vương nhắc lại ngày 29/12."
  chua_biet: "Phép thử Luyện Khí có đo được trưởng thành mà không vi phạm ranh giới này không."
phe_duyet:
  trang_thai: da-duyet
  bang_chung: >-
    GAME_VISION nghiệm thu 09/12 (PR #31). Quyết định của Vương 29/12 (PR #79 issuecomment-8187232404): "lớp tu hành đời thực phải phân biệt rõ
    với cảnh giới dựa trên tu vi (chưa cấp chứng nhận năng lực từ mốc 145 tu vi)".
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LAP-DAO (LD-03)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TG-002
    quan_he: trung-lap
  - id: TT-GCL-004
    quan_he: trung-lap
  - id: TT-LT-001
    quan_he: lam-ro
gia_tri: "Đường đỏ về quyền riêng tư và về việc không phán xét con người; mọi cơ chế đời thực phải qua bài kiểm này."
chuyen_hoa:
  kha_nang: cao
  huong: ["Bất biến kiểm được: không hàm nào đọc `diary`; không chuỗi văn bản nào khẳng định trạng thái nội tâm"]
chung_thuc: "Test tĩnh trên mã và đọc lạnh lời thoại."
nhan: ["game vision", "quyền riêng tư", "nhật ký", "tu tâm", "cảnh giới"]
---
Ba đơn vị trùng ý ở các cụm khác: TT-TG-002 (tu tâm ngoài cơ chế), TT-GCL-004 (sự tự hiểu ngoài cơ chế), và hàng rào `readsDiary` của Hóa Đạo.
TT-LT-001 (Phép thử Luyện Khí 4 cửa) là nơi ranh giới này bị thử thách nhiều nhất; quan hệ ghi `lam-ro` vì bốn cửa đặt xác nhận ra ngoài game, nhưng khảo sát vẫn coi đó là căng thẳng chưa giải.
Mâu thuẫn về cách đọc "không đọc nhật ký" được ghi riêng ở TT-TC-004.
