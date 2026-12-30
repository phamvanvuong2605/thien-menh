---
id: TT-KM-001
ten: Giá trị nằm ở cuốn sổ khi người dùng quay lại, không ở lần gặp đầu
loai: phat-hien
ma_goc: ["KM-01", "G7", "Ứng viên chuyển hóa 1 (KIEN-MENH §6)"]
luan_diem: >-
  Khi người dùng quay lại sau nhiều tuần và chỉ nhắn một câu theo cảm xúc, AI đọc kèm cuốn sổ (điều đã hẹn, dấu viết trước, điều đã xảy ra)
  nhận đúng điều cần đổi hơn hẳn AI chỉ nhớ lần trò chuyện đầu. Phần hơn này đến từ dữ liệu của sổ, không đến từ lời dặn.
nguon:
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/04-KIEM-DINH-VA-BANG-CHUNG.md#G7"
    ngay: "2026-12-29"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/01-HOP-DONG-KIEM-DINH.md#Nhật ký 10–11"
  - ref: "claude/peaceful-cannon-g3boju:docs/kien-menh/03-KIEN-TRUC-NANG-LUC.md#Vai của Kiến Mệnh cạnh AI"
  - ref: "project:thien-tang/khao-sat/KIEN-MENH.md#KM-01"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >-
      G7: có sổ được chọn 24/24 lượt, nhận đúng điều cần đổi 24/24; trò chuyện thường nhận đúng 6/24. "Sổ lười" (cắt lời ghi, bỏ nửa số dòng):
      vẫn được chọn 16/16, nhận đúng 14/16. "Cùng lời dặn, sổ trống": nhận đúng 6/16. Tám người đóng vai, AI chấm mù. Tài liệu tự nói.
    kieu: ai-cham-ai
    nguon: "claude/peaceful-cannon-g3boju:docs/kien-menh/04-KIEM-DINH-VA-BANG-CHUNG.md#G7"
phan_chung:
  - "Sổ do một tác nhân biết hết sự thật ghi, nên đẹp hơn sổ người thật (tài liệu tự thừa nhận)."
  - "Hai phép thử phá (sổ lười, sổ trống) được nghĩ ra sau khi đã biết kết quả."
  - "Rủi ro lớn nhất là người thật bỏ ghi sổ (05 §3)."
  - "24/24 trên dữ liệu do chính hệ thống AI viết và chấm chủ yếu chứng minh một điều hiển nhiên: có thêm dữ kiện thì đúng hơn."
pham_vi: >-
  Lúc người chơi trở lại sau quãng vắng. Không áp dụng cho lần gặp đầu, nơi Kiến Mệnh không hơn AI trò chuyện giỏi (TT-KM-002).
do_tin_cay:
  muc: vua
  ly_do: >-
    Vừa với cơ chế "AI thiếu dữ kiện thì đoán sai"; thấp với giá trị ngoài đời. Thiết kế tách biến bằng sổ trống là điểm mạnh thật.
  chua_biet: "Người thật có duy trì ghi sổ không; sổ người thật có đủ dữ kiện như sổ mô phỏng không."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Nháp trên nhánh, không có PR. README: “Nguyên mẫu nghiên cứu… Chưa có người thật nào thử.”"
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát KIEN-MENH (KM-01)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TC-002
    quan_he: ho-tro
  - id: TT-KM-002
    quan_he: lam-ro
  - id: TT-TCO-009
    quan_he: ho-tro
gia_tri: "Chỉ ra vai Thiên Cơ có giá trị: người giữ dữ kiện trung thực, không phải người khuyên hay hơn AI."
chuyen_hoa:
  kha_nang: vua
  huong:
    - >-
      "Sổ quay lại": khi người chơi trở lại sau ≥ 7 ngày, Thiên Cơ đọc sổ và đặt một sự việc có thật cạnh câu người chơi vừa nhắn;
      tối đa một lời dẫn; không dùng chuỗi ngày ("Lần trước ngươi hẹn X, đã ghi Y" thay cho "Chào mừng trở lại")
    - "Điều kiện trước: giải mâu thuẫn nhật ký TT-TC-004"
chung_thuc: >-
  Theo thiết kế ở 05: 8–12 người thật, 6 tuần, chia hai nhánh; cổng dừng là "tuần 6 còn ≥ 4 dòng sổ thật ở quá nửa số người";
  người chấm mù đọc quyết định ở tuần 6 cùng với sự thật người đó kể.
nhan: ["kiến mệnh", "thiên cơ", "sổ", "quay lại", "ai chấm ai"]
---
Khảo sát KIEN-MENH coi KM-01 cùng KM-02 là kết quả dương và âm sạch nhất của cụm.
Liên hệ khảo sát nêu thêm: Hồi Âm trên main (PR #45, hiện lại nhật ký quay lại nguyên văn) và Luyện Tâm (mốc khóa trước).
TT-TCO-009 (Thế Cơ) đi tới ý gần: "sổ nhớ điều người ta quên kể", cơ là hai dòng đã ghi mà chưa ai đặt cạnh nhau.
Mọi người tham gia G7 đều là mô hình; đừng trích con số 24/24 như kết quả trên người.
