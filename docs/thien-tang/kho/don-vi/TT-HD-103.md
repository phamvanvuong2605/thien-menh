---
id: TT-HD-103
ten: Đảo ngược Hiệu ứng Chuyên gia & Giàn giáo Mờ dần
loai: khoa-hoc
ma_goc:
- KU-03
- v1.1.0
- KB_VERSION 1.1.0
- CONFLICT-01
luan_diem: Người mới (P0) học hiệu quả nhất từ Ví dụ Mẫu tường minh và Bài tập Khuyết bước (Worked Example → Fading);
  cùng hướng dẫn chi tiết đó lại gây thừa tải cho người đã thành thạo (P2+).
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-03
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
- mo_ta: 'Kalyuga (2007), Expertise Reversal Effect (PR #80 E03). Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa
    đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-03 sources
- mo_ta: 'Renkl (2014), Worked-Example Effect & Fading (PR #80 E08). Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng
    chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-03 sources
- mo_ta: Sweller, van Merriënboer & Paas (2019), Cognitive Load Theory. Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng
    chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-03 sources
- mo_ta: 'Lát cắt A (Người Thầy Tạ Vân): phân hóa 1,00; điểm ''mù'' X/Y −10,1 / 167,0; chuyển giao 16 → 100; giàn
    giáo 2,5 → 0. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-03''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Phụ thuộc chẩn đoán đúng mức nền thực tế của người học; nếu giàn giáo không rút dần,
  người học phụ thuộc khuôn mẫu.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Ở giai đoạn P1+ với kiến thức nền đã có, giải bài khó trước rồi hợp nhất
  (Productive Failure, Kapur 2016) có thể tăng chuyển giao khái niệm sâu hơn.'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): pha: P0, P1, P2; bắt buộc rút dần: có. Cách dùng (applicationMethod):
  P0: mẫu trọn vẹn → P0.5: khuyết 1 bước cuối → P1: khuyết nửa bài → P2: bài trống không gợi ý.'
do_tin_cay:
  muc: vua
  ly_do: 'Hiệu ứng ví dụ mẫu và đảo ngược chuyên môn là kết quả lặp lại nhiều lần trong khoa học giáo dục, nhưng
    ở đây là trích dẫn thứ cấp qua PR #80 (E03, E08); thang P0 → P2 là cách Hóa Đạo chia, chưa đo.'
  chua_biet: Cách chẩn đoán pha P0/P1 của một người chơi thật; số bước khuyết hợp lý cho từng loại kỹ năng.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-03
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-03 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-HD-116
  quan_he: mau-thuan
- id: TT-TD-001
  quan_he: trung-lap
- id: TT-TD-006
  quan_he: ho-tro
- id: TT-HD-005
  quan_he: ho-tro
- id: TT-HD-002
  quan_he: lam-ro
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: PR #80 H1: Định tuyến P0 dùng Worked Example thay vì Socrates vòng vo.'
  - 'B: Lát cắt A (Người Thầy): Tự chuyển vật cụ bàn luyện từ Ví dụ Mẫu → Bước Khuyết → Trang Trống theo trạng thái
    học viên động.'
chung_thuc: 'So hai nhánh trên người mới: ví dụ mẫu rồi khuyết dần, so với bài trống có gợi ý Socrates; đo bài thử
  chuyển giao đổi vỏ sau 72 giờ.'
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- truyền thụ
- ví dụ mẫu
- giàn giáo
- đảo ngược chuyên môn
- P0
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-03` @`9b80c43`. Nhóm Truyền thụ (`truyen-thu`). Hóa Đạo tự đánh giá: "Có bằng chứng vững" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Kế thừa PR #80 (E03 Kalyuga 2007, E08 Renkl 2014) + Sweller et al. (2019).

**Ví dụ thực (realExample).** Học việc rèn xem trọn 1 mẻ gập thép mẫu, mẻ sau tự giữ kẹp bước cuối, rồi mới tự nung toàn mẻ.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"phases": ["P0", "P1", "P2"], "fadingRequired": true}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Mâu thuẫn CONFLICT-01 với KU-16 (TT-HD-116).** Điều kiện: Người học ở pha P0 (trắng nền). Căng thẳng: KU-03 yêu cầu hướng dẫn tường minh + ví dụ mẫu ở P0, trong khi cách hiểu thô của KU-16 (Văn Đạo im lặng gợi mở) có thể che đáp án quá sớm. Luật phân xử Hóa Đạo: Ưu tiên KU-03 ở P0; chỉ mở khóa im lặng sư phạm của KU-16 từ P1+ khi gặp lỗi sơ suất hoặc đối chiếu. Trạng thái `resolved_by_phase_gate`. Luật do chính tác giả KU viết, chưa ai duyệt; hồ sơ phân xử chung ở TT-HD-002.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
Không có nút TD-12 tương ứng. Phần này của Truyền Đạo nằm ở Đợt 3 (TT-TD-001, Cổng pha), không ở đồ thị 18 nút.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
