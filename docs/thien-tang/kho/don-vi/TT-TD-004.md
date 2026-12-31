---
id: TT-TD-004
ten: Tách trạng thái kết quả và hợp đồng T0 bất biến có phiên bản
loai: bai-hoc
ma_goc: ["TD-K-04", "OUTCOME_STATES", "contractHistory", "TDD-15", "TDD-16", "TD-R02-01", "TD-R02-02", "TD-R02-03"]
luan_diem: >
  Hoàn tất luồng mô phỏng, tự khai thành quả, bằng chứng chờ thẩm và năng lực đã chứng thực là bốn trạng thái khác nhau
  (OUTCOME_STATES). Khi cam kết thay đổi, hệ thống phải tạo phiên bản mới (contractHistory[], parentContractId) và vô hiệu
  kết luận cũ, không được ghi đè.
nguon:
  - ref: "research/truyen-dao-02:docs/truyen-dao/EXPERIMENTS.md#1"
    commit: "c8c8279"
    pr: "#78"
    ngay: "2026-12-29"
  - ref: "research/truyen-dao-03:docs/truyen-dao/EXPERIMENTS.md#1"
    commit: "985cf9e"
    pr: "#80"
  - ref: "PR #78"
  - ref: "PR #77"
    commit: "71c22d0"
  - ref: "project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-04"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Ba lỗi TD-R02-01..03 được ChatGPT tái hiện độc lập ở cấp mã trên 71c22d0 (ví dụ “verified: true” khi con trỏ là “abcdef”), theo comment của Vương trên PR #77."
    kieu: tu-thuat
    nguon: "PR #77"
  - mo_ta: "Đợt 2 có test hồi quy. Thiên Tàng chạy test của lab/truyen-dao (Node 22, bản trích ra /tmp): 13/13 pass; chưa đọc từng test hồi quy."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#1"
phan_chung:
  - "Codex chưa kiểm dù Vương mời; 13/13 pass chưa được đối chiếu với từng lỗi TD-R02."
  - "Lần tái hiện độc lập chỉ biết qua lời Vương thuật lại trong comment, không có hiện vật riêng."
  - "Bài học chưa được áp vào chính các kho tri thức: KU của Hóa Đạo không có trường lịch sử."
pham_vi: >
  Mọi chỗ lưu cam kết, kết quả và tri thức có thể bị sửa — gồm hợp đồng T0 của người chơi và chính kho Thiên Tàng.
do_tin_cay:
  muc: cao
  ly_do: "Bài học kỹ thuật có tái hiện độc lập (hiếm trong cụm) và có test hồi quy chạy được."
  chua_biet: "Các test hồi quy có phủ đủ ba lỗi TD-R02 không (chưa đọc từng test)."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt. Vương yêu cầu sửa và mời Codex kiểm; Codex chưa kiểm. PR #78 Draft, không có câu duyệt nào."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (TD-K-04)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-HD-004
    quan_he: ho-tro
  - id: TT-TT-001
    quan_he: ho-tro
gia_tri: "Áp thẳng vào yêu cầu “tri thức mới không được ghi đè hoặc làm mất nguồn gốc của tri thức cũ” của Thiên Tàng."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "Cho Thiên Tàng: máy trạng thái phê duyệt và sổ phiên bản (hồ sơ 3 của khảo sát Truyền–Hóa); mọi chỉnh sửa tạo phiên bản mới với parent_id."
chung_thuc: "Bộ test tấn công theo mẫu TD-R02: nạp đơn vị mới trùng ID, thử nâng trạng thái không có phiếu duyệt, thử xóa nguồn cũ — tất cả phải bị chặn."
nhan: ["truyền đạo", "bất biến", "phiên bản", "không ghi đè", "bài học kỹ thuật"]
---
Luật 1 của kho (không ghi đè, thay đổi luận điểm thì tạo đơn vị mới với `thay_the_cho`) là cùng mẫu với `contractHistory`.
Khảo sát Truyền–Hóa ghi Kiến Mệnh có “cuốn sổ trung thực” tương ứng với hợp đồng T0/OUTCOME_STATES; chưa bên nào dẫn bên nào.
Đọc tiếp: `EXPERIMENTS.md §1` (Đợt 2) và comment của Vương trên PR #77.
