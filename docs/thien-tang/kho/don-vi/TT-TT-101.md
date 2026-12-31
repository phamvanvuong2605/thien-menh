---
id: TT-TT-101
ten: Ranh giới "không đọc nhật ký" đang được hiểu theo ba cách
loai: mau-thuan
ma_goc:
- KHAO-SAT KIEN-MENH §5.6
- TC-04
- GAME_VISION §7
luan_diem: Văn bản đã nghiệm thu cấm game đọc, đánh giá hoặc suy diễn nội dung nhật ký. Một bản §7 mới trên nhánh
  cho Thiên Cơ hình thành nhận định về khát vọng, còn Kiến Mệnh II quét mọi ô chữ và gửi lời kể cho AI. Không văn
  bản đã merge nào hòa giải ba cách hiểu này.
nguon:
- ref: main:GAME_VISION.md#7
  commit: 8b89d65
- ref: claude/project-thread-x0ya3g:GAME_VISION.md#7
  pr: 48
- ref: claude/peaceful-cannon-g3boju:lab/kien-menh-ii (rui-ro.js, app.js:314)
- ref: docs/lap-dao-so-phat-trien-2026-12-28:docs/LAP_DAO.md#1
  pr: 66
- ref: 'PR #79 issuecomment-8187232404'
  ngay: '2026-12-29'
- ref: project:thien-tang/khao-sat/KIEN-MENH.md#5
  ngay: '2026-12-30'
bang_chung:
- mo_ta: Khảo sát kiểm thấy TN1/TN2 giữ đúng chữ của main (adapter không chép diary, có kiểm thử); Kiến Mệnh II
    không đọc state.diary nhưng sổ của nó là nhật ký chức năng và lớp rủi ro đánh giá nội dung sổ.
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/KIEN-MENH.md#TC-04
- mo_ta: Câu "chủ dự án duyệt" của §7 mới chỉ nằm trên nhánh chưa merge, do tác nhân viết.
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/KIEN-MENH.md#3
phan_chung:
- Có thể hòa giải nếu tách bốn loại dữ liệu chữ (nhật ký trò chơi, chữ viết cho Thiên Cơ, quét an toàn trên máy,
  gửi AI ngoài); chưa ai đề xuất câu chữ thay §7 được duyệt.
pham_vi: Mọi tính năng Thiên Cơ, Kiến Mệnh, Hồi Âm, Văn Đạo có xử lý chữ người chơi viết. Không áp dụng cho dữ liệu
  cơ học (giờ, số việc) — phần đó có ranh giới riêng ở LAP_DAO §1.
do_tin_cay:
  muc: cao
  ly_do: Ba câu chữ mâu thuẫn đều có trong văn bản, khảo sát đã đọc trực tiếp.
  chua_biet: Chủ dự án có thật sự duyệt §7 mở rộng ngày 17/12 hay không.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Hồ sơ do Thiên Tàng lập từ các tệp khảo sát; chưa có quyết định nào của chủ dự án về mâu thuẫn này.
lich_su:
- ngay: '2026-12-30'
  su_kien: 'Tạo trong Thiên Tàng 01 (Việc: hồ sơ mâu thuẫn liên cụm)'
  boi: Claude (Thiên Tàng 01, hồ sơ mâu thuẫn liên cụm)
- ngay: '2026-12-30'
  su_kien: Vương xác nhận hướng giải; hồ sơ đã có hướng, chưa thực thi | thêm liên hệ giai-quyet → TT-TT-002
  boi: Claude (Thiên Tàng 02)
lien_he:
- id: TT-LD-003
  quan_he: mau-thuan
- id: TT-TG-002
  quan_he: mau-thuan
- id: TT-TC-004
  quan_he: lam-ro
- id: TT-KM-001
  quan_he: mau-thuan
- id: TT-KM-006
  quan_he: mau-thuan
- id: TT-TT-001
  quan_he: lam-ro
- id: TT-TT-002
  quan_he: giai-quyet
gia_tri: 'Kết quả dương duy nhất của cụm Thiên Cơ (KM-01: giá trị nằm ở cuốn sổ) phụ thuộc trực tiếp vào cách giải
  ranh giới này.'
han_ra_soat: '2027-01-31'
nhan:
- nhật ký
- quyền riêng tư
- thiên cơ
- kiến mệnh
- game vision
---
**Các bên.**
- `main:GAME_VISION.md` §7 (nghiệm thu 09/12): game "tuyệt đối không đọc, đánh giá hoặc suy diễn nội dung nhật ký", "không suy diễn cảm xúc, động cơ hay suy nghĩ" — TT-LD-003, TT-TG-002.
- §7 mới trên `claude/project-thread-x0ya3g` (PR #48 nháp): "Thiên Cơ được hình thành nhận định về con người, hoàn cảnh, thiên hướng, khát vọng…".
- Kiến Mệnh II (`claude/peaceful-cannon-g3boju`): `rui-ro.js` "Chạy TRƯỚC mọi lời gọi AI, trên mọi ô chữ"; `app.js:314` gọi `claude.use('sample')`; sổ có lớp "trong lòng và còn muốn không" — TT-KM-001, TT-KM-006.
- Chỉ đạo 29/12 (PR #79): "không dùng nhật ký riêng tư để học hay suy diễn" — TT-TT-001.

**Điểm lệch.** Main cấm theo *nội dung* (đánh giá chữ), Kiến Mệnh II tuân theo *tên trường* (không đọc `state.diary`) trong khi vẫn đánh giá một cuốn sổ có cảm xúc tự do. §7 mới cho phép suy ra "khát vọng", tức đúng loại suy diễn main cấm.

**Hệ quả nếu không giải.** Mỗi tác nhân mới chọn một cách hiểu; hoặc tính năng có giá trị nhất của Thiên Cơ được xây trên nền vi phạm văn bản đã nghiệm thu, hoặc nó bị chặn oan.

**Quyền quyết.** Chủ dự án (sửa một văn bản đã nghiệm thu). Tác nhân chỉ soạn phương án.

**Câu hỏi cần chủ dự án trả lời.** (1) Với từng loại: (a) nhật ký trò chơi, (b) chữ người chơi viết *cho* Thiên Cơ, (c) quét an toàn chạy trên máy, (d) gửi văn bản cho AI ngoài — được phép gì? (2) Câu "chủ dự án duyệt" ở §7 mở rộng ngày 17/12 có phải lời của Vương không? Chứng thực sau khi quyết: kiểm thử tĩnh từng đường dữ liệu, như TN1 đã làm.
