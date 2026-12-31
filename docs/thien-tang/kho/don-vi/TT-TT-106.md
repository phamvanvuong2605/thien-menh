---
id: TT-TT-106
ten: Mã đã merge ("mỗi ngày có đèn mở một chương") đi trước tầm nhìn "đời thực là chất liệu"
loai: mau-thuan
ma_goc:
- KHAO-SAT VAN-DAO-THE-GIOI §5.6
- TG-04
- 'PR #45'
luan_diem: 'PR #45 đã merge luật một chương truyện cho mỗi ngày có ít nhất một ngọn đèn, kèm lời hứa việc ngoài đời thắp thêm ánh sáng. GR01 gọi đó là quầy đổi tiền khiến truyện cạn ở ngày hoạt động thứ 20; Hội Thẩm 01 lại khen đó là phần có linh hồn nhất; GAME_VISION vừa nói nỗ lực nuôi nhân vật vừa cảnh báo mẫu đạt đủ điểm để mở khóa.'
nguon:
- ref: 'PR #45'
  ngay: '2026-12-10'
- ref: main:game/tu-hanh.js
- ref: main:game/truyen-content.js
- ref: main:GAME_VISION.md#3
- ref: main:AGENTS.md
- ref: GR01 00_TONG_KET#1,#5
- ref: claude/pensive-brown-4mxjs7:docs/HOI-THAM-CLAUDE-01.md
  pr: 71
- ref: project:thien-tang/khao-sat/VAN-DAO-THE-GIOI.md#5
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Khảo sát đếm đúng 20 tiêu đề chương (Quyển I–II) trong truyen-content.js; body PR #45 xác nhận luật mở chương theo ngày có đèn.'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/VAN-DAO-THE-GIOI.md#TG-04
phan_chung:
- GR01 tự ghi luồng phản biện đọc cùng dữ kiện thành 'thiếu nội dung và khóa sai chỗ'.
- Chẩn đoán GR01 dựa trên một người chơi; phép thử quyết định chưa làm.
pham_vi: Cây cầu đời thực → game trên main và mọi nội dung truyện mới. Không áp cho tu vi chiến đấu (có câu hỏi riêng ở TT-TT-118).
do_tin_cay:
  muc: cao
  ly_do: Luật trong mã và các đánh giá trái chiều đều có nguồn; tầm nhìn tự để 'Đang phát triển' nên đây là mã đi trước tầm nhìn.
  chua_biet: Tách truyện khỏi ngày có đèn có tăng quay lại sau ngày 20 không.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Hồ sơ do Thiên Tàng lập từ các tệp khảo sát; chưa có quyết định nào của chủ dự án về mâu thuẫn này.
lich_su:
- ngay: '2026-12-30'
  su_kien: 'Tạo trong Thiên Tàng 01 (Việc: hồ sơ mâu thuẫn liên cụm)'
  boi: Claude (Thiên Tàng 01, hồ sơ mâu thuẫn liên cụm)
lien_he:
- id: TT-TG-004
  quan_he: mau-thuan
- id: TT-TG-001
  quan_he: mau-thuan
- id: TT-TG-006
  quan_he: lam-ro
- id: TT-VD-005
  quan_he: mau-thuan
gia_tri: Quyết định này định hình mọi nội dung kể chuyện về sau và bài kiểm tra 1 (đáng chơi khi không ghi gì).
han_ra_soat: '2027-01-31'
nhan:
- tiền tệ
- chất liệu
- ngọn đèn
- truyện
- pr 45
---
**Các bên.** Mã main (PR #45, merge 10/12): luật mở chương theo ngày có đèn, 20 chương. GAME_VISION §3 hiện hành: "Mục tiêu, nỗ lực… là thứ nuôi nhân vật" đồng thời cảnh báo mẫu "Đạt đủ điểm để mở khóa" (TT-TG-001). GR01 (TT-TG-004): quầy đổi tiền. Hội Thẩm 01 (27/12): "việc ngoài đời đổi thành ánh sáng" là phần có linh hồn nhất. Văn Đạo (TT-VD-005): tương tác không gắn thưởng. `main:AGENTS.md`: "Giữ vòng lặp mục tiêu thực tế dẫn tới sức mạnh nhân vật".

**Điểm lệch.** Ba nguồn đánh giá ngược nhau về cùng một cơ chế; bản chạy thật nghiêng về "tiền tệ". TT-TG-006 (bài kiểm tra 1 trượt vì chiến đấu bị khóa sau mục tiêu đầu) là cùng gốc.

**Hệ quả nếu không giải.** Truyện cạn ngày 20; hai người chơi cùng cảnh giới gần như giống nhau; nội dung mới mặc định gắn vào đèn.

**Quyền quyết.** Chủ dự án (đổi luật trên main).

**Câu hỏi.** (1) Cây cầu là "tiền tệ" (đổi đơn vị mở nội dung) hay "chất liệu"? (2) Có làm đề xuất GR01 "nên làm dù chọn hướng nào": tách chương truyện khỏi điều kiện ngày có đèn? Chứng thực: so tỷ lệ quay lại ngày 21–40 giữa hai bản, với người thật.
