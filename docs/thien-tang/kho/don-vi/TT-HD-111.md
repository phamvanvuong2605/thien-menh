---
id: TT-HD-111
ten: Quản trị Tài nguyên Chung Đa Tầng (Ostrom Commons Governance)
loai: khoa-hoc
ma_goc:
- KU-11
- v1.1.0
- KB_VERSION 1.1.0
luan_diem: Cộng đồng nhỏ tránh được Bi kịch Tài nguyên Chung mà không cần cưỡng chế độc tài khi có ranh giới rõ,
  luật phân chia theo điều kiện địa phương, giám sát minh bạch và cơ chế hòa giải lợi ích.
nguon:
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-11
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#2
  commit: 9b80c43
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.2
  ngay: '2026-12-30'
bang_chung:
- mo_ta: Elinor Ostrom (1990), Governing the Commons (8 nguyên tắc thiết kế thực địa, giải Nobel 2009). Trích dẫn
    thứ cấp theo Hóa Đạo; Thiên Tàng chưa đọc gốc.
  kieu: tai-lieu-khoa-hoc
  nguon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-11 sources
- mo_ta: 'Lát cắt C (Thôn Khởi Nguyên): phân hóa 1,00; điểm ''mù'' X/Y −96,0 / 94,5; khủng hoảng Năm 2: 5 → 0. Thiên
    Tàng chạy lại runFullComparisonBenchmark (Node 22), số khớp PR #82 và HD-07. Đây là mô phỏng tất định: hành
    vi ''hấp thụ'' là nhánh if viết tay sau cờ hasKnowledge(''KU-11''), bộ chấm do cùng tác giả viết (vòng tròn,
    TT-HD-003). Chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#7.4-7.5
phan_chung:
- 'Giới hạn (Hóa Đạo, limits): Khó giữ hiệu lực nếu cộng đồng mất minh bạch sổ kho chung, chênh lệch quyền lực quá
  lớn, hoặc cú sốc ngoại sinh vượt quá sức tự gánh.'
- 'Phản chứng (Hóa Đạo, counterEvidence): Khi có tác nhân trục lợi không chịu giám sát hoặc thiếu cơ chế hòa giải
  xung đột, quy ước tự quản nhanh chóng tan rã.'
- 'Thiên Tàng: cấp hấp thụ 4 (Hóa tri) dựa trên Phép thử Câm có bộ chấm vòng tròn và ngưỡng phân hóa dễ đạt (khảo
  sát TRUYEN-HOA §7.4); KU là cờ tính năng, không phải tri thức được hấp thụ.'
pham_vi: 'Điều kiện áp dụng (applicability): cỡ nhóm: small_community; có tài nguyên chung: có. Cách dùng (applicationMethod):
  Ba bên công khai đề xuất riêng và mực kho chung, chốt hạn mức & nhượng bộ công khai theo nút cổ chai thay vì mạnh
  ai nấy kéo.'
do_tin_cay:
  muc: vua
  ly_do: Ostrom (1990) là nghiên cứu thực địa dài hạn có tiếng, nhưng ở đây là trích dẫn thứ cấp; việc chuyển tám
    nguyên tắc sang ba NPC hòa giải là chuyển hóa của Hóa Đạo, không phải điều Ostrom kiểm.
  chua_biet: Nguyên tắc nào trong tám nguyên tắc thực sự được mã hóa trong lát cắt C; hành vi khi có tác nhân trục
    lợi.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'status: ''sandbox_verified'' trong knowledge-base.js là nhãn Hóa Đạo tự gắn cho cả 16 KU, kể cả hai
    KU văn hóa. PR #82 là bản nháp, mở, chưa merge, 0 review, 0 comment (khảo sát TRUYEN-HOA §1, §3). README Hóa
    Đạo ''trình Vương'' bốn quyết định; không thấy câu trả lời.'
  nguon_goc:
    tac_gia_thuc: AI tác giả nhánh Hóa Đạo (không ghi tên trong tài liệu); commit đăng qua tài khoản chủ repo (TT-TT-113)
    nguon_phat_ngon: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-11
    xac_minh: de-xuat-ai
tich_hop: nhanh
lich_su:
- ngay: '2026-12-30'
  su_kien: Nhập từ knowledge-base.js KU-11 v1.1.0 (commit 9b80c43) trong Thiên Tàng 02, việc hợp nhất kho song song
    của Hóa Đạo
  boi: Claude hợp nhất (Thiên Tàng 02)
lien_he:
- id: TT-SM-010
  quan_he: ho-tro
- id: TT-HD-005
  quan_he: ho-tro
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Cấp hấp thụ Hóa Đạo tự ghi: 4 (Hóa tri). kha_nang ở trên là đánh giá của Thiên Tàng, không phải cấp này.'
  - 'A: Nền tảng cho hợp tác cộng đồng và phản biện ngang hàng Calibrated Peer Review.'
  - 'B: Lát cắt C (Thôn Khởi Nguyên): Cổng commonsRuleActive (KU-11) thực sự hòa giải 3 đề xuất độc lập của An,
    Lâm và Đào.'
chung_thuc: Cho người chơi xem hai bản làng (có và không có sổ kho chung công khai), hỏi họ đoán được NPC nào nhượng
  bộ và vì sao; đo độ khớp với luật thật.
han_ra_soat: '2028-12-28'
nhan:
- hóa đạo
- ku
- xã hội
- ostrom
- tài nguyên chung
- NPC
- làng
---
**Bản gốc** `research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-11` @`9b80c43`. Nhóm Xã hội (`xa-hoi`). Hóa Đạo tự đánh giá: "Có bằng chứng vững (nghiên cứu thực địa dài hạn)" (không chép vào do_tin_cay). Độ sâu đọc: `[Trích dẫn thứ cấp]` — Trích dẫn thứ cấp: Elinor Ostrom (1990), Governing the Commons.

**Ví dụ thực (realExample).** An (thủy lợi), Lâm (lương/hạt) và Đào (lò rèn) đưa ra 3 đề xuất mâu thuẫn nhau rồi hòa giải theo sổ kho chung, ghi rõ bên nào nhượng bộ bao nhiêu công.

**Điều kiện máy đọc (applicability, nguyên văn).** `{"groupSize": "small_community", "sharedResources": true}` · Cấp hấp thụ 4 · TTL rà soát 730 ngày · Dùng cho #81: không. Hóa Đạo không có `reviewed_at`; `han_ra_soat` = ngày commit 29/12/2026 + TTL, do Thiên Tàng tính.

**Ánh xạ sang Tàng Kinh Các TD-12** (`research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` @`985cf9e`).
Không có nút TD-12 tương ứng.

Nhập trong Thiên Tàng 02. Khảo sát gốc: TRUYEN-HOA §7. Đơn vị anh em: TT-HD-101 … TT-HD-116 (KU-01 … KU-16).
