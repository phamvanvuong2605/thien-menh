# TN2 · Hợp đồng kiểm định (khóa trước khi xây)

Ngày khóa: 17/12/2026. Tiếp nối TN1 (Bảo lưu kỹ thuật, PR 48 giữ nguyên, không merge). Chỉ đạo của chủ dự án cùng ngày: TN1 là năng lực nền; mở rộng Tri Nhân ra ngoài nhịp làm việc và Kiến Mệnh ra ngoài sắp lịch; nghiên cứu nguyên nhân M1/M3/M4 trượt; tự nhận giới hạn của phương pháp; học từ nhiều dấu vết thay vì lời tự báo; giúp giảm hoặc đổi cam kết; được dùng phương pháp hoặc kiến trúc khác nếu cần.

## 1. Chẩn đoán trước khi xây (đã đo, `lab/tn1/eval/diagnose.mjs`)

Mỗi ngày quá tải mà kế hoạch TN1 vẫn không khả thi, phần vượt (tải thật − sức thật) được tách thành bốn phần cộng đúng bằng nhau:

| | Ngày hỏng | Cố ý vượt (giữ vì hạn/không còn chỗ) | Đệm đã chừa | Ước sức sai | Ước việc sai |
| --- | --- | --- | --- | --- | --- |
| Tự báo trung thực, 8 persona | 53 | +163 phút/ngày | −63 | +43 | +21 |
| Tự báo lạc quan | 93 | +62 | −66 | **+95** | +23 |
| Riêng P8 (quá tải kinh niên) | 21/29 | **+374** | −65 | +4 | +5 |
| Riêng P7 (sức tụt 30%) | 7/30 | −16 | −79 | **+133** | +11 |

Kết luận chẩn đoán:
1. **Thiếu đòn bẩy, không thiếu hiểu biết.** Ở người quá tải kinh niên, TN1 *biết* kế hoạch vượt sức nhưng chỉ có một công cụ là dời ngày. Khi bảy ngày tới đã kín, dời không còn tác dụng. Cần đòn bẩy khác: bỏ, thu nhỏ, xin lùi, nhờ người khác, và nói rõ "sắp xếp lại không còn đủ".
2. **Ước sức làm dựa vào lời tự báo.** Khi lời tự báo lạc quan hoặc sức làm thay đổi, sai số ước sức thành nguồn lỗi lớn nhất. Cần học sức làm từ dấu vết (lượt xong × thời lượng đã học, phút Bế quan, việc dở dang, giờ hoàn thành), học cả độ lệch của lời tự báo, và phát hiện thay đổi.
3. **Ước thời lượng việc** đã khá tốt (+21 phút), không phải ưu tiên.
4. **M3** (tuyết lăn) và **M4** (bỏ đói mục tiêu) trượt chủ yếu ở cùng các ngày quá tải kinh niên: dời vào những ngày cũng sẽ kín. Không có lời giải bằng sắp lịch tốt hơn.

## 2. Giả thuyết được thử

Thay vì một bộ lập lịch, Thiên Cơ là **một vòng nhận thức có tự tri**:

- **Tri Nhân Đồ**: hiểu biết nhiều tầng (nhịp làm việc, hoàn cảnh, thiên hướng, khát vọng, khả năng phát triển). Mỗi hiểu biết là giả thuyết có căn cứ, có **dự đoán kiểm chứng được**, được tự chấm khi dữ liệu mới tới.
- **Tự tri**: Thiên Cơ theo dõi độ đúng của chính nó (dự đoán xác suất kế hoạch khả thi, rồi chấm bằng kết quả thật), nhận ra chế độ hiện tại (sắp lại là đủ / sắp lại không đủ / dữ liệu mỏng / ngoài khả năng) và đổi cách giúp theo chế độ.
- **Kiến Mệnh nhiều đòn bẩy**: sắp lại (TN1), giảm/đổi cam kết, luận giải vấn đề theo kiểu chẩn đoán phân biệt (nhiều nguyên nhân cạnh tranh, câu hỏi phân biệt), và khai lộ (thử nghiệm nhỏ có dự đoán, thời hạn, điều kiện dừng).

## 3. Đối chứng

A, B1, B2, B3 như TN1; **C1 = TN1** (bản ở PR 48); **B4 = B3 + quy tắc phổ thông "bỏ việc bị dời ≥ 3 lần"**; **C2 = Thiên Cơ TN2**. Cắt bỏ: C2 không dấu vết, C2 không giảm cam kết, C2 không tự tri.

## 4. Thước đo và ngưỡng

Giữ nguyên M1–M13 và ngưỡng của TN1. Thêm:

| Mã | Thước đo | Ngưỡng đạt |
| --- | --- | --- |
| K1 | **Vỡ cam kết không chủ ý**: việc quá hạn mà chưa xong, không được người chơi chọn bỏ/lùi/giao | C2 ≤ 50% của B2 **và** ≤ 70% của C1, tính tổng trên mọi persona có ngày quá tải |
| K2 | **Sức làm từ dấu vết**: sai số tuyệt đối trung bình của sức ước so với sức thật từ ngày 15, khi tự báo **lạc quan** | ≤ 12% ở mọi persona |
| K3 | **Phát hiện thay đổi**: sức làm tụt (P7) | Sức ước về trong ±15% mức mới trong ≤ 5 ngày làm việc |
| K4 | **Tự tri**: xác suất "kế hoạch khả thi" Thiên Cơ tự nêu, chấm với kết quả thật | Brier ≤ 0,20 và sai số hiệu chỉnh (ECE, 5 ngăn) ≤ 0,10 trên toàn bộ ngày; 100% ngày Thiên Cơ tự ước "bảy ngày tới vượt sức" có nói rõ và có phương án giảm cam kết |
| K5 | **Thiên hướng**: persona có đặc điểm ẩn | Đúng chiều ≥ 80% đặc điểm; **0** nhận định độ tin "cao" mà sai; **0** lần khẳng định khát vọng khi người chơi chưa xác nhận |
| K6 | **Luận giải**: mục tiêu đình trệ có nguyên nhân ẩn | Đúng nguyên nhân sau ≤ 2 câu hỏi ở ≥ 75% ca; không bao giờ đề xuất cách chữa cho nguyên nhân người chơi đã bác |
| K7 | **Khai lộ**: mỗi thử nghiệm đề xuất | 100% có dự đoán, thời hạn ≤ 14 ngày, điều kiện dừng; kết quả cập nhật giả thuyết (kiểm thử) |

Điều kiện **bác bỏ** từng phần:
- K1 không đạt → giảm cam kết chưa đáng tích hợp.
- K4 Brier > 0,25 → không được hiện xác suất cho người chơi.
- K5 có > 10% nhận định "cao" mà sai → tầng thiên hướng chỉ được hiện dưới dạng câu hỏi.
- Vi phạm M2 (tự hoãn hạn cứng), M7 hoặc M8 → bác toàn bộ.

## 5. Holdout (khóa tham số trước khi viết mã, chỉ chạy một lần ở cuối)

- **P9 · Ngọc**: lệch ước lượng 1,3 chung; sức thật 400/200; tự báo 540/300 (lạc quan 35%); hạn cứng 50%; thiên hướng ẩn: làm sớm trước hạn; lĩnh vực ưa làm khi rảnh: Học tập; mục tiêu "Chạy 10 km" đình trệ vì **bước quá lớn** (bước 90 phút, chỉ làm khi bản rút gọn ≤ 30 phút).
- **P10 · Bảo**: lệch 1,15 Công việc / 1,6 Tài chính; sức thật thay đổi theo thứ (T2 300 … T6 520); sức tụt 25% từ ngày 20 rồi hồi lại từ ngày 28; thiên hướng ẩn: làm sát hạn; mục tiêu "Viết blog" **không còn muốn** từ ngày 8 (tự nói khi được hỏi); khát vọng nói ra: Sức khỏe.
- **P11 · Thu**: quá tải kinh niên nặng (việc đến 2,4/ngày thường, sức 360); 40% việc có hạn là mềm; tự báo trung thực; mục tiêu "Học thiết kế" đình trệ vì **bị chặn bởi người khác** (chỉ biết khi hỏi).

## 6. Không được kết luận

Như TN1: thế giới giả lập do Claude viết, rủi ro vòng lặp, không phải bằng chứng người thật có lợi. Thiên hướng và nguyên nhân ẩn được Claude cài vào persona; tầng nhận thức được thử trên đúng các loại đặc điểm đó. Kiểm định thật cần bản trải nghiệm độc lập với dữ liệu của chủ dự án.

## 7. Nhật ký thay đổi tiêu chí

1. **Đặc điểm ẩn cho P1–P4** (bộ đã thấy) được thêm khi bắt đầu TN2, trước khi viết mã Tri Nhân Đồ. P5–P8 để trống làm ca âm tính.
2. **K2 vận hành hóa**: sai số tuyệt đối trung bình giữa sức Thiên Cơ dùng và sức thật của ngày, từ ngày 15, chỉ các ngày làm việc.
3. **K3 vận hành hóa**: độ trễ = số ngày làm việc từ điểm thay đổi tới ngày đầu tiên sức ước nằm trong ±15% mức mới. Áp cho cả P10 (holdout), mỗi cạnh thay đổi một lần đo.
4. **Sau holdout lần 1** (làm nhiễm): loại thói quen khỏi tín hiệu thứ tự làm trong ngày. Mọi lần chạy holdout sau đó không được dùng để báo cáo. Tệp `-lan1` là kết quả chính thức.
5. Không đổi ngưỡng nào.
