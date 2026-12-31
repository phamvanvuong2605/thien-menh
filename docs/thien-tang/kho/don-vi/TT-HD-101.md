---
id: TT-HD-101
ten: Ý định Thực thi Nếu–Thì (Implementation Intentions)
loai: khoa-hoc
ma_goc:
- KU-01
- v1.1.0
- KB_VERSION 1.1.0
- CONFLICT-02
luan_diem: Liên kết sẵn một tín hiệu bối cảnh cụ thể ("Nếu X xảy ra") với một hành động nhỏ định sẵn ("Thì ta làm
  Y ngay") làm giảm tải quyết định khi suy giảm động lực.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-01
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
- mo_ta: Gollwitzer & Sheeran (2006), Adv. Exp. Soc. Psychol. (94 nghiên cứu, d ≈ 0.65 trên mục tiêu đơn lẻ). Trích
    dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-01 sources
- mo_ta: 'Wang, Wang & Gai (2021), PMC8671722 (21 RCT, N=15.907, g = 0.336, có dấu hiệu sai lệch công bố — E-05
    PR #79). Trích dẫn thứ cấp theo Hóa Đạo. Thiên Tàng 01 đã kiểm và thấy mô tả này sai can thiệp, sai mã PMC,
    sai chữ RCT (TT-TT-111); giữ nguyên lời Hóa Đạo ở đây, không dùng làm căn cứ.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-01 sources
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Hiệu ứng thực tế khiêm tốn hơn ước lượng sớm (g ≈ 0.34, có dấu hiệu publication bias);
  giảm mạnh khi đặt > 2–3 kế hoạch cùng lúc, mục tiêu mâu thuẫn, hoặc đang kiệt sức sinh học (0A).'
- 'Phản chứng (Hóa Đạo, counterEvidence): Wang et al. (2021) cho thấy hiệu ứng giảm đáng kể trong RCT lớn; câu Nếu–Thì
  không sửa được mục tiêu sai hướng hay thiếu kỹ năng nền; ép quá nhiều luật dễ gây phản kháng tâm lý (Brehm 1966).'
- 'Thiên Tàng: nguồn Wang, Wang & Gai (2021) được Hóa Đạo ghi sai (bài thật về MCII, mã PMC khác, không phải toàn
  RCT); xem hồ sơ TT-TT-111. Đơn vị này chép nguồn đúng như Hóa Đạo ghi; việc đính chính khoa học thuộc tác nhân
  khác.'
- 'Thiên Tàng: gói GĐ 0a (#81) dựa trên KU-01; khảo sát ghi gói KU-01/02/15 chưa được duyệt dùng.'
pham_vi: 'Điều kiện áp dụng (applicability): pha: P0, P1, P2; cần sàn năng lượng: có; tối đa cùng lúc: 2. Cách dùng
  (applicationMethod): Chọn đúng 1–2 điểm gãy hay trì hoãn nhất trong tuần; viết 1 câu Nếu–Thì gắn dấu hiệu chắc
  chắn xảy ra + bước đầu <= 5 phút; gắn Khoảng Lắng 6h chỉ cho hành vi bỏ hẳn.'
do_tin_cay:
  muc: thap
  ly_do: Nguồn chính chỉ là trích dẫn thứ cấp, và một trong hai nguồn được ghi sai can thiệp, sai mã PMC và sai
    chữ 'RCT' (TT-TT-111); con số giới hạn g ≈ 0.34 dựa trên chính trích dẫn sai đó. Luận điểm cốt lõi có nền (Gollwitzer
    & Sheeran 2006) nhưng chưa ai trong kho đọc gốc.
  chua_biet: Hiệu ứng của Nếu–Thì đơn thuần (không MCII) trên người dùng Thiên Mệnh; mức d ≈ 0.65 có còn đứng sau
    các phân tích có hiệu chỉnh thiên lệch công bố không.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời. Issue #81: ''chỉ đạo đã được Vương duyệt'' cho đúng
    3 hạng mục; gói KU-01/02/15 chưa được duyệt dùng.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-01
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-01 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-HD-102
  quan_he: mau-thuan
- id: TT-LT-003
  quan_he: ke-thua
- id: TT-TT-111
  quan_he: mau-thuan
- id: TT-HD-006
  quan_he: ho-tro
- id: TT-TCO-005
  quan_he: ho-tro
- id: TT-HD-002
  quan_he: lam-ro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 2 (Minh tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Issue #81 (GĐ 0a): Công pháp Nhược Tức & Khế Ước Tuần dùng chung hàm kiểm 3 tiêu chí cấu trúc.'
  - 'B: Hướng mở rộng Nhịp 2: NPC giữ thói quen kích hoạt theo tín hiệu bối cảnh môi trường thay vì đồng hồ cứng.'
chung_thuc: 'Đối chứng trên người thật: nhóm viết 1 câu Nếu–Thì đạt 3 tiêu chí của checkIfThenCue so với nhóm chỉ
  ghi mục tiêu, đo tỷ lệ bắt đầu việc trong 7 ngày; khóa tiêu chí trước (TT-KM-008).'
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- nhân học
- nếu–thì
- ý định thực thi
- 'issue #81'
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-01` @`9b80c43`. Nhóm Nhân học (`nhan-hoc`). Hóa Đạo tự đánh giá: "Có bằng chứng tương đối vững" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Kế thừa đối chiếu E-05 (PR #79): Gollwitzer & Sheeran (2006) đối chứng Wang, Wang & Gai (2021, PMC8671722).

**Ví dụ thực (realExample).** Người làm hành chính đặt: "Nếu vừa đặt ly nước sáng xuống bàn, thì mở ngay 1 bài tập 5 phút trước khi cầm điện thoại."

**Điều kiện máy đọc (applicability, nguyên văn).** `{"phases": ["P0", "P1", "P2"], "requiresEnergyFloor": true, "maxConcurrent": 2}` · Cấp hấp thụ 2 · TTL rà soát 730 ngày · Dùng cho #81: có. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Mâu thuẫn CONFLICT-02 với KU-02 (TT-HD-102).** Điều kiện: Người học rơi vào trạng thái 0A (kiệt sức / mất ngủ kéo dài). Căng thẳng: KU-01 kích hoạt Khế Ước Tuần tự động, nhưng nếu giữ nguyên khi kiệt sức sẽ vi phạm sàn hồi phục KU-02. Luật phân xử Hóa Đạo: KU-02 (Ấn Dưỡng Thương 0A) luôn có quyền ưu tiên tuyệt đối: tạm đóng băng nhắc Khế Ước của KU-01 mà không phạt. Trạng thái `resolved_by_safety_priority`. Luật do chính tác giả KU viết, chưa ai duyệt; hồ sơ phân xử chung ở TT-HD-002.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k03.implementation-intentions` — trùng chủ đề. Nút TD-12 ghi Wang, Wang & Gai (2021) đúng là phân tích tổng hợp MCII trên Frontiers in Psychology 12:565202 và gộp WOOP; KU-01 ghi cùng bài là 'PMC8671722, 21 RCT' như hiệu ứng của Nếu–Thì. Nút TD-12 có giao thức luyện 7 ngày và bài thử chuyển giao; KU-01 có giới hạn maxConcurrent 2 và móc thế giới (NPC theo tín hiệu bối cảnh).

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
