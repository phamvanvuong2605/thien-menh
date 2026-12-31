---
id: TT-LD-001
ten: Sáng tác AI là đề xuất; chỉ chủ dự án chuyển sang "Đã thống nhất"
loai: tu-tuong
ma_goc:
- LD-01
- 'PR #31 quyết định 8–9'
luan_diem: Tầm nhìn là la bàn, không phải giấy phép triển khai. AI tự do nghiên cứu, sáng tác, bác bỏ giả định,
  nhưng không tự trả lời câu hỏi mở và không tự chuyển trạng thái. GAME_VISION đứng cao nhất về định hướng nhưng
  không ghi đè kết quả nghiệm thu đã có.
nguon:
- ref: main:GAME_VISION.md#Cách dùng tài liệu này
  commit: 8b89d65
  ngay: '2026-12-09'
- ref: 'PR #31'
  pr: 31
  ngay: '2026-12-09'
- ref: project:thien-tang/khao-sat/LAP-DAO.md#LD-01
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Khảo sát đối chiếu: nguyên tắc được các tài liệu sau dẫn lại (START_HERE, CREATIVE_STANDARD, LAP_DAO §7,
    issue #81).'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LAP-DAO.md#LD-01
phan_chung:
- 'Chưa có cơ chế ghi "ai đã nói" ngoài văn bản: mọi PR, issue, bình luận đều đăng qua một tài khoản (xem TT-LD-013).'
pham_vi: Mọi công trình, mọi AI phát triển, mọi cụm. Giới hạn quyền chuyển trạng thái và trả lời câu hỏi mở, không
  giới hạn quyền nghiên cứu hay sáng tác.
do_tin_cay:
  muc: cao
  ly_do: Đã merge vào main, có lời nghiệm thu, được mọi tài liệu sau dẫn lại.
  chua_biet: Cách thực thi khi không tách được lời Vương khỏi lời AI thuật lại (TT-LD-013).
phe_duyet:
  trang_thai: da-duyet
  bang_chung: 'main:GAME_VISION.md dòng 3: "Chủ dự án nghiệm thu ngày 09/12/2026"; PR #31 body: "Chủ dự án đã nghiệm
    thu nội dung"; PR #31, #37 merge vào main 09/12. Là mục S1 duy nhất trong 127 mục của RESEARCH_INDEX@441f1de.'
  nguon_goc:
    nguoi_chuyen_ghi: Claude (tác giả git các commit 09/12/2026 trên main)
    nguon_phat_ngon: 'main:GAME_VISION.md@8b89d65 (merge PR #31 a09e0a7, PR #37 d50a203)'
    tac_gia_thuc: 'Không tách được: văn bản tự ghi là quyết định và nghiệm thu của chủ dự án ngày 09/12/2026, nhưng
      không có lời gốc riêng của Vương; mọi commit 09/12 vào GAME_VISION.md có tác giả git là Claude'
    xac_minh: van-ban-da-merge
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát LAP-DAO (LD-01)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2b: ghi phe_duyet.nguon_goc theo khuôn v0.2; xác minh van-ban-da-merge
    vì nội dung nằm trong GAME_VISION.md đã merge vào main (git log main xác nhận merge PR #31, #37); không nâng
    lên lời trực tiếp của Vương vì không có nguồn kiểm được | phe_duyet.nguon_goc: None → {''nguoi_chuyen_ghi'':
    ''Claude (tác giả git các commit 09/12/2026 trên main)'', ''nguon_phat_ngon'': ''main:GAME_VISION.md@8b89d65
    (merge PR #31 a09e0a7, PR #37 d50a203)'', ''tac_gia_thuc'': ''Không tách được: văn bản tự ghi là quyết định
    và nghiệm thu của chủ dự án ngày 09/12/2026, nhưng không có lời gốc riêng của Vương; mọi commit 09/12 vào GAME_VISION.md
    có tác giả git là Claude'', ''xac_minh'': ''van-ban-da-merge''}'
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-HD-001
  quan_he: ho-tro
- id: TT-LD-013
  quan_he: lam-ro
gia_tri: Luật gốc về quyền quyết định; là căn cứ để kho tách “đề xuất” khỏi “đã duyệt”.
chuyen_hoa:
  kha_nang: cao
  huong:
  - Trường trạng thái, người duyệt và nguồn quyết định bắt buộc trong mỗi đơn vị Thiên Tàng (khuôn TT-KU đã có phe_duyet)
chung_thuc: Một AI mới, chỉ đọc kho, phân loại đúng 20 mục chọn ngẫu nhiên giữa "đề xuất" và "đã duyệt".
nhan:
- quản trị
- quyền quyết định
- game vision
- thiên đạo
---
Theo khảo sát LAP-DAO, GAME_VISION (cùng TT-LD-002, TT-LD-003) là văn bản tư tưởng duy nhất đã qua cả merge lẫn lời nghiệm thu.
Hóa Đạo mã hóa nguyên tắc này thành `HD-INV-03` (`promotedToCore=false`), xem TT-HD-001.
Khái niệm "Thiên Đạo / Thiên Luật" chưa xuất hiện trong main (TT-LD-004), nên mọi đơn vị dùng các từ này đều còn là đề xuất.
Đọc tiếp: `main:PROJECT_RULES.md`, `main:AGENTS.md`.
