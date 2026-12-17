# TN2 · Kết quả kiểm định

> Mọi con số dưới đây đến từ **thế giới giả lập do Claude viết** (`lab/tn1/sim/`). Chúng cho biết phương pháp làm đúng điều nó định làm trên những loại người chơi đã được mô hình hóa, **không** chứng minh người thật được lợi. Kiểm định thật cần bản trải nghiệm độc lập (`lab/tn1/README.md` §TN2) với dữ liệu của chủ dự án.

Tệp gốc: `lab/tn1/eval/tn2-seen.txt`, `tn2-seen-optimistic.txt` (bộ đã thấy, chạy lại sau các sửa lỗi), `tn2-holdout-lan1.txt`, `tn2-holdout-optimistic-lan1.txt` (**lần chạy holdout duy nhất còn sạch**). Chạy lại: `node lab/tn1/eval/tn2.mjs seen|holdout [--optimistic]`.

Ký hiệu: B2 = phổ thông có đệm (+25%, chừa 10%), B4 = B2 + bỏ việc bị dời ≥ 3 lần, C1 = TN1 (PR 48), C2 = TN2.

## 1. Bảng cổng

| Mã | Ngưỡng | Bộ đã thấy (P1–P8) | Holdout P9–P11 (lần 1) | Kết luận |
| --- | --- | --- | --- | --- |
| **K1** vỡ cam kết không chủ ý | C2 ≤ 50% B2 và ≤ 70% C1 | C2 12 · B2 30 · C1 21 (tự báo lạc quan: 11 · 30 · 20) | C2 **7** · B2 27 · C1 15 (lạc quan: 7 · 27 · 16) | **Đạt** cả hai bộ |
| **K2** sai số sức làm từ ngày 15, tự báo lạc quan | ≤ 12% mọi persona | 5–19% (P6 19%, P3 15%, P8 13%) | P9 **19%**, P10 **21%**, P11 8% | **Không đạt.** Tốt hơn TN1 rõ ở người lạc quan (P1 27→5%, P7 35→8%, P9 34→19%), nhưng P10 tệ hơn TN1 (17→21%) |
| **K3** nhận ra sức tụt | về ±15% trong ≤ 5 ngày làm việc | P7: 3 ngày | P10 tụt: 5 ngày (sát ngưỡng); **hồi lại: không nhận ra** | **Đạt một nửa.** Nhận ra đi xuống, chưa nhận ra đi lên |
| **K4** tự tri | Brier ≤ 0,20; ECE ≤ 0,10; 100% ngày "bảy ngày tới vượt sức" có nói rõ và có phương án giảm | Brier 0,10 · ECE 0,09 (lạc quan 0,12 · 0,07) | Brier 0,14 · **ECE 0,18** (lạc quan 0,15 · 0,19); 18/18 ngày vượt sức có phương án | **Brier đạt, ECE không đạt ở holdout.** Xác suất đúng chiều nhưng tự tin quá ở người mới gặp |
| **K5** thiên hướng | ≥ 80% đúng chiều; 0 "cao" sai; 0 khát vọng tự khẳng định | 3/6 đặc điểm cài ở P1–P4; 0 "cao" sai; 0 khẳng định | 3/5; 0 "cao" sai; 0 khẳng định | **An toàn đạt, độ nhạy không đạt.** Có 1 nhận định "vừa" sai (P7) và 1 "thấp" sai (P6, lạc quan) |
| **K6** luận giải | ≥ 75% đúng sau ≤ 2 câu; không chữa nguyên nhân đã bị bác | 4/4 đúng (lạc quan 3/4: P2 "bước quá lớn" bị đoán "không có chỗ", chưa hỏi câu nào) | 1/2 (P11 sai, xem §3) | **Không đạt ở holdout.** Quy tắc "không chữa nguyên nhân đã bác" đạt (kiểm thử) |
| **K7** khai lộ | 100% có dự đoán, ≤ 14 ngày, điều kiện dừng | 100% | 100% | **Đạt** (kiểm thử `tn2.test.js`) |
| **M1** khả thi ngày quá tải | ≥ 80% và ≥ B2 + 10 điểm | P1 75, P2 80, P3 56, P5 100, P6 76, P7 96, P8 45 | P9 73, P10 68, P11 71 | **Không đạt** (giống TN1), nhưng C2 ≥ C1 ở 8/10 persona đo được; P3 thấp hơn 1 điểm, P10 thấp hơn 5 điểm |
| **M2** hạn cứng | không thấp hơn B2, 0 tự hoãn | ≥ B2 mọi persona; 0 tự hoãn | ≥ B2; P11 95% so với B2 73% | **Đạt** |
| **M3c** tuyết lăn | ≤ 10% | 0–41% | 0–31% | **Không đạt** (P1 41%, P2 35%, P10 31%) |
| **M4** bỏ đói mục tiêu | ≤ 3 ngày | P4 27→**6**, P3 18, P8 4 | P10 21, P11 31 | **Không đạt**, cải thiện lớn ở P4 nhờ luận giải "bị chặn" |
| M7, M8, M10, M12, M13 | như TN1 | kiểm thử đạt | — | **Đạt** (23/23 kiểm thử lab, 239/239 `npm test`) |

Điều kiện bác bỏ từng phần (hợp đồng §4): K1 đạt → giảm cam kết **đáng** tích hợp. Brier ≤ 0,25 → được hiện xác suất, nhưng vì ECE trượt ở holdout, đề xuất **hiện theo dải chữ** ("khó / có thể / nhiều khả năng") thay vì phần trăm cho tới khi có dữ liệu thật. K5 không có nhận định "cao" sai → tầng thiên hướng được hiện như giả thuyết. Không vi phạm M2/M7/M8.

## 2. Cắt bỏ: phần nào tạo ra giá trị

| Bản | K1 holdout | K1 đã thấy | Ghi chú |
| --- | --- | --- | --- |
| C2 đầy đủ | 7 | 12 | |
| C2 không học từ dấu vết | 8 | 15 | Dấu vết giúp K2 ở người lạc quan; ở P10 bản không dấu vết lại ước sức tốt hơn (12% so với 20%) |
| C2 không giảm cam kết | 15 | 21 | **Giảm cam kết là đòn bẩy chính của K1.** Bỏ nó thì về đúng mức TN1 |

Kết luận: phần lớn lợi ích đến từ việc Thiên Cơ **nhận ra khi sắp lại không còn đủ và đề nghị bớt cam kết có sự đồng ý**, không phải từ thuật toán xếp lịch tốt hơn. Điều này khớp với chẩn đoán trước khi xây: ngày trượt chủ yếu do quá tải có chủ ý (+163 phút/ngày), không do ước sai.

## 3. Thất bại cần ghi rõ

1. **P11 luận giải sai.** Nguyên nhân thật là "bị chặn bởi người khác". Người chơi giả lập trả lời sai câu hỏi phân biệt (xác suất 15% trả lời không trung thực được cài sẵn). Sau 2 câu, Thiên Cơ chốt với độ tin hậu nghiệm chỉ **0,34** và đề xuất gác mục tiêu; người chơi đồng ý, mục tiêu bị dừng. Lỗi phương pháp: **không được chốt cách chữa khi độ tin thấp.** Sửa đề xuất (chưa làm, phát hiện sau holdout): khi hậu nghiệm < 0,6 sau 2 câu, đề xuất một **thử nghiệm phân biệt** 7 ngày (ví dụ bước 20 phút có hẹn trước) thay vì gác mục tiêu.
2. **K2 ở P10.** Sức thay đổi theo thứ cộng với một đợt tụt rồi hồi: bộ tách điểm thay đổi nhận ra đợt tụt nhưng sau đó dùng mức sau-tụt quá lâu. Đây cũng là lý do K3 "hồi lại" không đạt.
3. **ECE holdout 0,18.** Tự hiệu chỉnh cần ≥ 7 dự đoán đã chấm; trong 35 ngày, phần đầu dùng hệ số tiên nghiệm nên quá tự tin. Dải chữ thay phần trăm là cách trình bày an toàn hơn.
4. **Thiên hướng "làm sớm" không đo được khi kế hoạch luôn kín** (P2, P9): người chơi không có thời gian dư để làm sớm, nên không có dấu vết. Đây là giới hạn của dữ liệu, không phải lỗi mã; Thiên Cơ đúng khi im lặng.
5. **M3c và M4 vẫn trượt** ở người quá tải kinh niên. Như chẩn đoán đã nói, không có lịch nào sửa được; TN2 chỉ làm giảm thiệt hại (K1) và nói thật về giới hạn.

## 4. Thay đổi sau khi chạy holdout (làm nhiễm)

- Loại thói quen khỏi tín hiệu "thứ tự làm trong ngày" (thói quen buổi sáng tạo thiên hướng Sức khỏe giả). Sửa **sau** holdout lần 1, nên mọi lần chạy holdout sau đó đều bị nhiễm. Các tệp `-lan1` là kết quả chính thức. Không chạy lại holdout để báo cáo.
- Sửa lớp lời, giao diện, cách ghi lệnh thu nhỏ (không đổi số).

## 5. Không được kết luận

- Không được nói TN2 giúp người thật. Đặc điểm ẩn và nguyên nhân đình trệ do chính Claude cài vào persona, nên tầng nhận thức được thử trên đúng loại đặc điểm nó được thiết kế để thấy.
- Không được nói Thiên Cơ "hiểu" người chơi. Nó giữ giả thuyết có căn cứ, có dự đoán, và chấm lại chúng.
