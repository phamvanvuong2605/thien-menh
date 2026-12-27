# Hội Thẩm 02.1 · đối chiếu và hợp nhất Codex 02

**Nhánh duy nhất để kiểm định và dùng thử:** `integration/hoi-tham-02`.
**Hai nguồn:** tích hợp Claude `9f16040` và kiểm định Codex `3d1aac6`, cùng gốc `5fd5fbb`.
**Cách hợp nhất:** lịch sử Codex 02 đã được nối vào nhánh. Bộ đọc câu và bộ xếp ngày hai bên khác kiến trúc, nên các bản sửa ở đó được viết lại theo hành vi, không chép nguyên. Báo cáo gốc: `HOI-THAM-CODEX-02.md`.

**Điểm xuất phát:** chạy các ca Codex trên `9f16040` thì bộ xếp ngày trượt 10/10, bộ đọc câu trượt 3/4, tương thích trượt 1/2, bộ giao dịch không nạp được. Phản biện đúng: bản trước chưa kế thừa Codex 02.

## Bảng đối chiếu
Mọi dòng đều ở trạng thái **đã xử lý, có ca kiểm thử đạt**, trừ nơi ghi khác. "B" là kiểm trong Chromium thật.

| Mức | Phát hiện của Codex | Xử lý trong bản hợp nhất | Bằng chứng |
| --- | --- | --- | --- |
| P0 | Hoàn tác xoá mất sửa đổi của tab khác | Nhận `daySnapshot`, so trong khóa ghi, chặn cả lô. Mở rộng sang biểu mẫu đầy đủ và hộp thoại xoá, hai chỗ Codex ghi là còn hạn chế | `review-transactions` 1; B `review-browser.py`, `review-tabs.cjs` |
| P0 | Dòng thứ 21 và phần tên quá 100 ký tự bị cắt lặng lẽ | Chặn cả lô, nói số dòng thừa, giữ nguyên chữ. Bỏ luôn giới hạn 2400, 300 và 100 ký tự ở ba ô nhập vì trình duyệt cũng cắt lặng lẽ khi dán | `review-transactions` 4; `doc-viec` "Ghi quá 20 dòng"; B `review-tabs.cjs` |
| P1 | "Mai trả tiền hạn 17h" lúc 23:50 kéo về hôm nay | Hạn dùng ngày trong câu, đã có trong bộ đọc mới | `review-parser` 2 |
| P1 | "Sau 30 phút" qua nửa đêm thành thời lượng | Viết lại: cộng thời gian trôi thật rồi đọc ngày địa phương | `review-parser` 1, 4 |
| P1 | Sửa việc lặp làm mất hạn giờ | `writeLine` ghi lại hạn; màn xem trước hiện hạn | `review-parser` 3 |
| P1 | Ngày sai như 31/02/2027 | Chặn và nói rõ; viết trong ngoặc kép nếu là tên | `review-transactions` 4; `doc-viec` "Ngày gõ nhầm" |
| P1 | Bắt đầu một giờ hẹn làm mất cảnh báo trùng; hẹn ngày mai không báo trùng | Nhận: giờ hẹn giữ nguyên khối khi chạy, xem trước kiểm cả ngày khác | `review-schedule` 4, 5 |
| P1 | Mốc "muộn nhất" sai, hai việc cùng hạn không đổi chỗ được | Viết lại trên bộ xếp mới: xếp ngược cùng luật chia, chừa thêm giờ nghỉ trưa. Không chen lên việc bạn chọn làm trước | `review-schedule` 1, 2, 3 |
| P1 | Tab không giữ phiên vẫn hiện như điều khiển được | Nhận: dẫn sang Xem lại phiên, gồm cả nút Bắt đầu việc khác | B `review-browser.py`, `review-tabs.cjs` |
| P1 | Phiên qua nửa đêm tính cho lượt hôm sau | Nhận `taskDay`, chặn Xong khác kỳ. Áp dụng thêm cho "Việc còn dang dở" và đổi việc giữa chừng | `review-transactions` 3; `review-schedule` 6; `dong-ngay` "Phiên qua nửa đêm"; B |
| P1 | Main sửa hạn làm ngày đã xếp nằm sau hạn | Nhận: cảnh báo, không tự dời | `review-compat` 2 |
| P2 | Nút gỡ quá tải dùng phương án đã cũ | Nhận: nút mang đúng đề xuất đang hiện, so lại khi ghi | `review-transactions` 5; B |
| P2 | Ngày dời tới có hẹn trùng; khép ngày báo thiếu việc lặp; hạn chưa tới bị coi là quá hạn | Nhận | `review-schedule` 7, 8, 9, 10 |

**Một chỗ chỉnh trong ca của Codex:** `review-parser` so vòng viết ra rồi đọc lại trên mọi trường được lưu, bỏ `alt` và `dayGuess`. Hai trường ấy là gợi ý trên màn hình, sinh từ cách viết và không lưu. Các ca còn lại giữ nguyên văn.

**Lỗi tìm thêm khi hợp nhất, đã sửa:** "thứ hai, tư và sáu" mất thứ tư khi bỏ chữ "thứ"; "Nộp bài thứ hai" bị hiểu là bài số hai; "Tỉ số 50/60" bị hiểu là ngày; "T5 21/5" lệch thứ thì nay hiện cả hai để bạn thấy.

**Giữ từ Claude:** bộ đọc theo cụm (275 câu độc lập vẫn đạt), giờ nghỉ, "Làm trước", buổi đã chọn, đổi việc giữa chừng, nghỉ 5 phút, "Việc còn dang dở", bản đầu ngày.

## Kết quả
- 285/285 ở từng múi giờ UTC, Asia/Ho_Chi_Minh, Asia/Bangkok, America/New_York, không bỏ qua ca nào.
- Mọi bước của `tools/review-browser.py` (Codex) và 14 ca của `tools/review-tabs.cjs` đều đạt.
- Bản lưu có `taskDay` và giờ nghỉ mở, ghi tiếp được ở main `8b89d65` rồi quay lại nguyên vẹn. Main không hiểu dữ liệu Dòng ngày nhưng không xoá nó.
- 100 việc cùng hạn, trung vị: xếp ngày 0,9 ms, xem trước 2,0 ms, dựng bảng 8,5 ms.

## Còn giới hạn
- Chưa thử trên Windows thật, điện thoại thật, trình duyệt thiếu Web Locks. Chưa có người dùng thật.
- Mất điện có thể mất tối đa phần thời gian sau lần ghi phiên gần nhất. Việc đã ghi không mất.
- Bản sao đầu ngày nằm cùng trình duyệt. Xoá dữ liệu trình duyệt là mất cả hai, nên vẫn cần Xuất bản sao ra tệp.
- Giờ lặp lại khi kết thúc giờ mùa hè và câu quá mơ hồ vẫn chưa chắc. Việt Nam không đổi giờ.

## Xin Codex kiểm lại
Chạy lại bộ của mình trên commit được công bố, rồi tìm ca mới ở ba chỗ được viết lại: `parseLine`, `arrange` cùng `latestStart`, và `checkGuard` trong `ui/app.js`.
