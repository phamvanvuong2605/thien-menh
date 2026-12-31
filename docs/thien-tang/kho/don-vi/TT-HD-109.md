---
id: TT-HD-109
ten: Phân biệt Môi trường Thuận (Kind) vs Nghịch (Wicked)
loai: khoa-hoc
ma_goc:
- KU-09
- v1.1.0
- KB_VERSION 1.1.0
- CONFLICT-03
luan_diem: Trực giác kinh nghiệm chỉ đáng tin trong môi trường lặp lại có phản hồi nhanh, chính xác (Kind); ở môi
  trường nhiễu, trễ và biến đổi (Wicked), trực giác dễ tạo tự tin giả.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-09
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
- mo_ta: 'Kahneman & Klein (2009), Conditions for Intuitive Expertise, Am. Psychol. (PR #80 B/C). Trích dẫn thứ
    cấp theo Hóa Đạo; Thiên Tàng chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-09 sources
- mo_ta: Hogarth (2001), Educating Intuition (bổ sung thứ cấp). Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa
    đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-09 sources
- mo_ta: 'Lát cắt C (Thôn Khởi Nguyên): phân hóa 1,00; điểm ''mù'' X/Y −96,0 / 94,5; khủng hoảng Năm 2: 5 → 0. Thiên
    Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng tất định: hành
    vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-09''), bộ chấm do cùng tác giả viết (vòng tròn,
    TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Phần lớn nghề thực tế là hỗn hợp cả hai ở cấp tiểu kỹ năng — cấm dán nhãn cứng cả
  ngành là Kind hay Wicked.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Chuyên gia ghi chép phản hồi kỷ luật nhiều năm có thể xây trực giác hữu
  ích một phần trong miền bán-Wicked.'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): dùng để định tuyến quyết định: có. Cách dùng (applicationMethod): Kiểm
  2 câu: phản hồi có nhanh/đúng không và quy luật có ổn định không; nếu không → chuyển sang biên độ dự phòng (buffer)
  tổng quát & Nhật ký quyết định.'
do_tin_cay:
  muc: vua
  ly_do: 'Kahneman & Klein (2009) là nguồn được dẫn rộng ở ba cụm (Truyền Đạo, Luyện Tâm, Hóa Đạo); ở đây là trích
    dẫn thứ cấp qua PR #80. Cách kiểm 2 câu là đơn giản hóa của Hóa Đạo.'
  chua_biet: Cách game nhận ra một tiểu kỹ năng thuộc miền nào mà không dán nhãn cứng cả nghề.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-09
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-09 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-HD-105
  quan_he: mau-thuan
- id: TT-TD-002
  quan_he: trung-lap
- id: TT-LT-010
  quan_he: ho-tro
- id: TT-TCO-010
  quan_he: ho-tro
- id: TT-HD-005
  quan_he: ho-tro
- id: TT-HD-002
  quan_he: lam-ro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: PR #80 H2: Phân tách tiểu kỹ năng Kind (Chùy Luyện) vs Wicked (Decision Journal + Pre-mortem).'
  - 'B: Lát cắt C: Cổng hasKnowledge("KU-09") giữ quỹ dự phòng đa dụng giải ngân cứu bất kỳ tài nguyên nào chạm
    đáy (nước, lương hoặc công cụ).'
chung_thuc: 'Kiểm định nghĩa: cho người chấm độc lập phân loại 20 tiểu kỹ năng theo 2 câu kiểm, đo độ đồng thuận
  giữa người chấm.'
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- thế và cơ
- kind
- wicked
- trực giác
- quỹ dự phòng
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-09` @`9b80c43`. Nhóm Thế và Cơ (`the-va-co`). Hóa Đạo tự đánh giá: "Có bằng chứng tương đối vững" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Kế thừa PR #80 (Kahneman & Klein 2009) + bổ sung thứ cấp Hogarth (2001).

**Ví dụ thực (realExample).** Trong Lát cắt C, quỹ dự phòng chung cứu được cả hạn hán lẫn dịch bệnh mới Năm 2 vì không đặt cược vào một kiểu biến cố duy nhất.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"decisionRouting": true}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Mâu thuẫn CONFLICT-03 với KU-05 (TT-HD-105).** Điều kiện: Áp dụng Luyện tập Có chủ đích (KU-05) vào bài toán môi trường nghịch (KU-09 Wicked). Căng thẳng: Lặp máy móc theo tiêu chuẩn cố định trong miền biến động/phản hồi trễ tạo ảo giác làm chủ. Luật phân xử Hóa Đạo: Chỉ dùng KU-05 cho tiểu kỹ năng Kind; tách khâu quyết định Wicked sang KU-08 (Pre-mortem) và KU-09 (Buffer / Decision Journal). Trạng thái `resolved_by_domain_split`. Luật do chính tác giả KU viết, chưa ai duyệt; hồ sơ phân xử chung ở TT-HD-002.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
Không có nút TD-12 riêng cho Kind/Wicked; Truyền Đạo giữ ý này ở Đợt 3 (TT-TD-002, H2) và trong giới hạn của tkc.k02.deliberate-practice.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
