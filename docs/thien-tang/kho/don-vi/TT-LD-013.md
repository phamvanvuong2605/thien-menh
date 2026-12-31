---
id: TT-LD-013
ten: Lỗ hổng nguồn gốc phát ngôn
loai: phat-hien
ma_goc: ["LD-13"]
luan_diem: >-
  Mọi phiếu, PR, bình luận đều đăng qua một tài khoản chủ dự án. Lời Vương, lời AI thuật lại lời Vương, và báo cáo của AI không tách được
  qua siêu dữ liệu.
nguon:
  - ref: "issue #60"
  - ref: "issue #61"
  - ref: "issue #65"
  - ref: "issue #81"
  - ref: "review/cho-duyet-2026-12-26:review/2026-12-26/01-LUAN-DE-VA-CONG-BAO.md"
    commit: "03a14b2"
    ngay: "2026-12-26"
  - ref: "project:thien-tang/khao-sat/LAP-DAO.md#LD-13"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      Khảo sát kiểm qua GitHub API: #60, #61–#65, #81 đều đăng bởi tài khoản phamvanvuong2605, trừ một bình luận bot Codex ở #60,
      kể cả báo cáo của Gemini, Max, Codex, Claude.
    kieu: kiem-lai
  - mo_ta: >-
      Quyết định chuyển bản lưu sang IndexedDB chỉ thấy Claude thuật lại ("Vương đã duyệt…", #61, #65, KHAI-NGUYEN-01.md dòng 62);
      không tìm thấy lời gốc. Hai câu mới ở LAP_DAO §3 được thêm sau issue #60 mà không có lời duyệt kèm (TT-LD-004).
    kieu: kiem-lai
  - mo_ta: >-
      Hồ sơ 26/12 tự cảnh báo: "Không đánh dấu người dùng đã duyệt dựa trên bình luận cùng tài khoản mà không xác định được nguồn phát biểu".
    kieu: tu-thuat
    nguon: "review/cho-duyet-2026-12-26:review/2026-12-26/01-LUAN-DE-VA-CONG-BAO.md"
phan_chung:
  - "Lời Vương vẫn nhận ra được qua tiêu đề như “Quyết định của Vương”, không qua tác giả."
pham_vi: "Mọi phê duyệt ghi trong kho; mọi cụm."
do_tin_cay:
  muc: cao
  ly_do: "Khảo sát kiểm trực tiếp qua API."
  chua_biet: "Những lời duyệt nào trong các cụm thực chất chỉ là lời thuật lại."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa giải quyết; chưa có quy ước nào được duyệt."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LAP-DAO (LD-13)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TT-001
    quan_he: lam-ro
  - id: TT-LD-001
    quan_he: lam-ro
gia_tri: "Quyết định mọi trường phe_duyet của kho có đáng tin hay không."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "Quy ước tối thiểu: mỗi quyết định có dòng đầu “Quyết định của Vương · ngày · phạm vi” và liên kết; lời thuật lại phải dẫn tới lời gốc"
chung_thuc: "Đếm tỷ lệ quyết định trong Thiên Tàng có liên kết tới lời gốc."
nhan: ["nguồn gốc", "phê duyệt", "tài khoản chung", "quản trị"]
---
TT-TT-001 dẫn lưu ý này dưới id "TT-LD-008"; theo quy tắc đặt id, đơn vị đúng là TT-LD-013 (TT-LD-008 là danh mục HS). Người giữ TT-TT-001 nên thêm mục lich_su để sửa.
Khảo sát không suy ra phê duyệt từ việc tài khoản chủ dự án đăng bài; mọi đơn vị kho nên làm như vậy.
Ví dụ cùng loại ở cụm Kiến Mệnh: câu "chủ dự án duyệt" ở GAME_VISION §7 trên nhánh TN chỉ là lời tác nhân ghi lại (xem TT-TC-004).
