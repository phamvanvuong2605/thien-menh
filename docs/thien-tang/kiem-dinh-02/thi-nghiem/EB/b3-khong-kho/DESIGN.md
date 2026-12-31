# Sinh trưởng của Trúc Thú (nguyên mẫu)

"Trúc Thú" là tên làm việc, chưa canon. `sinh-truong.js` chỉ tính toán: không DOM, mạng, `Date.now()`, `Math.random()`.

## Quy luật

1. **Lớn có trần.** Kích thước theo hàm von Bertalanffy `s = 1 − e^(−E)`: nhanh khi non, chậm dần. Khác chỉ số đe dọa tăng không trần của Thiên Uy R2, bậc cuối Cổ Thú là tuổi già của rừng, không phải tận thế.
2. **Theo mùa.** `E` có số hạng mùa của Somers: nhanh nhất giữa hạ, chậm nhất giữa đông; `C = 0,6 ≤ 1` nên không bao giờ co lại.
3. **Lột vỏ ở ngưỡng** `0,2·1,35ⁿ`, tỉ số cố định như quy tắc Dyar. Sáu bậc: Ẩn Tích, Hiện Hình, Lâm Chủ, Trấn Lâm, Sơn Uy, Cổ Thú.
4. **Điềm báo là im lặng.** Nhiều loài ngừng ăn, nằm lặng trước khi lột (lethargus). Năm ngày trước mỗi lần đổi: rừng thôi tiếng bẻ trúc, Thanh Lang dạt ra suối, nước đục, đêm có tiếng nứt; ba mức xa, gần, sát. Dấu tích còn bảy ngày sau. Ngoài hai khung, `diemBao` trả mảng rỗng.
5. **Sự kiện thiên địa** (`theGioi.suKien`) nhân tốc độ tuổi sinh học trong khoảng của nó: linh triều 2, mưa lũ 1,5, hạn hán 0,5. Tốc độ ≥ 0, không đổi được quá khứ.

## Tham số

| Tham số | Giá trị |
|---|---|
| Năm | 360 ngày, 4 mùa |
| K; C; pha mùa | 1,6/năm; 0,6; 0,375 |
| Kích thước đầu | 0,24 (tiệm cận 1) |
| Báo trước / dấu tích | 5 / 7 ngày |

Thú đổi bậc khoảng ngày 14, 50, 90, 150, 449; khoảng cách dài dần. Người mới thấy lần đầu trong hai tuần, lần sau hiếm nên có sức nặng. Số chọn cho dễ quan sát, chưa cân bằng với người thật.

## Thời gian và đồng hồ

- Một ngày thật là một ngày thế giới. `giaiDoan` là lời giải đóng: vắng 400 ngày không cần mô phỏng từng giờ.
- `xuLyQuayLai` cộng `ms/86.400.000` vào ngày, ghi các lần đổi đã vượt (ngày tìm bằng chia đôi), việc thôn tự ứng phó, lượt trở về nếu vắng từ một ngày, và trả `tomLuocVang`. Không sửa đầu vào; vắng `a` rồi `b` bằng vắng `a+b`.
- Không quay ngược: `ms < 0` giữ ngày, gắn `dongHo: 'lui'`; giá trị hỏng gắn `'khong-ro'`; vắng quá 20 năm bị kẹp, gắn `'nghi-van'`. Mô-đun không đọc đồng hồ; bên gọi nên dùng giờ máy chủ. Chỉnh giờ tới chỉ xem trước cảnh, không được thưởng.
- **Mốc ngày 0** là lần đầu bản lưu vào Thanh Trúc Lâm, ghi một lần. Khác mốc UTC chung của R2, vì trò chơi lưu cục bộ: mốc chung khiến người đến sau một năm chỉ gặp Cổ Thú.

## Người chơi tác động

- **Không đổi đường cong.** `giaiDoan` nhận `nguoiChoi` nhưng cố ý không đọc. Mục tiêu đời thực không thành đồng hồ đe dọa; người chơi được nghỉ rồi quay lại (PROJECT_RULES; GROWTH.md nhánh `research/max-thien-uy-kiep-thu`).
- **Đổi điều đọc được.** Từ Luyện Khí có thêm dòng "Linh giác" ước số ngày; người chưa tu vẫn đủ điềm báo.
- **Đổi điều thôn nhớ.** Việc trong game như cắm dấu, dẫn đường, gieo trúc, canh đêm, khơi máng, nhặt vỏ, đưa trẻ về được ghi `{ngay, loai, boi}`. `keLai` kể theo thứ tự, gộp việc lặp, chỉ ghi công đúng `boi`, không gán nhân quả, không trách người vắng, bỏ qua việc hay người lạ. Lớp hậu quả làm riêng sau.

## Rủi ro

- Thú lớn khi vắng có thể bị cảm như phạt; giảm bằng không mất gì trong bản lưu, dấu tích bảy ngày, lời tóm lược.
- Vào mỗi 14 ngày có thể lỡ cả điềm báo lẫn dấu tích; lời kể bù, cảnh thì mất.
- Sự kiện thêm muộn rút ngắn báo trước; phải lên lịch trước năm ngày.
- Kho câu mỏng, dễ lặp. Tham số chưa thử với người thật.

## Chứng thực

- `node --test`: 22 bài qua. Kiểm đơn điệu, trần, ranh giới ±10⁻⁶ ngày, khoảng dài dần; phản chứng năm hồ sơ người chơi; sự kiện có tác dụng, không đổi quá khứ; điềm báo phủ đủ năm ngày trước, bảy ngày sau, im lặng ngoài khung; linh giác; người vào mỗi bảy ngày ở mọi độ lệch không lỡ lần đổi nào, mỗi 14 ngày được kể đủ; đồng hồ lùi, hỏng, nhảy xa, tính kết hợp; ghi công đúng người, không bịa, không trách. Thử đột biến mã (bậc theo số việc, báo trước ngắn, ghi công sai): mỗi đột biến làm ít nhất một bài thất bại.
- Chưa chứng thực cảm nhận người chơi. Đề xuất cho 5–8 người chơi ba tuần với mốc rút ngắn; đo tỉ lệ đoán đúng lần đổi sau khi thấy điềm báo (mục tiêu ≥ 70%), tỉ lệ nhận ra việc mình trong lời thôn kể, và phỏng vấn về cảm giác áp lực khi vắng.

## Nguồn

- von Bertalanffy, L. (1938). A quantitative theory of organic growth. *Human Biology* 10(2):181–213.
- Somers, I. F. (1988). On a seasonally oscillating growth function. *Fishbyte* 6(1):8–11.
- Dyar, H. G. (1890). The number of molts of lepidopterous larvae. *Psyche* 5:420–422.
- Raizen, D. M. et al. (2008). Lethargus is a *Caenorhabditis elegans* sleep-like state. *Nature* 451:569–572.
