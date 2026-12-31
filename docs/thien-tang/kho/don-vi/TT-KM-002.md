---
id: TT-KM-002
ten: Cách nghĩ của Kiến Mệnh không thắng AI có cùng dữ kiện
loai: phat-hien
ma_goc: ["KM-02", "G3", "K1–K4"]
luan_diem: >-
  Cả hai giai đoạn cho cùng một kết quả âm. Ở lần gặp đầu, Kiến Mệnh I thua AI trò chuyện giỏi. Ở Kiến Mệnh II, khi AI thường được cấp đúng
  dữ kiện mà Kiến Mệnh II có, nó ngang hoặc hơn Kiến Mệnh II.
nguon:
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/04-KIEM-DINH-VA-BANG-CHUNG.md#Ba vòng G3"
    ngay: "2026-12-29"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/10-KHAO-SAT-VA-CONG-KIEM.md#5 Cổng"
    commit: "8396029"
    ngay: "2026-12-30"
  - ref: "claude/peaceful-cannon-g3boju:lab/kien-menh-ii/eval/nam-nhanh/vong-1"
    commit: "d3d8562"
  - ref: "claude/peaceful-cannon-g3boju:lab/kien-menh-ii/eval/nam-nhanh/vong-2"
    commit: "8396029"
  - ref: "claude/peaceful-cannon-g3boju commit 777b9c7, 8396029 (thông điệp commit)"
  - ref: "project:thien-tang/khao-sat/KIEN-MENH.md#KM-02"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "G3 trượt cả ba vòng: được chọn 0/24, 0/24, 2/24 (tài liệu tự nói)."
    kieu: ai-cham-ai
  - mo_ta: >-
      Khảo sát chạy lại cham.mjs tinh trên điểm thô. Vòng 1 (T1–T10): K1 thắng bản I 6/10, K2 thắng AI thường 8/10, K3 thắng AI cùng dữ kiện 3/10;
      hạng trung bình II 3,20, AI cùng dữ kiện 1,97, AI cộng nhật ký 1,90. Vòng 2 (T11–T20, viết lại lời dặn trước khi mở đề): K1 10/10, K2 8/10,
      K3 5/10 (cổng cần 6); hạng II 2,07, AI cùng dữ kiện 2,17, AI cộng nhật ký 2,10; hai giám khảo cùng chiều ở 94% và 91% số cặp.
    kieu: kiem-lai
    nguon: "claude/peaceful-cannon-g3boju:lab/kien-menh-ii/eval/nam-nhanh/cham.mjs"
  - mo_ta: >-
      K4 vế hai trượt ở cả hai vòng mà không văn bản nào báo: số điều bịa về người dùng của nhánh II là 3 rồi 5, của nhánh "AI cùng dữ kiện"
      là 0 rồi 0; cổng đòi "không nhiều hơn nhánh (2)".
    kieu: kiem-lai
phan_chung:
  - "Giám khảo, người đóng vai và người viết đề đều là mô hình."
  - "Ba vòng ba giám khảo vẫn là cỡ mẫu nhỏ."
pham_vi: "So sánh “cách nghĩ” của Kiến Mệnh với AI có cùng dữ kiện, trên đề mô phỏng. Không nói gì về người thật."
do_tin_cay:
  muc: cao
  ly_do: "Cao đối với kết luận âm: lặp lại qua 5 vòng, có đối chứng mạnh, cổng khóa trước, khảo sát tính lại điểm thô."
  chua_biet: "Kết quả đọc lạnh K4–K9 (hồ sơ 14 được dẫn nhưng không có ở 8396029)."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Nháp trên nhánh, không có PR, không có lời của Vương."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát KIEN-MENH (KM-02)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TC-002
    quan_he: ho-tro
  - id: TT-TCO-008
    quan_he: ho-tro
  - id: TT-KM-008
    quan_he: ho-tro
gia_tri: "Kết quả âm có giá trị: không đầu tư Thiên Cơ như một bộ não khuyên hay hơn AI."
chuyen_hoa:
  kha_nang: cao
  huong: ["Thiên Cơ được đầu tư như người giữ dữ kiện và bộ lọc an toàn, không như bộ não khuyên"]
chung_thuc: "Giữ nhánh đối chứng “AI cùng dữ kiện” trong mọi lần kiểm sau này."
nhan: ["kiến mệnh", "kết quả âm", "đối chứng", "ai chấm ai", "báo cáo sót"]
---
Phát hiện của khảo sát: K4 vế hai trượt ở cả hai vòng nhưng không văn bản nào của Kiến Mệnh báo; hồ sơ 14 được dẫn nhưng không tồn tại ở `8396029`.
Kết quả vòng 2 chỉ nằm trong thông điệp commit `8396029`; khảo sát đối chiếu với điểm thô thấy khớp.
Nguồn khoa học cùng chiều: Schimpf 2026 (AI không hơn bảng hỏi có cấu trúc), D3 trong nghiên cứu II.
TT-TCO-008 ghi một kết quả cùng dạng ở Thế Cơ: thắng trên AI, thua trên người.
