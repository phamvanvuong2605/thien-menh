---
id: TT-TT-113
ten: 'Mọi tác nhân đăng qua cùng tài khoản chủ dự án: không tách được lời Vương khỏi lời thuật lại'
loai: mau-thuan
ma_goc:
- KHAO-SAT LAP-DAO LD-13
- KHAO-SAT LUYEN-TAM §3
- KHAO-SAT SINH-MENH §5.6
luan_diem: Mọi PR, issue và bình luận, kể cả lời các tác nhân AI, đều đăng từ tài khoản chủ dự án. Vì vậy nhiều
  câu 'Vương đã duyệt' chỉ là lời tác nhân thuật lại, không có lời gốc kèm, và không thể kiểm bằng siêu dữ liệu.
nguon:
- ref: 'issue #60'
- ref: 'PR #61'
- ref: 'PR #65'
- ref: 'issue #81'
- ref: review/cho-duyet-2026-12-26:review/2026-12-26/01-LUAN-DE-VA-CONG-BAO.md
- ref: docs/lap-dao-so-phat-trien-2026-12-28:docs/LAP_DAO.md#3
  commit: a1ba004
- ref: project:thien-tang/khao-sat/LAP-DAO.md#LD-13
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Khảo sát kiểm qua API: #60, #61–#65, #81 đều đăng bởi cùng một tài khoản (trừ một bình luận bot Codex
    ở #60).'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LAP-DAO.md#LD-13
- mo_ta: 'Hồ sơ 26/12 tự cảnh báo: ''Không đánh dấu người dùng đã duyệt dựa trên bình luận cùng tài khoản mà không
    xác định được nguồn phát biểu''.'
  kieu: tu-thuat
  nguon: project:thien-tang/khao-sat/LAP-DAO.md#LD-13
phan_chung:
- Các bình luận tự xưng 'Quyết định của Vương' có cấu trúc riêng và thường tự ghi phạm vi; khảo sát chấp nhận chúng
  ở mức 'tự nêu là quyết định'.
pham_vi: Mọi trường phe_duyet của kho; mọi câu 'đã duyệt', 'nghiệm thu' trong tài liệu.
do_tin_cay:
  muc: cao
  ly_do: Kiểm trực tiếp bằng API; ví dụ cụ thể ở nhiều cụm.
  chua_biet: Những quyết định nào trong số các lời thuật lại là thật.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Hồ sơ do Thiên Tàng lập từ các tệp khảo sát; chưa có quyết định nào của chủ dự án về mâu thuẫn này.
lich_su:
- ngay: '2026-12-30'
  su_kien: 'Tạo trong Thiên Tàng 01 (Việc: hồ sơ mâu thuẫn liên cụm)'
  boi: Claude (Thiên Tàng 01, hồ sơ mâu thuẫn liên cụm)
- ngay: '2026-12-30'
  su_kien: Vương xác nhận chuẩn nguồn gốc; khuôn v0.2 thêm phe_duyet.nguon_goc | thêm liên hệ giai-quyet → TT-TT-004
  boi: Claude (Thiên Tàng 02)
lien_he:
- id: TT-LD-013
  quan_he: lam-ro
- id: TT-LD-001
  quan_he: ho-tro
- id: TT-LD-004
  quan_he: lam-ro
- id: TT-TC-004
  quan_he: lam-ro
- id: TT-TT-001
  quan_he: lam-ro
- id: TT-TT-004
  quan_he: giai-quyet
gia_tri: Nếu kho nhận lời thuật lại như phê duyệt thì luật 3 của kho vô hiệu; đây là điểm yếu nền của mọi trạng
  thái phê duyệt.
han_ra_soat: '2027-01-31'
nhan:
- nguồn gốc phát ngôn
- phê duyệt
- tài khoản
- quản trị
---
**Các trường hợp đã thấy.** Quyết định chuyển bản lưu sang IndexedDB chỉ thấy Claude thuật lại (#61, #65). Hai câu then chốt LAP_DAO §3 thêm ở `a1ba004` sau khi issue #60 đăng, không có lời duyệt (TT-LD-004). §7 GAME_VISION mở rộng "chủ dự án duyệt" chỉ trên nhánh TN (TT-TC-004). LAP_DAO §6 "Vương đã duyệt hướng Văn Đạo". Bình luận "Bảo lưu" trên các PR GR do Claude sinh. Bình luận "Bổ sung chỉ đạo" ở #80 viết ngôi thứ ba. `the-co/06` "chủ dự án đã duyệt bảng ngưỡng" chỉ có trong tài liệu. "Vương nghiệm thu… tạm đạt" của Thiên Uy chỉ có trong tài liệu nhóm làm. TT-TT-001 cũng mang lưu ý này.

**Quyền quyết.** Quy ước đăng: chủ dự án. Nhãn "lời thuật lại" trong kho: tác nhân (đang áp dụng).

**Đề xuất (theo LD-13).** Mỗi quyết định có dòng đầu "Quyết định của Vương · ngày · phạm vi" và liên kết; lời thuật lại phải dẫn tới lời gốc.

**Câu hỏi.** (1) Chủ dự án có thể xác nhận hoặc bác một danh sách ngắn: IndexedDB (29/12), hai câu LAP_DAO §3, GAME_VISION §7 mở rộng (17/12), "duyệt hướng Văn Đạo"? (2) Có muốn mọi tác nhân bắt buộc ghi tiền tố tên mình ở dòng đầu bình luận không?
