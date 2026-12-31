---
id: TT-TCO-010
ten: "Kiến Cơ chỉ chơi được ở nơi game hiểu trọn luật: thế giới của chính nó"
loai: phat-hien
ma_goc: ["TCO-10"]
luan_diem: >-
  Thiên Mệnh có thể tự có năng lực Thế–Cơ mà không cần AI, nhưng chỉ trong thế giới của nó, nơi chạy lại được và so
  được phản thực tế: thế giới tự chạy lại rồi mới kể việc nào đã làm nên kết quả. Một nơi Kiến Cơ cần đủ bốn thứ: một
  cửa chỉ mở khi đủ điều kiện; điều kiện cần thời gian mới thành; vài lời giải đều hợp lý nhưng chỉ một đúng; và một
  ngả không ai trong thế giới nhắc tới.
nguon:
  - ref: "claude/amazing-brown-glst8v:design/research/the-co-iii/00_KET_LUAN.md"
    commit: "f1bb60c"
  - ref: "claude/amazing-brown-glst8v:design/research/the-co-iii/04_CHUYEN_GIAO.md"
    commit: "f1bb60c"
  - ref: "claude/amazing-brown-glst8v:design/research/the-co-iii/05_PHAN_BIEN.md"
    commit: "f1bb60c"
  - ref: "claude/amazing-brown-glst8v:lab/the-co-iii/khuc-suoi-hac-bo.html"
    commit: "f1bb60c"
bang_chung:
  - mo_ta: >-
      189 thung lũng mô phỏng: người để ngỏ nhiều lời giải đưa được hạc về 95%, người theo điều mình tin nhất 49%, người
      tin sai mà không sửa được 0%. Đã rút kết luận chính của bản nháp ("hiểu sai mà tính toán thì tệ hơn chạm bừa").
    kieu: mo-phong
  - mo_ta: "Ba phiên AI phản biện (05_PHAN_BIEN)."
    kieu: ai-cham-ai
  - mo_ta: >-
      Nguồn ngoài có DOI, phần lớn đọc qua tóm tắt. Người khảo sát kiểm ngẫu nhiên một nguồn bất thường: việc rút bài
      Ariely & Wertenbroch 2002 tháng 9/2026 là có thật (Retraction Watch, SAGE).
    kieu: kiem-lai
phan_chung:
  - "Lời giải đúng luôn nằm trong ba lẽ của người thôn, còn đời thì không cho trước danh sách ấy."
  - "Bấm bừa vẫn hay ra kết quả (128/150)."
  - "Chưa người thật nào chơi thử."
pham_vi: >-
  Nguyên lý dựng nơi chốn trong thế giới game. Không được hứa chuyển giao sang đời, vì GAME_VISION §4 cấm game tự xác
  nhận người chơi đã trưởng thành.
do_tin_cay:
  muc: vua
  ly_do: "Vừa với tư cách nguyên lý dựng thế giới; chưa biết gì về trải nghiệm."
  chua_biet: "Người chơi có thấy mình kiến tạo hay chỉ làm theo lời nhờ."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >-
    Đang chờ chủ dự án quyết câu hỏi tài liệu đặt ra: "có muốn thế giới Thiên Mệnh có những nơi như khúc suối này không".
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/THE-CO.md §4 (TCO-10)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-TCO-003, quan_he: lam-ro}
gia_tri: "Cách duy nhất trong cụm để Thế–Cơ chạy không cần AI mà vẫn được quyền kể công."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "B: engine/the.js (khoảng 90 dòng) cho công trình dựng thế giới, kèm bốn điều kiện và bốn nguyên tắc kể"
chung_thuc: >-
  8–12 người chơi 2–3 năm trong game; đo tỉ lệ tự ghép đúng so với nền bấm bừa (128/150 trong 8 năm mô phỏng); phỏng vấn
  mở "bạn thấy mình kiến tạo hay làm theo lời nhờ?"; đo sức nhớ câu chuyện sau một tuần. Cần chủ dự án duyệt việc mời người.
nhan: ["thế cơ", "dựng thế giới", "phản thực tế", "khúc suối hạc bỏ"]
---
Hồ sơ chuyển hóa: THE-CO §6.2 "Nơi Kiến Cơ trong thế giới", khảo sát khuyên "thử với người trước khi nhân rộng".
Liên quan tới Hóa Đạo (PR #82), Tây Lĩnh (PR #38/#39) và GAME_VISION §2 "mục tiêu mở ra điều đáng tò mò"; khảo sát chưa gán mã kho cho các liên hệ này.
Nguyên mẫu `lab/the-co-iii/khuc-suoi-hac-bo.html` chưa được chạy trong khảo sát; chỉ đọc tên tệp và tiêu đề.
