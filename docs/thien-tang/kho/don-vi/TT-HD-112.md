---
id: TT-HD-112
ten: Hỗ trợ Tự chủ Có Hiệu chuẩn & Chuyển giao Tác nhân
loai: khoa-hoc
ma_goc:
- KU-12
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Người dẫn dắt giỏi trao quyền tự sửa sai tương xứng với năng lực hiện tại — không làm hộ phần người học
  tự làm được, và nhắm phản hồi vào vật phẩm/quy trình để giữ thể diện.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-12
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'van de Pol, Volman & Beishuizen (2010), Scaffolding in Teacher–Student Interaction (PR #80 E26). Trích
    dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-12 sources
- mo_ta: 'Shulman (1986), Pedagogical Content Knowledge (PR #80 B/F). Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng
    chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-12 sources
- mo_ta: Wood, Bruner & Ross (1976), Scaffolding (bổ sung thứ cấp). Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa
    đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-12 sources
- mo_ta: 'Lát cắt A (Người Thầy Tạ Vân): phân hóa 1,00; điểm ''mù'' X/Y −10,1 / 167,0; chuyển giao 16 → 100; giàn
    giáo 2,5 → 0. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-12''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
- mo_ta: 'Lát cắt B (thợ rèn Đào): phân hóa 0,81; điểm ''mù'' X/Y −28,6 / 94,0; chất lượng nửa sau 19,4 → 90,0;
    nứt 12 → 4. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-12''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Rút hỗ trợ quá sớm ở P0 gây bỏ cuộc; giữ hỗ trợ quá lâu ở P2 gây lệ thuộc tâm lý
  (parasocial / crutch dependency).'
- 'Phản chứng (Hóa Đạo, counterEvidence): Trong tình huống an toàn nguy cấp (sức khỏe, rủi ro tổn hại thật), phải
  can thiệp trực tiếp ngay lập tức.'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): pha: P1, P2, P3; bối cảnh giữ thể diện: Vietnam/East-Asia. Cách dùng
  (applicationMethod): Phản hồi nhắm vào vị trí sai của bài/vật phẩm; chờ 1 nhịp cho người học tự sửa và bàn giao
  lượt tự làm độc lập khi đủ điều kiện.'
do_tin_cay:
  muc: vua
  ly_do: 'Giàn giáo tùy biến (van de Pol 2010; Wood, Bruner & Ross 1976) có nền, trích dẫn thứ cấp qua PR #80. Vế
    ''giữ thể diện, bối cảnh Việt Nam/Đông Á'' không có nguồn nào trong danh sách.'
  chua_biet: Vế giữ thể diện có đúng với người chơi Việt không; cách tránh lệ thuộc (parasocial) đo bằng gì.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-12
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-12 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-TD-006
  quan_he: ke-thua
- id: TT-LT-003
  quan_he: ho-tro
- id: TT-KM-007
  quan_he: ho-tro
- id: TT-TT-108
  quan_he: lam-ro
- id: TT-HD-005
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: PR #80: Chống làm hộ + Anti-Parasocial Guardrail + Rút giàn giáo Trục A.'
  - 'B: Lát cắt A (chỉ dấu không nói hộ) & Lát cắt B (lượt học việc tự rèn kiểm định).'
chung_thuc: 'Đọc lạnh tiếng Việt: cho người đọc độc lập xem lời phản hồi nhắm vật phẩm và lời nhắm người, hỏi lời
  nào làm họ thấy mất mặt; khóa tiêu chí trước.'
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- xã hội
- giàn giáo
- thể diện
- tự chủ
- chống làm hộ
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-12` @`9b80c43`. Nhóm Xã hội (`xa-hoi`). Hóa Đạo tự đánh giá: "Có bằng chứng tương đối vững" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Kế thừa PR #80 (E26 van de Pol et al. 2010; Shulman 1986) + bổ sung thứ cấp Wood, Bruner & Ross (1976).

**Ví dụ thực (realExample).** Thợ rèn Đào giao học việc tự rèn trọn 1 mẻ theo Sổ Lò, chỉ gõ kiểm phôi khi ra lò.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"phases": ["P1", "P2", "P3"], "faceSavingContext": "Vietnam/East-Asia"}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
Không có nút TD-12 tương ứng; tkc.k09.clear-request-boundary nói về giao tiếp và ranh giới, không về giàn giáo.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
