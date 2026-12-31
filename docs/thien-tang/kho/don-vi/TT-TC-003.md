---
id: TT-TC-003
ten: "Tinh Bàn NC2: phản chiếu ipsative không phán xét; cái duy nhất vào main là trường hour"
loai: quyet-dinh-thiet-ke
ma_goc: ["TC-03", "NC2"]
luan_diem: >-
  Thiên Cơ ban đầu là một vật trong thế giới, phiến tinh đồ ở hiên Nhà Lữ Khách. Nó tự so người chơi với chính họ trong 28 ngày, có ngưỡng dữ liệu cứng
  cho mỗi "quẻ", không dùng chuỗi ngày, không dùng điểm, không có NPC bình phẩm. Phần duy nhất vào main là trường giờ `hour`, hiện chưa được dùng.
nguon:
  - ref: "PR #44"
    pr: 44
    ngay: "2026-12-10"
  - ref: "exp/nc2-thien-co:lab/nc2/thien-co.html"
    commit: "a1ea5cf"
    ngay: "2026-12-10"
  - ref: "PR #46"
    pr: 46
    ngay: "2026-12-10"
  - ref: "main:game/focus.js#L119"
    commit: "8b89d65"
  - ref: "main:game/storage.js#L54"
    commit: "8b89d65"
  - ref: "main:ui/views.js#L141"
    commit: "8b89d65"
  - ref: "project:thien-tang/khao-sat/KIEN-MENH.md#TC-03"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      PR dẫn Harkin 2016 (138 thí nghiệm, d = 0,40), Kluger & DeNisi 1996, Etkin 2016, Webb 2013, Silverman & Barasch 2023, Consolvo 2009;
      khảo sát không kiểm lại.
    kieu: tai-lieu-khoa-hoc
  - mo_ta: >-
      Bản mẫu chạy hoàn toàn trong RAM, 0 lệnh localStorage. Main có hour 0–23, công tắc noHours, nút "Xoá giờ đã ghi", kiểm thử tests/hours.test.js,
      và câu hứa "để sau này Thiên Cơ đọc được nhịp ngày của bạn". Không có engine Thiên Cơ nào trên main.
    kieu: kiem-lai
phan_chung:
  - >-
    Codex 01: "Giờ kết thúc… không cho biết giờ bắt đầu hay hiệu suất. Thiếu chứng cứ để khuyên người chơi nên làm việc vào giờ nào";
    Codex đề nghị tạm ngừng "suy luận năng suất từ giờ hoàn thành".
  - "Ngưỡng ≥ 12 lượt của NC2 chưa được thử bằng mô phỏng quy luật giả (TT-KM-009)."
pham_vi: "Cách trình bày phản chiếu về hành vi của người chơi; dữ liệu giờ trên main."
do_tin_cay:
  muc: vua
  ly_do: "Vừa về nguyên tắc trình bày; thấp về giá trị của từng quẻ."
  chua_biet: "Quẻ nào đứng được khi kiểm quy luật giả; giờ hoàn thành có ích cho người chơi không."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >-
    NC2 là S3, PR #44 mở, nháp, không có câu duyệt. Riêng trường hour đã merge vào main qua PR #46 ngày 10/12; merge là sự kiện git,
    khảo sát không thấy câu "nghiệm thu".
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát KIEN-MENH (TC-03)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-KM-009
    quan_he: mau-thuan
gia_tri: "Thiên Cơ như một vật trong thế giới, không NPC bình phẩm; và một lời hứa dữ liệu trên main đang chờ được giữ hoặc rút."
chuyen_hoa:
  kha_nang: thap
  huong:
    - "Main đang ghi hour mà không ai dùng: cần quyết hoặc dùng nó (sau khi kiểm như TT-KM-009), hoặc nói thật với người chơi"
chung_thuc: "Mô phỏng quy luật giả trên ngưỡng quẻ, sau đó chủ dự án tự đọc quẻ của chính mình."
nhan: ["thiên cơ", "tinh bàn", "nc2", "ipsative", "dữ liệu giờ"]
---
Nghiên cứu NC2 nằm trong mô tả PR #44, không nằm trong kho mã.
Kế thừa: NC2 → M1.5 (hour vào main); NC2 → TN1 (TN1 dẫn NC2 và loại nó khỏi vai quyết định, tn1/00 §5).
Liên hệ khảo sát nêu: Ngọn Đèn, Tàng Kinh Các (cầu "Ánh Sao Gợi Cuộn"), TT-TC-004 (ranh giới dữ liệu); chỉ nối id với TT-KM-009 vì các quan hệ còn lại không rõ loại.
