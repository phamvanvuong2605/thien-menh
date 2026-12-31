---
id: TT-HD-110
ten: Điểm Nghẽn Hệ Thống & Đòn Bẩy Nguồn Lực (Theory of Constraints)
loai: khoa-hoc
ma_goc:
- KU-10
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Thông lượng của cả hệ thống bị giới hạn bởi đúng nút cổ chai hẹp nhất; tối ưu các khâu không phải nút
  cổ chai vừa tốn nguồn lực vừa không cải thiện kết quả chung.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-10
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: Goldratt & Cox (1984), The Goal / Theory of Constraints. Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa
    đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-10 sources
- mo_ta: Meadows (1999), Leverage Points. Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-10 sources
- mo_ta: 'Lát cắt C (Thôn Khởi Nguyên): phân hóa 1,00; điểm ''mù'' X/Y −96,0 / 94,5; khủng hoảng Năm 2: 5 → 0. Thiên
    Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng tất định: hành
    vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-10''), bộ chấm do cùng tác giả viết (vòng tròn,
    TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Khi nút cổ chai được tháo, điểm nghẽn lập tức dịch chuyển sang khâu khác; phải đo
  lại theo từng chu kỳ thay vì đóng cứng phân bổ.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Cắt quá sâu khâu không phải cổ chai hiện tại sẽ biến chính khâu đó thành
  cổ chai chí mạng ở chu kỳ kế tiếp.'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): phân bổ nguồn lực: có; cân lại động: có. Cách dùng (applicationMethod):
  Mỗi chu kỳ xác định đúng tài nguyên có biên dự trữ thấp nhất so với rủi ro sắp tới, dồn nhân công linh hoạt vào
  đó và chấp nhận đánh đổi rõ ràng.'
do_tin_cay:
  muc: thap
  ly_do: Chính Hóa Đạo tự ghi 'hỗ trợ một phần'. The Goal là tiểu thuyết quản trị, Leverage Points là tiểu luận;
    đây là lý thuyết quản trị, không phải kết quả thực nghiệm. Trích dẫn thứ cấp.
  chua_biet: Áp lý thuyết dây chuyền vào ngày của một người có đúng không; lát cắt C chỉ chứng minh mã chạy đúng
    kịch bản.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-10
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-10 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-TC-001
  quan_he: ho-tro
- id: TT-HD-005
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Giúp người chơi chọn đúng 1–2 việc đòn bẩy thay vì làm đều 10 việc vụn.'
  - 'B: Lát cắt C (Thôn Khởi Nguyên): Cổng hasKnowledge("KU-10") tính nút cổ chai động từng chu kỳ trong bước hòa
    giải 3 NPC.'
chung_thuc: Trong một mô phỏng do bên khác viết luật, so chính sách dồn vào nút cổ chai với chính sách chia đều;
  trên người thật, xem việc chọn 1–2 việc đòn bẩy có giảm số việc dở dang không.
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- thế và cơ
- nút cổ chai
- theory of constraints
- đòn bẩy
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-10` @`9b80c43`. Nhóm Thế và Cơ (`the-va-co`). Hóa Đạo tự đánh giá: "Có bằng chứng hỗ trợ một phần" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Trích dẫn thứ cấp: Goldratt & Cox (1984); Meadows (1999).

**Ví dụ thực (realExample).** Khi mực nước giếng chạm đáy thì dồn công cho thủy lợi (tạm giảm công lò rèn); khi đệm nước đủ thì lập tức trả công về lương thực/công cụ.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"resourceAllocation": true, "dynamicRebalance": true}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k08.bottleneck-leverage` — trùng chủ đề. Cùng dẫn Goldratt & Cox (1984); KU-10 dẫn Meadows (1999, Leverage Points), nút TD-12 dẫn Meadows (2008, Thinking in Systems) — hai tác phẩm khác nhau. Nút TD-12 có chu trình 5 bước; KU-10 có móc thế giới (dồn công thủy lợi).

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
