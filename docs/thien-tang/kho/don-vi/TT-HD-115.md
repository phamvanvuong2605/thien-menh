---
id: TT-HD-115
ten: Tiết độ & Nhịp Bền (Dục tốc bất đạt ↔ Quy luật Sinh học)
loai: gia-thuyet
ma_goc:
- KU-15
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Tư tưởng cổ điển "Dục tốc bất đạt" và "Trương thỉ hữu độ" cung cấp ngôn ngữ văn hóa tự nhiên tương hợp
  với bằng chứng hiện đại về đường cong quá tải và hồi phục sinh học.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-15
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Đối chiếu thực nghiệm tại KU-02 (Lim & Dinges 2010). Không phải nguồn riêng: trỏ sang KU-02 (TT-HD-102),
    trích dẫn thứ cấp theo Hóa Đạo.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-15 sources
- mo_ta: 'Lát cắt A (Người Thầy Tạ Vân): phân hóa 1,00; điểm ''mù'' X/Y −10,1 / 167,0; chuyển giao 16 → 100; giàn
    giáo 2,5 → 0. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-15''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
- mo_ta: 'Lát cắt B (thợ rèn Đào): phân hóa 0,81; điểm ''mù'' X/Y −28,6 / 94,0; chất lượng nửa sau 19,4 → 90,0;
    nứt 12 → 4. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-15''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Triết lý cổ điển dễ bị hiểu sai thành thụ động/ngại khó nếu tách rời khỏi kỷ luật
  luyện tập có chủ đích.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Các giai đoạn nước rút ngắn có hồi phục chủ động sau đó vẫn hợp lý trong
  thực tế, miễn không kéo dài thành thiếu ngủ mạn tính.'
- 'Nguồn Hóa Đạo ghi: ''Di sản tư tưởng Á Đông (cảm hứng văn hóa — KHÔNG dùng làm bằng chứng nhân quả khoa học)''
  — không phải bằng chứng thực nghiệm.'
- 'Thiên Tàng: nhãn sandbox_verified gắn cả cho KU văn hóa (khảo sát TRUYEN-HOA §7.7).'
- 'Thiên Tàng: cấp hấp thụ 3 (Dụng tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): diễn đạt và văn hóa: có; không phải bằng chứng khoa học duy nhất: có.
  Cách dùng (applicationMethod): Dùng ngôn ngữ tiết độ của Văn Đạo để diễn đạt giới hạn sinh học và nhịp nghỉ mà
  không lên lớp giảng đạo.'
do_tin_cay:
  muc: thap
  ly_do: Vế văn hóa tự nhận là cảm hứng, không phải bằng chứng; vế khoa học chỉ là trỏ sang KU-02. Giả thuyết rằng
    ngôn ngữ tiết độ làm lời nghỉ dễ nghe hơn lời y tế chưa được ai thử.
  chua_biet: Người chơi Việt đọc lời tiết độ là ân cần hay là lên lớp; có làm họ nghỉ thật không.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời. Issue #81: ''chỉ đạo đã được Vương duyệt'' cho đúng
    3 hạng mục; gói KU-01/02/15 chưa được duyệt dùng.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-15
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-15 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-HD-102
  quan_he: ke-thua
- id: TT-LD-014
  quan_he: ho-tro
- id: TT-TT-107
  quan_he: lam-ro
- id: TT-LT-005
  quan_he: ho-tro
- id: TT-HD-006
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 3 (Dụng tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Bảo vệ bản sắc Văn Đạo khi triển khai Ấn Dưỡng Thương và Đèn Tĩnh Thất (#81).'
  - 'B: Lát cắt A & B: Giữ chất Văn Đạo cho trạng thái nghỉ hồi phục thay vì thông báo y tế khô cứng.'
chung_thuc: 'Đọc lạnh tiếng Việt: so lời nghỉ theo Văn Đạo với lời nghỉ trung tính, hỏi người đọc lời nào họ làm
  theo và lời nào thấy bị dạy; khóa tiêu chí trước.'
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- văn hóa
- tiết độ
- văn hóa
- văn đạo
- 'issue #81'
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-15` @`9b80c43`. Nhóm Văn hóa (`van-hoa`). Hóa Đạo tự đánh giá: "Phân tầng: [Cảm hứng văn hóa] đối chiếu [Bằng chứng hỗ trợ về hồi phục]" (không chép vào do_tin_cay). Độ sâu đọc: `[Cảm hứng văn hóa — không phải bằng chứng thực nghiệm]` — Tư tưởng cổ điển Á Đông là cảm hứng văn hóa, đối chiếu khoa học hồi phục tại KU-02.

**Ví dụ thực (realExample).** Người giữ đèn nhắc "Đêm nay cất bút trước. Khi dầu cạn, ép lửa chỉ làm cháy tim đèn" khi kích hoạt Ấn Dưỡng Thương 0A.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"framingAndCulture": true, "notSoleScientificProof": true}` · Cấp hấp thụ 3 · TTL rà soát 730 ngày · Dùng cho #81: có. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k01.recovery-floor` — trùng một phần. Qua KU-02: cùng nền hồi phục sinh học. Nút TD-12 có giọng Cổ thư (co_thu) làm việc tương tự là diễn đạt bằng ngôn ngữ cổ.
- `tkc.k03.compassionate-release` — trùng một phần. Cắt tải có nguyên tắc sau vỡ nhịp; KU-15 diễn đạt cùng tinh thần bằng 'dục tốc bất đạt'.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
