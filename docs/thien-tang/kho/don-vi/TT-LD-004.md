---
id: TT-LD-004
ten: "Thiên Đạo — Thiên Luật — Thiên Cơ: phân tầng đề xuất, chưa có định nghĩa thống nhất"
loai: quyet-dinh-thiet-ke
ma_goc: ["LD-04"]
luan_diem: >-
  LAP_DAO §3 đề xuất ba tầng: Thiên Đạo "vận hành thế giới độc lập"; Thiên Luật "quy định điều kiện, hậu quả và quyền hạn" và
  "không được tự ý thay đổi những tư tưởng cốt lõi"; Thiên Cơ "quan sát, luận giải, đề xuất, chất vấn và hành động trong quyền đã trao".
  Các thuật ngữ này chưa có trong văn bản đã duyệt và đang mang nhiều nghĩa khác nhau trên các nhánh.
nguon:
  - ref: "docs/lap-dao-so-phat-trien-2026-12-28:docs/LAP_DAO.md#3"
    commit: "ac00e40"
    ngay: "2026-12-28"
  - ref: "docs/lap-dao-so-phat-trien-2026-12-28:docs/LAP_DAO.md#3"
    commit: "a1ba004"
    ngay: "2026-12-28"
  - ref: "issue #60"
    ngay: "2026-12-28"
  - ref: "PR #66"
    pr: 66
  - ref: "project:thien-tang/khao-sat/LAP-DAO.md#LD-04"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "main không có một lần xuất hiện nào của “Thiên Đạo”, “Thiên Luật” hay “Quan Mệnh” trong mọi tệp .md."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/LAP-DAO.md#LD-04"
  - mo_ta: >-
      Hai câu then chốt ("Thiên Luật không được tự ý thay đổi…", "Thiên Mệnh có toàn quyền tự chủ…") không có trong body issue #60;
      chúng được thêm ở commit a1ba004 ("Xác lập giới hạn Thiên Luật và quyền tự chủ", 15:15 28/12), sau khi issue được đăng.
      Không tìm thấy lời Vương duyệt riêng hai câu này.
    kieu: kiem-lai
  - mo_ta: >-
      Grep trên 100 nhánh: "Thiên Luật" có ít nhất bốn nghĩa: (a) tầng điều luật dưới Thiên Đạo (LAP_DAO); (b) cơ chế cam kết người chơi tự ký,
      opt-in, Khoảng Lắng 6h, "Thiên Luật 3 Tầng", chính sách mô phỏng C_ThienLuat (Luyện Tâm); (c) vùng dữ liệu cấm ghi thien_luat (Hóa Đạo SP-06);
      (d) văn bản ban hành ("không ban hành Thiên Luật từ Tầng 1", Vương 29/12).
    kieu: kiem-lai
  - mo_ta: >-
      "Thiên Đạo" mang hai nghĩa ngay trong §3: luật vận hành thế giới, và chuẩn mà Thiên Mệnh phải tuân theo cùng "tư tưởng cốt lõi".
      Khung khảo sát Thiên Tàng lại dùng "Thiên Đạo" = tư tưởng cốt lõi.
    kieu: kiem-lai
phan_chung:
  - >-
    "Thiên Mệnh được quyền bất đồng với chính người sáng tạo" chạm vào TT-LD-001. Hai điều hòa được nếu hiểu là bất đồng trong sản phẩm;
    AGENTS.md trên nhánh Lập Đạo tự nói: "Quyền tự chủ của Thiên Mệnh trong sản phẩm không mở rộng quyền truy cập hay phát hành của AI phát triển."
  - >-
    Câu Văn Đạo được Vương khen "Ngươi có quyền viết lại thiên luật" ngụ ý người chơi là tác giả Thiên Luật, gần nghĩa (b) hơn nghĩa (a).
pham_vi: "Thuật ngữ nền cho mọi cụm. Chưa dùng làm căn cứ mã hóa hay đặc tả."
do_tin_cay:
  muc: vua
  ly_do: "Vừa với ý đồ tổng thể; thấp với tính nhất quán thuật ngữ (đánh giá của khảo sát)."
  chua_biet: "Vương chọn nghĩa nào cho Thiên Luật; việc “Claude đặc tả Thiên Luật” chưa kích hoạt."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >-
    PR #66 mở, nháp, 0 review. Bình luận #60 ghi việc kế tiếp "Claude đặc tả Thiên Luật, ranh giới can thiệp và sửa sai" chưa kích hoạt.
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LAP-DAO (LD-04)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-LT-002
    quan_he: cung-ten-khac-nghia
gia_tri: "Nếu không chốt, Thiên Luật sẽ bị định nghĩa ngược từ mã Luyện Tâm (khảo sát LAP-DAO §5(6))."
chuyen_hoa:
  kha_nang: chua-nen
  huong: ["Giữ một mục “Thuật ngữ đang tranh chấp: Thiên Luật” liệt kê bốn nghĩa kèm nguồn để Vương chọn"]
chung_thuc: "Một AI mới hỏi kho “Thiên Luật nghĩa là gì?” và nhận đủ bốn nghĩa kèm nguồn thay vì một nghĩa."
nhan: ["thiên đạo", "thiên luật", "thiên cơ", "thuật ngữ tranh chấp", "lập đạo"]
---
TT-LT-002 (Thiên Luật nhẹ của Luyện Tâm) dùng cùng tên theo nghĩa (b), cơ chế cam kết; quan hệ ghi `cung-ten-khac-nghia`.
Nghĩa (c) nằm ở Hóa Đạo SP-06 và hàng rào `enforceGovernanceGuards` chặn từ khóa `thien_luat`.
Khảo sát còn liệt kê liên hệ tới Truyền Đạo TD-01 mục 13 và Thiên Uy (Kiếp Thú tuân "luật riêng"), chưa nối id vì không chắc đơn vị tương ứng.
Nên mở hồ sơ mâu thuẫn liên cụm (TT-TT-1xx) cho thuật ngữ này.
