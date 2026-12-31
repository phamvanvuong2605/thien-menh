---
id: TT-HD-102
ten: Ngưỡng Hồi phục Sinh học & Tự chủ Quan hệ
loai: khoa-hoc
ma_goc:
- KU-02
- v1.1.0
- KB_VERSION 1.1.0
- CONFLICT-02
luan_diem: Thiếu ngủ kéo dài và áp lực kiểm soát làm suy giảm mạnh chức năng điều hành và tự chủ dài hạn; bảo vệ
  sàn hồi phục là điều kiện tiên quyết của kỷ luật bền.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-02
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
- mo_ta: 'Ryan & Deci (2000), Self-Determination Theory (kế thừa E-01 PR #79). Trích dẫn thứ cấp theo Hóa Đạo; Thiên
    Tàng chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-02 sources
- mo_ta: Lim & Dinges (2010), Psychological Bulletin (meta-analysis suy giảm chú ý & chức năng điều hành khi thiếu
    ngủ). Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-02 sources
- mo_ta: 'Lát cắt A (Người Thầy Tạ Vân): phân hóa 1,00; điểm ''mù'' X/Y −10,1 / 167,0; chuyển giao 16 → 100; giàn
    giáo 2,5 → 0. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-02''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
- mo_ta: 'Lát cắt B (thợ rèn Đào): phân hóa 0,81; điểm ''mù'' X/Y −28,6 / 94,0; chất lượng nửa sau 19,4 → 90,0;
    nứt 12 → 4. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-02''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Ngưỡng nghỉ tuyệt đối thay đổi theo ca kíp xoay vòng và hoàn cảnh chăm sóc gia đình;
  không áp một khung giờ đêm cố định cho người làm ca 12h.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Tự do hoàn toàn không có cấu trúc hỗ trợ dễ gây lạc hướng ở người mới
  P0 hoặc người suy giảm điều hành (cần giữ Trục B cấu trúc tự chọn).'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): pha: 0A, P0, P1, P2, P3; hỗ trợ người làm ca: có. Cách dùng (applicationMethod):
  Phân tách 3 nhịp sống (hành chính / ca 12h có 2 lịch ngủ neo / vi mô 15–20p); khi bật 0A (Ấn Dưỡng Thương), tắt
  100% nhắc áp lực và đóng băng suy giảm chuỗi.'
do_tin_cay:
  muc: vua
  ly_do: Lim & Dinges (2010) và thuyết tự quyết là nguồn có tiếng, nhưng ở đây là trích dẫn thứ cấp qua E-01, LT-15;
    chưa ai trong kho đọc lại. Phần 'ba nhịp sống' và 'tắt 100% nhắc' là lựa chọn thiết kế, không phải kết quả nghiên
    cứu.
  chua_biet: Ngưỡng 0A nhận ra bằng tín hiệu gì mà không đọc nhật ký hay suy diễn cảm xúc (TT-TT-002); hiệu quả
    của Ấn Dưỡng Thương trên người thật.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời. Issue #81: ''chỉ đạo đã được Vương duyệt'' cho đúng
    3 hạng mục; gói KU-01/02/15 chưa được duyệt dùng.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-02
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-02 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-HD-101
  quan_he: mau-thuan
- id: TT-LT-005
  quan_he: ho-tro
- id: TT-LT-003
  quan_he: ho-tro
- id: TT-LT-002
  quan_he: ho-tro
- id: TT-TD-006
  quan_he: ho-tro
- id: TT-HD-006
  quan_he: ho-tro
- id: TT-HD-005
  quan_he: ho-tro
- id: TT-HD-002
  quan_he: lam-ro
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Issue #81 (GĐ 0a): Đèn Tĩnh Thất 3 chế độ tại shrine (ui/app.js:472–473) + Ấn Dưỡng Thương 0A.'
  - 'B: Lát cắt A (cất bài nghỉ 0A) & Lát cắt B (mệt mỏi thật trừ chất lượng búa trong hàm vật lý → Đào tự tắt bễ
    nghỉ).'
chung_thuc: Kiểm trên người thật rằng bật 0A không làm giảm tỷ lệ quay lại sau 14 ngày so với nhắc như thường; đếm
  số lời nhắc áp lực lọt qua khi 0A bật (phải bằng 0).
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- nhân học
- hồi phục
- giấc ngủ
- 0A
- tự chủ
- 'issue #81'
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-02` @`9b80c43`. Nhóm Nhân học (`nhan-hoc`). Hóa Đạo tự đánh giá: "Có bằng chứng vững" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Kế thừa E-01 (SDT — Howard 2021 / Deci 1999) và LT-15 (PR #79) + Lim & Dinges (2010).

**Ví dụ thực (realExample).** Kỹ thuật viên trực ca đêm dùng 2 khung ngủ neo theo ca ngày/ca đêm và tính đều theo chu kỳ tuần thay vì phạt đứt chuỗi ngày trực.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"phases": ["0A", "P0", "P1", "P2", "P3"], "supportsShiftWork": true}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: có. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Mâu thuẫn CONFLICT-02 với KU-01 (TT-HD-101).** Điều kiện: Người học rơi vào trạng thái 0A (kiệt sức / mất ngủ kéo dài). Căng thẳng: KU-01 kích hoạt Khế Ước Tuần tự động, nhưng nếu giữ nguyên khi kiệt sức sẽ vi phạm sàn hồi phục KU-02. Luật phân xử Hóa Đạo: KU-02 (Ấn Dưỡng Thương 0A) luôn có quyền ưu tiên tuyệt đối: tạm đóng băng nhắc Khế Ước của KU-01 mà không phạt. Trạng thái `resolved_by_safety_priority`. Luật do chính tác giả KU viết, chưa ai duyệt; hồ sơ phân xử chung ở TT-HD-002.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k01.recovery-floor` — trùng chủ đề. Cùng dẫn Lim & Dinges (2010); nút TD-12 ghi thêm số g ≈ −0.776 và khung khan hiếm (Mullainathan & Shafir 2013), có cờ safe_for_0a. KU-02 thêm vế tự chủ (SDT) và móc thế giới (thợ rèn mệt thì tự nghỉ).
- `tkc.k01.energy-rhythm` — trùng một phần. Phần ca kíp và lịch ngủ neo của KU-02 gần nút này (Pencavel 2015; May & Hasher 1998), nhưng nguồn khác nhau.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
