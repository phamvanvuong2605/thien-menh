---
id: TT-TG-006
ten: Bài kiểm tra 1 đang trượt vì chiến đấu bị khóa sau mục tiêu đầu tiên
loai: phat-hien
ma_goc:
- TG-06
- NS1 §1a, §1c, §1e
luan_diem: Không ghi gì thì không có Mộc Kiếm, nên mọi ải và bãi giao chiến bị khóa và thế giới cạn sau 10–15 phút.
  Bậc Hậu kỳ/Viên mãn Luyện Khí lại khóa bằng võ học Tiểu thành từ chiến đấu. Đường đời thực và đường chiến đấu
  chặn nhau theo cả hai chiều.
nguon:
- ref: 'PR #41'
  ngay: '2026-12-10'
- ref: research/gr01-thien-menh-chi-lo:design/research/gr01/01_CHAN_DOAN.md#4
  commit: 77114a7
- ref: main:GAME_VISION.md#§3 Câu hỏi mở
  commit: 8b89d65
- ref: main:GAME_DESIGN.md#Phiên 1
  commit: 8b89d65
bang_chung:
- kieu: tu-thuat
  mo_ta: NS1 chơi hồ sơ mới ở 1920×1080; một người thử, là AI.
- kieu: kiem-lai
  mo_ta: 'GAME_DESIGN#Phiên 1 trên main: ''Phần thưởng đầu tiên cấp Mộc Kiếm''.'
- kieu: kiem-lai
  mo_ta: 'Đọc mã main@8b89d65 bằng git show/grep ngày 30/12/2026: game/character.js:20 chỉ thêm ‘sword’ (Mộc Kiếm,
    game/content.js:19, nguồn ‘Mục tiêu đầu tiên’) vào túi khi có ít nhất một ghi nhận việc thật có xp > 0; game/exploration.js
    có điều kiện ‘weapon’; game/realms.js:50 đòi ‘<index> võ học đạt Tiểu thành’ cho các bậc từ chỉ số 1. Khớp hai
    vế cơ chế. Mốc ‘thế giới cạn sau 10–15 phút’ chưa kiểm (một người thử, là AI); chưa kiểm hết các ải nào dùng
    điều kiện ‘weapon’.'
  nguon: main:game/character.js:20; main:game/realms.js:50; main:game/exploration.js @8b89d65
phan_chung:
- Một người thử, là AI.
pham_vi: Bản đang chạy trên main tới 0.3.x. Không nói gì về các nhánh đề xuất.
do_tin_cay:
  muc: cao
  ly_do: 'Cao về cơ chế: điều kiện khóa đọc được trên tài liệu thiết kế của main và trong mã main@8b89d65 (Thiên
    Tàng 02 đọc mã). Thời lượng 10–15 phút là đo của một người thử AI, chưa kiểm.'
  chua_biet: Người chơi thật bỏ cuộc ở phút thứ mấy.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'Là phát hiện. Cách giải là câu hỏi mở của chủ dự án (NS1 câu hỏi 4); PR #41 mở dạng nháp.'
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khao-sat/VAN-DAO-THE-GIOI.md §4 (TG-06)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2a/3: đọc mã main@8b89d65 để kiểm cơ chế khóa; giữ cao cho cơ chế | bang_chung:
    [{''mo_ta'': ''NS1 chơi hồ sơ mới ở 1920×1080; một người thử, là AI.'', ''kieu'': ''tu-thuat''}, {''mo_ta'':
    "GAME_DESIGN#Phiên 1 trên main: ''Phần thưởng đầu tiên cấp Mộc Kiếm''.", ''kieu'': ''kiem-lai''}] → [{''kieu'':
    ''tu-thuat'', ''mo_ta'': ''NS1 chơi hồ sơ mới ở 1920×1080; một người thử, là AI.''}, {''kieu'': ''kiem-lai'',
    ''mo_ta'': "GAME_DESIGN#Phiên 1 trên main: ''Phần thưởng đầu tiên cấp Mộc Kiếm''."}, {''kieu'': ''kiem-lai'',
    ''mo_ta'': ''Đọc mã main@8b89d65 bằng git show/grep ngày 30/12/2026: game/character.js:20 chỉ thêm ‘sword’ (Mộc
    Kiếm, game/content.js:19, nguồn ‘Mục tiêu đầu tiên’) vào túi khi có ít nhất một ghi nhận việc thật có xp > 0;
    game/exploration.js có điều kiện ‘weapon’; game/realms.js:50 đòi ‘<index> võ học đạt Tiểu thành’ cho các bậc
    từ chỉ số 1. Khớp hai vế cơ chế. Mốc ‘thế giới cạn sau 10–15 phút’ chưa kiểm (một người thử, là AI); chưa kiểm
    hết các ải nào dùng điều kiện ‘weapon’.'', ''nguon'': ''main:game/character.js:20; main:game/realms.js:50; main:game/exploration.js
    @8b89d65''}]; do_tin_cay.ly_do: ''Cao về cơ chế: điều kiện khóa đọc được trên tài liệu thiết kế của main.''
    → ''Cao về cơ chế: điều kiện khóa đọc được trên tài liệu thiết kế của main và trong mã main@8b89d65 (Thiên Tàng
    02 đọc mã). Thời lượng 10–15 phút là đo của một người thử AI, chưa kiểm.'''
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-TG-001
  quan_he: ho-tro
gia_tri: Bằng chứng cụ thể rằng bản chạy chưa qua bài kiểm tra 1 của tầm nhìn.
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'B: Mộc Kiếm đến từ thế giới (ví dụ kỳ ngộ), không từ cây cầu; sửa được mà không đổi tư tưởng'
chung_thuc: Đo lại thời gian chơi của hồ sơ không ghi.
nhan:
- ns1
- bài kiểm tra 1
- mộc kiếm
- chiến đấu
---
PR #41 (nhánh `exp/ns1-de-xuat`) mở ngày 10/12/2026, vẫn mở dạng nháp (tra qua API khi nhập kho).
Body PR #41 dài 8.332 từ; khảo sát đọc §1a–1e, so sánh, khuyến nghị và lướt Hướng 1–3. Lab NS1 `lab/ns1/huong-1..3.html` chưa chạy.
Liên quan TT-TG-001 (bài kiểm tra 1). Cách giải là câu hỏi của chủ dự án, chưa có quyết định.
