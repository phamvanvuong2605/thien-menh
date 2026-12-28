# Khai Nguyên 01 · bảo toàn, hiểu lịch, một ngày trọn vẹn

**Nền:** `integration/02-3` @ `0b02dea`. **Phiếu:** #61 (C-01), #63 (C-02), #64 (C-03). Bản bảy ngày `49f1ba3` và `main` không đổi.

## C-01 · Mất tiến trình
Đối chiếu lại #56, #57, PR 58 trên nền: mọi phát hiện còn nguyên. Khi viết ca thất bại trước lúc sửa thì tìm thêm hai đường nữa.

| Đường mất hoặc sai | Ai tìm | Trên nền | Sau sửa |
|---|---|---|---|
| Chọn lại một bản cũ, nhập ngay tệp khác khi bộ nhớ chật | Codex #57 | mất bản vừa chọn | còn, hoặc dừng và mời tải ra tệp |
| Quay về bản cũ, bật tắt một thiết lập, nhập tệp khi đầy bộ nhớ | Gemini #56, lỗi 1 | mất bản cuối, qua nút thật | như trên |
| Khôi phục hỏng giữa chừng để lại khóa `pre-*`, làm mất ô khác dù báo "chưa có gì thay đổi" | Gemini #56, lỗi 2 | vỡ giao dịch | mọi khóa y như trước |
| Ghi từ bản đọc đã cũ | Codex #57 câu 2, Gemini lỗi 3 | ghi sai nguồn gốc, hôm sau mất bản | từ chối, không khóa nào đổi |
| Tắt máy đúng lúc đang hoàn lại | Claude | một bản vắng mặt trong khoảnh khắc ấy | luôn đủ bản ở mọi bước ghi |
| Bản giữ "trước nâng cấp" chiếm hết chỗ của chính lần lưu | Claude | không lưu được việc, dù còn chỗ | bản giữ ấy nhường |

**Hai gốc chung**
1. *Nhãn "tệp nhập thử, được phép bỏ" gắn nhầm người.* Nó gắn cả cho bản vốn nằm trong trình duyệt, và sống lại khi người chơi đã dùng bản ấy. Nay chỉ nội dung thật sự đến từ ngoài mới mang nhãn, thao tác đầu tiên gỡ nhãn vĩnh viễn, và việc ghi nhãn không bao giờ khiến một bản nào nhường chỗ. Không có nhãn nghĩa là được bảo vệ.
2. *Giao dịch không bao hết những khóa nó chạm.* Nay `GUARDED` có đủ mọi khóa, hoàn lại bằng cách ghi đè tại chỗ trước rồi mới dọn. Bộ nhớ hỏng hẳn giữa chừng thì để nguyên bản thừa và nói thật là chưa hoàn lại được.

`write(storage,state,{from})`: `from` là trạng thái do `read` trả về mà thao tác đã áp lên. Bản chính không còn đúng từng chữ như lúc đọc thì lần ghi bị từ chối. Cả bốn nơi ghi trong `ui/app.js` đều nêu `from`, có bài kiểm canh. Sau mỗi lần ghi có đọc lại; không khớp thì báo, không báo thành công sai. Cấu trúc bản lưu không đổi.

**Bằng chứng**
- `tests/bao-toan.test.js`, 10 ca: 7 ca hỏng trên nền, đạt cả 10 sau sửa. Ba ca còn lại canh cho hành vi vốn đúng không bị đổi.
- `tests/mat-tien-trinh.test.js` của Gemini, nhận từ PR 58. Ba ca tái hiện đã đảo sang khẳng định bảo toàn và đều hỏng khi trả `game/storage.js` về nền. Chạy riêng 32.000 chuỗi có hạt giống mới, không mất bản nào.
- `tests/phuc-hoi.test.js`: chạy riêng 5.000 vòng, hai hạt giống.
- `tools/review-recovery.mjs`: thêm đúng chuỗi của Gemini bằng nút thật trong Chromium, bộ nhớ lấp tới từng ký tự. Nền 42 đạt 1 hỏng, bản sửa 43 đạt.

**Giới hạn:** khóa `nguon` bị sửa tay cho trỏ sai vẫn đánh lừa được trò chơi (ca 7 của Gemini). Khi không có Web Locks, hai tab ghi xen giữa một lần đọc và ghi vẫn là điều trình duyệt quyết định; `from` thu hẹp chứ không đóng hẳn khe ấy. Chưa kiểm Windows, Firefox, Safari. **Chưa có kiểm định độc lập trên bản sửa**: chờ Codex ở #65.

**Lần hỏng đầu của chính bản sửa:** commit `8e6c00e` đạt mọi bài trình duyệt nhưng làm hỏng hai ca cũ trong `engine` và `journey` (xóa nhãn khi không có nhãn, bỏ bản gốc cấu trúc 1 lúc khôi phục), vì trước khi ghi tôi chỉ chạy các bài liên quan. Đã sửa mã ở `13b1c65`, giữ nguyên bài kiểm; vòng đầy đủ trên `13b1c65` đạt 13/13, thêm 32.000 chuỗi và 2.500 vòng với hạt giống khác.

## C-02 · Đọc hiểu lịch
Đáp án của G-05 giữ nguyên từng chữ, chỉ gỡ dấu `dang_sai` ở câu đã đạt. Điểm dưới đây là **điểm sau sửa trên đề đã biết**, không phải điểm mù.

| Bộ G-05 | Lần chạy mù (Gemini) | Sau sửa |
|---|---|---|
| Rõ nghĩa | 25/40 | 40/40 |
| Dễ nhầm | 22/30 | 30/30 |
| Hai nghĩa | 9/30 | 27/30 |

Ba câu còn lại (095, 097, 100) hiểu đúng và có nút đổi nghĩa, nhưng khóa ghi khác cách bộ đọc biểu diễn (`weekly`, mốc "sau 2h" nằm ở `gio`). Theo phiếu, đề không sửa, dấu giữ lại kèm lý do.

**Lỗi gây hại đã đóng:** "vì 17h khóa cổng" thành giờ bắt đầu thay vì hạn; ngày vừa qua bị hẹn sang năm sau; ngày trong tên sự kiện cướp ngày của hạn; số nhà và gam thành lịch; "8h sáng" ghi lúc 15:30 nằm lại trong quá khứ. Câu có hai cách hiểu nay luôn có một nút đổi nghĩa. Ngày xa hơn nửa năm hiện cả năm.

**Tìm thêm khi đối chiếu, có từ trước:** mở "Sửa câu ghi" của một việc hôm nay đã qua giờ rồi bấm Lưu thì việc **tự nhảy sang ngày mai**. Trên lưới 324 tổ hợp ngày, giờ, hạn, bản cũ lệch 64, bản mới lệch 0.

**Đối chiếu cũ mới:** 15.995 câu ghép ở ba thời điểm: 294 câu đổi nghĩa, đều thuộc các nhóm trên; mở sửa rồi lưu lại lệch 0 câu.

**Đo mù thật.** Hai bộ câu mới do một trợ lý viết khi không được xem bộ đọc, khóa SHA-256 rồi chấm đúng một lần trước khi sửa:

| Bộ | Mã băm | Nền `0b02dea` | Bản sửa lúc chấm | Câu sai lịch, nền → sửa |
|---|---|---|---|---|
| 1 · 60 câu | `f520f45d` | 41 | 41 (`90c795e`) | 9 → 9 |
| 2 · 80 câu | `5673c0d3` | 58 | 67 (`a18810f`) | 19 → 8 |

Bộ 1 cho thấy 97/100 ở G-05 phần lớn là khớp với đề đã biết: trên câu lạ, bản sửa đầu không hơn nền. Sau khi sửa theo họ lỗi của bộ 1, bộ 2 mới có tiến bộ thật. Cả hai bộ nay chỉ còn là bài canh hồi quy (`tests/cau-mu.test.js`): lịch đúng 140/140, còn 7 câu thừa chữ trong tên. **Ước lượng trung thực cho câu lạ hiện nay: khoảng 9 trên 10 câu đúng lịch**, và người viết câu là máy, không phải người dùng thật.

**Việc chen ngang:** "họp từ bây giờ tới 16h", "đang họp tới 16h" trước đây thành hạn chót; nay là cuộc họp đang diễn ra.
