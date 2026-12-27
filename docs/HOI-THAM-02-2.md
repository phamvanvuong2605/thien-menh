# Hội Thẩm 02.2 · hoàn thiện bản thử nghiệm bảy ngày

**Nền:** `integration/hoi-tham-02` @ `0c59447`. **Nhánh giao:** `integration/hoi-tham-02`, một bản hợp nhất duy nhất. Main không bị sửa, không dùng dữ liệu thật.
**Nguồn việc:** năm nhóm Vương nêu ngày 27/12/2026. Chưa thấy báo cáo kiểm định 02.1 của Codex trên GitHub (nhánh `review/codex-hoi-tham-02` vẫn ở `3d1aac6`), nên các ca dưới đây do Claude tự tái hiện trên `0c59447`. Có báo cáo thì đối chiếu tiếp theo số nhóm.

## Đối chiếu
| Nhóm | Ở bản `0c59447` | Nguyên nhân gốc | Cách sửa | Bài thử |
| --- | --- | --- | --- | --- |
| 1. Ngày bắt đầu, lịch lặp, giờ hạn | "đọc sách mỗi ngày **từ 1/1 trước 21h**" ghi 1/1 thành hạn, mất ngày bắt đầu. Đổi thứ tự thì lại đúng. | Giờ hạn kéo theo mọi ngày đứng cạnh nó. | Việc lặp có ba mốc riêng: ngày có chữ "từ" hoặc "bắt đầu" là bắt đầu, "đến 31/1" hoặc "hạn 31/1" là kết thúc, giờ hạn áp cho từng buổi. | `ben-vung` nhóm 1, hơn 900 câu hoán vị |
| | Mở biểu mẫu sửa, xoá "từ ngày 5/1" rồi lưu: ngày bắt đầu vẫn bị giữ lại. | Ô trống bị hiểu là "không đổi". | Ngày đã hiện trong câu mà bị xoá là bỏ. Ngày bắt đầu không còn hiện vì đã qua thì được giữ. | như trên |
| | "từ 20/12" gõ ngày 28/12 thành 20/12 **năm sau**. Lịch lặp chưa tới ngày thì không thấy ở đâu trong Dòng ngày. | Ngày đã qua luôn bị đẩy sang năm sau. Ngăn "Sắp tới" chỉ nhận việc một lần. | Ngày bắt đầu vừa qua trong nửa năm được giữ. Lịch lặp hiện ở "Sắp tới", hết hạn thì ở "Lịch lặp đã kết thúc". | như trên |
| 2. Trạng thái Bế quan | Tạm dừng lúc 11:59 thì giờ nghỉ trưa biến mất, màn hình ghi "Đang làm". | Mọi phiên còn mở đều bị coi là đang chạy. | Ba trạng thái tách riêng. Chỉ phiên đang chạy mới lấn giờ nghỉ, và chỉ đúng phần nó còn cần. Phiên im quá 75 giây tính là chờ xác nhận. | nhóm 2 |
| | Kỳ nghỉ đứng lại khi máy ngủ hoặc đóng tab. | Dùng chung luật "phải xác nhận phút" của phiên làm. | Kỳ nghỉ trôi theo giờ thật, tab nào cũng khép được. | nhóm 2 |
| 3. Hẹn kết thúc sau hạn | "Họp 15h-17h30 trước 17h" ghi im lặng. | Việc hẹn giờ chưa từng được so với hạn. | `pastDue` so giờ kết thúc với hạn, kể cả qua nửa đêm, hẹn lặp, ngày khác, chưa rõ độ dài. Báo lúc gõ, trong biểu mẫu, trong Dòng ngày và "Sắp tới". | nhóm 3 |
| | Hạn sớm hơn ngày hẹn thì cuộc hẹn tự bị kéo sang ngày của hạn. | Luật "ngày làm không vượt hạn" áp cả cho buổi hẹn. | Cuộc hẹn đứng yên, mâu thuẫn được báo ra. | nhóm 3 |
| 4. Đồng hồ giữa nhiều tab | Tab phụ đọc phải mốc mới hơn đồng hồ của nó dù 1 mili giây là phiên đang chạy bị chuyển sang chờ xác nhận. | Giờ được lấy trước khi vào khóa ghi, và mốc "ở tương lai" bị coi là gián đoạn. | Lấy giờ trong khóa. Tab phụ bỏ qua mốc tương lai. Máy chỉnh lùi giờ thì neo lại mốc, không cộng phút. | nhóm 4 |
| | Muốn làm tiếp ở tab khác phải xem lại, xác nhận, rồi tiếp tục. | Chưa có cách chuyển đồng hồ. | "Làm tiếp ở tab này" (`focusTake`). Bấm Xong ở tab nào cũng được. Tab giữ đồng hồ im quá 75 giây thì vẫn phải xác nhận. | nhóm 4 |
| 5. Bản dự phòng | Bộ nhớ đầy thì bản đầu ngày không được giữ, hoặc bị xoá để nhường chỗ, đều im lặng. | Lỗi bị nuốt. | Cảnh báo đứng yên ở mọi màn, còn sau khi tải lại và hiện ở tab khác, kèm "Xuất bản sao". Cài đặt nói rõ ngày của bản còn giữ và có "Thử giữ lại". Việc đang ghi vẫn được lưu. | nhóm 5 |

## Điều cần biết
- Ngày trần đứng cạnh giờ hạn trong câu lặp ("mỗi ngày trước 9h mai") được đọc là ngày bắt đầu và có nút đổi sang "làm đến hết ngày ấy". Đây là một lựa chọn, không phải điều chắc chắn.
- Việc lặp có "Hạn chót" thì Dòng ngày thôi xếp sau ngày ấy. Danh sách đầy đủ trong sổ vẫn hiện như cũ.
- Lịch lặp đã ghi sai ở bản trước (ngày bắt đầu nằm nhầm ở hạn) không tự sửa, vì không phân biệt được với hạn thật. Chúng hiện "đến hết …" và sửa được bằng một câu.
- Cảnh báo giờ hẹn vượt hạn không chặn ghi.
- Dữ liệu mới: khóa nhỏ `thien-menh.du-phong` ghi ngày và lý do không giữ được bản dự phòng. Cấu trúc bản lưu không đổi.
- `tools/review-browser.py` của Codex được sửa một bước: phiên còn mới thì bấm `focusTake`, không còn `focusRecover` rồi `focusResume`.

## Kết quả kiểm
- `npm test`: 310/310 ở UTC, Asia/Ho_Chi_Minh, Asia/Bangkok, America/New_York, không bỏ qua ca nào. 25 ca mới ở `tests/ben-vung.test.js`.
- 3.000 ngày ngẫu nhiên với phiên chạy, dừng, chờ xác nhận, đổi tab, đồng hồ lùi: không lấn giờ nghỉ, không chồng việc, không cộng thừa phút.
- `npm run build`, `npm run check:build`, `npm run test:smoke`: đạt. `tools/review-browser.py`: đạt. `tools/review-tabs.cjs`: 27/27.
- Mô phỏng bảy ngày ở 1366×768 và 390×844: không lỗi trang, không tràn.
- Bản lưu đi về hai chiều với main `8b89d65` và bản Hội Thẩm 02 đầu tiên: đạt.
- Bộ câu độc lập: 108/108, 90/94, 78/78 câu rõ nghĩa, không đổi so với trước.

**Chưa kiểm:** Windows thật, điện thoại thật, Firefox và Safari, trình duyệt không có Web Locks, người dùng thật.

## Codex cần soi
1. Câu lặp có hai mốc ngày và hai mốc giờ, nhất là câu không dấu.
2. Hai tab thật cùng mở lâu, một tab bị trình duyệt làm chậm.
3. Bộ nhớ đầy thật trong Chrome, Edge và Firefox.
