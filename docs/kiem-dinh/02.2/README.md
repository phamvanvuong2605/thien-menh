# Kiểm định phát hành thử 02.2

**Kết luận 2 · Có thể dùng thử bảy ngày có điều kiện.** Giữ cùng hồ sơ trình duyệt, địa chỉ và cổng. Xuất JSON ra ngoài trình duyệt mỗi ngày và trước khi phục hồi. Giữ tệp nguồn đến khi đã kiểm tra lại việc, hạn và thời lượng sau tải lại. Nếu báo không lưu được, dừng nhập thêm và bảo toàn bản đang mở. Không dùng làm nơi duy nhất giữ dữ liệu quan trọng. Rà lại việc nhập sai từ bản cũ vì sửa bộ phân tích không tự sửa dữ liệu cũ. Hẹn cố định vượt hạn chỉ được cảnh báo.

**Đối tượng** [49f1ba341e12015b842fb87bd41647ba752877b2](https://github.com/phamvanvuong2605/thien-menh/commit/49f1ba341e12015b842fb87bd41647ba752877b2) trên integration/hoi-tham-02. Đã đọc [bàn giao 02.2](../../HOI-THAM-02-2.md). Đối chứng [kiểm định 02.1](../02.1/README.md) tại 0c59447. Chỉ thay tài liệu và công cụ bên ngoài mã sản phẩm. Linux, Node 24.22.3, Chromium 156.0.8078.79, dữ liệu tổng hợp.

## Năm nhóm đối chiếu

| Nhóm | Trạng thái tại SHA này | Bằng chứng |
|---|---|---|
| 1. Mốc lịch lặp | Đạt. Hai cách viết cùng có ngày bắt đầu 30/12. Ghi ngược và mở sửa vẫn giữ hạn 16 giờ cho hôm sau. Ba câu dài có cả hai ngày và hai giờ, có dấu và không dấu, giữ đủ trường. | [probe](probe.log), [release](release.log), [edges](edges.log) |
| 2. Phiên và giờ nghỉ | Đạt khi chạy riêng. Tạm dừng 11:59, lúc 12:10 vẫn giữ 12–13h. Chuyển việc, nghỉ, quay lại rồi khôi phục có 180 giây, việc đầu 120 giây. | [edges](edges.log), [chạy lại](replay.log) |
| 3. Hẹn sau hạn | Đạt. Hẹn 15h kéo dài 30 phút hạn 14h giữ nguyên hẹn, cảnh báo vượt 90 phút trong fixed.late. Mảng impossible chỉ dành cho việc linh động nên riêng nó không đủ để kết luận. | [release](release.log), [giao diện](tabs.log) |
| 4. Nhiều tab | Đạt ca từng lỗi. Tick từ tab chậm một giây không giành phiên. Chuyển quyền, bấm xong hai lần và đọc lại sau giao thừa cho đúng một phiếu mỗi ngày. | [edges](edges.log), [release](release.log), [giao diện](tabs.log) |
| 5. Dự phòng khi hết chỗ | Đạt tình huống đã thử. Chromium thật, không giả lập lỗi Storage. Lần ghi thứ 13 được giữ khi không còn chỗ cho bản đầu ngày. Lần thêm cả lô thất bại, bản chính nguyên vẹn. Cảnh báo còn sau tải lại và hiện ở tab thứ hai. Dọn chỗ, giữ lại, thử nhập sai, khôi phục 13 việc rồi hoàn tác về 14 việc thành công. | [quota](quota.log), [công cụ](quota.py) |

Với ma trận từ 02.1, [inspect.mjs](../02.1/inspect.mjs) tạo 336 tổ hợp. 322 đủ điều kiện so sánh, không có sai khác ở các trường kiểm tra. 14 câu bị loại bởi điều kiện inputError hoặc doubt. Không tính chúng là ca đạt. [release.mjs](release.mjs) mô phỏng bảy ngày 28/12–03/01, mỗi ngày đổi tab, hoàn thành hai lần, thử nhập lỗi, nhập vào kho trống rồi cuối tuần quay lại bản trước. Tổng 840 giây, bảy phiếu. Đây là mô phỏng nghiệp vụ. Sao lưu tự động qua ngày được thử riêng với đồng hồ trình duyệt.

## Phát hiện mới cần Claude tiếp nhận

**R22-01 · mở · ưu tiên trước khi dùng làm kho dữ liệu chính.** Khi dữ liệu chính đã hỏng và bản đầu ngày hợp lệ còn từ hôm trước, nhập JSON tốt khôi phục bản chính thành công nhưng cả bản đầu ngày và bản trước lần nhập có thể thành JSON hỏng. [Tái hiện ở cuối release.mjs](release.mjs) cho kết quả true, false, false trong [log](release.log). Nguyên nhân trong [storage.js](../../../game/storage.js) là restore chép chuỗi cũ vào PREVIOUS rồi write gọi keepMorning trước khi thay bản chính. Không có bước xác thực chuỗi cũ trước khi thay thế bản dự phòng tốt. Đề nghị giữ bản dự phòng đọc được, tách dữ liệu hỏng để cứu thủ công, thử lại cả khi lần ghi cuối thất bại. Chưa quan sát mất dữ liệu chính do thao tác bình thường. Nếu màn hình báo lỗi đọc, tải bản đầu ngày ra tệp trước khi nhập và giữ tệp nguồn sau khi phục hồi.

**R22-02 · mở · độ ổn định kiểm thử.** Bộ nhiều tab ban đầu đạt 24/27 khi chạy chung nhiều tiến trình. Hai kiểm tra đầu ngày và một kiểm tra tạm dừng trượt. Cả ba đạt khi chạy riêng, giữ nguyên phép kiểm. Không cộng hai lượt. Công cụ dùng thời gian chờ cố định sau khi bấm trước khi nhảy đồng hồ. Nên chờ thay đổi cụ thể trong bộ lưu. Chưa chứng minh thiếu tài nguyên là nguyên nhân duy nhất.

## Kiểm tra bổ sung

- 310/310 đạt ở từng múi giờ [UTC](UTC.log), [Việt Nam](Ho_Chi_Minh.log), [New York](New_York.log), [Bangkok](Bangkok.log). [Build](build.log) khớp 339 tệp, 152 đường dẫn.
- [Smoke](smoke.log) hết thời gian chờ và [khởi động lại](restart.log) trượt ở bước tạm dừng lần đầu. Chạy riêng [smoke đạt từ 320 đến 1920 px](smoke-alone.log) và [đóng mở Chromium, tiếp tục, xác nhận một lần được 31 giây](restart-alone.log).
- [Lần đóng băng trang](freeze.log) không chứng minh được đồng hồ dừng. Thay bằng [tạm dừng JavaScript 78 giây](sleep.py), xác nhận mốc lưu đứng yên. [Đạt](sleep.log) khi tab thứ hai yêu cầu xác nhận 75.523 ms chưa chắc chắn, giữ 5.200 ms đã đo, mở lại tab cũ không tự cộng thưởng.

## Chạy lại

Từ gốc repo có đủ lịch sử 8b89d65, dùng mã ứng dụng của SHA trên và thư mục docs/kiem-dinh từ nhánh kiểm định. Cần Node 24, npm ci, Playwright cho Node và Python, Chromium. Nhật ký đã bỏ đường dẫn máy, thông báo nâng cấp và khoảng trắng cuối dòng.

```bash
set -eu
A=docs/kiem-dinh/02.2
for zone in UTC Asia/Ho_Chi_Minh America/New_York Asia/Bangkok; do TZ=$zone npm test; done
npm run check:build
npm run test:smoke
TZ=Asia/Ho_Chi_Minh node "$A/release.mjs"
tmp=$(mktemp -d)
cp docs/kiem-dinh/02.1/{edges,inspect}.mjs "$tmp/"
ln -s "$PWD/game" "$tmp/game"
ln -s "$PWD/ui" "$tmp/ui"
TZ=Asia/Ho_Chi_Minh node "$tmp/edges.mjs"
TZ=Asia/Ho_Chi_Minh node "$tmp/inspect.mjs"
# Trong cửa sổ riêng chạy node tools/serve.js --port 48278
python tools/review-browser.py 48278
python "$A/quota.py" 48278
python "$A/sleep.py" 48278
sed "s@chromium.launch()@chromium.launch({executablePath:'/usr/bin/chromium'})@" tools/review-tabs.cjs >"$tmp/tabs.cjs"
NODE_PATH="$PWD/node_modules:${NODE_PATH:-}" node "$tmp/tabs.cjs" 48278
node "$A/replay.cjs" 48278 6 8 11
```

Chưa kiểm Windows, Safari, Edge, Firefox, điện thoại thật hoặc bảy ngày sử dụng thực tế. Khi bộ nhớ không đủ cả để ghi thông báo ngắn, trạng thái cảnh báo chỉ có thể nằm trong bộ nhớ tab.
