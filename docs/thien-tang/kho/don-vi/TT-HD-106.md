---
id: TT-HD-106
ten: Nhận diện Bình cảnh & Tái cấu trúc Chiến lược
loai: khoa-hoc
ma_goc:
- KU-06
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Khi đầu tư thêm công sức theo phương pháp cũ không còn giảm tỷ lệ lỗi, tiến bộ mới đòi hỏi tái cấu trúc
  mô hình tinh thần và đổi chiến lược (Adaptive Expertise) chứ không phải tăng cường độ.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-06
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: Hatano & Inagaki (1986), Routine vs Adaptive Expertise. Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa
    đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-06 sources
- mo_ta: Bereiter & Scardamalia (1993), Surpassing Ourselves. Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng chưa đọc
    gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-06 sources
- mo_ta: 'Lát cắt B (thợ rèn Đào): phân hóa 0,81; điểm ''mù'' X/Y −28,6 / 94,0; chất lượng nửa sau 19,4 → 90,0;
    nứt 12 → 4. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-06''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Khó phân biệt sớm giữa "chưa đủ thời gian tích lũy" với "bình cảnh do chiến lược
  sai"; cần ngưỡng kiểm tra kép thời gian + số lượt thử có phản hồi.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Đổi chiến lược quá sớm trước khi qua giai đoạn lúng túng ban đầu tạo hiệu
  ứng "nhảy cóc phương pháp".'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): kích hoạt: repeated_same_defect_despite_stable_effort; số chu kỳ tối
  thiểu: 3. Cách dùng (applicationMethod): Khi cùng 1 dạng lỗi lặp lại >= 3 chu kỳ dù thao tác ổn định, dừng tăng
  cường độ, liệt kê giả định ẩn và thử 1 nhánh chiến lược mới.'
do_tin_cay:
  muc: thap
  ly_do: Chính Hóa Đạo tự ghi 'hỗ trợ một phần'. Hatano & Inagaki, Bereiter & Scardamalia là khung khái niệm, trích
    dẫn thứ cấp; ngưỡng '≥ 3 chu kỳ' và 'Kỳ Đổi Cốt 4–6 tuần' là lựa chọn thiết kế không có nguồn.
  chua_biet: Phân biệt 'chưa đủ thời gian' với 'chiến lược sai' bằng tín hiệu nào; ngưỡng 3 chu kỳ có hợp mọi nghề
    không.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-06
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-06 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-LT-002
  quan_he: ho-tro
- id: TT-TD-002
  quan_he: ho-tro
- id: TT-HD-005
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Cơ chế Kỳ Đổi Cốt trong Luyện Tâm V4 & PR #80.'
  - 'B: Lát cắt B (Thợ rèn Đào): Phát hiện bình cảnh sau 3 mẻ nứt liên tiếp, dừng lặp cũ và chuyển sang vòng thử
    giả thuyết.'
chung_thuc: Ghi lại các lần chạm ngưỡng 3 chu kỳ trên người thật và xem đổi chiến lược có làm lỗi giảm trong 3 chu
  kỳ kế tiếp không, so với tiếp tục cách cũ.
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- phát triển
- bình cảnh
- đổi chiến lược
- adaptive expertise
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-06` @`9b80c43`. Nhóm Phát triển (`phat-trien`). Hóa Đạo tự đánh giá: "Có bằng chứng hỗ trợ một phần" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Kế thừa PR #79: Hatano & Inagaki (1986); Bereiter & Scardamalia (1993).

**Ví dụ thực (realExample).** Kỳ Đổi Cốt (4–6 tuần & >= 12–18 buổi): bắt buộc đổi phương pháp khi chỉ số thực tế đi ngang.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"trigger": "repeated_same_defect_despite_stable_effort", "minCycles": 3}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k02.deliberate-practice` — trùng một phần. Tiêu đề nút có 'Phá Bình cảnh Tự động hóa'; KU-06 tách riêng vế đổi chiến lược khi lỗi lặp lại.
- `tkc.k06.inversion-premortem` — trùng một phần. Nút này có 'khung dừng lỗ chống nhảy phương pháp', khớp phản chứng 'nhảy cóc phương pháp' của KU-06.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
