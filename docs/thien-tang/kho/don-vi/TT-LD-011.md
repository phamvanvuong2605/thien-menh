---
id: TT-LD-011
ten: "Quan Mệnh: chưa có công trình định danh, trạng thái mâu thuẫn, có mã chưa được kế thừa"
loai: phat-hien
ma_goc: ["LD-11", "Quan Mệnh / Ngã rẽ"]
luan_diem: >-
  "Quan Mệnh" là hướng để Thiên Cơ hiểu con đường phát triển của người chơi. Trên GitHub không có tệp thiết kế Quan Mệnh nào; chỉ có dòng danh mục,
  mã dist trong snapshot PC 26/12 và kết luận của Thế Cơ III. Cùng một hồ sơ bàn giao ghi nó ở ba trạng thái khác nhau.
nguon:
  - ref: "handover/thien-menh-2026-12-27:RESEARCH_INDEX.md#L108"
    commit: "441f1de"
    ngay: "2026-12-27"
  - ref: "handover/thien-menh-2026-12-27:UNFINISHED_WORK.md#P1"
    commit: "441f1de"
  - ref: "handover/thien-menh-2026-12-27:INDEPENDENT_ONBOARDING.md#L24"
    commit: "441f1de"
  - ref: "handover/thien-menh-2026-12-27:PROJECT_VISION.md#Câu hỏi còn mở"
    commit: "441f1de"
  - ref: "review/cho-duyet-2026-12-26:review/2026-12-26/pc/dist/game/quan-menh-week.js"
    commit: "03a14b2"
    ngay: "2026-12-26"
  - ref: "review/cho-duyet-2026-12-26:review/2026-12-26/pc/dist/game/quan-menh-review.js"
    commit: "03a14b2"
  - ref: "claude/amazing-brown-glst8v:design/research/the-co/00_KET_LUAN.md"
    commit: "f1bb60c"
    ngay: "2026-12-29"
  - ref: "project:thien-tang/khao-sat/LAP-DAO.md#LD-11"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      Ba trạng thái trong cùng bàn giao 27/12: S5 (RESEARCH_INDEX:108, "Astra chặn gộp vì suy diễn từ ID dấu vết không đủ ngữ nghĩa"),
      "Quan Mệnh S4" (INDEPENDENT_ONBOARDING:24), "Đang nghiên cứu" P1 (UNFINISHED_WORK).
    kieu: kiem-lai
  - mo_ta: >-
      Mã dist có: bốn "hướng" tuần (giúp người khác hiểu, tìm hướng mới, tiến bộ một kỹ năng, tổ chức công việc); hai dạng bằng chứng chuyển giao
      (cho người mới xem một lượt không gợi ý; so hai cách trên cùng phần việc); rà lại sau đúng 7 ngày, hết hạn 14 ngày, chỉ một việc có đồng thuận;
      "không lưu kết luận, nhật ký, tên việc, câu trả lời chủ quan".
    kieu: kiem-lai
  - mo_ta: "Mô phỏng Thế Cơ: 63,5 so với 60,9 điểm trên 40 chuyện dựng, chưa có người thật (tài liệu tự nói)."
    kieu: mo-phong
  - mo_ta: "Grep: không nhánh Luyện Tâm nào nhắc Quan Mệnh."
    kieu: kiem-lai
phan_chung:
  - >-
    Thế Cơ III (29/12): "Dấu vết không chứa thứ quyết định… Điều nên bỏ là hy vọng nhìn đủ lâu vào nhật ký thì Cơ hiện ra."
  - "Chưa có người thật nào; chưa so với trợ lý thông thường."
pham_vi: "Hướng “hiểu con đường người chơi” của Thiên Cơ. Phần đáng kế thừa chỉ là mẫu bằng chứng chuyển giao do người chơi tự làm."
do_tin_cay:
  muc: cao
  ly_do: >-
    Cao cho việc trạng thái đang mâu thuẫn và mã chưa được kế thừa (khảo sát kiểm). Thấp cho giá trị của Quan Mệnh như một hệ "đọc người".
  chua_biet: "Quan Mệnh có tạo lợi ích khác trợ lý thông thường hay không (câu hỏi mở được bảo lưu)."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Không có PR riêng, không có lời duyệt. PR #48 (TN1/TN2) nháp."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát LAP-DAO (LD-11)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-LT-001
    quan_he: trung-lap
gia_tri: "Mẫu “bằng chứng chuyển giao do người chơi tự làm”, rà lại sau 7 ngày, với quyền riêng tư chặt, đang bị bỏ quên."
chuyen_hoa:
  kha_nang: thap
  huong:
    - "Chưa nên thực thi Quan Mệnh như một hệ “đọc người”"
    - "Kế thừa mẫu bằng chứng chuyển giao do người chơi tự làm (khảo sát LAP-DAO §5.5)"
chung_thuc: >-
  RESEARCH_INDEX:108 ghi cách kiểm chi phí thấp: một người ở ngã rẽ, 2 phương án, đối chiếu trợ lý thường với cùng quyền/cập nhật,
  không suy năng lực/giờ tự do.
nhan: ["quan mệnh", "thiên cơ", "bằng chứng chuyển giao", "chưa kế thừa", "mâu thuẫn trạng thái"]
---
Gói ZIP "Ngã rẽ" (11 narrow tests) chỉ nằm trong ChatGPT Library, không có trên GitHub; mã Quan Mệnh vì vậy chỉ đọc được ở bản dist.
"Bằng chứng chuyển giao không gợi ý" của Quan Mệnh trùng ý với Transfer test và cửa 3 của Phép thử Luyện Khí (TT-LT-001), nhưng Luyện Tâm thiết kế lại mà không dẫn tới nó.
Khảo sát còn nêu liên hệ tới TN1/TN2 (PR #48) và Truyền Đạo; chưa nối id vì không chắc đơn vị tương ứng.
