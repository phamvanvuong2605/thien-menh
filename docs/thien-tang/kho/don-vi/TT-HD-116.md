---
id: TT-HD-116
ten: Thẩm mỹ Văn Đạo & Biên giới của Im lặng Sư phạm
loai: quyet-dinh-thiet-ke
ma_goc:
- KU-16
- v1.1.0
- KB_VERSION 1.1.0
- CONFLICT-01
luan_diem: '"Dẫn mà không ép, dạy mà không giảng, gợi mà không nói hộ" chỉ phát huy sức mạnh khi người học đã có
  đủ nền tảng (P1+); với người mới trắng nền (P0), im lặng gợi mở gây quá tải và phải nhường chỗ cho hướng dẫn sáng
  rõ.'
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-16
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
- mo_ta: 'Kirschner, Sweller & Clark (2006) qua PR #80 H:14 (hiệu chuẩn khoa học biên giới P0). Trích dẫn thứ cấp
    theo Hóa Đạo; Thiên Tàng chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-16 sources
- mo_ta: 'Lát cắt A (Người Thầy Tạ Vân): phân hóa 1,00; điểm ''mù'' X/Y −10,1 / 167,0; chuyển giao 16 → 100; giàn
    giáo 2,5 → 0. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-16''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Áp dụng cứng nhắc "không nói rõ" ở Ngày 1 (P0) sẽ khiến người mới bỏ cuộc vì quá
  tải nhận thức.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Người học P1 đang lo âu cao có thể hiểu nhầm im lặng là lạnh nhạt nếu
  thiếu dấu hiệu trực quan chỉ đúng vị trí lỗi.'
- 'Nguồn Hóa Đạo ghi: ''docs/LAP_DAO.md §6 (Tư tưởng Văn Đạo — cảm hứng/bản sắc)'' — không phải bằng chứng thực
  nghiệm.'
- 'Thiên Tàng: tệp docs/LAP_DAO.md không có trên nhánh research/hoa-dao-01 hay main; Thiên Tàng tìm thấy ở nhánh
  docs/lap-dao-so-phat-trien-2026-12-28 (TT-LD-014).'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): im lặng chỉ từ pha: P1; bắt buộc tường minh ở: P0. Cách dùng (applicationMethod):
  Khóa cứng chế độ Im lặng sư phạm ở P0 (luôn bày mẫu tường minh trước); chỉ kích hoạt im lặng từ P1+ khi gặp sơ
  suất thao tác.'
do_tin_cay:
  muc: vua
  ly_do: 'Với quyết định thiết kế, mức này nói về độ rõ của văn bản: luật khóa im lặng ở P0 và mở từ P1 viết rõ,
    có điều kiện kích hoạt. Vế khoa học (Kirschner, Sweller & Clark 2006) là trích dẫn thứ cấp qua PR #80; vế Văn
    Đạo là cảm hứng.'
  chua_biet: Người chơi P1 có hiểu im lặng là tôn trọng hay lạnh nhạt; tín hiệu trực quan nào đủ chỉ đúng chỗ lỗi.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-16
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-16 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-HD-103
  quan_he: mau-thuan
- id: TT-LD-014
  quan_he: ke-thua
- id: TT-TD-001
  quan_he: trung-lap
- id: TT-TT-108
  quan_he: lam-ro
- id: TT-TT-107
  quan_he: lam-ro
- id: TT-TCO-006
  quan_he: cung-ten-khac-nghia
- id: TT-HD-005
  quan_he: ho-tro
- id: TT-HD-002
  quan_he: lam-ro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Hòa giải hoàn toàn mâu thuẫn giữa Văn Đạo (LAP_DAO) và Hướng dẫn tường minh (PR #80).'
  - 'B: Lát cắt A (Người Thầy): Cổng điều kiện cứng chặn im lặng ở P0 và chứng minh vượt trội so với nhánh đối chứng
    baseline_socratic.'
chung_thuc: Trên người thật ở P1, so im lặng 2 nhịp kèm dấu đỏ với nói thẳng chỗ lỗi; đo tỷ lệ tự sửa đúng và cảm
  nhận bị bỏ rơi, tiêu chí khóa trước.
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- văn hóa
- im lặng sư phạm
- văn đạo
- P0
- P1
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-16` @`9b80c43`. Nhóm Văn hóa (`van-hoa`). Hóa Đạo tự đánh giá: "Phân tầng: [Cảm hứng văn hóa LAP_DAO] hiệu chuẩn bằng [Bằng chứng tải nhận thức PR #80]" (không chép vào do_tin_cay). Độ sâu đọc: `[Cảm hứng văn hóa — không phải bằng chứng thực nghiệm]` — Tư tưởng cốt lõi tại docs/LAP_DAO.md §6, hiệu chuẩn biên giới khoa học P0/P1+ bằng Kirschner, Sweller & Clark (2006) trong PR #80 H:14.

**Ví dụ thực (realExample).** Ở Lát cắt A, Tạ Vân chỉ im lặng 2 nhịp kèm dấu đỏ sau khi học viên đã qua P0 và từng làm đúng dạng đó.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"silenceOnlyFromPhase": "P1", "explicitRequiredAt": "P0"}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Mâu thuẫn CONFLICT-01 với KU-03 (TT-HD-103).** Điều kiện: Người học ở pha P0 (trắng nền). Căng thẳng: KU-03 yêu cầu hướng dẫn tường minh + ví dụ mẫu ở P0, trong khi cách hiểu thô của KU-16 (Văn Đạo im lặng gợi mở) có thể che đáp án quá sớm. Luật phân xử Hóa Đạo: Ưu tiên KU-03 ở P0; chỉ mở khóa im lặng sư phạm của KU-16 từ P1+ khi gặp lỗi sơ suất hoặc đối chiếu. Trạng thái `resolved_by_phase_gate`. Luật do chính tác giả KU viết, chưa ai duyệt; hồ sơ phân xử chung ở TT-HD-002.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
Không có nút TD-12 tương ứng; luật pha của Truyền Đạo nằm ở TT-TD-001.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
