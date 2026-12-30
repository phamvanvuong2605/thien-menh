---
id: TT-HD-003
ten: Phép thử Câm (Silence Test) — tri thức đã hấp thụ phải hiện trong hành vi khi tắt lời
loai: phat-hien
ma_goc: ["HD-K-03", "HD-01 §2 (Cấp 4)", "HD-07 §1", "silence-benchmark.js", "observableDivergenceRate"]
luan_diem: >
  Muốn nói NPC hay thế giới “đã hấp thụ” một tri thức thì phải tắt hết lời thoại, mã hành động và nhãn KU mà vẫn quan sát được
  khác biệt hành vi, và khác biệt đó phải theo hướng tốt hơn. Ý tưởng là tiêu chuẩn đáng giữ; phần hiện thực hiện có chưa chứng minh được.
nguon:
  - ref: "research/hoa-dao-01:docs/hoa-dao/HD-01-tu-hap-thu-tri-thuc.md#2"
    commit: "9b80c43"
    pr: "#82"
    ngay: "2026-12-29"
  - ref: "research/hoa-dao-01:docs/hoa-dao/HD-07-thuc-chung-ba-lat-cat.md#1"
    commit: "9b80c43"
  - ref: "research/hoa-dao-01:lab/hoa-dao/engine/silence-benchmark.js"
    commit: "9b80c43"
  - ref: "project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >
      Định nghĩa trong mã: mỗi lát cắt chạy baseline, absorbed và đối chứng phụ, chung “hàm vật lý” và chuỗi biến cố; bộ đánh giá
      lấy muteTrace (chỉ trạng thái quan sát được) và tính observableDivergenceRate (ngưỡng ≥ 0,6), bộ phân loại mù
      blindDiscriminateSliceA/B/C, và một điều kiện chất lượng theo hướng (ví dụ nửa sau hấp thụ hơn baseline > 15).
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4"
  - mo_ta: "Benchmark chạy lại ra đúng số công bố (lát cắt A phân hóa 1,00; B 0,81; C 1,00) — nhưng là mô phỏng tất định, bộ chấm do cùng tác giả viết."
    kieu: mo-phong
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#7.5"
phan_chung:
  - "Vòng tròn giữa người viết chính sách và người viết bộ chấm: evaluatePedagogicalFit() ở lát cắt A, được giới thiệu là “hàm thẩm định độc lập”, là bảng tra lỗi → hành động đúng trùng với chính hành động nhánh absorbed được lập trình để chọn; các hàm “mù” cộng điểm cho đúng đặc điểm nhánh hấp thụ được viết ra để có (fadedBonus, distinctSlots*6, processChanged ? 15, restCount > 0 ? 5, distinctLabor*4). Kết quả “chọn Y” chắc chắn theo cấu tạo."
  - "KU là cờ tính năng: hasKnowledge() chỉ kiểm ID có trong danh sách; hành vi “hấp thụ” là nhánh if viết tay. Test Ablation chỉ chứng minh tắt cờ thì tắt nhánh."
  - "Ngưỡng phân hóa quá dễ: hai chính sách bất kỳ khác nhau ở 60% số bước đều đạt."
  - "Ngưỡng không nhất quán: HD-01 §2 ghi “≥50% hành động & ≥60% tham số”, mã chỉ có observableDivergenceRate ≥ 0.6 tính theo bước."
  - "Tuyên bố Tầng 2–3 “vượt Phép thử Câm” chỉ có nghĩa là mã chạy đúng kịch bản, chưa phải tri thức được hấp thụ."
pham_vi: >
  Chuẩn nghiệm thu cấp “Hóa tri” cho mọi đề xuất tri thức thành NPC/thế giới. Kết quả “đạt” hiện có không được dùng làm bằng chứng.
do_tin_cay:
  muc: thap
  ly_do: "Ý tưởng: cao. Kết quả “đạt” hiện có: thấp, vì bộ chấm vòng tròn. Ghi mức thấp để không ai dẫn kết quả hiện có như bằng chứng."
  chua_biet: "Phép thử có phân biệt được hấp thụ thật khi bộ chấm do agent khác viết trước không."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt. PR #82 Draft, 0 review. Hóa Đạo tự ghi đây là Tầng 2–3 “cơ chế phần mềm”, không phải hiệu quả trên người."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (HD-K-03) và §7.4"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-HD-005
    quan_he: ho-tro
  - id: TT-HD-001
    quan_he: ho-tro
gia_tri: "Chặn kiểu “dán câu thoại triết lý rồi gọi là đã hấp thụ”; chuẩn này giữ giá trị khi không còn tín dụng Duet."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "Cho Thiên Tàng: mỗi đề xuất “tri thức thành NPC/thế giới” phải kèm bộ chấm câm do agent khác viết trước khi có hành vi, chỉ số khóa trước, và nhánh đối chứng “biết luật vật lý ẩn nhưng không có KU” (hồ sơ 1)."
chung_thuc: >
  (a) Codex hoặc agent độc lập viết bộ chấm. (b) Cold-reader test trên người thật: xem dấu vết câm, đoán NPC áp dụng nguyên lý nào.
  Dùng ngay làm chuẩn kiểm; chưa thực thi lát cắt vào game khi chưa có (a), (b) và rào chắn chống trốn việc.
nhan: ["hóa đạo", "phép thử câm", "nghiệm thu", "NPC", "hóa tri", "vòng tròn đánh giá"]
---
Khảo sát Truyền–Hóa đánh giá đây là điểm độc đáo nhất của cụm: chưa cụm nào khác có tiêu chuẩn “tri thức phải sống trong hành vi khi tắt lời”.
Hồ sơ chuyển hóa 1 của khảo sát đề nghị dùng Phép thử Câm làm chuẩn kiểm của Thiên Tàng thay vì đưa lát cắt vào game.
Liên hệ ngoài kho: chỉ đạo #79 (“không biến NPC thành… loa đọc sách”), Max/Astra.
Đọc tiếp: khảo sát Truyền–Hóa §7.4 (bốn lỗ hổng) và §7.5 (bảng số chạy lại).
