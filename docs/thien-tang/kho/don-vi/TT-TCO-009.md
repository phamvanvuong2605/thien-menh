---
id: TT-TCO-009
ten: "Cơ của một ngày là hai dòng đã ghi mà chưa ai đặt cạnh nhau"
loai: phat-hien
ma_goc: ["TCO-09"]
luan_diem: >-
  Cơ là nơi ba điều gặp nhau: có thứ sắp không quay lại được, việc cần làm lúc này còn nhỏ, và người trong cuộc chưa
  thấy hai điều ấy dính với nhau. Thấy chỗ ấy cần hiểu nghĩa câu chữ nên luật không làm được, AI mạnh thì làm được.
  Không có AI, sản phẩm chỉ nên làm thay đổi nhỏ nhất: ghi thêm "Mai là hạn" trên hàng việc sót.
nguon:
  - ref: "claude/amazing-brown-glst8v:design/research/the-co-ii/00_KET_LUAN.md"
    commit: "f1bb60c"
  - ref: "claude/amazing-brown-glst8v:design/research/the-co-ii/05_KET_QUA.md"
    commit: "f1bb60c"
  - ref: "claude/amazing-brown-glst8v:design/research/the-co-ii/06_BAN_GIAO.md#§1"
    commit: "f1bb60c"
  - ref: "claude/amazing-brown-glst8v:design/research/the-co-iii/04_CHUYEN_GIAO.md#Phiếu riêng cho Dòng ngày"
    commit: "f1bb60c"
  - ref: "docs/md3-chiem-cot-research:design/research/md3-chiem-cot/LAB01_BAO_CAO.md#§0 phát hiện 3"
    commit: "79360e7"
bang_chung:
  - mo_ta: >-
      48 lần mở sổ do AI viết đề, AI chấm: AI lớn trúng 11/12 cảnh nên nói, lỡ lời 0/12 cảnh nên im; luật chỉ được 4/14.
      Với AI nhỏ, ba câu tự hỏi nâng số câu đáng nói lên 8/8 (chấm lại 7/6). Con số 24/26 của bản 4 đã bị rút vì sai phép đếm.
    kieu: ai-cham-ai
  - mo_ta: "OULAD: 55% nộp sát hạn; nhịp riêng tương quan 0,44 nhưng chỉ giảm sai số 5–10%."
    kieu: nguoi-that
phan_chung:
  - "Với mô hình mạnh, khung Thế Cơ không thêm được gì."
  - "AI đọc sổ đụng tới riêng tư và chi phí; vòng III ghi phần này chưa được duyệt."
  - "Tài liệu ghi: chưa ai ngoài đời dùng thử."
pham_vi: >-
  Phần "Mai là hạn" áp cho Dòng ngày không cần AI. Phần AI đọc cả sổ chưa nên thực thi khi chưa có quyết định về riêng
  tư, mô hình và người trả phí.
do_tin_cay:
  muc: thap
  ly_do: "Thấp đến vừa: trực giác và kỷ luật tự phản biện tốt, nhưng chưa có người dùng thật; bằng chứng chính là AI chấm AI."
  chua_biet: "Một câu đúng lúc có làm ai sống khác đi không (vòng II tự ghi chưa biết)."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >-
    the-co-iii/04 ghi phiếu "Mai là hạn" là "theo quyết định của chủ dự án, đây là cải tiến riêng biệt"; câu này chỉ có
    trong tài liệu, khảo sát không kiểm được. Phần AI đọc sổ chưa duyệt.
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/THE-CO.md §4 (TCO-09)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-TCO-001, quan_he: lam-ro}
  - {id: TT-TCO-007, quan_he: ho-tro}
  - {id: TT-KM-002, quan_he: ho-tro}
gia_tri: "Cho một thay đổi rẻ nhất, không cần AI, để thử ý tưởng Thế–Cơ trên người thật."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "A: ghi 'Mai là hạn' và đưa hàng ấy lên đầu (khoảng ba dòng mã); về sau đánh dấu việc đã gửi đi và đang chờ người khác"
    - "Chưa nên: AI đọc cả sổ"
chung_thuc: "Tung đồng xu theo từng lần đủ điều kiện, so tỉ lệ xong trước hạn giữa hai bên (thử nghiệm rẻ nhất của cụm)."
nhan: ["thế cơ", "dòng ngày", "mai là hạn", "riêng tư"]
---
Hồ sơ chuyển hóa: THE-CO §6.3 "Hạn trên hàng việc sót và cửa của người".
Vòng II còn liệt kê sáu lỗi của Dòng ngày (ví dụ `dayMove` ghi đè ngày cũ), đã báo nhưng chưa ai nhận; lab vòng II phụ thuộc nhánh `claude/pensive-brown-4mxjs7@3b68f03` (PR #71).
Phần AI đọc sổ "chưa nên thực thi" theo khảo sát: chưa có quyết định về riêng tư, mô hình và người trả phí; bằng chứng chỉ là AI chấm AI.
