---
id: TT-TT-112
ten: Ba kho tri thức song song và nhiều sổ chứng cứ có hệ mã va nhau
loai: mau-thuan
ma_goc:
- KHAO-SAT TRUYEN-HOA §5.5–5.6
- HD-K-07
- 'OPEN-QUESTIONS #2'
luan_diem: Repo có ba kho tri thức song song (công pháp trên main, đồ thị 18 nút của Truyền Đạo, 16 KU của Hóa Đạo) và ít nhất bốn sổ chứng cứ có hệ mã va nhau. Hóa Đạo nói không sao chép lại 18 nút nhưng 7 KU trùng chủ đề, hai lược đồ không trỏ sang nhau, từ vựng trạng thái lệch nhau. Thiên Tàng có nguy cơ thành kho thứ tư.
nguon:
- ref: research/hoa-dao-01:docs/hoa-dao/OPEN-QUESTIONS.md#1-2
  pr: 82
- ref: research/hoa-dao-01:docs/hoa-dao/HD-02#1
- ref: research/truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js
  commit: 985cf9e
- ref: main:game/cong-phap-content.js
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#5
  ngay: '2026-12-30'
bang_chung:
- mo_ta: Khảo sát grep 'tkc.' trong toàn bộ docs/hoa-dao và knowledge-base.js được 0 kết quả; liệt kê 7 cặp trùng chủ đề KU ↔ nút TD-12.
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#5
- mo_ta: TD-12 ghi cả 18 nút status 'active' dù chưa nút nào được duyệt; SP-06 của Hóa Đạo nói active_core cần Vương duyệt.
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-07
phan_chung:
- 'Hai lược đồ bổ sung nhau (TD-12 có phần dùng: luyện, thử, dừng lỗ; KU có contradicts[]), nên trùng chủ đề chưa hẳn là thừa.'
pham_vi: Kho nội dung của sản phẩm, lab nghiên cứu, và chính kho Thiên Tàng.
do_tin_cay:
  muc: cao
  ly_do: Hiện vật mã và kết quả grep cụ thể.
  chua_biet: 'Khảo sát không nêu đủ tên bốn sổ chứng cứ; các hệ mã nhìn thấy: E-xx (Luyện Tâm EVIDENCE), TDE-xx và E01–E34 (Truyền Đạo), KU-xx (Hóa Đạo).'
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Hồ sơ do Thiên Tàng lập từ các tệp khảo sát; chưa có quyết định nào của chủ dự án về mâu thuẫn này.
lich_su:
- ngay: '2026-12-30'
  su_kien: 'Tạo trong Thiên Tàng 01 (Việc: hồ sơ mâu thuẫn liên cụm)'
  boi: Claude (Thiên Tàng 01, hồ sơ mâu thuẫn liên cụm)
lien_he:
- id: TT-HD-007
  quan_he: lam-ro
- id: TT-TD-007
  quan_he: trung-lap
- id: TT-HD-002
  quan_he: trung-lap
- id: TT-LD-008
  quan_he: ho-tro
- id: TT-TT-001
  quan_he: lam-ro
gia_tri: Chính là bài toán Thiên Tàng phải giải; HD-K-07 yêu cầu chốt một nguồn sự thật trước GĐ 1.
han_ra_soat: '2027-01-31'
nhan:
- kho tri thức
- nguồn sự thật
- ánh xạ id
- hóa đạo
- truyền đạo
---
**Các bên.** `main:game/cong-phap-content.js` (12 công pháp); `lab/truyen-dao/.../knowledge-graph.js` (TD-12, 18 nút `tkc.*`, TT-TD-007); `lab/hoa-dao/.../knowledge-base.js` (16 KU, TT-HD-002); sổ chứng cứ của Luyện Tâm (E-xx) và Truyền Đạo (TDE-xx, E01–E34). Bốn văn bản "hợp nhất" chồng nhau: Luyện Tâm `LT-30`, `SP-07` (#79); Hóa Đạo `HD-06`, `SP-07` (#82).

**Bảy cặp trùng chủ đề (khảo sát):** Nếu–Thì (KU-01 / `k03.implementation-intentions`), sàn hồi phục (KU-02 / `k01.recovery-floor`), truy hồi (KU-04 / `k02.retrieval-active`), luyện có chủ đích (KU-05 / `k02.deliberate-practice`), pre-mortem (KU-08 / `k06.inversion-premortem`), nút cổ chai (KU-10 / `k08.bottleneck-leverage`), AI có kiểm (KU-14 / `k10.audited-ai-leverage`).

**Hệ quả nếu không giải.** "E-05" và "E05" thuộc hai sổ khác nhau; mỗi vòng hợp nhất thêm một bản cần đồng bộ.

**Quyền quyết.** Chọn nguồn sự thật cho sản phẩm: chủ dự án. Lớp chỉ mục ánh xạ ID: tác nhân làm được trong Thiên Tàng mà không đụng main.

**Đề xuất / câu hỏi.** Thiên Tàng không thay kho nào; chỉ giữ bảng ánh xạ (KU ↔ `tkc.*` ↔ công pháp ↔ TT-*) và tiền tố sổ (LT:E-05, TD:E05, TD:TDE-12). Câu hỏi: kho nào là nguồn sự thật cho GĐ 1? Thiên Tàng có được coi là lớp chỉ mục chứ không phải kho thứ tư không?
