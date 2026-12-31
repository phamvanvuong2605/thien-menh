---
id: TT-TT-120
ten: Di sản nằm ngoài git hoặc trên commit treo, có nguy cơ mất hẳn
loai: mau-thuan
ma_goc:
- KHAO-SAT LAP-DAO §5.7
- KHAO-SAT VAN-DAO-THE-GIOI §5.7
- KHAO-SAT KIEN-MENH §2
- KHAO-SAT SINH-MENH §2
luan_diem: Tài sản gốc chỉ nằm trong ChatGPT Library mà chỉ một tác nhân truy cập được; nhiều gói mã, video và bằng chứng nằm ngoài git. Các bản bỏ của Văn Đạo được hứa là 'còn trong lịch sử git' nhưng commit ấy không nằm trên nhánh nào và chỉ truy được bằng SHA, có thể bị dọn.
nguon:
- ref: handover/thien-menh-2026-12-27:LESSONS_LEARNED.md
- ref: THU-TU-PHAT-TRIEN.md
- ref: handover/thien-menh-2026-12-27:START_HERE.md#3
- ref: handover/thien-menh-2026-12-27:RESEARCH_INDEX.md:108
  commit: 441f1de
- ref: claude/modest-cori-9m8j5s:docs/van-dao/TIEN-DO.md
  commit: fde5cfc
- ref: project:thien-tang/khao-sat/VAN-DAO-THE-GIOI.md#5
  ngay: '2026-12-30'
- ref: project:thien-tang/khao-sat/LAP-DAO.md#5
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Khảo sát Văn Đạo kiểm: nhánh modest-cori là một commit mồ côi không cha (fde5cfc); 789e1af chỉ truy được bằng SHA qua API GitHub (3 tệp: bản đầu Nhát kiếm, Tức Kinh, Độ), không nằm trên nhánh nào.'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/VAN-DAO-THE-GIOI.md#5
- mo_ta: Khảo sát Lập Đạo gọi việc tài sản gốc chỉ nằm trong ChatGPT Library, chưa có bản thứ hai, là rủi ro mất di sản lớn nhất ở cấp dự án.
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LAP-DAO.md#5
phan_chung:
- Khảo sát không biết GitHub dọn commit treo sau bao lâu; nguy cơ có thật nhưng thời hạn chưa rõ.
pham_vi: 'Mọi di sản ngoài git: gói Library (Ngã rẽ, PC Thiên Cơ 23–27/12 gồm ''TN1 Tự biết sức'', PLAY/FULL Thiên Uy), TL1 Phần A trên máy cá nhân, commit treo 789e1af. Thêm hồ sơ 14 của Kiến Mệnh được dẫn mà không tồn tại.'
do_tin_cay:
  muc: cao
  ly_do: Kiểm trực tiếp bằng git và API; danh sách ngoài git do các khảo sát ghi lại.
  chua_biet: Nội dung các gói Library — Thiên Tàng không đọc được.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Hồ sơ do Thiên Tàng lập từ các tệp khảo sát; chưa có quyết định nào của chủ dự án về mâu thuẫn này.
lich_su:
- ngay: '2026-12-30'
  su_kien: 'Tạo trong Thiên Tàng 01 (Việc: hồ sơ mâu thuẫn liên cụm)'
  boi: Claude (Thiên Tàng 01, hồ sơ mâu thuẫn liên cụm)
lien_he:
- id: TT-LD-011
  quan_he: lam-ro
- id: TT-LD-008
  quan_he: ho-tro
gia_tri: Thiên Tàng không thể kế thừa thứ đã mất; nguồn trỏ tới tệp ngoài git không truy được.
han_ra_soat: '2027-01-31'
nhan:
- di sản
- sao lưu
- library
- commit treo
- văn đạo
---
**Các mục ngoài git hoặc dễ mất.** Gói ZIP `Ngã rẽ` (Quan Mệnh, 11 narrow tests) và mã Quan Mệnh chỉ ở dạng dist (TT-LD-011); gói PC Thiên Cơ 23–27/12 (HS-069…078, gồm "TN1 Tự biết sức"); gói PLAY/FULL, video và phần lớn ảnh bằng chứng của Thiên Uy; TL1 Phần A trên máy cá nhân; commit `789e1af` của Văn Đạo; hồ sơ 14 và thư mục `shots/` của Kiến Mệnh được dẫn nhưng không có. Library chỉ Max truy cập; Claude, Gemini, Codex phải nhờ chủ dự án chuyển tệp (START_HERE §3).

**Hệ quả nếu không giải.** Mất vĩnh viễn; mọi nguồn trong kho trỏ tới các mục này không kiểm được.

**Quyền quyết.** Chủ dự án hoặc người được giao quyền ghi. Phiên Thiên Tàng này không ghi lên GitHub.

**Đề xuất / câu hỏi.** (1) Tạo một nhánh hoặc tag trỏ tới `789e1af` để commit không còn treo. (2) Ai được giao sao lưu Library vào nơi có kiểm soát phiên bản, và trong bao lâu? Thiên Tàng nối tiếp danh mục HS (TT-LD-008) có thể đánh dấu mục nào chỉ còn ngoài git.
