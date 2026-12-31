---
id: TT-TCO-008
ten: "'Người kể có thể bỏ sót' và năm câu hỏi lại: thắng trên AI, thua trên người"
loai: gia-thuyet
ma_goc: ["TCO-08", "G7", "G9", "G10"]
luan_diem: >-
  Khi chuyện đã được kể đủ, chọn việc nào không còn khó; chỗ khó là biết lời kể đang thiếu gì. Vòng I đưa ra một lời
  báo (người kể có thể bỏ sót) và danh mục năm chỗ nên hỏi lại; gói này giúp trợ lý AI lập kế hoạch tốt hơn trong mô
  phỏng. Vòng II bỏ gói này sau khi người sáng lập tự thử và thấy "như điền khảo sát".
nguon:
  - ref: "claude/amazing-brown-glst8v:design/research/the-co/04_PHUONG_PHAP_VA_PHEP_THU.md#G7, G9, G10"
    commit: "f1bb60c"
  - ref: "claude/amazing-brown-glst8v:design/research/the-co/05_BAN_GIAO.md#mục 1"
    commit: "f1bb60c"
  - ref: "claude/amazing-brown-glst8v:design/research/the-co-ii/01_HOI_CO.md#Gãy"
    commit: "f1bb60c"
bang_chung:
  - mo_ta: >-
      G7 trượt (67,9 so với 67,7, tối ưu 68,4). G10a +2,65 [1,19; 4,36] trên 40 chuyện dựng. G9 "hỏi cửa trước" cho kết
      quả âm. Đề và chấm đều do AI.
    kieu: ai-cham-ai
  - mo_ta: >-
      Lần tự thử của người sáng lập ("như điền khảo sát"): một người, không thuộc mẫu nghiên cứu, chỉ có trong tài liệu
      the-co-ii/01, khảo sát không kiểm được trên GitHub.
    kieu: tu-thuat
phan_chung:
  - "Vòng I tự nhận chưa biết cơ chế: lợi ích không tới từ chính các câu được hỏi."
  - "Ba công trình khác (Kiến Mệnh, Truyền Đạo) cũng vấp cùng một vấn đề biểu mẫu."
pham_vi: "Có thể còn dùng làm một dòng nhắc trong lời dặn hệ thống cho AI; không dùng làm biểu mẫu cho người."
do_tin_cay:
  muc: thap
  ly_do: "Thấp với dạng biểu mẫu; bằng chứng ủng hộ chỉ là AI chấm AI, phản chứng là trải nghiệm thật dù chỉ một người."
  chua_biet: "Lời báo và danh mục, cái nào tạo ra lợi ích."
phe_duyet:
  trang_thai: bi-bac
  bang_chung: >-
    Bị chính công trình bỏ ở vòng II (the-co-ii/01, bảng "Gãy"); đề cương 32 người thật bị tạm hoãn. Lời "tạm hoãn
    theo lệnh của người sáng lập" chỉ có trong tài liệu (the-co/06), không có trên GitHub.
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/THE-CO.md §4 (TCO-08)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-KM-002, quan_he: ho-tro}
gia_tri: "Kết quả âm có giá trị: điều giúp AI trong mô phỏng không tự chuyển thành điều người thật muốn dùng."
chuyen_hoa:
  kha_nang: thap
  huong:
    - "Chỉ còn một dòng nhắc trong lời dặn hệ thống cho AI"
chung_thuc: "Tách ba nhánh (chỉ lời báo, chỉ danh mục, cả hai), như vòng I tự đề xuất."
nhan: ["thế cơ", "kết quả âm", "biểu mẫu", "ai chấm ai"]
---
Trạng thái `bi-bac` ở đây nghĩa là bị chính công trình bác, không phải chủ dự án bác qua văn bản kiểm được.
Liên hệ TT-KM-002: Kiến Mệnh cũng thấy cách nghĩ có cấu trúc không thắng AI có cùng dữ kiện. Cả hai là bài học "thắng trên AI chưa phải thắng trên người".
Đề cương thay thế của vòng II (10–12 người, ba tuần, tung đồng xu giữ lại một nửa) chưa được duyệt (THE-CO §5.7).
