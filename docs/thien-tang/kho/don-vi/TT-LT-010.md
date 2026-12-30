---
id: TT-LT-010
ten: Thế và Cơ — Thành · Chuẩn · Dụng, điều kiện của trực giác, chống “resulting”
loai: khoa-hoc
ma_goc: ["LT-K-10", "LT-09 §1–3", "E-20", "D-03"]
luan_diem: >
  Giá trị của phán đoán không nằm ở dự đoán đúng (Chuẩn) mà ở quyết định cải thiện kết quả (Dụng); thưởng cho độ chính xác
  khiến người chơi chọn dự đoán an toàn vô dụng. Trực giác chỉ đáng tin trong môi trường có quy luật và phản hồi nhanh.
  Phải tách chất lượng quyết định khỏi kết quả (ma trận 4 ô). Hệ thống chỉ đặt hai sự kiện cạnh nhau (“Đối Trinh”), không
  tự suy nhân quả. “Cơ” là điểm can thiệp nhỏ nhất, sớm nhất trước khi Thế đổi chiều, kèm mốc “Last Responsible Moment”.
nguon:
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/LT-09/the-va-co.md#1-3"
    commit: "4c7f145"
    pr: "#79"
    ngay: "2026-12-29"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/EVIDENCE.md#E-20"
    commit: "4c7f145"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#D-03"
    commit: "4c7f145"
  - ref: "project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-10"
    ngay: "2026-12-30"
  - ref: "project:thien-tang/khao-sat/THE-CO.md#5 (6)"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Kahneman & Klein 2009 (điều kiện của trực giác); Mellers et al. 2015 (Good Judgment Project); Denrell 2003 (thiên lệch sống sót). Theo tài liệu dẫn."
    kieu: tai-lieu-khoa-hoc
  - mo_ta: "Khung Murphy 1993 về ba loại “goodness” của dự báo (consistency/quality/value ↔ Thành/Chuẩn/Dụng). Khảo sát Luyện Tâm nhận định ánh xạ đúng theo hiểu biết của người khảo sát, không kiểm lại bằng web."
    kieu: tai-lieu-khoa-hoc
  - mo_ta: "LT-09 giống hệt qua vòng 2, 3, 4 (cùng md5) — khảo sát Thế–Cơ đối chiếu; nghĩa là chưa được phản biện qua các vòng."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/THE-CO.md#5 (6)"
phan_chung:
  - "V3 tự rút Brier score khỏi vòng lặp tuần vì gây gánh nặng (khảo sát Luyện Tâm)."
  - "Khảo sát Thế–Cơ: LT-09 khuyên “chấm điểm Brier trung thực”, tức chấm Chuẩn, trái với chính luận điểm Thành–Chuẩn–Dụng (TT-TCO-002)."
  - "Khảo sát Thế–Cơ: LT-09 gọi Đối Trinh là “đặt hai sự kiện cạnh nhau”; trong Chiêm Cốt, Đối Trinh là cặp lời khẳng/phủ, tức mặt Mệnh và mặt Thế của cùng một mảnh."
  - "Khảo sát Thế–Cơ: mốc “nếu đến ngày X…” do người chơi tự đặt có tác dụng yếu theo Boulding và cộng sự 1997 (dẫn ở vòng I Thế–Cơ)."
  - "Khảo sát Thế–Cơ: LT-09 xếp “nhịp sinh học cá nhân” vào môi trường quy luật cao mà không có nguồn; các lời khuyên “skill stacking”, “asymmetric downside” không có nguồn."
  - "Khảo sát Thế–Cơ: LT-09 viết “Thiên Mệnh đã chốt một quy luật cực sắc” về Thành–Chuẩn–Dụng, trong khi đó là đề xuất ở PR #28, chưa được duyệt."
pham_vi: >
  Năng lực hỗ trợ quyết định của Thiên Cơ và lời Quy Lão (“Từng / Đang / Nếu”, D-03). Không áp dụng để chấm điểm độ khớp
  dự đoán của người chơi; không dùng để hệ thống suy nhân quả từ nhật ký.
do_tin_cay:
  muc: vua
  ly_do: >
    Khảo sát Luyện Tâm đánh giá cao cho nguyên lý (nhiều nguồn kinh điển). Người nhập kho hạ xuống vừa cho đơn vị như LT-09
    viết, vì khảo sát Thế–Cơ chỉ ra LT-09 diễn giải lệch Đối Trinh, tự mâu thuẫn ở Brier và có lời khuyên không nguồn.
  chua_biet: "Đối Trinh và mốc đổi hướng có giúp người chơi xoay hướng sớm không, hay chỉ tăng gánh nặng."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa merge. Không thấy lời duyệt riêng."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LUYEN-TAM.md mục 4 (LT-K-10); thêm phản chứng từ khảo sát THE-CO.md §5(6)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TCO-002
    quan_he: trung-lap
  - id: TT-TCO-001
    quan_he: lam-ro
  - id: TT-TCO-004
    quan_he: ho-tro
  - id: TT-TD-002
    quan_he: ho-tro
gia_tri: "Là nền cho Thiên Cơ trong dòng B; cùng TT-LT-009 là phần giá trị nhất của Luyện Tâm cho “thế giới tự hấp thụ tri thức” nhưng chưa được khai thác."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Thiên Cơ hỏi 1 câu khi lập việc lớn: “Nếu đến [ngày] mà [điều kiện] chưa xảy ra, ta sẽ đổi hướng thế nào?”; đến ngày đó chỉ đưa lại đúng câu ấy. Không chấm Brier, không suy đoán (hồ sơ 6.2)."
chung_thuc: >
  E-20 điều kiện 9: nếu tăng gánh nặng mà không cải thiện quyết định sau hơn 10 lần đối chiếu thì bác. Tầng 4 đo tỷ lệ
  người tự đặt mốc và tỷ lệ thật sự xoay hướng hoặc dừng đúng mốc; hiệu quả thật cần đối chứng, ít nhất Tầng 5a.
nhan: ["luyện tâm", "thế và cơ", "thiên cơ", "phán đoán", "resulting", "đối trinh"]
---
Hồ sơ chuyển hóa ứng viên 6.2 của khảo sát Luyện Tâm: nên nghiên cứu nguyên mẫu nhỏ, chưa đưa vào GĐ 0a.
Khảo sát Thế–Cơ cho rằng phần Thế–Cơ ở LT-09 kế thừa `md3-chiem-cot` và `nc2-thien-co` nhưng diễn giải lệch; đọc TT-TCO-001, TT-TCO-002 trước khi dùng đơn vị này.
Mâu thuẫn mở: mốc tự đặt ở hồ sơ 6.2 và phát hiện Boulding 1997 rằng mốc tự đặt có tác dụng yếu.
