# Hội Thẩm 02.3 · phục hồi dữ liệu và công cụ kiểm

**Nền:** `integration/hoi-tham-02` @ `49f1ba3`. **Nhánh:** `integration/02-3`, là bản ứng viên. Bản bảy ngày `49f1ba3` đứng yên.
**Nguồn việc:** hồ sơ Codex `review/codex-release-02-2` @ `f59009c`, hai phát hiện R22-01 và R22-02.

## R22-01 · đã sửa, chờ Codex kiểm hẹp
Tái hiện trên `49f1ba3`, bốn đường mất dữ liệu, không chỉ một:

| Đường | Ở `49f1ba3` | Ở nhánh này |
|---|---|---|
| Bản chính hỏng, nhập một tệp | Bản dự phòng và bản trước lần nhập cùng thành bản hỏng | Bản đọc được còn nguyên, phần hỏng cất riêng ở `thien-menh.save.hong` |
| Nhập thử hai tệp liền nhau, không có gì hỏng | Bản người chơi đang dùng bị đẩy khỏi chỗ giữ | Bản đang dùng đứng yên ở "bản trước khi nhập", tệp nhập thử nằm ở "bản cũ hơn" |
| Bản chính biến mất, tạo nhân vật mới | Hôm sau bản dự phòng bị hồ sơ mới thế chỗ | Bản dự phòng được cất trước, màn bắt đầu đưa ra nút khôi phục |
| Ghi hỏng giữa lúc khôi phục | Bản trước lần nhập đã bị ghi đè dù khôi phục không thành | Hoàn lại mọi ô nhớ như trước |

## R23-01 · trạng thái trống thế chỗ bản dự phòng, đã sửa
Phản biện độc lập nêu trên `f9834d0`: bản dự phòng có nhân vật, bản chính là `fresh()` hợp lệ nhưng `profile` là `null`, tạo nhân vật mới thì bản cũ mất. Tái hiện đúng. Nguyên nhân: mã chỉ hỏi "có đọc được không", chưa hỏi "có tiến trình không", và chưa hỏi "tiến trình ấy còn ở đâu nữa không". Cùng gốc ấy còn:

| Đường | `49f1ba3` | `f9834d0` | Có xảy ra qua giao diện không |
|---|---|---|---|
| Bản chính trống, tạo nhân vật mới | mất | mất | Có, sau khi nhập một tệp chưa có nhân vật lúc bản chính đã mất hoặc hỏng. Không nút nào khác tạo ra trạng thái trống |
| Bản chính mất, tạo nhân vật mới ở `49f1ba3`, sau đó ghi tiếp bằng bản mới hơn | mất | mất | Có, chỉ cần tạo nhân vật rồi hôm sau ghi một việc |
| `retryBackup` khi bản chính trống | mất | mất | Không, nút này chỉ hiện khi có nhân vật. Vẫn chặn |
| `write` trạng thái trống lên bản đang dùng | mất | mất | Không, `apply` từ chối. Vẫn chặn |
| Nhập nhiều tệp khi các ô đều giữ nhân vật khác nhau | mất | mất | Có, hiếm. Do phép thử ngẫu nhiên tìm ra |

Một luật duy nhất, hàm `expendable`: một ô chỉ được nhường khi nó không có nhân vật, hoặc khi tiến trình của nó còn nguyên trong một ô khác. Cách nhận ra "còn nguyên" ở vòng này dựa vào nhật ký và đã được thay ở R23-02. Tệp vừa nhập mà chưa dùng tới không tính là chỗ giữ. Mọi lần ghi đè hay nhường chỗ ở bản dự phòng, bản trước và bản cũ hơn đều qua luật này. Không ô nào nhường được thì nhập tệp sẽ dừng và mời tải dữ liệu ra, còn ghi hằng ngày vẫn chạy và báo chưa giữ được bản dự phòng. Người chơi tự bỏ một bản cũ được trong Cài đặt, có hỏi lại. Tệp chưa có nhân vật bị từ chối khi nhập.

Bằng chứng: `tests/phuc-hoi.test.js` 16 ca, trong đó 120 chuỗi ngẫu nhiên gồm mất, hỏng, trống, qua ngày và đầy bộ nhớ (chạy riêng 6.000 chuỗi, không mất bản nào). `tools/review-recovery.mjs` 35/35, ba kịch bản mới đều hỏng trên `f9834d0`.
Vòng đầy đủ trên `98b8f8f0719a133cadd2294845411c4730773c7f`: đạt cả 13 bài ở máy phát triển và ở [máy của GitHub](https://github.com/phamvanvuong2605/thien-menh/actions/runs/52201618399).
Giới hạn: bản chính mất trước khi có bản dự phòng đầu tiên thì không còn gì để cứu.

## R23-02 · hai tiến trình khác nhau bị coi là một, đã sửa
`b26aff7` cho rằng bản mới "đi tiếp" từ bản cũ nếu nó chứa dòng nhật ký cuối của bản cũ. Giả định "thao tác nào cũng ghi nhật ký" là sai: `dayRest`, `dayMove`, `dayClose`, `dayLate`, `dayFirst`, `dayLater`, `dayPace`, âm thanh và các thao tác Tu hành không ghi gì. Hai nhân vật tạo cùng tên, cùng mili giây cũng có nhật ký giống nhau.

| Đường | `b26aff7` | Qua giao diện |
|---|---|---|
| Hai nhánh nghỉ 12:00 và 12:30, một ở bản đầu ngày, một ở bản chính, rồi ghi tiếp | mất một nhánh | Có: khôi phục một bản cũ rồi đổi thiết lập khác đi |
| Hai nhân vật cùng mốc khởi tạo | mất một | Rất khó bằng tay, có thể gặp với tệp sao chép |

**Cách mới:** không đoán từ nội dung. Mỗi lần lưu, trò chơi ghi lại bản mới đi tiếp từ những bản nào, ở khóa `thien-menh.save.nguon`, theo dấu vân toàn bộ nội dung. Thiếu hoặc hỏng khóa này thì mọi bản được coi là riêng biệt, nghĩa là giữ thừa chứ không bỏ.

**Chính sách lưu giữ**
1. Bản chính, bản đầu ngày, và bốn ô cho tiến trình tách riêng (`.previous`, `.previous.2`, `.previous.3`, `.previous.4`).
2. Một ô chỉ được nhường khi nó không có nhân vật, hoặc khi một ô khác đang giữ bản đã được ghi nhận là đi tiếp từ nó.
3. Tệp vừa nhập, chưa dùng tới, không thay cho bản nào.
4. Các mốc trung gian của cùng một mạch không được giữ riêng. Chơi liên tục 30 ngày không chiếm thêm ô nào.
5. Đủ bốn ô riêng biệt thì dừng nhập và hỏi người chơi, không tự chọn bản để bỏ. Ghi hằng ngày vẫn chạy và báo chưa giữ được bản dự phòng.

**Giới hạn:** ghi nhận này dựa trên quy ước đọc bản chính, áp thao tác, rồi ghi trong cùng một khóa. Mọi nơi gọi trong giao diện hiện nay đều theo quy ước ấy. Bản đầu ngày trong ngày là ảnh buổi sáng, không phải lịch sử từng thao tác.

**Bằng chứng:** `tests/phuc-hoi.test.js` 19 ca, chuỗi ngẫu nhiên đối chiếu với một phả hệ thật ghi độc lập và có cả `dayRest` (chạy riêng 5.000 chuỗi, không mất bản nào). `tools/review-recovery.mjs` có thêm kịch bản hai nhánh giờ nghỉ, 38/38, và kịch bản ấy hỏng trên `b26aff7`.

## G-01 · 120 câu độc lập của Gemini, PR 54
Câu được khóa ở `3166d90` trước khi chạy bộ đọc. Đáp án không đổi chữ nào.

| | Lần đầu | Sau khi sửa |
|---|---|---|
| Đúng | 87/108 | 105/108 |
| Sai mà không báo | 19 | 3 |
| Sai có báo | 2 | 0 |

Con số sau **không còn là điểm độc lập**, vì đã nhìn đề khi sửa. Điểm mù mới sẽ lấy từ G-05.

**Nhóm nguyên nhân đã sửa:** hạn viết tắt và nói bằng "kịp", "không quá", "cùng lắm"; giờ viết "10g rưỡi", "9g kém 15"; "ni" miền Trung và "hnay", "nmai"; "đầu tuần", "cuối tuần" đứng cạnh một ngày rõ hơn; ngày nằm trong lời kể ("cho 3 ngày tới", "cho buổi hẹn 31/12"); "thứ 6 ngày 1/1"; "moi" không dấu là "mới" hay "mỗi".
Tìm thêm khi viết đối chứng: "Mua 5g vàng" từng thành hẹn 17:00, "Đặt vé cho thứ 7" từng thành "Đặt vé cho".
So bộ đọc cũ và mới trên 12.600 câu ghép tự động còn ra một lỗi cũ: "Dọn kho ngày 5 hạn thứ 6" từng bị lặng lẽ dời ngày làm về hạn. Nay chữ được giữ trong tên và có báo chưa hiểu.

**Ba câu cố ý để khác đáp án,** còn mang dấu `dang_sai` kèm lý do:
- 13, "Rà soát 3 bản thiết kế giao diện 1h chiều nay": vẫn hiểu là 13:00, có nút đổi sang làm 1 giờ trong buổi chiều.
- 18, "…ngày 29/12 trước 12h": hạn đúng. Ngày làm để từ hôm nay, có nút đợi đến ngày mai.
- 77, "Thứ 3 làm bảng giá mới, gửi trước 18h thứ 4": ngày và hạn đúng. Chữ "gửi" ở lại trong tên.

**Câu mơ hồ** luôn có một nút đổi nghĩa. Thêm nút cho: giờ vừa qua chưa tới một tiếng, "đầu tuần" gõ vào thứ hai, "1h chiều" không phải cuộc hẹn, "moi t5" không dấu, "cho thứ 7". Đối chứng: `tests/cau-doi-chung.test.js`, câu mới hoàn toàn, có cả câu dễ nhầm ngược.

**Vòng đầy đủ** trên `600efca04b87fa0a54a056e530694b57f4dd1617`, gồm R23-02 và G-01: đạt cả 13 bài ở máy phát triển và ở [máy của GitHub](https://github.com/phamvanvuong2605/thien-menh/actions/runs/52227924362).

## Luật và giao diện
**Luật chung:** bản không đọc được không bao giờ thế chỗ bản đọc được. Khôi phục là một giao dịch: xong hẳn, hoặc không đổi gì. Hết chỗ thì bỏ "bản cũ hơn" trước, nếu luật `expendable` cho phép. Vẫn hết chỗ thì dừng, mời tải dữ liệu hiện tại ra tệp, và chỉ khi đúng bản ấy đã được tải mới cho đi tiếp.

**Người chơi thấy gì:** màn "Cần khôi phục tiến trình" liệt kê các bản còn đọc được với tên, số việc, lần ghi cuối và nút "Khôi phục bản này". Cài đặt có "Quay lại một bản cũ". Hộp xác nhận nói rõ bản sắp nhập và bản đang dùng.

Dữ liệu mới: các khóa `thien-menh.save.previous.2`, `.3`, `.4`, `thien-menh.save.nguon`, `thien-menh.save.nhap`, `thien-menh.save.hong`. Cấu trúc bản lưu không đổi, bản cũ bỏ qua các khóa này.

## R22-02 · đã sửa
`tools/review-tabs.mjs` không còn chờ theo giây. Mỗi lần chờ xếp hàng sau thao tác đang giữ khóa bản lưu, rồi đưa một tin qua `localStorage` tới mọi tab. Ép tám tiến trình chiếm máy bốn nhân: bộ mới 27/27, bộ cũ không xong trong 100 giây. Mỗi kịch bản nay đóng trang khi xong nên cả bộ còn chừng 22 giây.

## Công cụ kiểm
Một lệnh: `npm run verify` (vòng nhanh, chừng một phút), `-- --day-du` (13 bài, chừng sáu phút), `-- --chi=tên`, `-- --ds`. Tự mở máy chủ, tự tìm trình duyệt, chạy lần lượt, không tự chạy lại bài hỏng. Phân biệt HỎNG với KHÔNG CHẠY ĐƯỢC. Hồ sơ kèm SHA ở `work/kiem-tra`. GitHub chạy đúng lệnh này cho pull request vào `main` và `integration/**`.
`review-browser.py` được viết lại thành `review-restart.mjs`, không còn cần Python. Thêm `playwright-core` 1.63.0 cho việc kiểm, không vào bản chơi.

## Kết quả
- `tools/review-recovery.mjs`, thao tác thật trong Chromium, gồm bộ nhớ đầy thật: 28/28. Cùng bộ ấy chạy trên `49f1ba3`: 11 hỏng, 3 đạt.
- `tests/phuc-hoi.test.js`: 11 ca, gồm lỗi ghi ở từng bước và từng mức dung lượng.
- `npm run verify -- --day-du` trên `86837896a4a951a6d0cbf42aab613504c4785dce`: đạt cả 13 bài ở máy phát triển (Linux, Chromium) và ở [máy của GitHub](https://github.com/phamvanvuong2605/thien-menh/actions/runs/52132604205) (Ubuntu 24.04, Chrome). Lần chạy đầu trên `f6838f5` hỏng hai bài mô phỏng bảy ngày vì công cụ đọc nhầm bề rộng màn hình thành số cổng, đã sửa công cụ.
- Mỗi lần chạy trên GitHub tốn chừng 8 phút của kho riêng, nên chỉ chạy cho pull request, không chạy cho mọi lần đẩy.
- Kịch bản `release.mjs` của Codex, bản chính hỏng rồi nhập tệp: bản dự phòng đầu ngày vẫn đọc được, trước đây thì không.

**Chưa kiểm:** Windows thật, Firefox, Safari, điện thoại thật. Xóa dữ liệu trình duyệt vẫn mất mọi bản nằm trong trình duyệt, chỉ tệp đã xuất mới còn.

## Điều kiện thay bản bảy ngày
1. Vòng đầy đủ đạt ở đây và trên máy của GitHub. **Đã đạt.**
2. Codex kiểm hẹp theo [issue 57](https://github.com/phamvanvuong2605/thien-menh/issues/57): `restore`, `write`, `keepMorning`, `saveMorning`, `descend`, `holds`, `expendable`, `shelve`, `archiveCurrent`, `put`, `rollback` trong `game/storage.js`. Câu hỏi: còn chuỗi thao tác nào làm mất bản đọc được cuối cùng không?
3. Đóng gói Windows giữ cổng 4427, mở được dữ liệu đang dùng của bản `49f1ba3`.
4. Vương đồng ý thay.
