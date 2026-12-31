---
id: TT-HD-113
ten: Ghi chép Quy trình Thực nghiệm & Vòng Lặp Cải tiến (PDCA)
loai: khoa-hoc
ma_goc:
- KU-13
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Tách biệt tri thức tay nghề khỏi trí nhớ cảm tính bằng sổ ghi tham số quy trình tối thiểu giúp phát hiện
  nguyên nhân gốc của phế phẩm và tái lập thành công ổn định.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-13
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: Shewhart (1939), Statistical Method from the Viewpoint of Quality Control. Trích dẫn thứ cấp theo Hóa Đạo;
    Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-13 sources
- mo_ta: Deming (1986), Out of the Crisis. Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-13 sources
- mo_ta: 'Lát cắt B (thợ rèn Đào): phân hóa 0,81; điểm ''mù'' X/Y −28,6 / 94,0; chất lượng nửa sau 19,4 → 90,0;
    nứt 12 → 4. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-13''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Nếu ghi chép quá rườm rà (> 1 phút/lượt), người làm thực tế sẽ bỏ ghi hoặc điền đối
  phó.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Đóng cứng quy trình chuẩn quá sớm có thể kìm hãm thử nghiệm vật liệu hoàn
  toàn mới nếu không tách ngân sách thử nghiệm.'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): nghề thủ công và kỹ thuật: có; tối đa số trường mỗi chu kỳ: 4. Cách
  dùng (applicationMethod): Chỉ ghi 3–4 tham số vật lý quyết định nhất + 1 mã khuyết tật quan sát được; đối chiếu
  bảng để tránh lặp lại giả thuyết đã thất bại.'
do_tin_cay:
  muc: thap
  ly_do: Shewhart, Deming là nền của quản lý chất lượng công nghiệp; việc áp sang sổ tay nghề cá nhân là phép tương
    tự. Ngưỡng '> 1 phút/lượt thì bỏ ghi' và '3–4 tham số' không có nguồn. Trích dẫn thứ cấp.
  chua_biet: Người chơi thật có giữ sổ quá 2 tuần không; sổ ngắn có sinh quy luật giả không (TT-KM-009).
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-13
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-13 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-SM-015
  quan_he: ho-tro
- id: TT-KM-001
  quan_he: ho-tro
- id: TT-KM-009
  quan_he: lam-ro
- id: TT-HD-005
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Nhật ký thực hành tối thiểu (< 30–60s) theo chuyên môn.'
  - 'B: Lát cắt B (Thợ rèn Đào): Sổ lò thực nghiệm tự ghi nhận kết quả từng mẻ và trực tiếp ngăn lặp lại biến đã
    thử thất bại.'
chung_thuc: Đo thời gian ghi một dòng sổ và tỷ lệ người còn ghi sau 14 ngày; đếm số lần sổ ngăn lặp lại một thử
  nghiệm đã thất bại.
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- kiến tạo
- sổ quy trình
- PDCA
- sổ lò
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-13` @`9b80c43`. Nhóm Kiến tạo (`kien-tao`). Hóa Đạo tự đánh giá: "Có bằng chứng tương đối vững (kỹ thuật & quản trị chất lượng)" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Trích dẫn thứ cấp: Shewhart (1939); Deming (1986).

**Ví dụ thực (realExample).** Sổ lò 4 cột của Thợ rèn Đào ghi lại cả mẻ thử sai (tăng gấp thép vẫn nứt) lẫn mẻ thành công (dầu ấm + ram vàng rơm).

**Điều kiện máy đọc (applicability, nguyên văn).** `{"craftAndEngineering": true, "maxFieldsPerCycle": 4}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k05.error-mining` — trùng một phần. Nút này là nhật ký giải phẫu lỗi có cấu trúc (Metcalfe 2017; Reason 1990), tách trượt tay khỏi sai mô hình. KU-13 thiên về ghi tham số quy trình để tái lập.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
