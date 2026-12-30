---
id: TT-TCO-002
ten: "Thành – Chuẩn – Dụng: không thưởng theo độ khớp dự đoán"
loai: khoa-hoc
ma_goc: ["TCO-02"]
luan_diem: >-
  Một lời dự báo tốt theo ba nghĩa độc lập: Thành (nói thật lòng), Chuẩn (khớp điều xảy ra), Dụng (giúp quyết định
  tốt hơn). Người chiêm chỉ nắm trọn Thành. Thưởng theo Chuẩn đẩy người chơi đoán an toàn (Goodhart); thưởng cho
  "đoán sai mà có ích" đẩy họ đoán bi quan để được phá.
nguon:
  - ref: "docs/md3-chiem-cot-research:design/research/md3-chiem-cot/LUAN_DE_THE_CO.md#§1.5, §4.3, §7"
    commit: "79360e7"
    pr: "PR #28"
  - ref: "research/luyen-tam-vong-4:docs/luyen-tam/LT-09/the-va-co.md#§1"
    commit: "4c7f145"
    ngay: "2026-12-29"
  - ref: "claude/amazing-brown-glst8v:design/research/the-co-ii/01_HOI_CO.md#Đứng vững"
    commit: "f1bb60c"
bang_chung:
  - mo_ta: >-
      Murphy, Weather and Forecasting 8 (1993); FitzRoy 1863. Lý thuyết đánh giá dự báo, không phải thực nghiệm trên người.
    kieu: tai-lieu-khoa-hoc
phan_chung:
  - "Dụng gần như không đo được với từng cá nhân, vì không có nhân chứng cho kịch bản 'nếu không chiêm thì sao'."
  - >-
    LT-09 đề nghị chấm điểm Brier trung thực, tức chấm Chuẩn, đi ngược luận điểm này.
  - >-
    Chân Thời của MD3a.3 thưởng khi giờ bắt đầu khớp giờ hẹn, tức thưởng theo Chuẩn; luận đề ghi "Không đề nghị đổi bây giờ".
pham_vi: >-
  Mọi cơ chế thưởng có dính tới dự đoán, hẹn giờ hay ước lượng của người chơi. Chưa kiểm hiệu ứng lên người chơi thật.
do_tin_cay:
  muc: cao
  ly_do: "Khung khái niệm vững trong lý thuyết đánh giá dự báo."
  chua_biet: "Hiệu ứng lên hành vi người chơi chưa kiểm."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >-
    Chưa duyệt. LT-09 viết "Thiên Mệnh đã chốt một quy luật cực sắc" về Thành–Chuẩn–Dụng; khảo sát THE-CO §3 ghi đây
    là tự gắn trạng thái quá mức, thực tế là đề xuất trong PR #28 (đóng, bảo lưu).
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/THE-CO.md §4 (TCO-02)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-LT-010, quan_he: trung-lap}
  - {id: TT-GCL-002, quan_he: ho-tro}
  - {id: TT-TCO-004, quan_he: ho-tro}
gia_tri: "Một phần của bộ kỷ luật lời nói được ba vòng Thế–Cơ và LT-09 cùng giữ, tức kế thừa thật."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "B: luật kiểm cơ chế: không phần thưởng nào tăng theo độ khớp giữa dự đoán và kết quả"
chung_thuc: "Rà mã (bắt đầu từ Chân Thời); mô phỏng chiến lược đoán an toàn xem có lợi hơn không."
nhan: ["thế cơ", "goodhart", "dự báo", "phần thưởng"]
---
TT-LT-010 (LT-09) mang cùng khung Thành–Chuẩn–Dụng nhưng lệch hai chỗ: khuyên chấm Brier (trái luận điểm này) và dùng "Đối Trinh" theo nghĩa "đặt hai sự kiện cạnh nhau", trong khi Chiêm Cốt dùng là cặp lời khẳng/phủ (khảo sát THE-CO §5.6).
Khảo sát Luyện Tâm lại ghi "V3 tự rút Brier score khỏi vòng lặp tuần"; khảo sát THE-CO ghi LT-09 không đổi qua vòng 2–4 (cùng md5). Hai ghi nhận này cần đối chiếu.
Là thành phần của hồ sơ chuyển hóa "Ngữ pháp lời nói của Thiên Cơ và NPC" (THE-CO §6.1).
