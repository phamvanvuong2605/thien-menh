# Hội Thẩm 02.1 · 0c594473ea8045131b171a1b597d538662cc5356

Kết luận 2. Thử bảy ngày có điều kiện, trên một tab, hồ sơ riêng, xuất tệp mỗi ngày. Tránh dùng cho cam kết quan trọng chưa được đối chiếu. Hạn chế bên dưới cần xử lý trước khi khuyến nghị sử dụng rộng hơn. Không sửa mã sản phẩm.

## Kiểm tra lại

- Linux, Node 24.22.3, Chromium 156.0.8078.79. npm test với TZ lần lượt Asia/Ho_Chi_Minh (vn), UTC, Asia/Bangkok, America/New_York. 285/285 mỗi lượt. npm run check:build và npm run test:smoke đạt. Bảy ngày mô phỏng trong review-compat, không phải sử dụng thực.
- Từ thư mục chứa bằng chứng, tạo liên kết game và ui tới các thư mục cùng tên tại checkout đúng SHA. Trong original cũng tạo 2 liên kết tương tự. Chạy TZ=Asia/Ho_Chi_Minh node edges.mjs và node inspect.mjs. Để thử bộ gốc 3d1aac6, từ checkout có đủ lịch sử chạy TZ=Asia/Ho_Chi_Minh node --test /đường/dẫn/original/tests/*.js. orig.log đạt 20/21. Khác biệt alt khi ghi ngược “Mai trả tiền hạn 17h” chỉ là lời đề nghị làm từ hôm nay. Bản tích hợp bỏ alt và dayGuess khỏi so sánh vì không lưu hai trường này. Các kỳ vọng về trường lưu vẫn chạy trong bộ tích hợp.
- node tools/serve.js --port 48275. python tools/review-browser.py 48275 đạt cả sau khởi động lại. node tabs.cjs 48275 dùng bản tools/review-tabs.cjs chỉ đổi đường dẫn Chromium vì máy thiếu browser đi kèm Playwright. Lần đồng thời 12/14, hai ca phiên liên tab trượt. node owner.cjs 48275 tách nguyên kịch bản đó, in thêm mốc thời gian, 2/2 đạt. Không cộng hai lượt. Kiểm bằng hồ sơ giả.

## Lỗi và hướng xử lý

1. P1, game/doc-viec.js, probe.log và edges.log. Ngày 28/12/2026, “Đọc sách mỗi ngày từ ngày 30/12/2026 hạn 16h” biến ngày bắt đầu thành hạn và lên lịch ngay. Đảo thành “Đọc sách từ ngày 30/12/2026 mỗi ngày hạn 16h” thì đúng. editForm tạo lại thứ tự sai. Qua dayEdit và decode, ngày 31/12 lúc 8h bị xem là quá hạn thay vì còn hạn 16h. Đây là kiểm tra hàm biểu mẫu, chưa khẳng định nút sửa mở được khi việc lặp còn ở tương lai. Ưu tiên gắn cụm “từ ngày” vào start trước khi phân tích hạn. Thử 336 tổ hợp thấy 14 khác biệt trường sau ghi ngược, cùng nhóm lỗi. 7 dòng khác bị từ chối khi hạn trước ngày bắt đầu.
2. P1, game/dong-ngay.js planDay. “Gửi hồ sơ lúc 15h 30p hạn 14h” giữ giờ hẹn nhưng không báo impossible. Kiểm cả giờ kết thúc khối cố định với hạn, báo xung đột và để người chơi quyết.
3. P1, planDay gán running theo liên kết mà thiếu kiểm tra trạng thái. Bắt đầu 11:58, tạm dừng 11:59, nạp lại 12:10. rest=null và xếp từ 12:10, 12:40 dù chưa cho phép bỏ nghỉ. Nên tách phiên còn liên kết khỏi phiên thực sự chạy. Tạm thời dùng Dừng, để dở trước giờ nghỉ.
4. P1 có điều kiện, game/focus.js tick. Tab B gửi tick sớm hơn checkpoint tab A một giây làm trạng thái running chuyển review và mất owner. Chưa xác nhận là nguyên nhân duy nhất của hai ca trượt. Kiểm tra tab sở hữu trước khi xử lý thời gian lùi, giữ đường phục hồi chủ động khi tab cũ đã đóng.
5. game/storage.js khi hết chỗ chủ động bỏ bản đầu ngày trước lần ghi lại. Giả lập cả hai lần ghi lỗi, bản chính còn nguyên nhưng bản đầu ngày mất. Nên cảnh báo và xuất bản sao ra ngoài.

edges.log còn kiểm chuyển Bế quan A → tạm dừng → B → nghỉ → A → khôi phục, ba phiếu đúng 180 giây, A nhận 120 giây, nghỉ không cộng thưởng. Thử guard cũ bị chặn. Chưa kiểm Windows thật, thiết bị di động thật, trình duyệt thiếu Web Locks hay mất điện.

## Bổ sung bàn giao GitHub

Hồ sơ này ghi lại kết quả trước khi sửa ở 49f1ba3. Xem [kết quả phát hành](../02.2/README.md) để biết trạng thái mới. Các log đã bỏ thông báo nâng cấp npm, đường dẫn máy và khoảng trắng cuối dòng. Để tránh sao chép mã và tránh tự chạy test cũ trong CI, từ gốc repo có đủ lịch sử dùng bản tạm sau. Bộ thử gốc lấy nguyên từ 3d1aac6.

```sh
set -eu
tmp=$(mktemp -d)
git archive 0c594473ea8045131b171a1b597d538662cc5356 game ui package.json tools/review-tabs.cjs | tar -xC "$tmp"
git archive 3d1aac6 tests/review-{parser,schedule,transactions,compat}.test.js | tar -xC "$tmp"
cp docs/kiem-dinh/02.1/{edges,inspect}.mjs "$tmp/"
TZ=Asia/Ho_Chi_Minh node "$tmp/edges.mjs"
TZ=Asia/Ho_Chi_Minh node "$tmp/inspect.mjs"
TZ=Asia/Ho_Chi_Minh node --test "$tmp"/tests/*.js
```

Ca cuối dự kiến trả mã 1 ở bản cũ. Với Chromium hệ thống thay chromium.launch() bằng chromium.launch({executablePath:'/usr/bin/chromium'}) trong bản tạm review-tabs.cjs. owner.cjs là đoạn tách riêng của lần chạy đó. Không dùng hồ sơ trình duyệt thật.
