---
id: TT-KM-008
ten: Quy trình kiểm định khóa trước, đối chứng mạnh, ghi trượt là trượt
loai: quyet-dinh-thiet-ke
ma_goc: ["KM-08"]
luan_diem: >-
  Cụm Kiến Mệnh / Tri Nhân có quy trình nghiên cứu tốt nhất khảo sát thấy: cổng được khóa trước khi viết mã; nhật ký thay đổi chỉ thêm dòng;
  đối chứng không yếu ("lời nhắc có cấu trúc", "chia nhỏ, kẹt thì mượn", "AI cùng dữ kiện"); đề do tác nhân khác viết, có holdout;
  có phản biện khoa học độc lập và tài liệu được sửa theo phản biện.
nguon:
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/01-HOP-DONG-KIEM-DINH.md"
    ngay: "2026-12-29"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/10-KHAO-SAT-VA-CONG-KIEM.md#5–6"
    commit: "8396029"
  - ref: "claude/project-thread-x0ya3g:design/research/tn1/01_HOP_DONG_KIEM_DINH.md#4, 6"
    commit: "dc42391"
    ngay: "2026-12-17"
  - ref: "claude/project-thread-x0ya3g:design/research/tn2/02_KET_QUA_KIEM_DINH.md#4"
    commit: "7a14d18"
    ngay: "2026-12-17"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/nghien-cuu-ii/PHAN-BIEN-HO-SO-11.md"
    commit: "8396029"
  - ref: "project:thien-tang/khao-sat/KIEN-MENH.md#KM-08"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Số liệu vòng 2 trong thông điệp commit 8396029 khớp với điểm thô (khảo sát tính lại)."
    kieu: kiem-lai
  - mo_ta: "TN2 khai rõ các lần chạy holdout bị nhiễm; PHAN-BIEN liệt kê nguồn khớp và nguồn lệch (16 lỗi nói quá nguồn)."
    kieu: kiem-lai
phan_chung:
  - "Mọi “người” đều là mô hình, nên có rủi ro vòng lặp."
  - "TN tự nhận thế giới giả lập “do chính Claude viết”."
  - "Quy trình này không bù được việc thiếu người thật."
pham_vi: "Mọi công trình AI có mô phỏng hoặc chấm bằng AI."
do_tin_cay:
  muc: cao
  ly_do: "Cao về chất lượng quy trình (khảo sát đối chiếu số liệu và phản biện)."
  chua_biet: "Một công trình khác có tái dùng được khuôn này mà không cần giải thích lại không."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Khảo sát ghi: không cần duyệt riêng, đây là cách làm. Chưa có lời của Vương."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát KIEN-MENH (KM-08)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-KM-002
    quan_he: ho-tro
gia_tri: "Khuôn “hợp đồng kiểm định” kế thừa được ngay cho mọi công trình AI và cho chính Thiên Tàng."
chuyen_hoa:
  kha_nang: cao
  huong: ["Mẫu chuẩn “hợp đồng kiểm định” cho mọi công trình AI"]
chung_thuc: "Xem một công trình mới có tái dùng được khuôn này mà không cần giải thích lại hay không."
nhan: ["quy trình", "khóa trước", "đối chứng", "holdout", "phản biện"]
---
Điểm đọc đầu tiên: `docs/kien-menh/01-HOP-DONG-KIEM-DINH.md` (hợp đồng G1–G7) và `tn1/01_HOP_DONG_KIEM_DINH.md`.
Khảo sát nhắc một chỗ lệch: dù quy trình tốt, cụm vẫn sót báo K4 vế hai trượt (TT-KM-002) và dẫn hồ sơ 14 không tồn tại.
Liên hệ khảo sát nêu: Thiên Tàng (khuôn hồ sơ tri thức), mọi cụm có mô phỏng.
