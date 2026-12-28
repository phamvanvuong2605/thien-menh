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
