---
id: TT-TD-007
ten: Lược đồ nút tri thức thực dùng 6 chiều và hàm truy xuất (Tàng Kinh Các v1)
loai: quyet-dinh-thiet-ke
ma_goc: ["TD-K-07", "TD-12 §2–3", "KB_SCHEMA_VERSION 2.0", "TDD-03"]
luan_diem: >
  Một nút tri thức dùng được phải có: vấn đề, đối tượng, dấu hiệu kích hoạt; nguyên lý, nguồn, phạm vi bằng chứng, điều chưa
  chắc, phản chứng; giao thức luyện có thang 3 mức, tín hiệu phản hồi, cách xử khi tắc, luật dừng lỗ; bài thử chuyển giao;
  cờ an toàn 0A cùng reviewed_at và review_ttl_days; ba giọng (Cổ thư, Kim thư, Cách luyện).
nguon:
  - ref: "research/truyen-dao-03:docs/truyen-dao/TD-12-tang-kinh-cac-v1.md#2-3"
    commit: "985cf9e"
    pr: "#80"
    ngay: "2026-12-29"
  - ref: "research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js"
    commit: "985cf9e"
  - ref: "research/truyen-dao-02:docs/truyen-dao/TD-12-tang-kinh-cac-v1.md"
    commit: "c8c8279"
    pr: "#78"
  - ref: "project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-07"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "knowledge-graph.js có 18 nút, KB_SCHEMA_VERSION='2.0', các hàm validateKnowledgeGraph, prerequisiteChain, retrieveKnowledge, fallbackFor, searchKnowledgeBase. Thiên Tàng chạy test lab/truyen-dao: 13/13 pass, DAG được kiểm."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-07"
  - mo_ta: "Nội dung nút do Gemini tự tổng hợp, có dẫn nguồn đầy đủ (tác giả, năm, tạp chí); chưa có chuyên gia duyệt."
    kieu: tu-thuat
phan_chung:
  - "Cả 18 nút ghi status: 'active' dù chưa nút nào được duyệt; trái với SP-06 của Hóa Đạo, nơi active_core cần Vương duyệt."
  - "Mục tiêu TDD-03 là 80–150 nút, hiện mới có 18."
  - "Trùng chủ đề với 7/16 KU của Hóa Đạo mà không có ánh xạ ID: Nếu–Thì (KU-01 / k03.implementation-intentions), sàn hồi phục (KU-02 / k01.recovery-floor), truy hồi (KU-04 / k02.retrieval-active), luyện có chủ đích (KU-05 / k02.deliberate-practice), pre-mortem (KU-08 / k06.inversion-premortem), nút cổ chai (KU-10 / k08.bottleneck-leverage), AI có kiểm (KU-14 / k10.audited-ai-leverage). grep “tkc.” trong docs/hoa-dao và knowledge-base.js: 0 kết quả."
pham_vi: >
  Lược đồ “phần dùng” cho nút tri thức của Tàng Kinh Các và là ứng viên hợp nhất với lược đồ KU của Hóa Đạo.
  Nội dung 18 nút chưa được duyệt; trạng thái active trong mã không phải phê duyệt.
do_tin_cay:
  muc: vua
  ly_do: "Cao về cấu trúc (hiện vật chạy được, test pass); vừa về nội dung (chưa có chuyên gia duyệt, status tự phong)."
  chua_biet: "Hàm truy xuất có chọn đúng nút cho tình huống thật không; nội dung từng nút có đúng nguồn không."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >
    Chưa duyệt. Comment của Vương trên PR #77 đồng ý về nguyên tắc với hướng “Tàng Kinh Các 4 lớp”
    (“Không đánh đồng chi phí API bằng 0 với tổng chi phí bằng 0”), nhưng cùng comment ghi chưa nghiệm thu nguyên mẫu;
    lược đồ v1 ở Đợt 2–3 không có câu duyệt riêng.
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (TD-K-07)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-HD-002
    quan_he: trung-lap
  - id: TT-HD-007
    quan_he: ho-tro
gia_tri: "Phần “dùng” (thang luyện, bài thử chuyển giao, luật dừng lỗ, reviewed_at) bổ sung đúng chỗ thiếu của lược đồ KU Hóa Đạo."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "Cho Thiên Tàng: hợp nhất lược đồ KU của Hóa Đạo với phần “dùng” của TD-12, có ánh xạ ID KU-xx ↔ tkc.*."
    - "Dòng A: nối vào 12 công pháp trên main."
chung_thuc: "Chưa có đề xuất riêng trong khảo sát ngoài test cấu trúc đã pass; nội dung cần chuyên gia ngành duyệt."
nhan: ["truyền đạo", "tàng kinh các", "lược đồ", "nút tri thức", "truy xuất"]
---
Một trong ba kho tri thức song song mà Hóa Đạo tự nhận (TT-HD-007): `game/cong-phap-content.js`, `lab/truyen-dao/.../knowledge-graph.js`, `lab/hoa-dao/.../knowledge-base.js`.
HD-02 §1 nói “KHÔNG sao chép lại 18 nút”, nhưng thực tế 7 KU trùng chủ đề với nút TD-12 (TT-HD-002).
Kết luận kế thừa của khảo sát: Thiên Tàng nên hợp nhất hai lược đồ, không làm lại từ đầu.
