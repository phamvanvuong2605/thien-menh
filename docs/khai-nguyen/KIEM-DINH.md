# Khai Nguyên · Kiểm định

Mọi số dưới đây chạy lại được bằng lệnh ghi kèm. Chưa có người dùng thật nào thử: đây là giới hạn lớn nhất.

## 1. Tám tình huống của đề bài

Bài kiểm ở `tests/khai-nguyen.test.js`, chạy bằng `node --test tests/khai-nguyen.test.js`.

| Tình huống | Khai Nguyên làm gì | Kiểm bằng |
|---|---|---|
| 60 giờ trong 20 ngày | Một câu là có phần hôm nay. Làm đúng phần thì xong đúng ngày đã hứa hôm đầu, không trượt | Bài 1 và trình duyệt |
| Nhiều dự án, việc lặp, giờ hẹn không đổi | Giờ hẹn đứng yên, việc lớn chỉ dùng phần trống | Bài 2 |
| Tổng vượt khả năng | Nói thiếu bao nhiêu giờ, đưa lối lùi, thu gọn, gác, thêm giờ, đã thử là kịp | Bài 3 và 220 bộ ngẫu nhiên |
| Bị dời nhiều lần | Sau ba lần hỏi lý do và đưa cách đổi | Bài và trình duyệt |
| Chưa ước được | Không bịa số. Giao một buổi, xong mới hỏi | Bài và trình duyệt |
| Sự kiện bất ngờ | Báo bận một quãng, thấy ngay hạn nào còn kịp, hoàn tác được | Bài và trình duyệt |
| Nhiều mục tiêu chưa biết chia | Có hạn đi trước, không hạn giữ số buổi mỗi tuần, tối đa ba việc mỗi ngày | Bài. Còn yếu, xem mục 4 |
| Muốn bắt đầu ngay | Ba chạm từ lúc mở tới lúc đồng hồ chạy | Trình duyệt |

## 2. Kiểm kỹ thuật

| Phép kiểm | Kết quả |
|---|---|
| Toàn bộ bài đơn vị, `npm test` | Xem [ket-qua.md](ket-qua.md). Nền trước công trình: 340 bài |
| Kịp hay không, so với hai cách tính khác | Trùng trên 3000 bộ ngẫu nhiên và 600 bộ có phụ thuộc |
| Trang và lối gỡ, 220 bản lưu ngẫu nhiên | Luôn mở được. Lối nào hiện ra cũng làm mọi hạn kịp thật |
| Đi trọn đường trên Chromium, `node tools/review-khai-nguyen.mjs 390 844` | 33/33 ở 390×844 và 1280×800 |
| Bản lưu qua lại ba bản đã giao, `node tools/review-compat.mjs` | Phần việc lớn còn nguyên khi bản cũ mở, ghi tiếp rồi trả lại |
| Bốn múi giờ khác nhau | Bài việc lớn đạt ở New York, London, Kiritimati và giờ mặc định của máy |
| Bộ câu cũ, 395 câu | Không câu nào bị hiểu nhầm thành việc lớn |
| Tốc độ với 80 việc nhỏ và 20 việc lớn | Trang dựng chừng 50 mili giây. Ca xấu nhất đã thử, 100 việc lớn cùng quá sức: chừng 0,3 giây |

**Phản biện độc lập.** Một tác nhân phụ tìm cách phá luật tính, nêu 19 điểm, trong đó một lỗi làm trang sập đúng lúc cần lối gỡ. Một tác nhân khác dùng thử như người mới trên trình duyệt, nêu 25 điểm, năm điểm chặn đường. Cả hai đều là máy, không thay được người thật. Các lỗi luật tính đã sửa có bài giữ ở `tests/khai-nguyen-phan-bien.test.js`. Phần chưa sửa nằm ở [BAN-GIAO.md](BAN-GIAO.md).

## 3. So với lập lịch thông thường

`node tools/khai-nguyen-mo-phong.mjs 200 1` (đổi số cuối để đổi hạt). Đây là **mô phỏng**, người giả với giả định ghi trong tệp: sức thật mỗi ngày bằng 50 tới 115% mức đã định, 12% ngày mất trắng, vài ngày bận bất ngờ, việc thật thường nặng hơn ước 15%. Mức dự phòng chọn trên hạt 2026, số dưới lấy ở ba hạt khác 1, 2, 3.

**Vừa sức** (241 người giả)

| Cách | Đúng hạn gốc | Ngày phải làm hết sức | Báo trước, trong số việc trễ |
|---|---|---|---|
| Để sát hạn mới làm | 18 tới 23% | 34 tới 38% | không |
| Chia đều một lần, dồn nợ | 40 tới 48% | 24 tới 25% | không |
| Lấp đầy lịch theo hạn, có ước lại | 97 tới 98% | 67 tới 72% | 1,5 tới 4,2 ngày |
| **Khai Nguyên, có ước lại** | 91 tới 93% | 30 tới 36% | 9,8 tới 11,8 ngày |
| Khai Nguyên, bỏ qua mọi lời hỏi | 75 tới 80% | 25 tới 31% | 3,4 tới 4,2 ngày |

**Quá sức** (359 người giả, không cách nào kịp hết)

| Cách | Đúng hạn gốc | Trễ mà không được báo trước |
|---|---|---|
| Lấp đầy, ước lại và lùi hạn | 35 tới 37% | 3 tới 4% |
| **Khai Nguyên, ước lại và lùi hạn** | 39 tới 43% | 0,6 tới 1,6% |

Đọc cho đúng:

- **Hơn rõ** so với để sát hạn và chia đều: 39 tới 67 điểm đúng hạn khi vừa sức.
- **Thua** cách lấp đầy lịch 4 tới 6 điểm khi việc vừa sức, ở cả ba hạt. Đổi lại số ngày phải làm hết sức chỉ bằng nửa và lời báo trễ tới sớm hơn hẳn. Ai chỉ cần chắc hạn thì lấp đầy lịch vẫn tốt hơn.
- **Hơn** lấp đầy 3 tới 7 điểm khi quá sức. Hạt 1 và 3 rõ, hạt 2 chưa chắc vì khoảng tin cậy còn chứa số không.
- **Phụ thuộc câu trả lời.** Bỏ qua mọi lời hỏi ước lại thì mất chừng 11 tới 17 điểm và thua cả cách lấp đầy không ước lại.
- Mô phỏng không đo được cảm giác, động lực hay việc người dùng có mở sổ mỗi ngày không.

## 4. Đánh giá thẳng

- **Có giá trị nhất:** ghi một câu rồi biết ngay hôm nay làm bao nhiêu, và nói sớm khi không kịp.
- **Còn yếu:** chia nhiều mục tiêu không hạn. Sổ giữ nhịp cho từng việc nhưng chưa giúp người chơi chọn mục tiêu nào đáng làm trước.
- **Chưa biết:** người thật có trả lời câu hỏi ước lại không. Con số ở trên phụ thuộc điều này.
