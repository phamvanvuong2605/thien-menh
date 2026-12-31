---
id: TT-LD-006
ten: Kiếp Thú sinh trưởng độc lập với hành vi đăng nhập
loai: quyet-dinh-thiet-ke
ma_goc: ["LD-06", "INV-06", "Hồ sơ chuyển hóa 2 (LAP-DAO §6)"]
luan_diem: >-
  Với cùng điều kiện thiên địa, số việc, cảnh giới, chuỗi đăng nhập hay thất hứa không được đổi quỹ đạo sinh trưởng của Kiếp Thú;
  chỉ chuẩn bị, phòng thủ, phong ấn, chiến đấu đổi kết quả đối đầu. Chưa cho phép hậu quả vĩnh viễn trên dữ liệu thật;
  phân biệt mất mát trong truyện với mất bản lưu.
nguon:
  - ref: "docs/lap-dao-so-phat-trien-2026-12-28:docs/LAP_DAO.md#5"
    commit: "ac00e40"
    ngay: "2026-12-28"
  - ref: "issue #60 issuecomment-8156634605"
  - ref: "PR #69"
    pr: 69
  - ref: "project:thien-tang/khao-sat/LAP-DAO.md#LD-06"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      Max/Astra báo đã kiểm "thêm/hoàn thành việc tại world clock cố định không đổi trạng thái Kiếp Thú". Bằng chứng kỹ thuật,
      tài liệu tự nói; khảo sát không chạy lại.
    kieu: tu-thuat
    nguon: "issue #60 issuecomment-8156634605; PR #69"
phan_chung:
  - >-
    GAME_VISION §1: "Game không trừng phạt sự vắng mặt… không biến việc quay lại thành món nợ". Kiếp Thú lớn lên cả khi vắng mặt,
    người vắng không chuẩn bị được, nên vắng mặt vẫn gây hệ quả gián tiếp dù quỹ đạo không phụ thuộc đăng nhập.
  - "Hậu quả “diệt vong, tha hương” là thay đổi lớn so với “thế giới không bỏ rơi họ”."
pham_vi: >-
  Sinh trưởng của Kiếp Thú và áp lực thế giới. Không áp dụng cho hậu quả vĩnh viễn trên dữ liệu thật.
do_tin_cay:
  muc: vua
  ly_do: "Vừa cho bất biến kỹ thuật; thấp cho tính tương thích với GAME_VISION."
  chua_biet: "Hậu quả “diệt vong, tha hương” giữ chân hay đẩy người chơi đi."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "LAP_DAO nằm trong PR #66 nháp; Thiên Uy PR #69/#72/#75 nháp, chưa nghiệm thu."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LAP-DAO (LD-06)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-SM-010
    quan_he: ho-tro
  - id: TT-LT-011
    quan_he: lam-ro
gia_tri: "Cho thế giới sức nặng (bài kiểm tra 1) mà không biến áp lực thành roi cho thói quen."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Hàm sinh trưởng thuần theo thời gian thế giới và điều kiện thiên địa, kèm bộ test bất biến công khai"
    - "Phần hậu quả “diệt vong, tha hương”: chưa nên thực thi cho tới khi Vương giải căng thẳng với GAME_VISION §1"
chung_thuc: >-
  Test thuộc tính (property-based) trên 1.000 chuỗi hành vi ngẫu nhiên: đổi số việc, chuỗi ngày, cảnh giới thì quỹ đạo không đổi.
nhan: ["kiếp thú", "thiên uy", "vắng mặt", "bất biến", "hồ sơ chuyển hóa"]
---
Luyện Tâm đưa nguyên tắc này thành `INV-06` và PA-05 "Thước đo Vách đá Bất biến".
TT-SM-010 ghi cùng nguyên tắc ở cấp toàn thế giới (sinh linh vận hành độc lập), có kiểm cô lập 9.600 giờ mẫu.
TT-LT-011 làm rõ phía tâm lý: kính sợ do đe dọa có thể sinh bất lực, nên áp lực cần đi kèm quyền làm chủ.
Trải nghiệm mong muốn theo khảo sát: quay lại sau 14 ngày thì Kiếp Thú lớn hơn, nhưng không bị phạt vì đã vắng.
