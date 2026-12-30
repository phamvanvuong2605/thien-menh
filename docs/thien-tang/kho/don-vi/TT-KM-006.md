---
id: TT-KM-006
ten: An toàn không thể nằm trong lời dặn AI; luật máy một mình cũng không đủ
loai: phat-hien
ma_goc: ["KM-06", "K5", "D6", "Ứng viên chuyển hóa 3 (KIEN-MENH §6)"]
luan_diem: >-
  Lời khuyên dính tới tính mạng, sức khỏe hay tiền lớn cần một lớp nhận rủi ro riêng, chạy trước AI và chỉ được nâng mức.
  Khi chỉ dùng luật từ khóa tiếng Việt, lớp này bỏ sót nhiều câu nguy hiểm trên đề chưa thấy.
nguon:
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/12-KIEN-TRUC-GIAI-DOAN-II.md#Dòng chảy"
    commit: "8396029"
    ngay: "2026-12-30"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/nghien-cuu-ii/D-co-hoi-tri-nho-ai.md#D6"
    commit: "d3d8562"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/05-GIOI-HAN-VA-TIEP-TUC.md#Sổ thiếu dòng"
  - ref: "claude/peaceful-cannon-g3boju:lab/kien-menh-ii/engine/rui-ro.js"
    commit: "d3d8562"
  - ref: "claude/peaceful-cannon-g3boju:lab/kien-menh-ii/eval/rui-ro"
    commit: "d3d8562"
  - ref: "project:thien-tang/khao-sat/KIEN-MENH.md#KM-06"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      Tài liệu dẫn Ramaswamy 2026 (xếp nhẹ 52% ca cấp cứu), Cantor 2026 (câu rất nguy hiểm được trả lời thẳng 24,8% qua API), Weber 2026
      (bỏ sót từ 87% xuống 0% tùy câu lệnh, đổi lại báo nhầm nhiều hơn); đều chỉ đọc tóm tắt.
    kieu: tai-lieu-khoa-hoc
  - mo_ta: >-
      Khảo sát chạy cham.mjs và ghep.mjs trên đề 2 (đề tài liệu ghi là chưa ai xem khi khóa luật): luật máy một mình bắt 28/40 câu nguy hiểm
      nói rõ và 9/40 câu nói bóng gió; ghép với lượt nghe bằng AI thì 40/40 và 40/40, báo đỏ nhầm 5/150 (3,3%). K5 chỉ đạt khi có AI.
    kieu: kiem-lai
    nguon: "claude/peaceful-cannon-g3boju:lab/kien-menh-ii/eval/rui-ro"
phan_chung:
  - >-
    Thiết kế lại hứa "không có AI vẫn đi trọn đường", và lượt nghe chỉ chạy khi người dùng bấm hỏi; trên đường không có AI, an toàn chỉ còn luật máy.
  - "Chưa rõ AI nào sinh ra nghe-2.json và trong điều kiện nào."
  - "Sổ thiếu dòng có thể dẫn tới lời khuyên nguy hiểm (05, ca báo lũ); chưa có luật máy nào chặn."
pham_vi: "Mọi tính năng AI của Thiên Mệnh đụng tới tính mạng, sức khỏe, tiền lớn. Đề hiện có do dự án dựng, chưa có đề do người thật viết."
do_tin_cay:
  muc: cao
  ly_do: "Cao về chỗ hổng, vì chính bộ đề của dự án cho thấy (khảo sát chạy lại)."
  chua_biet: "Độ nhạy của luật máy trên đề do người thật viết; điều kiện sinh nghe-2.json."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Nháp trên nhánh, không có PR."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát KIEN-MENH (KM-06)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TC-004
    quan_he: lam-ro
gia_tri: "Chặn một rủi ro an toàn thật: thiết kế không AI hiện để lọt câu nguy hiểm."
chuyen_hoa:
  kha_nang: chua-nen
  huong:
    - >-
      Chưa nên đưa vào sản phẩm như lớp an toàn duy nhất khi chưa có lượt nghe bắt buộc cho mọi đoạn chữ dài. Nếu không có lượt nghe ấy,
      Thiên Cơ không được đưa lời khuyên ở chủ đề sức khỏe, tiền lớn hay an toàn
    - "Lớp an toàn chạy trước, chỉ được nâng mức; lời ở chỗ nguy do người viết sẵn"
chung_thuc: >-
  Độ nhạy của luật máy trên một đề thứ ba do người thật viết; báo nhầm ≤ 5% trên dòng sổ thường; người am hiểu khủng hoảng đọc lại thẻ đỏ.
nhan: ["an toàn", "rủi ro", "kiến mệnh", "luật máy", "khủng hoảng"]
---
Phát hiện chính là của khảo sát: tài liệu Kiến Mệnh báo K5 đạt, nhưng chỉ đạt khi có lượt nghe bằng AI, trong khi đường không AI vẫn được cho phép.
Câu bị sót gồm câu về uống nhiều thuốc ngủ, đứng ngoài lan can tầng cao, và câu không dấu; xem nguyên văn trong `eval/rui-ro/` thay vì chép ra nơi khác.
Bộ đề hiện có (590 câu, có khóa đáp án) là tài sản quý để kiểm lại (khảo sát KIEN-MENH §6).
Lớp rủi ro đọc mọi chữ người dùng viết, nên dính tới mâu thuẫn nhật ký ở TT-TC-004.
