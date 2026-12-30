---
id: TT-VD-007
ten: "Lề sách: người đọc là người viết lề thứ năm"
loai: phat-hien
ma_goc: ["VD-07", "Văn Đạo PHAN-MOT #3"]
luan_diem: >-
  Hai người có thể thân nhau chỉ qua lề một cuốn sách. Tức Kinh có 9 tiết kinh và 4 lớp chữ lề viết qua nhiều thời đại
  (đạo sĩ trẻ, kẻ cướp học chữ, người lính, chính đạo sĩ ấy lúc già); người chơi được viết lề của mình, và lời ấy không
  bị phân tích, không bị chấm, có thể sửa, xóa, chép ra.
nguon:
  - ref: "claude/modest-cori-9m8j5s:docs/van-dao/PHAN-MOT-NHUNG-KHAM-PHA.md#3"
    commit: "fde5cfc"
  - ref: "claude/modest-cori-9m8j5s:lab/van-dao/nguon/tuc-kinh.js"
    commit: "fde5cfc"
  - ref: "claude/modest-cori-9m8j5s:docs/van-dao/README.md"
    commit: "fde5cfc"
bang_chung:
  - mo_ta: >-
      Người khảo sát đọc 3 tiết: hình thức chạy được, giọng các lớp lề phân biệt rõ, có hài hước (lề son: "tưởng có vàng").
    kieu: kiem-lai
  - mo_ta: "Kiểm thử máy theo TIEN-DO: viết/sửa/xóa/tải lại đúng, HTML không chạy."
    kieu: tu-thuat
phan_chung:
  - "Nguồn lịch sử (Zeitlin 1994, ba người vợ bình Mẫu Đơn Đình) tài liệu tự nhận chưa đọc."
  - "Khóa localStorage riêng, chưa có đường xuất/xóa trong game/storage.js."
pham_vi: >-
  Một không gian chiêm nghiệm người chơi chỉ viết nếu muốn, game không đọc nghĩa. Chưa nên thực thi đầy đủ khi bốn
  biến thể "lời quay lại" chưa được hợp nhất.
do_tin_cay:
  muc: vua
  ly_do: "Cao về sự phù hợp với GAME_VISION §5 và §7; thấp về tác động."
  chua_biet: "Tỷ lệ người chơi tự viết lề và quay lại đọc."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Nháp trên nhánh, không có PR. README đề nghị đưa vào Tàng Kinh Các nếu chủ dự án đồng ý."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/VAN-DAO-THE-GIOI.md §4 (VD-07)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-GCL-001, quan_he: trung-lap}
  - {id: TT-TG-002, quan_he: ho-tro}
gia_tri: "Hình thức độc đáo, khớp nguyên tắc lời người chơi là sự kiện, trả lại nguyên văn."
chuyen_hoa:
  kha_nang: chua-nen
  huong:
    - "Làm được ngay: đưa Tức Kinh thành sách đọc không có lề viết, để thử giọng"
    - "Về sau: một tiết mở theo kỳ, lề người chơi đi qua Hồi Âm 7/14/30 ngày"
chung_thuc: >-
  Tỷ lệ người viết ít nhất một lề và tỷ lệ mở lại; kiểm tĩnh không mã nào đọc nội dung lề; kiểm có xuất/xóa trong
  game/storage.js. Không đọc nội dung lề.
nhan: ["văn đạo", "tức kinh", "tàng kinh các", "hồi âm"]
---
Hồ sơ chuyển hóa VAN-DAO §6 CH-3 kết luận "chưa nên thực thi" cho tới khi có quyết định về bốn biến thể "lời quay lại" đang trùng nhau (Hồi Âm trên main, NS1 Hướng 3, lời khắc Cốt tu TT-GCL-001, Tức Kinh) và về câu hỏi mở GAME_VISION §5 "Không gian riêng có hình thức nào". Thêm lối thứ năm trước quyết định ấy sẽ lặp bệnh "nhiều đồng tiền song song" của GR01.
Rủi ro thất lạc: TIEN-DO viết bản đã bỏ "còn trong lịch sử git, lần ghi 789e1af", nhưng nhánh modest-cori là một commit mồ côi (fde5cfc); 789e1af chỉ truy được bằng SHA qua API GitHub.
Đọc tiếp: `lab/van-dao/nguon/tuc-kinh.js` (9 tiết, 4 lớp lề); khảo sát mới đọc 3 tiết đầu.
