---
id: TT-HD-107
ten: Cặp Tương phản & Thí nghiệm Cô lập Một Biến (CVS)
loai: khoa-hoc
ma_goc:
- KU-07
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Đặt hai trường hợp chỉ khác nhau đúng một biến cốt lõi giúp nhận diện quy luật nhân quả sâu hơn nhiều
  so với đọc định nghĩa trừu tượng hoặc đổi nhiều biến cùng lúc.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-07
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Bransford & Schwartz (1999), Preparation for Future Learning (PR #80 E29). Trích dẫn thứ cấp theo Hóa
    Đạo; Thiên Tàng chưa đọc gốc.'
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-07 sources
- mo_ta: Schwartz, Chase, Oppezzo & Chin (2011), Contrasting Cases (bổ sung thứ cấp). Trích dẫn thứ cấp theo Hóa
    Đạo; Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-07 sources
- mo_ta: Chen & Klahr (1999), Control of Variables Strategy (bổ sung thứ cấp). Trích dẫn thứ cấp theo Hóa Đạo; Thiên
    Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-07 sources
- mo_ta: 'Lát cắt A (Người Thầy Tạ Vân): phân hóa 1,00; điểm ''mù'' X/Y −10,1 / 167,0; chuyển giao 16 → 100; giàn
    giáo 2,5 → 0. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-07''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
- mo_ta: 'Lát cắt B (thợ rèn Đào): phân hóa 0,81; điểm ''mù'' X/Y −28,6 / 94,0; chất lượng nửa sau 19,4 → 90,0;
    nứt 12 → 4. Thiên Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng
    tất định: hành vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-07''), bộ chấm do cùng tác giả viết
    (vòng tròn, TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Nếu 2 mẫu khác nhau quá nhiều chi tiết bề mặt, người mới bị nhiễu và nhận sai biến
  nguyên nhân.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Trong hệ thống tương tác phi tuyến phức tạp (nhiều biến cộng hưởng), cô
  lập đơn biến có thể bỏ sót hiệu ứng tương tác bậc 2.'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): pha: P0, P1, P2; cần khác biệt có kiểm soát: có. Cách dùng (applicationMethod):
  Giữ nguyên mọi điều kiện khác, chỉ thay đổi đúng 1 tham số giữa mẫu A và mẫu B rồi đối chiếu kết quả; nếu không
  giảm lỗi thì hoàn tác trước khi thử biến kế.'
do_tin_cay:
  muc: vua
  ly_do: 'Chiến lược kiểm soát biến (Chen & Klahr 1999) và cặp tương phản là kết quả giáo dục khoa học có nền, nhưng
    ở đây là trích dẫn thứ cấp; Bransford & Schwartz đi qua PR #80 E29.'
  chua_biet: Người chơi có tự áp CVS ngoài lát cắt không; giới hạn với hệ có tương tác biến.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-07
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-07 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-TD-001
  quan_he: ho-tro
- id: TT-TCO-009
  quan_he: ho-tro
- id: TT-KM-009
  quan_he: lam-ro
- id: TT-HD-005
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Mọi nút Tàng Kinh Các (PR #80 TDD-03) bổ sung 1 cặp tương phản đúng/sai.'
  - 'B: Lát cắt A (Cặp Tương phản) & Lát cắt B (thử giả thuyết sai rồi hoàn tác trước khi cô lập đúng biến gây nứt).'
chung_thuc: 'Bài thử chuyển giao: đưa tình huống mới có hai biến cùng thay đổi, xem người chơi có tách biến trước
  khi kết luận không.'
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- trí tuệ
- cặp tương phản
- cô lập biến
- CVS
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-07` @`9b80c43`. Nhóm Trí tuệ (`tri-tue`). Hóa Đạo tự đánh giá: "Có bằng chứng vững" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Bổ sung thứ cấp Schwartz et al. (2011) & Chen & Klahr (1999); tương ứng khái niệm Contrasting Cases trong PR #80 (E29 Bransford & Schwartz 1999).

**Ví dụ thực (realExample).** Đào thử tăng số lần gấp trước (vẫn nứt → hoàn tác), rồi mới đổi duy nhất chậu tôi nước lạnh sang dầu ấm.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"phases": ["P0", "P1", "P2"], "requiresControlledDelta": true}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
- `tkc.k04.first-principles-root-cause` — trùng một phần. Nút này dựa trên Strong Inference (Platt 1964): nhiều giả thuyết cạnh tranh và phép thử loại trừ. KU-07 hẹp hơn: đổi đúng một biến rồi hoàn tác.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
