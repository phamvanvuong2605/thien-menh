---
id: TT-LT-013
ten: Mô phỏng “hồ sơ đối kháng” là kiểm thử quy tắc; kết quả do tham số tự đặt
loai: phat-hien
ma_goc: ["LT-K-13", "EXPERIMENTS §1–2", "sim-lt05-luyen-khi", "sim-lt03-thien-luat", "M-01", "M-05", "M-07", "M-09"]
luan_diem: >
  Hai mô phỏng Node (sim-lt05, sim-lt03) chỉ cho thấy một bộ quy tắc phản ứng thế nào với những hồ sơ giả định.
  Kết quả gần như hoàn toàn do xác suất mà tác giả tự gán cho mỗi hồ sơ, nên không được dùng làm bằng chứng hay căn cứ chọn thiết kế.
nguon:
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/EXPERIMENTS.md#1-2"
    commit: "4c7f145"
    pr: "#79"
    ngay: "2026-12-29"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/experiments/sim-lt05-luyen-khi.mjs"
    commit: "4c7f145"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/experiments/sim-lt03-thien-luat.mjs"
    commit: "4c7f145"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#M-01, M-05, M-07, M-09"
    commit: "4c7f145"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/DOI-CHUNG-G07-V1-VS-V2.md"
    commit: "4c7f145"
  - ref: "project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-13"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Thiên Tàng chạy lại hai mô phỏng trên bản sao ở /tmp: tái lập đúng từng byte (seed 20261228)."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/LUYEN-TAM.md#1"
  - mo_ta: >
      Đọc mã: G-07 v1 loại mọi hồ sơ có weeklyReportingMinutesTolerated < 22; hồ sơ P2, P3 được đặt mức chịu đựng 8 và 6 phút,
      nên “G-07 loại oan 100% người chăm gia đình” là hệ quả của cách đặt tham số. P9 có nhánh mã riêng
      (p.id === 'P9_SlowGestationDomain' && horizonDays === 90 ? 1.42). P6 (phụ thuộc AI) bị lọc vì tác giả gán
      reproduceWithoutAIProb thấp, đúng cái quy tắc v2 kiểm.
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-13"
  - mo_ta: "Các con số 96,8%, 79,2%, 100%, 60,2%, 84,7% là đầu ra mô phỏng với tham số tự đặt, không phải người thật."
    kieu: mo-phong
phan_chung:
  - "Tài liệu có cảnh báo “không phải bằng chứng người thật”, và Vòng 2 tự thừa nhận mô phỏng đã đánh giá v1 không công bằng (M-09)."
  - "Tuy vậy DECISIONS Phần A (M-01) vẫn để các tỷ lệ 96,8%, 79,2%, 100% ở cột “Bằng chứng bác bỏ”, và LT-03 vẫn dẫn bảng 60,2% và 84,7%: lời đính chính và lời khẳng định cũ cùng tồn tại vì các vòng chỉ cộng thêm."
pham_vi: >
  Áp dụng cho mọi con số từ thư mục experiments/ của Luyện Tâm và mọi mô phỏng “hồ sơ” có tham số tự đặt.
  Mô phỏng vẫn dùng được làm bộ test hồi quy cho quy tắc (Tầng 3).
do_tin_cay:
  muc: cao
  ly_do: "Đọc mã trực tiếp và chạy lại tái lập từng byte."
  chua_biet: "Nếu tham số hồ sơ được ước lượng từ người thật thì kết quả khác bao nhiêu (chưa ai làm)."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Không ai phê duyệt các con số mô phỏng. Đơn vị này là phát hiện của chính Thiên Tàng."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LUYEN-TAM.md mục 4 (LT-K-13)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-LT-002
    quan_he: lam-ro
  - id: TT-LD-005
    quan_he: lam-ro
gia_tri: "Chặn con số mô phỏng trôi sang cụm khác như một bằng chứng; đúng luật 4 của kho."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Giữ hai mô phỏng làm bộ test hồi quy cho quy tắc (Tầng 3). Cấm dùng làm căn cứ chọn thiết kế."
chung_thuc: "Bộ kiểm của kho: mọi bằng chứng từ experiments/ phải có kieu mo-phong; không đơn vị nào được độ tin cậy cao chỉ dựa trên chúng."
nhan: ["luyện tâm", "mô phỏng", "tham số tự đặt", "bằng chứng", "phương pháp"]
---
Khảo sát Lập Đạo (LD-05) ghi “Luyện Tâm báo mô phỏng chính sách cam kết” mà chưa kiểm; đơn vị này làm rõ các con số đó đến từ đâu.
Mọi đơn vị kho dẫn 60,2%, 84,7%, 96,8%, 79,2% hay 100% từ Luyện Tâm phải trỏ về đây.
Đọc tiếp: `DECISIONS.md` M-09 (Vòng 2 tự thừa nhận), `DOI-CHUNG-G07-V1-VS-V2.md`.
