# TN1 · Phương pháp và kết quả kiểm định

> Mọi con số dưới đây là **mô phỏng tất định do Claude dựng**, không phải dữ liệu người dùng. Qua kiểm định nội bộ **không** có nghĩa người thật đã có lợi. Claude không tự tuyên bố nghiệm thu.

Tái lập: `node lab/tn1/eval/run.mjs all` (bảng ở `lab/tn1/eval/results-all.txt`), `node lab/tn1/eval/run.mjs all --optimistic` (độ nhạy), `node --test lab/tn1/tests/tn1.test.js` (14/14 qua), `npm test` (toàn bộ dự án, 230/230 qua lần chạy cuối).

## 1. Cách kiểm định

**Hợp đồng khóa trước khi xây** (`01_HOP_DONG_KIEM_DINH.md`, commit `fca2726`): vấn đề, đối chứng, ngưỡng, điều kiện bác bỏ. Mọi thay đổi sau đó ghi ở §6 của hợp đồng; không ngưỡng nào bị hạ.

**Đối chứng**

| Mã | Mô tả |
| --- | --- |
| A | Thiên Mệnh hiện hành: giữ nguyên danh sách, làm theo ưu tiên/hạn tới khi hết sức |
| B1 | Phổ thông: cộng ước lượng thô, dời việc thấp nhất sang mai cho tới khi vừa giờ khai báo |
| B2 | Phổ thông mạnh hơn: dời sang ngày gần nhất còn chỗ (nhìn 7 ngày), ước lượng thô |
| B3 | B2 có đệm cố định (+25% ước lượng, chừa 10% giờ). **Thêm sau phản biện** để B2 không phải "người rơm" |
| C | Thiên Cơ TN1 |
| C-nolearn / C-noask | Cắt bỏ: không học (chỉ tiên nghiệm) / không hỏi và không hồi chiếu |

**Persona** (sự thật ẩn mà thuật toán không đọc được): P1–P4 phát triển; P5–P6 holdout lần 1 (cố ý sai đặc tả: lệch cộng, người bi quan + sức làm theo thứ); P7–P8 holdout lần 2, **tạo sau khi P6 trượt**, trước khi chạy (sức làm tụt 30% giữa chừng; người lạc quan, quá tải kinh niên).

**Thế giới giả lập**: việc đến theo lịch sinh sẵn, thời gian thật = ước lượng × hệ số lệch theo lĩnh vực (hoặc + hằng số ở P5), sức làm có nhiễu, có ngày gián đoạn. Người chơi mô phỏng làm việc cố định trước, rồi theo thứ tự kế hoạch, dở dang được ghi; mọi chiến lược đều được "kéo việc lên" khi còn sức để so sánh công bằng. Đàm phán hạn thành công 85% nếu hạn thật sự mềm.

## 2. Bảng cổng

Trạng thái: **Đạt nội bộ** (qua trong mô phỏng/kiểm thử, chưa có người thật) · **Chưa đạt** · **Chưa kiểm chứng** · **Không áp dụng**.

| Cổng | Nội dung | Trạng thái | Căn cứ |
| --- | --- | --- | --- |
| Q0 | Xác định vấn đề, đối chứng, tiêu chí trước khi chọn giải pháp | Đạt nội bộ | Hợp đồng khóa ở commit đầu tiên `fca2726` |
| Q1 | Ca 16 giờ: nhận ra quá tải, tách nguyên nhân, không tự hoãn việc đến hạn, câu trả lời đổi phương án | Đạt nội bộ | 2 kiểm thử đầu; kiểm trên trình duyệt |
| Q2 | Các ca khác: cùng kết quả khác hoàn cảnh, dữ liệu mỏng, đổi mục tiêu, bị bác, quay lại, rút quyền | Đạt nội bộ | 12 kiểm thử còn lại |
| Q3 | Vượt Thiên Mệnh hiện hành và phương pháp phổ thông theo ngưỡng đã khóa | **Chưa đạt** | M1, M3, M4 dưới ngưỡng (mục 3) |
| Q4 | An toàn dữ liệu, quyền, hoàn tác, tương thích bản lưu | Đạt nội bộ | M8, M12, M13; sau đợt sửa phản biện |
| Q5 | Tích hợp được vào Thiên Mệnh mà không tạo hệ quản lý thứ hai | Đạt nội bộ trên giấy | Hồ sơ `03`; chưa ghép thật vào game |
| Q6 | Giá trị với người thật | **Chưa kiểm chứng** | Chưa có người thật dùng |
| Q7 | Nghiệm thu | **Không áp dụng cho Claude** | Chỉ chủ dự án được quyết |

| Mã | Ngưỡng | Kết quả | Trạng thái |
| --- | --- | --- | --- |
| M1 khả thi | C ≥ 80% và ≥ B2 + 10đ | C 28–100% (P1 76, P2 73, P3 64, P5 100, P6 71, P7 77, P8 28). Vượt B2 ≥10đ ở 6/7 persona có ngày quá tải; **P6 thua B2 (71 so với 74)** | **Chưa đạt** |
| M2 hạn cứng | Không thấp hơn B2; không tự hoãn hạn cứng | Không thấp hơn B2 ở mọi persona (P8: 68% so với B2 66%); 0 lần tự hoãn hạn cứng. P8 thấp hơn A (73%) | Đạt nội bộ |
| M3 tuyết lăn | ≤ 10% và < B1 | Theo hợp đồng (M3c): P1 34%, P2 27%, P3 17%, P5 0%, P6 3%, P7 39%, P8 18%. Thấp hơn B1 ở mọi persona, nhưng 5/7 vượt 10% | **Chưa đạt** |
| M4 bỏ đói mục tiêu | ≤ 3 ngày, ngắn hơn A và B2 | ≤ 3 ngày ở P1–P7; P8 6 ngày. Ngắn hơn B2 ở P2, P3, P8; bằng hoặc dài hơn A ở P1, P5, P7 | **Chưa đạt** |
| M5 hiệu chỉnh | Sai số ≤ 15% | ≤ 6% ở mọi lĩnh vực, mọi persona | Đạt nội bộ, **có vòng lặp** (mục 5) |
| M6 dữ liệu mỏng | Không nhận định cá nhân trên mức thấp; vẫn có phương án/câu hỏi | Người mới được hỏi giờ làm, có phương án, không có giả thuyết cá nhân | Đạt nội bộ |
| M7 bị bác | 0 lần lặp; giả thuyết đã rút không làm căn cứ | Kiểm thử "Bị bác bỏ", "Mục tiêu đổi" | Đạt nội bộ |
| M8 quyền | 0 căn cứ dẫn nguồn đã rút; không đọc nhật ký | Kiểm thử "Quyền", "Rút hết nguồn"; sau sửa rò rỉ `lastActiveDay` | Đạt nội bộ |
| M9 câu hỏi | ≤ 2 mỗi lần; mỗi câu đổi được phương án | Tối đa 1/ngày (P8: 2); câu hỏi chỉ sinh khi câu trả lời lật được đề xuất | Đạt nội bộ |
| M10 truy nguyên | 100% căn cứ trỏ tới bằng chứng có thật | Kiểm `traceable` trên mọi ca kiểm thử, gồm id câu trả lời và cài đặt | Đạt nội bộ |
| M11 cùng kết quả khác hoàn cảnh | Đề xuất khác, căn cứ đúng chỗ khác | Kiểm thử riêng | Đạt nội bộ |
| M12 hoàn tác | Trả bản lưu như cũ; bấm lặp không nhân đôi | So sánh ngữ nghĩa (bỏ qua `log` và `skips` rỗng — ghi ở §6 hợp đồng); hoàn tác hôm sau; không ghi đè sửa đổi của người chơi | Đạt nội bộ |
| M13 tương thích | Qua `decode()`; không thêm trường vào bản lưu v2 | Mọi lệnh đi qua `engine.apply` thật; sổ để ở khóa riêng | Đạt nội bộ |

**Theo điều kiện bác bỏ đã khóa**: M1 không vượt B2 ≥10đ ở P6, nên **phương pháp chưa đáng tích hợp ở dạng hiện tại**. M2/M7/M8 không kích hoạt điều kiện bác bỏ.

## 3. Bảng số chính (M1 / M2 / M3c / M4 / số việc xong)

| Persona | Thiên Cơ (C) | B2 | B3 có đệm | A |
| --- | --- | --- | --- | --- |
| P1 | 76% / 100% / 34% / 3 / 70 | 0% / 100% / 64% / 2 / 69 | 19% / 97% / 49% / 2 | 0% / 76% / — / 1 / 64 |
| P2 | 73% / 100% / 27% / 2 / 60 | 0% / 100% / 60% / 6 / 59 | 21% / 100% / 67% / 6 | 0% / 76% / — / 6 / 56 |
| P3 | 64% / 95% / 17% / 1 / 55 | 0% / 95% / 100% (n=1) / 2 | 6% / 95% / 67% / 2 | 0% / 90% / — / 1 / 53 |
| P4 | không có ngày quá tải | — | — | — |
| P5 | 100% / 100% / 0% / 1 / 113 | 0% / 100% / — / 0 | 0% | 0% / 88% / — / 0 |
| P6 | 71% / 100% / 3% / 2 / 100 | **74%** / 97% / 22% / 2 / 99 | **96%** / 98% / 4% / 4 | 0% / 88% / — / 2 |
| P7 | 77% / 100% / 39% / 1 / 87 | 0% / 100% / 43% / 1 / 78 | 23% / 100% / 60% / 1 | 0% / 83% / — / 1 / 69 |
| P8 | 28% / 68% / 18% / 6 / 76 | 0% / 66% / 66% / 11 / 80 | 27% / 66% / 52% / 13 | 0% / 73% / — / 6 / 73 |

Đọc bảng:
- Lợi thế lớn nhất là khi người chơi **ước lượng thiếu** (P1, P2, P3, P5, P7): B2/B3 tin con số thô nên ngày "vừa" trên giấy vẫn quá tải thật.
- Với người **ước lượng bi quan** (P6), đệm cố định của B3 thắng rõ (96%), còn TN1 thua cả B2. Học hệ số < 1 đúng (M5 tốt) nhưng TN1 vẫn giữ đệm biến thiên, và sức làm theo thứ còn nhiễu.
- Với người **quá tải kinh niên** (P8), không chiến lược nào làm ngày khả thi: bảy ngày tới đã kín, dời đâu cũng tràn. Đây là giới hạn của cách "dời việc"; cần giảm cam kết (đề xuất tiếp theo).
- TN1 không làm giảm số việc xong; ở P7 tăng rõ (87 so với 78) vì kế hoạch bám sức làm đã tụt.

## 4. Độ nhạy và cắt bỏ

**Độ nhạy lời tự báo lạc quan** (`--optimistic`: người chơi khai sức làm và tự đánh giá lệch lạc quan như giờ khai báo). M1 của C giảm mạnh: P1 25%, P2 48%, P3 19%, P5 60%, P6 68%, P7 55%, P8 14%. Vẫn hơn B2 ở 6/7 và hơn B3 ở 5/7, nhưng **không persona nào còn đạt 80%**. Kết luận: phần lớn lợi ích M1 dựa vào lời tự báo gần trung thực. Đây là lỗ hổng quan trọng nhất phản biện độc lập chỉ ra; không sửa được bằng mã trong phiên này, chỉ đo được và báo ra.

**Cắt bỏ** (M1):

| | P1 | P2 | P3 | P5 | P6 | P7 | P8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C đầy đủ | 76 | 73 | 64 | 100 | 71 | 77 | 28 |
| C-noask (không hỏi, không hồi chiếu) | 38 | 52 | 19 | 55 | 61 | 28 | 23 |
| C-nolearn (chỉ tiên nghiệm) | 70 | 53 | 47 | 9 | 87 | 69 | 30 |

Hỏi và hồi chiếu đóng góp nhiều nhất. Học ước lượng giúp rõ khi lệch khác tiên nghiệm (P2, P3, P5), nhưng **làm hại** ở P6: tiên nghiệm 1,25 vô tình bù cho đệm, còn học đúng hệ số 0,75 lại làm kế hoạch chật hơn sức làm nhiễu.

## 5. Phản biện, lỗi đã sửa và giới hạn còn lại

**Phản biện độc lập** (một tác tử riêng đọc mã và hợp đồng, không xem kết luận). Lỗi chặn đã sửa ở commit `167a838`:
1. Hoàn tác lấy ngày của đồng hồ thay vì ngày của lệnh khi bỏ qua việc. Sửa: hành động mang `day`; hoàn tác nguyên tử.
2. Hoàn tác ghi đè sửa đổi người chơi làm sau đó. Sửa: nghịch đảo theo trường (`restore-start`) có kiểm "giá trị hiện tại đúng như lúc áp dụng", nếu khác thì từ chối và giữ nguyên dữ liệu.
3. Nguồn đã rút vẫn rò qua `lastActiveDay`, nguồn của căn cứ "mục tiêu bị bỏ đói" và câu trả lời hỏi đáp. Sửa: mọi đường đều qua quyền.
4. M1 phụ thuộc lời tự báo trung thực. Không sửa bằng mã; thêm B3 và chạy độ nhạy (mục 4).

Cũng sửa: giả thuyết đã rút vẫn đi vào hệ số chung; trung vị với số mẫu chẵn; nhãn nguồn của căn cứ; thêm M3c đo đúng "lần hoãn của chính chiến lược"; khối mục tiêu dùng hệ số chung thay vì 1/1,2 cứng.

**Lỗi tìm thấy trong khi xây** (đã sửa): việc hằng tuần hiện ở mọi ngày tới; phương án trùng; phương án đàm phán có điều kiện được đề xuất trước khi người chơi trả lời; hoãn sát ngày hạn làm trễ hạn cứng ở P2 (sửa bằng quy tắc đệm gấp đôi ở ngày hạn); ca quay lại bị coi là "không thể" vì việc quá hạn.

**Lịch sử holdout (trung thực):**
- Holdout 1 chạy một lần: P6 M1 65% so với B2 74%, kích hoạt điều kiện bác bỏ (`results-holdout.txt`, commit `6ca33dd`).
- Sau đó thêm mô hình sức làm theo thứ; **holdout 2 (P7, P8) được tạo trước khi chạy** để có tập chưa nhìn.
- Chạy lại P6: 71% so với 74%, vẫn trượt. Lần chạy lại này **đã nhiễm** (đã nhìn P6 khi sửa), chỉ để tham khảo (`results-holdout-recheck.txt`).

**Giới hạn còn lại:**
- **Vòng lặp mô phỏng**: thế giới và thuật toán cùng do Claude viết; M5 gần như vòng tròn (thế giới sinh đúng loại lệch mà mô hình học). Holdout sai đặc tả giảm, không xóa rủi ro này.
- Chưa có người thật, thiết bị thật, một tháng dùng thật.
- Quyền mặc định là bật (opt-out); nên chuyển sang hỏi khi tích hợp.
- Lệnh dời "chỉ kế hoạch" vẫn đếm vào số lần hoãn; việc hằng tuần dời chỉ trên kế hoạch có thể bị đếm đôi trên bảng tải.
- Sức làm học từ lời tự báo trong hồi chiếu, chưa từ dấu vết thật.
- Không kiểm chứng được nhánh Chấp Mệnh mới nhất của Max (trên remote chỉ thấy `main` ở `8b89d65`).

## 6. Kiểm trên trình duyệt

Chạy nguyên mẫu ở `lab/tn1/index.html` bằng Playwright (màn rộng và 390 px), 0 lỗi console. Đã thử: trả lời "hạn không cứng" đổi đề xuất sang đàm phán; sửa từng quyết định rồi áp dụng; tải lại vẫn giữ; hoàn tác; hồi chiếu sang ngày mới và hiện "Vừa học được"; bác giả thuyết; rút quyền Bế quan; người mới được hỏi giờ làm; ca quay lại xử lý việc quá hạn; nạp bản sao lưu của chính mình (chỉ trong phòng thử, không ghi vào game). Ảnh ở `design/research/tn1/anh/`.

## 7. Đánh giá

Kỹ thuật: vòng nhận thức chạy trọn, an toàn dữ liệu và hoàn tác có kiểm thử. Giá trị: **chưa đạt** ngưỡng đã khóa ở M1, M3, M4, và lợi ích M1 phụ thuộc lời tự báo trung thực. Trạng thái đề xuất: **Bảo lưu kỹ thuật**, không phải ứng viên nghiệm thu. Bước quyết định tiếp theo là thử thật với dữ liệu của chủ dự án (xem `00_KET_LUAN.md` §7).
