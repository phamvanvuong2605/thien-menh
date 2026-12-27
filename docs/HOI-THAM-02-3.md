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

**Luật chung:** bản không đọc được không bao giờ thế chỗ bản đọc được. Khôi phục là một giao dịch: xong hẳn, hoặc không đổi gì. Hết chỗ thì bỏ "bản cũ hơn" trước. Vẫn hết chỗ thì dừng, mời tải dữ liệu hiện tại ra tệp, và chỉ khi đúng bản ấy đã được tải mới cho đi tiếp.

**Người chơi thấy gì:** màn "Cần khôi phục tiến trình" liệt kê các bản còn đọc được với tên, số việc, lần ghi cuối và nút "Khôi phục bản này". Cài đặt có "Quay lại một bản cũ". Hộp xác nhận nói rõ bản sắp nhập và bản đang dùng.

Dữ liệu mới: ba khóa `thien-menh.save.previous.2`, `thien-menh.save.nhap`, `thien-menh.save.hong`. Cấu trúc bản lưu không đổi, bản cũ bỏ qua các khóa này.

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
2. Codex kiểm hẹp: `restore`, `write`, `keepMorning`, `archive`, `rollback` trong `game/storage.js`. Câu hỏi: còn chuỗi thao tác nào làm mất bản đọc được cuối cùng không?
3. Đóng gói Windows giữ cổng 4427, mở được dữ liệu đang dùng của bản `49f1ba3`.
4. Vương đồng ý thay.
