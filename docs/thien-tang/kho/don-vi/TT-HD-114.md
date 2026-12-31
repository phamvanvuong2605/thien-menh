---
id: TT-HD-114
ten: Nghịch lý Tự động hóa & Giữ Sàn Năng lực Con người
loai: khoa-hoc
ma_goc:
- KU-14
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Phó thác toàn bộ khâu thực thi cho công cụ/AI có nguy cơ làm suy giảm kỹ năng chẩn đoán và kiểm lỗi của
  con người đúng vào lúc công cụ gặp ngoại lệ.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-14
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Budzyń et al. (2025), Lancet Gastroenterology (PR #80 E33 — nghiên cứu quan sát đa trung tâm không ngẫu
    nhiên, 1.443 ca, tỷ lệ phát hiện u tuyến ADR giảm 28.4% → 22.4%; không khẳng định nhân quả tuyệt đối). Trích
    dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-14 sources
- mo_ta: Bainbridge (1983), Ironies of Automation, Automatica (bổ sung thứ cấp). Trích dẫn thứ cấp theo Hóa Đạo;
    Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-14 sources
- mo_ta: 'Khảo sát Thiên Tàng 01 kiểm Budzyń et al. (2025): bài có thật; ADR 28,4% (226/795) → 22,4% (145/648),
    4 trung tâm ở Ba Lan, thiết kế quan sát, khớp lời KU; khoảng tin cậy chưa kiểm.'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#4 (TD-K-03)
- mo_ta: 'Lát cắt A (Người Thầy Tạ Vân): phân hóa 1,00; điểm ''mù'' X/Y −10,1 / 167,0; chuyển giao 16 → 100; giàn
    giáo 2,5 → 0. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-14''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
- mo_ta: 'Lát cắt B (thợ rèn Đào): phân hóa 0,81; điểm ''mù'' X/Y −28,6 / 94,0; chất lượng nửa sau 19,4 → 90,0;
    nứt 12 → 4. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-14''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Nghiên cứu thực địa AI mới ở dạng quan sát/ngắn hạn nên chưa kết luận nhân quả tuyệt
  đối; cấm dùng công cụ cực đoan lại làm mất năng suất thực tế.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Với công cụ tất định ổn định gần như tuyệt đối (như máy tính số học cơ
  bản), giữ kỹ năng thủ công không mang lại giá trị tương xứng.'
- 'Thiên Tàng: Hóa Đạo dẫn Budzyń là ''PR #80 E33''; trong I của #80 Budzyń là E21, còn E33 là về xu nịnh LLM (khảo
  sát TRUYEN-HOA §5, TT-TT-112).'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): dùng AI và công cụ: có. Cách dùng (applicationMethod): Duy trì định
  kỳ lượt thực hành rút công cụ / đổi vỏ tình huống 3 phút / kiểm định thủ công các điểm trọng yếu.'
do_tin_cay:
  muc: vua
  ly_do: Thiên Tàng 01 kiểm được Budzyń 2025 có thật, đúng số và đúng thiết kế quan sát, nhưng đó là nghiên cứu
    quan sát không ngẫu nhiên, không chứng minh nhân quả; Bainbridge (1983) là lập luận kinh điển. Mã chéo 'E33'
    sai.
  chua_biet: Khoảng tin cậy của Budzyń chưa kiểm; hiệu ứng có xảy ra ở học tập cá nhân với công cụ AI không.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-14
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-14 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-TD-003
  quan_he: trung-lap
- id: TT-LT-001
  quan_he: ho-tro
- id: TT-TT-112
  quan_he: lam-ro
- id: TT-HD-005
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: PR #80 H3 & LT-27: Keep-Human Verification Floor + Tự vấn 3 phút không AI.'
  - 'B: Lát cắt A (VARIANT_NO_AI_DEFENSE) & Lát cắt B (cổng kiểm phôi thủ công trước cấp chứng nhận học việc).'
chung_thuc: 'Biến thể rút AI: sau 14 ngày dùng AI có rào chắn, cho làm bài đổi vỏ không AI, so với nhóm không dùng
  AI (TT-LT-001 cửa 4).'
han_ra_soat: '2027-06-27'
nhan:
- hóa đạo
- ku
- kiến tạo
- tự động hóa
- AI
- sàn năng lực
- rút công cụ
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-14` @`9b80c43`. Nhóm Kiến tạo (`kien-tao`). Hóa Đạo tự đánh giá: "Có bằng chứng tương đối vững (kèm cảnh báo thiết kế quan sát)" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Kế thừa PR #80 (E33 Budzyń et al. 2025 — nghiên cứu quan sát không ngẫu nhiên) + bổ sung thứ cấp Bainbridge (1983).

**Ví dụ thực (realExample).** Khi học viên nộp lời giải mượt nhưng thiếu lập luận bước nối, Tạ Vân đổi vỏ bài rút mẫu; Đào vẫn tự gõ kiểm phôi thủ công trước xuất lò.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"aiAndToolUse": true}` · Cấp hấp thụ 4 · TTL rà soát 180 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k10.audited-ai-leverage` — trùng chủ đề. Cùng luận điểm giữ năng lực gốc khi dùng AI. Nút TD-12 dẫn Dell'Acqua et al. (2023) và Bastani et al. (2024/2025, RCT); KU-14 dẫn Budzyń (2025, quan sát) và Bainbridge (1983). Hai bên chưa trỏ sang nhau.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
