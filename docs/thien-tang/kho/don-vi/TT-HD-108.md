---
id: TT-HD-108
ten: Tiền Kiểm Thất Bại (Pre-mortem) & Phản chứng Giả thuyết
loai: khoa-hoc
ma_goc:
- KU-08
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Giả định trước rằng kế hoạch đã thất bại trong tương lai rồi truy ngược nguyên nhân làm giảm thiên lệch
  lạc quan và lộ ra điểm gãy sớm hơn.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-08
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: Mitchell, Russo & Pennington (1989), Prospective Hindsight. Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng
    chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-08 sources
- mo_ta: Klein (2007), Performing a Project Premortem, HBR. Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa đọc
    gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-08 sources
- mo_ta: 'Lát cắt C (Thôn Khởi Nguyên): phân hóa 1,00; điểm ''mù'' X/Y −96,0 / 94,5; khủng hoảng Năm 2: 5 → 0. Thiên
    Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng tất định: hành
    vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-08''), bộ chấm do cùng tác giả viết (vòng tròn,
    TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Bằng chứng thực nghiệm trên tổ chức lớn còn hạn chế hơn phòng lab; lạm dụng gây tê
  liệt phân tích.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Với biến cố hoàn toàn mới chưa từng gặp (VD dịch bệnh mới ở Năm 2), Pre-mortem
  cũ không đủ — cần kết hợp quỹ đệm tổng quát.'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): môi trường: high_stakes_or_recurring_risk; tối đa số mục: 3. Cách dùng
  (applicationMethod): Trước mỗi chu kỳ lớn, chọn tối đa 2–3 kịch bản gãy nặng nhất và gắn trước 1 ngưỡng cảnh báo
  sớm + hành động kích hoạt.'
do_tin_cay:
  muc: thap
  ly_do: Chính Hóa Đạo tự ghi 'hỗ trợ một phần'; Mitchell, Russo & Pennington (1989) là thí nghiệm phòng lab về
    'nhìn lại từ tương lai', Klein (2007) là bài HBR thực hành. Trích dẫn thứ cấp.
  chua_biet: Hiệu quả trên quyết định cá nhân thật; số kịch bản tối ưu (Hóa Đạo chọn 2–3, không có nguồn).
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-08
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-08 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-TD-002
  quan_he: ho-tro
- id: TT-TCO-005
  quan_he: ho-tro
- id: TT-HD-005
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Công cụ Tiền kiểm 1 trang trong kế hoạch Trúc Cơ.'
  - 'B: Lát cắt C (Thôn Khởi Nguyên): Ghi Thôn Chí theo sự kiện sụt giảm thực tế (không hard-code chu kỳ) và kích
    hoạt phòng ngừa sớm Năm 2.'
chung_thuc: Ghi ngưỡng cảnh báo trước mỗi chu kỳ và đếm số lần ngưỡng bắt được sự cố trước khi xảy ra, so với chu
  kỳ không có tiền kiểm.
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- trí tuệ
- pre-mortem
- tiền kiểm
- rủi ro
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-08` @`9b80c43`. Nhóm Trí tuệ (`tri-tue`). Hóa Đạo tự đánh giá: "Có bằng chứng hỗ trợ một phần" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Trích dẫn thứ cấp: Mitchell, Russo & Pennington (1989); Klein (2007).

**Ví dụ thực (realExample).** Sau khi trải qua biến cố làm sụt nước ở Năm 1, thôn ghi ngưỡng cảnh báo vào Thôn Chí để chủ động tích nước sớm khi gió khô trở lại.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"environment": "high_stakes_or_recurring_risk", "maxItems": 3}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k06.inversion-premortem` — trùng chủ đề. Cùng dẫn Klein (2007) và Mitchell, Russo & Pennington (1989); nút TD-12 thêm chi phí chìm (Arkes & Blumer 1985) và khung dừng lỗ.
- `tkc.k04.steelman-falsification` — trùng một phần. Vế 'phản chứng giả thuyết' của KU-08 gần nút này (Nickerson 1998; consider-the-opposite).

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
