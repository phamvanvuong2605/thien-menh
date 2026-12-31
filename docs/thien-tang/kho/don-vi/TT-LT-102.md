---
id: TT-LT-102
ten: Dòng thời gian tiêu chuẩn Luyện Khí — G-07 v1, LT-05 v2 (Tam Trụ), Bộ 4 Cổng của Vòng 2–4
loai: phat-hien
ma_goc: ["G-07 §1.2", "G-07 §3", "LT-05 v2 §1–3", "M-08", "M-09", "D-07", "BANG-TIEU-CHUAN-THONG-NHAT Hàng 18", "SP-01 v4"]
luan_diem: >
  Tiêu chuẩn Luyện Khí đã qua ba bản và bản sau không xóa bản trước.
  (1) G-07 v1 (PR #70) đề xuất Chỉ số Thực Năng I = (Output × Reliability × Leverage × Autonomy)^(1/4) ≥ 1,35 cùng
  Phép thử 4 cửa, trong đó có Kỳ Tĩnh Mạch 14 ngày (nguyên văn “chỉ mở Thiên Mệnh vào ngày thứ 14”).
  (2) Vòng 1 Luyện Tâm (LT-05 v2, PR #73) bác cả công thức lẫn cách khóa app bằng mô phỏng 10 hồ sơ tổng hợp,
  5.000 lượt (độ chính xác 34,9%, dương tính giả 53,3%, âm tính giả 82,8%, bỏ cuộc 30,0%) và thay bằng
  Tam Trụ + 1 Rào chắn chống kiệt sức, cửa sổ 90 hoặc 180 ngày, Chế độ Lặng 14 ngày không khóa app.
  (3) Vòng 2 (M-08, M-09, D-07) kết luận mô phỏng Vòng 1 đã đánh giá G-07 v1 không công bằng (bỏ qua 4 cửa, gán 22 phút/tuần)
  và Vòng 1 đã vô tình hạ chuẩn; “chưa có cơ sở khoa học để dùng v2 thay thế v1”. Bảng Tiêu Chuẩn Thống Nhất khôi phục
  Bộ 4 Cổng (T0 khóa trước → T1 có nhân chứng ngoại sinh · chuyển giao cận–trung cùng miền · Kỳ Tĩnh Mạch rút trợ giúp
  · ngưỡng sàn không vỡ nền), Vòng 4 (SP-01 v4) giữ nguyên trục này. Phần bị bỏ hẳn là công thức nhân bốn trục
  và các ngưỡng % giả chính xác, không phải bốn cửa.
nguon:
  - ref: "gemini/g-07-mot-ngay:docs/lap-dao/g-07/03-canh-gioi-va-nghich-thien.md"
    commit: "c75e228"
    pr: "#70"
  - ref: "research/luyen-tam-02:docs/luyen-tam/LT-05/tieu-chuan-luyen-khi-v2.md#1-3"
    commit: "426be93"
    pr: "#73"
    ngay: "2026-12-28"
  - ref: "research/luyen-tam-vong-2:docs/luyen-tam/DOI-CHUNG-G07-V1-VS-V2.md"
    commit: "a2e6ece"
    ngay: "2026-12-29"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#M-08, M-09, D-07"
    commit: "4c7f145"
    pr: "#79"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/BANG-TIEU-CHUAN-THONG-NHAT.md#Hàng 18"
    commit: "4c7f145"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/dai-dien-tu-hanh/SP-01-dai-bang-tieu-chuan-canh-gioi-v4.md#Luyện Thể"
    commit: "4c7f145"
  - ref: "project:thien-tang/kho/kiem-dinh/TANG_TRUONG_02.md"
    ngay: "2026-12-31"
bang_chung:
  - mo_ta: "Đọc trực tiếp bốn tệp trên ngày 31/12/2026 bằng git show; các con số và câu trích lấy nguyên văn từ tệp."
    kieu: kiem-lai
  - mo_ta: "Các tỷ lệ 34,9%, 53,3%, 82,8%, 30,0% là đầu ra mô phỏng hồ sơ tổng hợp với tham số tự đặt, không phải người thật (TT-LT-013)."
    kieu: mo-phong
phan_chung:
  - "Vòng 2 tự nhận mô phỏng Vòng 1 bất công với v1 (M-09); vì vậy các con số Vòng 1 không chứng minh v1 kém, chỉ cho thấy bộ quy tắc phản ứng với hồ sơ giả định."
  - "Bộ 4 Cổng ghép lại vẫn được chính Luyện Tâm gắn nhãn “Giả thuyết cần thử nghiệm”; 14 ngày là tham số tạm."
  - "G-07 v1 có lỗi thật mà Vòng 2 nêu: Cửa 4 nguyên văn là 14 ngày ngừng mở app; “rubric chấm mù do người chơi tự nộp” tự mâu thuẫn."
pham_vi: >
  Trả lời câu hỏi “tiêu chuẩn Luyện Khí hiện hành là gì và đã thay đổi thế nào”. Không phải tiêu chuẩn đã duyệt:
  mọi bản đều là nghiên cứu Tầng 1, chưa thành Thiên Luật.
do_tin_cay:
  muc: vua
  ly_do: "Lịch sử văn bản đọc trực tiếp và đối chiếu chéo được. Không phải luận điểm khoa học nên quy tắc mức cao không áp; giữ mức vừa vì nhiều tệp nhánh còn chưa merge và có thể đổi tiếp."
  chua_biet: "Chủ dự án đã chọn bản nào cho GĐ 0a ngoài lời chấp nhận khung Vòng 4 làm nền nghiên cứu (TT-LT-001)."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Không bản nào trong ba bản được duyệt thành Thiên Luật. Đơn vị này là đối chiếu của Thiên Tàng."
lich_su:
  - ngay: "2026-12-31"
    su_kien: "Tạo trong Thiên Tàng 02 (minh họa tăng trưởng): bài kiểm định độc lập câu 3 cho thấy kho thiếu công thức bốn trục, ngưỡng 1,35 và đọc ngược số liệu Vòng 1; nạp lại từ tệp gốc."
    boi: "Claude (Thiên Tàng 02)"
lien_he:
  - id: TT-LT-001
    quan_he: lam-ro
  - id: TT-LT-013
    quan_he: ho-tro
  - id: TT-TT-110
    quan_he: ho-tro
gia_tri: "Ngăn đọc nhầm Tam Trụ là chuẩn hiện hành, hoặc đọc các tỷ lệ mô phỏng như tỷ lệ bác người thật."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Ai thiết kế cổng đột phá đọc đơn vị này trước TT-LT-001 để biết phần nào đã bị bỏ (công thức) và phần nào được khôi phục (bốn cửa)."
chung_thuc: "Hỏi lại câu 3 của bộ kiểm định độc lập TT02 bằng một tác nhân khác chỉ đọc kho; so với lần đầu."
nhan: ["luyện tâm", "luyện khí", "G-07", "bốn cổng", "tam trụ", "tiêu chuẩn đột phá", "lịch sử"]
---
Đọc cùng: TT-LT-001 (nguyên lý bốn cửa), TT-LT-013 (vì sao số mô phỏng không là bằng chứng), TT-TT-110 (đính chính không để dấu thay thế).
Bảng ba bản:

| Bản | Nơi | Cổng đột phá | Công thức | Trạng thái |
|---|---|---|---|---|
| G-07 v1 | PR #70, `c75e228` | 4 cửa, Kỳ Tĩnh Mạch ngừng mở app 14 ngày | I ≥ 1,35 (bốn trục nhân) | đề xuất, bị Vòng 1 bác, Vòng 2 phục hồi một phần |
| LT-05 v2 | PR #73, `426be93` | Tam Trụ + Rào chắn, Chế độ Lặng không khóa app | bỏ | Vòng 2 cho là hạ chuẩn (M-08) |
| Bảng Thống Nhất / SP-01 v4 | PR #79, `4c7f145` | Bộ 4 Cổng, tách khỏi ma sát UX (D-07) | bỏ | nghiên cứu, “giả thuyết cần thử nghiệm” |
