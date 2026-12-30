---
id: TT-LD-007
ten: 'Sáu trạng thái S1–S6: "merge, có file, test pass" không phải nghiệm thu'
loai: quyet-dinh-thiet-ke
ma_goc: ["LD-07", "S1–S6"]
luan_diem: >-
  Mỗi công trình nhận đúng một trong sáu trạng thái (S1 duyệt và tích hợp … S6 chưa xác minh được). "Đã merge", "có file", "test pass"
  là thuộc tính chứng cứ riêng; duyệt hướng không phải duyệt toàn công trình; thiếu chứng cứ thì giữ S6/S4, không nâng.
nguon:
  - ref: "handover/thien-menh-2026-12-27:CURRENT_STATE.md#3"
    commit: "441f1de"
    ngay: "2026-12-27"
  - ref: "handover/thien-menh-2026-12-27:RESEARCH_INDEX.md#Quy ước"
    commit: "441f1de"
    ngay: "2026-12-27"
  - ref: "docs/lap-dao-so-phat-trien-2026-12-28:docs/CONG_TRINH.md"
    commit: "ac00e40"
  - ref: "project:thien-tang/khao-sat/LAP-DAO.md#LD-07"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      Phân bố trong RESEARCH_INDEX@441f1de đúng là 1 S1 / 12 S2 / 78 S3 / 8 S4 / 22 S5 / 6 S6 = 127, khớp với SO_PHAT_TRIEN.
      Ngay M0, M1, M1.5 đã merge vào main vẫn là S3.
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/LAP-DAO.md#LD-07"
phan_chung:
  - >-
    Có ít nhất ba thang song song chưa có bảng quy đổi: S1–S6 (handover); chuỗi sáu bước "đã giao, đã nhận, đã chạy, đã kiểm độc lập,
    đã nghiệm thu, đã tích hợp" (LAP_DAO §7); Tầng 0–6 (Luyện Tâm HO-SO-TIEU-CHUAN-NGHIEM-THU.md); cộng "Cấp 1–5 hấp thụ" (Hóa Đạo, thang khác loại).
  - >-
    Gemini tự gắn công trình mình "Tầng 1 — Đã hoàn thành nghiên cứu" dựa trên "phản biện chéo độc lập đa vai trò" do chính Gemini chạy.
pham_vi: "Trạng thái của công trình (cấp danh mục), không phải độ tin của từng luận điểm."
do_tin_cay:
  muc: cao
  ly_do: "Rõ ràng và được dùng nhất quán trên 127 mục (khảo sát đếm lại)."
  chua_biet: "Lời gốc của chủ dự án quy định sáu trạng thái; bảng quy đổi giữa các thang."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "CURRENT_STATE nói sáu trạng thái “do chủ dự án quy định” (tài liệu tự nói, không thấy lời gốc)."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LAP-DAO (LD-07)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-LT-012
    quan_he: trung-lap
  - id: TT-LD-008
    quan_he: ho-tro
gia_tri: "Là thang trạng thái đã được dùng thật trên toàn danh mục; ngăn việc coi merge hay test pass là nghiệm thu."
chuyen_hoa:
  kha_nang: cao
  huong: ["Thiên Tàng dùng S1–S6 làm trục chính, ánh xạ Tầng 0–6 và các bước LAP_DAO §7 thành trường phụ"]
chung_thuc: "Hai AI độc lập gán trạng thái cho cùng 30 mục; đo tỷ lệ khớp."
nhan: ["trạng thái", "nghiệm thu", "S1–S6", "quản trị"]
---
Khuôn TT-KU v0.1 dùng thang `phe_duyet.trang_thai` riêng; chưa có bảng quy đổi sang S1–S6 hay Tầng 0–6.
TT-LT-012 là thang Tầng 0–6 của Luyện Tâm: chồng một phần phạm vi với S1–S6 nên ghi `trung-lap`, dù hai thang không đồng nhất.
Danh mục dùng thang này là TT-LD-008. Khảo sát LAP-DAO §5(6) liệt kê việc có ba, bốn thang song song là một mâu thuẫn cần hồ sơ riêng.
