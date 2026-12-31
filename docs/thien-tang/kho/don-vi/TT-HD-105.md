---
id: TT-HD-105
ten: Luyện tập Có chủ đích Cấp Tiểu kỹ năng
loai: khoa-hoc
ma_goc:
- KU-05
- v1.1.0
- KB_VERSION 1.1.0
- CONFLICT-03
luan_diem: Luyện tập nhắm đúng một tiểu kỹ năng yếu ngay rìa năng lực với tiêu chí rõ và vòng phản hồi nhanh tạo
  tiến bộ cao hơn lặp lại toàn bộ tác vụ tự động.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-05
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#3
  commit: 9b80c43
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KNOWN_CONFLICT_RESOLUTIONS
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Macnamara & Maitra (2019), Royal Society Open Science (PMC6731745 — [Đã đọc toàn văn] tại E-29 PR #79).
    Hóa Đạo gắn [Đã đọc toàn văn], kế thừa lời đọc của E-29 (PR #79); Thiên Tàng chưa kiểm.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-05 sources
- mo_ta: Ericsson & Harwell (2019), Front. Psychol. (PMC6824411 — [Chỉ đọc tóm tắt]). [Chỉ đọc tóm tắt] theo Hóa
    Đạo — xếp cùng nhóm trích dẫn thứ cấp, Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-05 sources
- mo_ta: Ullén, Hambrick & Mosing (2016), Psychol. Bull. ([Chỉ đọc tóm tắt] — tương tác gen–môi trường rGE). [Chỉ
    đọc tóm tắt] theo Hóa Đạo — xếp cùng nhóm trích dẫn thứ cấp, Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-05 sources
- mo_ta: 'Lát cắt B (thợ rèn Đào): phân hóa 0,81; điểm ''mù'' X/Y −28,6 / 94,0; chất lượng nửa sau 19,4 → 90,0;
    nứt 12 → 4. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-05''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Giải thích tốt nhất ở tiểu kỹ năng môi trường thuận (Kind); phương sai giải thích
  giảm mạnh ở môi trường nghịch (Wicked) và chịu tác động gen–môi trường (Ullén 2016).'
- 'Phản chứng (Hóa Đạo, counterEvidence): Luyện lặp mù 10.000 giờ không đổi chiến lược dẫn tới đình trệ (arrested
  development) và kiệt sức.'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): môi trường: kind_subskill; cần vòng phản hồi: có. Cách dùng (applicationMethod):
  Tách 1 kỹ năng lớn thành 3–5 tiểu thao tác đo lỗi riêng; luyện tập trung đúng nút nghẽn yếu nhất.'
do_tin_cay:
  muc: vua
  ly_do: 'KU duy nhất Hóa Đạo gắn [Đã đọc toàn văn], nhưng lời đó kế thừa E-29 của Luyện Tâm (PR #79), không phải
    Hóa Đạo tự đọc; Thiên Tàng chưa kiểm. Hai nguồn còn lại chỉ đọc tóm tắt.'
  chua_biet: Cách tách tiểu kỹ năng cho nghề mở; trong cùng nhánh Truyền Đạo có hai bộ số Macnamara (trước và sau
    đính chính 2018) chưa được nối (TT-TD-002).
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-05
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-05 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-HD-109
  quan_he: mau-thuan
- id: TT-TD-002
  quan_he: trung-lap
- id: TT-LT-005
  quan_he: ho-tro
- id: TT-HD-005
  quan_he: ho-tro
- id: TT-HD-002
  quan_he: lam-ro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Luyện Khí / Trúc Cơ: giới hạn Chùy Luyện về tiểu kỹ năng Kind.'
  - 'B: Lát cắt B (Thợ rèn Đào): Cổng hasKnowledge("KU-05") tách đánh giá khuyết tật theo 4 tiểu khâu vật lý.'
chung_thuc: Trên một tiểu kỹ năng đo được, so luyện nhắm nút yếu nhất với lặp toàn bài cùng thời lượng; đo bằng
  bài neo cố định (TT-LT-005).
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- phát triển
- luyện có chủ đích
- tiểu kỹ năng
- kind
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-05` @`9b80c43`. Nhóm Phát triển (`phat-trien`). Hóa Đạo tự đánh giá: "Có bằng chứng tương đối vững (có điều kiện biên)" (không chép vào do_tin_cay). Độ sâu đọc: `[Đã đọc toàn văn]` — Đã đọc toàn văn Macnamara & Maitra (2019, PMC6731745); chỉ đọc tóm tắt Ericsson & Harwell (2019, PMC6824411) & Ullén et al. (2016) — kế thừa E-29 PR #79.

**Ví dụ thực (realExample).** Thợ rèn tách riêng tiểu khâu nung–gấp–tôi–ram để khoanh vùng nguyên nhân vết nứt thay vì đập thêm nhát búa.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"environment": "kind_subskill", "requiresFeedbackLoop": true}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Mâu thuẫn CONFLICT-03 với KU-09 (TT-HD-109).** Điều kiện: Áp dụng Luyện tập Có chủ đích (KU-05) vào bài toán môi trường nghịch (KU-09 Wicked). Căng thẳng: Lặp máy móc theo tiêu chuẩn cố định trong miền biến động/phản hồi trễ tạo ảo giác làm chủ. Luật phân xử Hóa Đạo: Chỉ dùng KU-05 cho tiểu kỹ năng Kind; tách khâu quyết định Wicked sang KU-08 (Pre-mortem) và KU-09 (Buffer / Decision Journal). Trạng thái `resolved_by_domain_split`. Luật do chính tác giả KU viết, chưa ai duyệt; hồ sơ phân xử chung ở TT-HD-002.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k02.deliberate-practice` — trùng chủ đề. Nút TD-12 dẫn Ericsson 1993/2008 và Macnamara, Hambrick & Oswald (2014); KU-05 dẫn Macnamara & Maitra (2019), Ericsson & Harwell (2019), Ullén (2016). Hai bên cùng giới hạn ở tiểu kỹ năng 'kind'.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
