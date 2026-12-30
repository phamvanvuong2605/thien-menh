---
id: TT-LT-005
ten: Thước Đo Kép Đa Sóng và 4 chỉ báo nỗ lực chống Goodhart
loai: khoa-hoc
ma_goc: ["LT-K-05", "LT-27 §3–4", "SP-02", "E-31", "D-19", "E-18"]
luan_diem: >
  Tiến bộ phải đo trên bài kiểm neo cố định, ít nhất 3 mốc (T0 → T_mid → T1), đồng thời so với chuẩn tiêu chí của miền,
  để chặn việc chọn T0 thấp hoặc nhiệm vụ dễ. Nỗ lực đo bằng hành vi, không bằng giờ hay cảm giác khổ: khối thực hành
  nhắm lỗ hổng, tỷ suất sửa lỗi sau phản hồi ngoại sinh, độ dốc thử thách có pha củng cố, nhịp bền có sàn giấc ngủ.
  Mỗi chỉ báo có chốt chống “tick giả”.
nguon:
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/LT-27/he-so-no-luc-noi-luc-va-nang-luc.md#3-4"
    commit: "4c7f145"
    pr: "#79"
    ngay: "2026-12-29"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/dai-dien-tu-hanh/SP-02-khoang-cach-va-muc-no-luc.md"
    commit: "4c7f145"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/EVIDENCE.md#E-31"
    commit: "4c7f145"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#D-19"
    commit: "4c7f145"
  - ref: "project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-05"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Tâm trắc về đo thay đổi: Cronbach & Furby 1970; Rogosa, Brandt & Zimowski 1982; Glaser 1963 (chuẩn tiêu chí). Tài liệu ghi rõ cả ba chỉ đọc tóm tắt."
    kieu: tai-lieu-khoa-hoc
  - mo_ta: "Urbach 2014 (bảng kiểm hình thức) dùng làm cảnh báo. Theo tài liệu dẫn."
    kieu: tai-lieu-khoa-hoc
phan_chung:
  - "“Vùng lỗi 15–30%” không có nguồn; Wilson 2019 chỉ cho 15,87% trên bài phân loại nhị phân (E-18 tự cảnh báo)."
  - "Chưa có bài kiểm neo hay rubric T3 thật cho miền nào."
  - "Ba nguồn tâm trắc chính chỉ được đọc tóm tắt."
pham_vi: >
  Nguyên lý đo tiến bộ và nỗ lực cho cảnh giới đời thực và cho cách ghi bằng chứng trong Thiên Tàng.
  Chưa khả thi trong app cục bộ khi chưa có bài kiểm neo và rubric theo miền.
do_tin_cay:
  muc: vua
  ly_do: "Cao cho nguyên lý đo (tâm trắc kinh điển); thấp cho khả thi trong app cục bộ. Nguồn chỉ đọc tóm tắt."
  chua_biet: "Độ tin cậy liên người chấm của rubric; cách dựng bài kiểm neo không trần cho từng miền."
phe_duyet:
  trang_thai: dinh-huong
  bang_chung: "Khảo sát ghi được chấp nhận làm nền nghiên cứu (PR #79, comment 8187232404: “phê duyệt định hướng… không phải nghiệm thu Tầng 6”). Chưa có hiện vật."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LUYEN-TAM.md mục 4 (LT-K-05)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-LT-001
    quan_he: ho-tro
  - id: TT-LT-004
    quan_he: ho-tro
gia_tri: "Chặn Goodhart trong đo tiến bộ; cùng một mẫu có thể dùng để ghi bằng chứng trong Thiên Tàng."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Dòng A: bài kiểm neo 3 mốc và 4 chỉ báo nỗ lực hành vi, có chốt chống tick giả."
chung_thuc: "Tầng 5a: đo độ tin cậy liên người chấm của rubric — điều kiện bác bỏ do chính E-31 đặt ra."
nhan: ["luyện tâm", "đo lường", "Goodhart", "bài kiểm neo", "nỗ lực"]
---
Đơn vị này là phần “đo” của giả thuyết hệ số (TT-LT-004): không có bài kiểm neo thì ×2 nội cá thể không kiểm được.
Liên hệ ngoài kho: Truyền Đạo (rubric, nút tri thức).
Đọc tiếp: LT-27 §3–4 cho định nghĩa từng chỉ báo và chốt chống tick giả.
