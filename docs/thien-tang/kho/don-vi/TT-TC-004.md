---
id: TT-TC-004
ten: 'Ranh giới "không đọc nhật ký" đang được hiểu ba cách'
loai: mau-thuan
ma_goc: ["TC-04", "GAME_VISION §7"]
luan_diem: >-
  Main cấm đọc nhật ký và cấm suy diễn cảm xúc hay động cơ. Hướng Thiên Cơ mới (GAME_VISION §7 trên nhánh TN) cho phép nhận định về
  "con người, thiên hướng, khát vọng". Kiến Mệnh II thì đọc mọi chữ người dùng viết để dò rủi ro và gửi lời kể cho AI.
  Không văn bản đã merge nào hòa giải ba cách này.
nguon:
  - ref: "main:GAME_VISION.md#7"
    commit: "8b89d65"
    ngay: "2026-12-09"
  - ref: "claude/project-thread-x0ya3g:GAME_VISION.md#7"
    commit: "7a14d18"
    ngay: "2026-12-17"
  - ref: "docs/lap-dao-so-phat-trien-2026-12-28:docs/LAP_DAO.md#1"
    commit: "ac00e40"
  - ref: "claude/peaceful-cannon-g3boju:lab/kien-menh-ii/engine/rui-ro.js#L1"
    commit: "d3d8562"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/12-KIEN-TRUC-GIAI-DOAN-II.md#Sáu lớp ghi"
    commit: "8396029"
  - ref: "project:thien-tang/khao-sat/KIEN-MENH.md#TC-04"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      Ba văn bản: main §7: "Game tuyệt đối không đọc, đánh giá hoặc suy diễn nội dung nhật ký", "không suy diễn cảm xúc, động cơ hay suy nghĩ",
      "không tự nhận mình hiểu người chơi hơn chính họ". Nhánh TN §7 mới: "Thiên Cơ được hình thành nhận định về con người, hoàn cảnh, thiên hướng,
      khát vọng…". LAP_DAO §1: "Không suy ra phẩm giá, tâm trạng, thu nhập hay năng lực từ giờ đăng nhập, nhật ký riêng hoặc EXP".
      rui-ro.js dòng 1: "Chạy TRƯỚC mọi lời gọi AI, trên mọi ô chữ"; app.js:314 gọi claude.use('sample'); 12 có lớp "trong lòng và còn muốn không".
    kieu: kiem-lai
  - mo_ta: >-
      TN1 và TN2 giữ đúng chữ của main: adapter không chép diary, có kiểm thử tĩnh lẫn động. Kiến Mệnh I có kiểm thử "engine không chạm… nhật ký".
      Kiến Mệnh II không đọc state.diary, nhưng cuốn sổ của nó chính là một nhật ký chức năng (lời kể tự do, cảm xúc sau mỗi việc), và lớp rủi ro
      đánh giá nội dung sổ ấy.
    kieu: kiem-lai
  - mo_ta: >-
      Nhánh thứ ba của bài chấm năm nhánh cấp "nhật ký viết tự do" cho AI (chỉ trong đánh giá): hạng 1,90 rồi 2,10, ngang Kiến Mệnh II,
      tức nhật ký thô mang lại giá trị gần bằng sổ có cấu trúc (trên đề mô phỏng).
    kieu: kiem-lai
phan_chung:
  - "§7 mới chưa vào main. Câu “chủ dự án duyệt” chỉ có trên nhánh, do tác nhân ghi lại."
pham_vi: "Toàn bộ Thiên Cơ, Hồi Âm, quyền riêng tư của các cụm Văn Đạo, Luyện Tâm, Kiến Mệnh."
do_tin_cay:
  muc: cao
  ly_do: "Cao rằng mâu thuẫn tồn tại, vì nó có trong văn bản (khảo sát đối chiếu)."
  chua_biet: "Vương chọn ranh giới nào cho từng loại dữ liệu."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >-
    Chưa có quyết định. GAME_VISION §7 trên nhánh claude/project-thread-x0ya3g ghi "(mở rộng ngày 17/12/2026, chủ dự án duyệt; thay cho mục
    'Giới hạn cá nhân hóa' cũ)" nhưng chỉ nằm trên nhánh chưa merge, do tác nhân viết; main vẫn giữ §7 cũ.
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát KIEN-MENH (TC-04)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-LD-003
    quan_he: mau-thuan
  - id: TT-KM-006
    quan_he: lam-ro
gia_tri: "Chặn trước việc Thiên Tàng hay một AI coi §7 trên nhánh là tư tưởng chính thức."
chuyen_hoa:
  kha_nang: chua-nen
  huong:
    - >-
      Cần một quyết định của Vương, ghi vào main, phân biệt bốn loại: (a) nhật ký trò chơi; (b) chữ viết cho chính Thiên Cơ;
      (c) quét an toàn trên máy; (d) gửi cho AI ngoài
chung_thuc: "Kiểm thử tĩnh từng đường dữ liệu, như TN1 đã làm."
nhan: ["nhật ký", "quyền riêng tư", "thiên cơ", "mâu thuẫn", "game vision"]
---
Hồ sơ mâu thuẫn trong cụm; các bên: TT-LD-003 (ranh giới đã duyệt trên main), §7 mới trên nhánh TN, TT-KM-006 (lớp rủi ro đọc mọi ô chữ).
Đây là điều kiện trước của ứng viên chuyển hóa "Sổ quay lại" (TT-KM-001).
Hồi Âm trên main hiện lại nhật ký nguyên văn và không đánh giá; khảo sát nêu nó trong liên hệ, chưa nối id.
Ứng viên cho hồ sơ mâu thuẫn liên cụm TT-TT-1xx.
