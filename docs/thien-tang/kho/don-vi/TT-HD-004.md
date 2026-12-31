---
id: TT-HD-004
ten: Vòng đời 4 trạng thái của tri thức, hạn rà soát và hoàn tác
loai: quyet-dinh-thiet-ke
ma_goc: ["HD-K-04", "SP-06 §1,3", "HD-05 §2"]
luan_diem: >
  Bốn trạng thái: candidate_pending_human_review → sandbox_verified → active_core (chỉ khi Vương duyệt, có semver) →
  deprecated_rolled_back (giữ bản ghi lịch sử). Hạn rà soát 180 ngày cho tri thức về AI/công cụ, 730 ngày cho nền tâm lý–sư phạm.
  Mỗi lần hoàn tác phải sinh thêm một test hồi quy.
nguon:
  - ref: "research/hoa-dao-01:docs/hoa-dao/SP-06-he-thong-tich-luy-kiem-chung-cap-nhat.md#1, 3"
    commit: "9b80c43"
    pr: "#82"
    ngay: "2026-12-29"
  - ref: "research/hoa-dao-01:docs/hoa-dao/HD-05-he-thong-truong-thanh.md#2"
    commit: "9b80c43"
  - ref: "project:thien-tang/khao-sat/TRUYEN-HOA.md#HD-K-04"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Đọc mã knowledge-base.js: chuyển trạng thái active_core và deprecated_rolled_back, changelog, rollback 1 bước, sinh test hồi quy khi hoàn tác, ngày hết hạn rà soát đều chỉ có trên giấy; mã không có trường lịch sử, supersedes, reviewed_at hay nơi lưu phiếu."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#7.3"
phan_chung:
  - "Phần lớn còn trên giấy (SP-06, HD-05)."
  - "Thiếu reviewed_at nên reviewTtlDays không tính được ngày hết hạn (TD-12 thì có trường này)."
  - "Cả 16 KU tự gắn sandbox_verified, kể cả KU văn hóa; TD-12 lại ghi 18 nút active — từ vựng trạng thái lệch nhau giữa hai kho."
pham_vi: >
  Máy trạng thái vòng đời của đơn vị tri thức. Chưa có hiện thực; không dùng trạng thái tự gắn trong mã như phê duyệt.
do_tin_cay:
  muc: vua
  ly_do: "Cao về mô hình (khảo sát đánh giá vậy); người nhập kho ghi vừa vì phần lớn chưa có mã và trạng thái hiện tại tự phong."
  chua_biet: "Hạn 180/730 ngày có phù hợp không (tham số tự đặt)."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt. PR #82 Draft, 0 review."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (HD-K-04) và §7.3"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TD-004
    quan_he: ho-tro
  - id: TT-HD-001
    quan_he: ho-tro
gia_tri: "Làm nền cho máy trạng thái của Thiên Tàng: bản bị thay vẫn giữ lịch sử, hoàn tác sinh test."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "Cho Thiên Tàng: trục phê duyệt ứng viên → đã kiểm trong sandbox → đã duyệt → bị thay/bác; mọi chỉnh sửa tạo phiên bản mới với parent_id (hồ sơ 3)."
chung_thuc: "Bộ test tấn công theo mẫu TD-R02: thử nâng trạng thái không có phiếu duyệt, thử xóa nguồn cũ — phải bị chặn."
nhan: ["hóa đạo", "vòng đời", "hạn rà soát", "hoàn tác", "trạng thái"]
---
Hồ sơ chuyển hóa 3 của khảo sát Truyền–Hóa (máy trạng thái phê duyệt và độ tin cậy của Thiên Tàng) dựa trên đơn vị này cùng TT-TD-004, TT-TD-005, TT-HD-001.
Khuôn TT-KU v0.1 của kho kế thừa lược đồ KU của Hóa Đạo và thêm đúng phần còn thiếu ở đây: lịch sử, quan hệ thay thế, trạng thái phê duyệt có bằng chứng (`KHUON_DON_VI.md`).
Đọc tiếp: `SP-06 §1, §3` và `HD-05 §2`; so với `reviewed_at`/`review_ttl_days` của TD-12 (TT-TD-007).
