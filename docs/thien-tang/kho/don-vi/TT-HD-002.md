---
id: TT-HD-002
ten: Lược đồ KU có contradicts[] và luật phân xử mâu thuẫn
loai: quyet-dinh-thiet-ke
ma_goc: ["HD-K-02", "HD-02 §3", "SP-01 §2", "KnowledgeUnit v1.0", "KB_VERSION 1.1.0", "KNOWN_CONFLICT_RESOLUTIONS", "CONFLICT-01", "CONFLICT-02", "CONFLICT-03"]
luan_diem: >
  Kho tri thức thật phải ghi lại chỗ hai nguyên lý đúng va nhau, kèm điều kiện và luật phân xử: P0 ưu tiên KU-03 hơn KU-16;
  0A ưu tiên KU-02 hơn KU-01; Kind đi qua KU-05, Wicked đi qua KU-08/09. Cặp mới chưa có luật thì bị đánh dấu unresolved_needs_rule.
nguon:
  - ref: "research/hoa-dao-01:docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md#3"
    commit: "9b80c43"
    pr: "#82"
    ngay: "2026-12-29"
  - ref: "research/hoa-dao-01:docs/hoa-dao/SP-01-kien-truc-hap-thu-chuyen-hoa.md#2"
    commit: "9b80c43"
  - ref: "research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js"
    commit: "9b80c43"
  - ref: "project:thien-tang/khao-sat/TRUYEN-HOA.md#HD-K-02"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Thiên Tàng chạy auditCoreKnowledgeBase() (Node 22, bản trích ra /tmp): trả về đúng 3 CONFLICT, allValid: true."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#7.5"
  - mo_ta: "Hóa Đạo ghi 14/16 KU là [Trích dẫn thứ cấp], 1 KU [Đã đọc toàn văn] (KU-05), 2 KU là cảm hứng văn hóa (KU-15, KU-16) — khảo sát kiểm qua auditCoreKnowledgeBase."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#5 (3)"
phan_chung:
  - "detectContradictions không phát hiện mâu thuẫn; nó chỉ đọc các cặp tác giả đã khai báo trong contradicts[]."
  - "Nguồn của KU chỉ là chuỗi văn bản, không có DOI hay URL; 14/16 KU trích thứ cấp."
  - "Không có trường lịch sử, supersedes hay reviewed_at trong mã; cả 16 KU tự gắn status sandbox_verified, kể cả KU văn hóa."
  - "Trùng chủ đề với 7 nút TD-12 mà không có ánh xạ ID (xem TT-TD-007), dù HD-02 §1 nói “KHÔNG sao chép lại 18 nút”."
pham_vi: >
  Lược đồ đơn vị tri thức có quan hệ mâu thuẫn và luật phân xử. Không áp dụng như công cụ tự phát hiện mâu thuẫn.
do_tin_cay:
  muc: cao
  ly_do: "Cao về thiết kế (mâu thuẫn là thực thể có điều kiện và luật, mã chạy đúng); thấp nếu hiểu là phát hiện tự động."
  chua_biet: "Cách phát hiện cặp mâu thuẫn mới chưa khai báo."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt. PR #82 Draft, 0 review, 0 comment."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (HD-K-02), kèm đánh giá lược đồ ở §7.1, §7.7"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TD-001
    quan_he: ho-tro
  - id: TT-TD-002
    quan_he: ho-tro
  - id: TT-TD-007
    quan_he: trung-lap
  - id: TT-HD-007
    quan_he: ho-tro
gia_tri: "Là nguồn của trường lien_he quan hệ mau-thuan trong kho Thiên Tàng; mâu thuẫn được giữ lại có luật, không bị xóa."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "Cho Thiên Tàng: trường bắt buộc về mâu thuẫn trong đơn vị tri thức; bổ sung lịch sử, DOI/URL và ánh xạ ID KU-xx ↔ tkc.* ↔ E-xx/Exx/TDE-xx/HD-Exx."
chung_thuc: "Khảo sát chưa đề xuất phép thử riêng; kiểm được bằng việc rà nguồn từng KU, bắt đầu từ KU-01."
nhan: ["hóa đạo", "lược đồ KU", "mâu thuẫn", "luật phân xử", "kho tri thức"]
---
Truyền Đạo làm cùng việc ở định dạng khác: `I` Phần II (Sổ mâu thuẫn học thuật) của Đợt 3.
Khảo sát Truyền–Hóa §7.1 liệt kê các trường bắt buộc theo mã của `KnowledgeUnit v1.0`; §7.2 liệt kê 16 KU; §7.7 liệt kê bảy lỗ hổng Thiên Tàng phải vá khi kế thừa.
Kết luận kế thừa: giữ `contradicts[]`, luật phân xử, 4 nhãn độ sâu đọc; không làm lại 16 KU từ đầu.
