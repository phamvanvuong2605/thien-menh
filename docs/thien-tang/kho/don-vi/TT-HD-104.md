---
id: TT-HD-104
ten: Truy hồi Chủ động Trễ & Phản hồi Trúng Nguyên nhân Lỗi
loai: khoa-hoc
ma_goc:
- KU-04
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Tự gợi nhớ trên trang trắng sau khoảng trễ kết hợp phản hồi phân biệt rõ loại lỗi (thiếu nền vs sai khái
  niệm vs sơ suất) phá vỡ ảo giác hiểu biết hiệu quả hơn đọc lại.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-04
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Adesope, Trevisan & Sundararajan (2017), Testing Effect meta-analysis (PR #80 E04). Trích dẫn thứ cấp
    theo Hóa Đạo; Thiên Tàng chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-04 sources
- mo_ta: 'Wisniewski, Zierer & Hattie (2020), Formative Feedback meta-analysis (PR #80 E11). Trích dẫn thứ cấp theo
    Hóa Đạo; Thiên Tàng chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-04 sources
- mo_ta: Shute (2008), Focus on Formative Feedback (bổ sung thứ cấp). Trích dẫn thứ cấp theo Hóa Đạo; Thiên Tàng
    chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-04 sources
- mo_ta: 'Lát cắt A (Người Thầy Tạ Vân): phân hóa 1,00; điểm ''mù'' X/Y −10,1 / 167,0; chuyển giao 16 → 100; giàn
    giáo 2,5 → 0. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-04''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Truy hồi khi chưa có nền P0 gây thất bại rỗng; phản hồi dài hoặc chấm điểm cảm tính
  làm tăng tải ngoại sinh và giảm động lực.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Phản hồi tức thì cho mọi sơ suất nhỏ của người đã vững (P2) có thể cản
  trở khả năng tự phát hiện lỗi dài hạn (Shute 2008).'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): pha: P1, P2, P3; cần đã mã hóa nền: có. Cách dùng (applicationMethod):
  Gấp tài liệu, tự tái dựng ý chính/bước áp dụng sau 24–72h; đối chiếu tiêu chí minh bạch phân loại đúng lỗi trước
  khi ôn lại.'
do_tin_cay:
  muc: vua
  ly_do: 'Hiệu ứng truy hồi (Adesope 2017) và phản hồi hình thành (Wisniewski 2020) là tổng hợp lớn, nhưng ở đây
    là trích dẫn thứ cấp qua PR #80; cách chia ba loại lỗi là đề xuất của tác giả.'
  chua_biet: Người chơi phân loại lỗi của chính mình có đúng không; khoảng trễ 24–72h có hợp nhịp dùng app không.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-04
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-04 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-LT-005
  quan_he: ho-tro
- id: TT-KM-007
  quan_he: ho-tro
- id: TT-HD-005
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: PR #80 & GĐ 0b (tu-van): Phản hồi trúng loại lỗi; giữ nguyên on-co (spacing Cepeda 2006) ở #81 không viết
    lại.'
  - 'B: Lát cắt A (Người Thầy): Phân nhánh 7 hành vi khác nhau theo trạng thái lỗi thật của học viên.'
chung_thuc: Đo tỷ lệ tái dựng đúng sau 72 giờ giữa nhóm tự gợi nhớ và nhóm đọc lại, trên cùng bài; phân loại lỗi
  do người chấm độc lập.
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- truyền thụ
- truy hồi
- phản hồi
- loại lỗi
- tu-van
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-04` @`9b80c43`. Nhóm Truyền thụ (`truyen-thu`). Hóa Đạo tự đánh giá: "Có bằng chứng vững" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Kế thừa PR #80 (E04 Adesope et al. 2017, E11 Wisniewski, Zierer & Hattie 2020) + trích dẫn thứ cấp bổ sung Shute (2008).

**Ví dụ thực (realExample).** Trong GĐ 0b, công pháp Tự Vấn Kiếm (tu-van — Roediger & Karpicke) nhắc tự tái dựng nguyên lý trước khi mở lại ghi chú.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"phases": ["P1", "P2", "P3"], "needsPriorEncoding": true}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k02.retrieval-active` — trùng chủ đề. Cùng dẫn Adesope et al. (2017); nút TD-12 dẫn thêm Roediger & Karpicke (2006), Rozenblit & Keil (2002). KU-04 thêm vế phản hồi theo loại lỗi (Wisniewski 2020, Shute 2008).
- `tkc.k02.spaced-interleaving` — trùng một phần. Khoảng trễ của KU-04 chạm hiệu ứng giãn cách (Cepeda 2006) mà nút này giữ; Hóa Đạo ghi giữ on-co ở #81, không viết lại.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
