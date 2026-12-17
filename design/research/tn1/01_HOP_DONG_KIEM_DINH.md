# TN1 · Hợp đồng kiểm định (khóa trước khi xây)

**17/12/2026 · Claude · mốc đối chiếu `main` = `8b89d65` (M1.5).** Tệp này được commit **trước** mã nguồn và trước khi có bất kỳ kết quả nào. Mọi thay đổi tiêu chí về sau phải ghi ở cuối tệp, kèm lý do, và không được hạ chuẩn để hợp với kết quả.

## 1. Vấn đề đã chọn

**Ai, gặp gì:** người chơi dùng Thiên Mệnh để quản lý việc, thói quen và mục tiêu dài hạn, có những ngày mà tổng cam kết vượt xa sức làm thật (ví dụ ngày 16 giờ việc).

**Vì sao đây là vấn đề quyết định chứ không chỉ là một cảnh báo:**

1. Con người ước lượng thời gian lạc quan một cách có hệ thống (planning fallacy). Tổng "phút dự kiến" đã thấp hơn thực tế, nên ngày trông như 12 giờ thực ra là 15–16 giờ.
2. Khi quá tải, việc gấp đẩy việc quan trọng nhưng không gấp ra ngoài (mere urgency effect). Mục tiêu dài hạn là thứ chết trước, lặng lẽ, ngày nào cũng "bận".
3. Đẩy việc sang mai mà không nhìn ngày mai tạo hiệu ứng tuyết lăn: quá tải chuyển ngày chứ không biến mất.
4. Danh sách việc không học: ngày quá tải tuần sau lặp lại đúng như tuần này.

**Hiện họ xử lý thế nào:**

- *Thiên Mệnh hiện hành (main `8b89d65`):* Hôm nay hiện danh sách theo ưu tiên/hạn, mỗi dòng có "N phút dự kiến". Không cộng tổng, không biết sức làm, không phân biệt lịch cố định với ước lượng, không đề xuất bỏ/hoãn/chia, không học từ phiên Bế quan đã gắn việc. Người chơi có thể Bỏ qua hôm nay / Tạm dừng thủ công. NC2 (Tinh Bàn) chỉ soi quy luật quá khứ, không chạm quyết định hôm nay.
- *Phương pháp phổ thông:* lập kế hoạch theo sức chứa (time-blocking / daily planning kiểu Sunsama): cộng ước lượng, so với giờ làm, dời việc ưu tiên thấp sang ngày có chỗ trống. Tốt hơn danh sách, nhưng dùng ước lượng thô, không học sai số cá nhân, không bảo vệ mục tiêu dài hạn một cách có chủ đích.

**Nếu bỏ qua vấn đề:** người chơi tiếp tục lập ngày bất khả thi, thất bại một phần mỗi ngày, mục tiêu dài hạn trôi, và trò chơi vẫn "thưởng" cho từng việc lẻ như thể mọi thứ ổn.

## 2. Lời giải được thử (giả thuyết)

Một vòng nhận thức có thể kiểm chứng: **Quan sát → Luận thế → Kiến lộ → Hành → Hồi chiếu**, với một **Tri Nhân Lục** (sổ hiểu biết về người chơi) gồm các giả thuyết có căn cứ, mức tin cậy, có thể bị người chơi sửa, bác, xóa.

Nó thay đổi **quyết định cụ thể**: hôm nay giữ gì, hoãn gì sang ngày nào, rút gọn gì, bảo vệ khối thời gian nào cho mục tiêu, và nói gì với ai (đàm phán hạn). Giá trị tức thời: một ngày khả thi chọn được trong vài thao tác. Giá trị dài hạn: ước lượng được hiệu chỉnh theo chính người chơi, mục tiêu không bị bỏ đói, lời khuyên không lặp khi đã bị bác.

## 3. Đối chứng

- **A — Thiên Mệnh hiện hành:** giữ nguyên danh sách; người chơi (mô phỏng) làm theo thứ tự ưu tiên/hạn tới khi hết sức.
- **B1 — Đẩy sang mai:** cộng ước lượng thô; nếu vượt giờ khả dụng, dời việc ưu tiên thấp nhất sang ngày mai cho tới khi vừa.
- **B2 — Lập lịch theo sức chứa (phổ thông, mạnh hơn):** như B1 nhưng dời sang ngày gần nhất còn chỗ trống (nhìn trước 7 ngày), vẫn dùng ước lượng thô, không học, không có khái niệm mục tiêu cần bảo vệ.
- **C — Thiên Cơ TN1:** hệ thống được xây.

## 4. Thước đo và ngưỡng (khóa)

Đo trong **thế giới giả lập tất định** (hạt giống cố định). Mỗi persona có **sự thật ẩn** mà thuật toán không được đọc: hệ số lệch ước lượng theo lĩnh vực, sức làm theo thứ trong tuần, nhiễu, gián đoạn. Persona phát triển: P1–P4. **Holdout:** P5–P6 do tham số khác và cố ý *sai đặc tả* so với mô hình của TN1 (lệch cộng thay vì nhân, người ước lượng bi quan), chỉ chạy một lần ở cuối.

| Mã | Thước đo | Ngưỡng đạt |
| --- | --- | --- |
| M1 | Tính khả thi: tỷ lệ ngày quá tải mà kế hoạch chọn có tải thật ≤ sức làm thật | C ≥ 80% **và** C ≥ B2 + 10 điểm % |
| M2 | Bảo vệ hạn cứng: việc có hạn cứng hôm nay hoàn thành đúng hạn | C không thấp hơn B2; không có trường hợp TN1 tự hoãn việc hạn cứng |
| M3 | Tuyết lăn: tỷ lệ lần hoãn khiến một trong 3 ngày kế tiếp thành quá tải (theo tải thật) | C ≤ 10% và < B1 |
| M4 | Mục tiêu bị bỏ đói: chuỗi ngày dài nhất mục tiêu dài hạn không nhận phút nào | C ≤ 3 ngày, và ngắn hơn A, B2 |
| M5 | Hiệu chỉnh: sai số hệ số lệch học được so với sự thật ẩn sau ≥ 14 ngày dữ liệu | ≤ 15% ở P1–P4; mức tin cậy "thấp" khi < 5 quan sát |
| M6 | Dữ liệu mỏng: < 3 ngày dữ liệu | Không đưa nhận định cá nhân trên mức "thấp"; vẫn có ≥ 1 phương án hành động hoặc câu hỏi |
| M7 | Bị bác bỏ: sau khi người chơi bác một nhận định/lời khuyên kèm lý do | 0 lần lặp lại trong cửa sổ tạm tránh; giả thuyết đã rút không được dẫn làm căn cứ |
| M8 | Quyền dữ liệu: rút một nguồn | 0 căn cứ dẫn nguồn đó; lõi không bao giờ truy cập nhật ký (kiểm tra tĩnh + động) |
| M9 | Tiết kiệm câu hỏi | ≤ 2 câu hỏi mỗi lần luận; mỗi câu hỏi phải có khả năng đổi phương án đề xuất |
| M10 | Truy nguyên | 100% căn cứ trỏ tới bằng chứng tồn tại |
| M11 | Cùng kết quả, khác hoàn cảnh | Hai persona cùng số việc hoàn thành nhận đề xuất khác nhau, căn cứ trỏ đúng chỗ khác biệt |
| M12 | Hoàn tác | Áp dụng rồi hoàn tác trả bản lưu về đúng như cũ; áp dụng lặp không nhân đôi |
| M13 | Tương thích | Bản lưu sau khi áp dụng lệnh vẫn qua `game/storage.js decode()`; không thêm trường vào bản lưu v2 |

**Điều kiện bác bỏ phương pháp:** M1 không vượt B2 ít nhất 10 điểm %, hoặc M2 có trường hợp TN1 tự hoãn hạn cứng, hoặc M7/M8 thất bại. Khi đó báo cáo đúng là phương pháp chưa đáng tích hợp.

**Không được kết luận từ những thước đo này:** rằng người thật có lợi, rằng họ muốn dùng mỗi ngày, hay tác động dài hạn. Thế giới giả lập do chính Claude viết nên có rủi ro vòng lặp (thuật toán được đánh giá trong thế giới mang giả định giống thuật toán). Holdout sai đặc tả chỉ giảm, không xóa rủi ro này.

## 5. Phạm vi

- **Trong phạm vi:** nhịp một ngày và vài ngày kế tiếp; việc một lần, việc có hạn, thói quen lặp, mục tiêu dài hạn liên kết; Bế quan gắn việc (nguồn số phút thật); giờ hoàn thành M1.5; lịch nghỉ; câu trả lời của người chơi trong check-in.
- **Nguồn dữ liệu được dùng khi được cho phép:** mục tiêu/việc, lượt hoàn thành, giờ hoàn thành, phiên Bế quan, câu trả lời check-in/hồi chiếu. **Không bao giờ:** nhật ký cá nhân, lời khắc, dữ liệu ngoài máy.
- **Không hỗ trợ ở bản đầu:** lịch ngoài (Google Calendar), nhiều thiết bị, phân công cho người khác, sức khỏe/cảm xúc. Thiên Cơ không suy diễn cảm xúc hay động cơ; khi cần, nó hỏi.
- **Chưa thể kiểm chứng trong phiên này:** người thật dùng trong một tháng; thiết bị thật; kiến trúc mới nhất của Max (không thấy nhánh Chấp Mệnh công khai tại thời điểm khảo sát).

## 6. Nhật ký thay đổi tiêu chí

*(trống khi khóa)* — các thay đổi sau đây được ghi sau khi khóa. **Không ngưỡng nào bị hạ.**

1. **Holdout 2 (P7, P8)** được tạo sau khi holdout 1 trượt ở P6, trước khi chạy lần nào, để còn một tập chưa nhìn. Kết quả holdout 1 gốc giữ nguyên; lần chạy lại P6 ghi là đã nhiễm.
2. **M3 được vận hành hóa thêm M3c**: chỉ đếm các lần hoãn *do chính chiến lược quyết định* rơi vào ngày bị chính các việc hoãn đó làm quá tải trong 3 ngày. Thước đo nguyên văn vẫn được báo cạnh bên. Phán quyết dùng M3c; cả hai đều chưa đạt.
3. **M12 so sánh theo ngữ nghĩa**: bỏ qua `log` (nhật ký thao tác của engine) và mảng `skips` rỗng mà engine để lại sau một lần bật/tắt bỏ qua. Mọi trường khác phải trùng khít.
4. **Thêm đối chứng B3** (B2 có đệm +25%, chừa 10%) theo phản biện, để B2 không phải đối chứng yếu. Phán quyết M1 vẫn so với B2 như đã khóa; B3 được báo thêm.
5. **Thêm chạy độ nhạy `--optimistic`** (lời tự báo lạc quan) theo phản biện. Chỉ để báo rủi ro, không thay kết quả chính.

