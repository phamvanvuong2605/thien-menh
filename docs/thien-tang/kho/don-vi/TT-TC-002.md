---
id: TT-TC-002
ten: "Tri Nhân Lục: mỗi nhận định là một giả thuyết có thể bác, có tự tri về độ đúng"
loai: quyet-dinh-thiet-ke
ma_goc: ["TC-02", "M7", "M8", "M10", "M12", "M13", "P11"]
luan_diem: >-
  Mọi hiểu biết về người chơi được lưu kèm căn cứ trỏ tới dữ liệu, độ tin, dự đoán kiểm được và trạng thái do người chơi kiểm soát: xác nhận, "Sai",
  "tôi đã thay đổi", "đừng đề xuất" (tránh 14 ngày), rút nguồn. Thiên Cơ còn tự chấm độ đúng của các dự đoán đã đưa ra.
nguon:
  - ref: "claude/project-thread-x0ya3g:design/research/tn1/00_KET_LUAN.md#3"
    commit: "dc42391"
    ngay: "2026-12-17"
  - ref: "claude/project-thread-x0ya3g:design/research/tn2/00_KET_LUAN.md#2"
    commit: "7a14d18"
  - ref: "claude/project-thread-x0ya3g:design/research/tn2/02_KET_QUA_KIEM_DINH.md#K4, 3.1"
    commit: "7a14d18"
  - ref: "claude/project-thread-x0ya3g:design/research/tn2/03_RFC_HOP_DONG_DU_LIEU.md#6"
    commit: "7a14d18"
  - ref: "project:thien-tang/khao-sat/KIEN-MENH.md#TC-02"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "M7, M8, M10, M12, M13 có kiểm thử (tài liệu tự nói)."
    kieu: tu-thuat
  - mo_ta: >-
      Trên holdout mô phỏng: Brier 0,14 nhưng ECE 0,18, quá tự tin, nên đề xuất hiện xác suất theo dải chữ thay vì phần trăm.
    kieu: mo-phong
  - mo_ta: "Dietvorst 2018 (người ta chấp nhận thuật toán hơn khi được sửa nó) đã được kiểm trong phiên."
    kieu: tai-lieu-khoa-hoc
phan_chung:
  - >-
    Lỗi P11: chốt cách chữa khi độ tin hậu nghiệm chỉ 0,34 khiến mục tiêu bị gác oan. Cách sửa (không chốt khi độ tin < 0,6, thay bằng thử nghiệm
    phân biệt) chưa làm.
  - "Độ hiệu chỉnh chưa đạt (ECE 0,18)."
pham_vi: "Khuôn dữ liệu cho mọi nhận định của Thiên Cơ về người chơi."
do_tin_cay:
  muc: vua
  ly_do: "Cơ chế quyền đã có kiểm thử; độ hiệu chỉnh chưa đạt."
  chua_biet: "Tỷ lệ nhận định bị người thật bấm “Sai”; độ hiệu chỉnh trên dữ liệu thật."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "PR #48 mở, nháp; RESEARCH_INDEX@441f1de xếp S3 (“hoàn thành kỹ thuật nhưng chưa nghiệm thu”)."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát KIEN-MENH (TC-02)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-KM-001
    quan_he: ho-tro
  - id: TT-KM-003
    quan_he: ho-tro
  - id: TT-LD-005
    quan_he: ho-tro
gia_tri: "Cho người chơi quyền bác bỏ mọi điều Thiên Cơ “biết” về họ."
chuyen_hoa:
  kha_nang: vua
  huong: ["Khuôn dữ liệu cho mọi nhận định của Thiên Cơ"]
chung_thuc: "Tỷ lệ nhận định bị người thật bấm “Sai” và độ hiệu chỉnh trên dữ liệu thật của chủ dự án."
nhan: ["tri nhân", "thiên cơ", "giả thuyết bác được", "hiệu chỉnh", "quyền người chơi"]
---
Tên "TN1" trùng với "TN1 Tự biết sức" của Max/Astra; RESEARCH_INDEX ghi "Không gộp". "Kiến Mệnh" ở TN1/TN2 nghĩa là đổi một quyết định trong ngày, khác nghĩa ở nhánh peaceful-cannon (khảo sát KIEN-MENH §5(6)).
TN2 giữ lối chẩn đoán phân biệt (4 nguyên nhân cạnh tranh), chính lối này gây lỗi P11; Kiến Mệnh II đã bỏ lối tương tự.
Liên hệ: TT-LD-005 ("Khi Thiên Cơ sai… hủy kết luận sai"), TT-KM-001 (cùng là sổ).
