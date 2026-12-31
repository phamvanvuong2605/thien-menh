---
id: TT-TC-001
ten: Ngày quá tải vỡ vì cố làm quá sức; đòn bẩy chính là bớt cam kết có đồng ý
loai: gia-thuyet
ma_goc: ["TC-01", "TN2 K1", "M2", "Ứng viên chuyển hóa 2 (KIEN-MENH §6)"]
luan_diem: >-
  Trong mô phỏng, ngày trượt chủ yếu do cố nhận quá sức (+163 phút/ngày), không phải do ước thời gian sai (+21). Xếp lịch giỏi hơn không cứu được.
  Thứ cứu được là Thiên Cơ nhận ra khi sắp lại không còn đủ, rồi đề nghị buông, thu nhỏ hoặc xin lùi, với sự đồng ý của người chơi cho từng mục.
nguon:
  - ref: "claude/project-thread-x0ya3g:design/research/tn2/00_KET_LUAN.md#1, 3"
    commit: "7a14d18"
    ngay: "2026-12-17"
  - ref: "claude/project-thread-x0ya3g:design/research/tn2/02_KET_QUA_KIEM_DINH.md#1, 2"
    commit: "7a14d18"
  - ref: "claude/project-thread-x0ya3g:design/research/tn1/00_KET_LUAN.md#4"
    commit: "dc42391"
  - ref: "PR #48"
    pr: 48
  - ref: "project:thien-tang/khao-sat/KIEN-MENH.md#TC-01"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      K1 trên holdout: vỡ cam kết không chủ ý ở TN2 là 7, TN1 là 15, phổ thông có đệm là 27; bản cắt bỏ phần giảm cam kết quay về 15.
      Hạn cứng không bao giờ bị tự hoãn (M2 đạt). M1, M3c, M4 trượt ở người quá tải kinh niên. Tài liệu tự nói; khảo sát không chạy lại mô phỏng.
    kieu: mo-phong
  - mo_ta: "Khảo sát chạy kiểm thử lab/tn1: 23/23 đạt (kiểm mã, không kiểm luận điểm)."
    kieu: kiem-lai
  - mo_ta: "Nền khoa học (planning fallacy, mere urgency): chỉ Zhu 2018 và Dietvorst 2018 được kiểm trong phiên."
    kieu: tai-lieu-khoa-hoc
phan_chung:
  - "Cả 11 persona và nguyên nhân ẩn của chúng đều do Claude viết."
  - "Người quá tải kinh niên (P8, P11): M3c và M4 trượt."
pham_vi: "Ngày quá tải (“ngày 16 giờ”) và Dòng ngày. Chưa có người thật nào thử."
do_tin_cay:
  muc: vua
  ly_do: "Vừa về hướng, vì phép cắt bỏ cho kết quả rõ; thấp về độ lớn."
  chua_biet: "Lợi ích của bớt cam kết trên người thật."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >-
    PR #48 mở, nháp; RESEARCH_INDEX@441f1de xếp S3. Body PR do Claude viết ghi "Chủ dự án duyệt bảo lưu TN1 và yêu cầu giữ PR 48 không merge";
    đó là lời tác nhân, chỉ nằm trên nhánh, và chỉ nói về bảo lưu.
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát KIEN-MENH (TC-01)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-LT-002
    quan_he: ho-tro
gia_tri: "Giảm việc trễ hạn mà không ai chọn bỏ; là câu hỏi “ngày 16 giờ” của dự án."
chuyen_hoa:
  kha_nang: vua
  huong:
    - >-
      Thẻ "Bớt cam kết" trong Dòng ngày, áp dụng qua lệnh có hoàn tác: khi bảy ngày tới vượt sức, Thiên Cơ nói thẳng và đưa phương án buông,
      thu nhỏ hoặc xin lùi; hạn cứng không bao giờ tự dời; ngày 16 giờ thành ngày làm được trong ≤ 3 thao tác, kèm cái giá được nói rõ
    - "Điều kiện: RFC plannedDay và released (tn2/03) cùng phản biện của Max trước khi đụng bản lưu"
chung_thuc: >-
  Chủ dự án dùng 14 ngày trên bản sao dữ liệu của mình bằng bản độc lập đã có; đo việc trễ hạn không chủ ý, số đề xuất bị bác và lý do,
  và câu "mai có mở lại không". Điều kiện loại đã viết sẵn ở tn1/00 §7.1.
nhan: ["thiên cơ", "tri nhân", "ngày 16 giờ", "bớt cam kết", "mô phỏng"]
---
Khảo sát nêu trùng nhiều với Dòng ngày (HỘI THẨM), các gói Thủ Xả TX1–3 và "Nhận thêm việc" (RESEARCH_INDEX mục E), Khai Nguyên PR #71; chưa nối id vì không chắc đơn vị tương ứng.
TT-LT-002 (Luyện Tâm) dẫn lại chính phép cắt bỏ TN2 (+163 phút/ngày) làm căn cứ cho Thiên Luật nhẹ.
"Thử thật 14 ngày" được đề nghị từ 17/12; khảo sát không thấy dấu vết việc thử đã diễn ra.
