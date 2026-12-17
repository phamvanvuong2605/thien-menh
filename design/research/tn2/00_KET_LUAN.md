# TN2 · Kết luận: từ bộ xếp lịch sang một Thiên Cơ biết mình biết gì

**Đề xuất trạng thái: Bảo lưu kỹ thuật, đạt từng phần.** Không merge, không phát hành. TN1 giữ nguyên ở PR 48 (mốc `dc42391`). Chưa thay đổi `game/`, `ui/`, bản lưu hay kiến trúc chính thức.

## 1. Chủ dự án yêu cầu gì, đã làm gì

| Yêu cầu (17/12/2026) | Đã làm |
| --- | --- |
| Không thu hẹp Tri Nhân thành hiểu nhịp làm việc, Kiến Mệnh thành sắp lịch | Kiến trúc mới gồm 3 phần dưới đây, sắp lịch chỉ còn là một đòn bẩy |
| Mở rộng GAME_VISION §7 | Đã sửa: Thiên Cơ được hình thành nhận định về con người, hoàn cảnh, thiên hướng, khát vọng, khả năng phát triển, với căn cứ, dự đoán kiểm chứng được, và người chơi sửa hay bác được |
| Nghiên cứu `plannedDay`, phối hợp Max trước khi đổi kiến trúc | RFC đề xuất `03_RFC_HOP_DONG_DU_LIEU.md`, 6 câu hỏi mở cho Max. Chưa đổi gì |
| Bản trải nghiệm độc lập, dữ liệu không rời máy | Một tệp HTML tự chứa, chặn mọi kết nối mạng, nạp bản sao xuất từ game, không đọc hay ghi bản lưu thật (`lab/tn1/README.md` §TN2) |
| Tìm nguyên nhân M1, M3, M4 trượt | Chẩn đoán đo được: ngày trượt chủ yếu do **cố làm quá sức** (+163 phút/ngày), không do ước sai (+21) |
| Nhận diện giới hạn của chính phương pháp | Tự tri: Thiên Cơ nêu xác suất kế hoạch khả thi, tự chấm, và chuyển chế độ khi sắp lại không đủ |
| Học từ nhiều dấu vết, bớt phụ thuộc lời tự báo | Sức làm đo từ dấu vết (lượt xong, Bế quan dở dang, kết quả kế hoạch), phát hiện lời tự báo lệch và đổi mức sức |
| Hỗ trợ giảm hay đổi cam kết | Phương án "Bớt cam kết" (buông / thu nhỏ / xin lùi), từng mục cần người chơi đồng ý |
| Thấu hiểu hoàn cảnh, thiên hướng, luận giải, khám phá đường phát triển | Tri Nhân Đồ: 5 tầng, luận giải kiểu chẩn đoán phân biệt, thử nghiệm phát triển có dự đoán và điều kiện dừng |

## 2. Kiến trúc TN2

1. **Tri Nhân Đồ** (`insight.js`): Thời thế (nhịp tải, sức thay đổi, vừa trở lại) · Thiên hướng (kiểu làm theo hạn, lĩnh vực tự chọn khi rảnh) · Chí hướng (**chỉ** người chơi xác nhận; điều suy từ hành vi chỉ được hỏi) · Luận giải (mục tiêu đình trệ: 4 nguyên nhân cạnh tranh, câu hỏi phân biệt, cách chữa theo nguyên nhân, không bao giờ chữa nguyên nhân đã bị bác) · Khai lộ (thử nghiệm nhỏ ≤ 14 ngày, có dự đoán và điều kiện dừng, tự chấm).
2. **Tự tri** (`meta.js`, `trace.js`): sức làm từ dấu vết, tỷ lệ lệch của lời tự báo, điểm thay đổi, xác suất khả thi tự hiệu chỉnh, bốn chế độ (ổn / sắp lại không đủ / dữ liệu mỏng / bảy ngày tới vượt sức).
3. **Kiến Mệnh nhiều đòn bẩy** (`commit.js`, `options.js`): sắp lại (TN1) khi đủ; **bớt cam kết** khi không đủ; luận giải và khai lộ cho chuyện dài hạn.

Mọi thứ vẫn là hàm thuần, chạy trên máy, không gọi mạng, đi qua cổng lệnh có hoàn tác. Nhật ký cá nhân không bao giờ được đọc.

## 3. Giá trị đo được (giả lập, xem `02_KET_QUA_KIEM_DINH.md`)

- **Vỡ cam kết không chủ ý giảm một nửa so với TN1**, trên cả bộ holdout chưa từng thấy (7 so với 15; phổ thông có đệm 27). Cắt bỏ cho thấy lợi ích đến từ giảm cam kết.
- Hạn cứng không bao giờ bị tự hoãn; ở người quá tải nặng (P11) tỷ lệ giữ hạn cứng 95% so với 73% của phổ thông.
- Với người tự báo sức lạc quan, sai số sức làm giảm mạnh (ví dụ 34% → 19%, 35% → 8%).
- Xác suất khả thi đúng chiều (Brier 0,14 holdout) nhưng còn quá tự tin (ECE 0,18).
- Không có nhận định độ tin "cao" nào sai; không lần nào tự khẳng định khát vọng thay người chơi.

## 4. Chưa đạt, nói thẳng

K2 (P9, P10), K3 phần hồi lại, ECE, độ nhạy thiên hướng (3/5), luận giải holdout (1/2), M1, M3c, M4. Lỗi phương pháp quan trọng nhất: **chốt cách chữa khi độ tin còn thấp** (P11). Chi tiết và cách sửa ở `02_KET_QUA_KIEM_DINH.md` §3.

## 5. Phương án đã cân nhắc và bỏ

- Định nghĩa "ngày cạn sức" bằng việc còn dư hoặc giờ còn trống: bị nhiễu do người chơi tự bỏ qua. Giữ "có việc dở dang".
- Hệ số theo thứ yếu hơn: không cải thiện, bỏ.
- Phát hiện thay đổi theo nhóm ngày: báo động giả ở người có nhịp theo thứ. Thay bằng tách đoạn đệ quy.
- Mô hình ngôn ngữ làm bộ não: chưa cần. Mọi con số và quyết định phải truy nguyên được; nếu dùng sau này thì chỉ làm lớp lời, với quyền gửi dữ liệu riêng.

## 6. Bước tiếp theo đề xuất

1. **Chủ dự án thử bản độc lập 14 ngày** với dữ liệu của mình. Đây là kiểm định duy nhất có giá trị thật. Nghiên cứu không dừng để chờ.
2. Sửa luận giải: không chốt khi độ tin < 0,6, thay bằng thử nghiệm phân biệt. Phát hiện "hồi lại". Hiện xác suất theo dải chữ.
3. Max phản biện RFC; sau đó mới làm `plannedDay` và lệnh `release` trên nền thật.
4. Bộ persona mới do người khác viết (không phải Claude) để giảm rủi ro vòng lặp trong kiểm định.
