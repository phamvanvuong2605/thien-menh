# Làm việc với dự án Thiên Mệnh

## Chỉ dẫn chung của chủ dự án (27/12/2026)

- Mọi AI trước khi bắt đầu công trình Thiên Mệnh phải đọc [CHUẨN NGHỆ NHÂN](CREATIVE_STANDARD.md) cùng [GAME_VISION.md](GAME_VISION.md). Đây là chuẩn làm việc chung, không chỉ dành cho Blender; không lấy công nghệ hoặc số lượng tính năng/kiểm thử làm mục tiêu.
- Từ bản sắc và trải nghiệm đích → thiết kế độc lập → chế tác → trải nghiệm → phản biện độc lập/chéo → tinh luyện → kiểm định trong bối cảnh thật. Giữ bản đối chứng tốt, nguồn và tài sản đã duyệt; nói rõ giới hạn bằng chứng. Max chịu trách nhiệm tổng thể.
- Bàn giao mã, tài sản nguồn, đầu ra và cách phục hồi. Chỉ dùng tài nguyên trong phạm vi cấp quyền; làm trên bản sao/nhánh riêng, không tự merge main, triển khai hoặc dùng dữ liệu thật. Không tự xem đề xuất là canon/đã nghiệm thu.

## Quy tắc mã nguồn và hệ thống

- Đọc [PROJECT_RULES.md](PROJECT_RULES.md) và [PROJECT_STATE.md](PROJECT_STATE.md) để nắm quyết định hiện hành. Cập nhật phần liên quan khi thay đổi kiến trúc hoặc tiêu chuẩn nghiệm thu.

- Đọc README.md, GAME_DESIGN.md, BALANCE.md và PROGRESS.md trước khi sửa hệ thống.
- Giữ vòng lặp mục tiêu thực tế dẫn tới sức mạnh nhân vật. Dùng tiếng Việt đầy đủ cho giao diện và hướng dẫn người chơi.
- Đặt nội dung tĩnh trong `game/content.js`. Giữ quy tắc game độc lập với DOM và lưu thông qua `game/storage.js`.
- Thay đổi bản lưu phải có kiểm tra dữ liệu và đường chuyển đổi cho phiên bản cũ. Giữ ID mục tiêu, kỳ thưởng và nguyên tắc ghi phần thưởng một lần.
- Khi sửa chiến đấu, nhiệm vụ hoặc lưu dữ liệu, chạy `npm test`. Nếu có trình duyệt kiểm thử, xác nhận vòng lặp cấp 1 và tải lại.
- Cập nhật tài liệu liên quan và ghi rõ phạm vi đã kiểm thử trong PROGRESS.md. Ghi nguồn tài sản vào ASSET_LICENSES.md.
- Cảnh làng Canvas nằm trong `ui/world/`. `layout.js` định nghĩa địa điểm và vật cản, `movement.js` giữ phép đi/va chạm/camera độc lập với DOM. Khi đổi địa hình hoặc vị trí đánh dấu, chạy các bài kiểm tra khả năng tiếp cận trong `tests/world.test.js`.
- Trong bãi thử `combat-sandbox.html`, giữ đối chứng 0.3.5d và nguyên mẫu cùng chỉ số, vị trí, bản đồ va chạm và kịch bản điều khiển. Chạy `node tools/grove-benchmark.js` khi đổi chuyển động hoặc thời điểm chạm. Bãi thử dùng trạng thái trong bộ nhớ.
- Chỉ nối phương án di chuyển mới vào trận chính sau khi đối chiếu trực quan bằng người chơi. Ghi riêng bằng chứng logic, DOM, Canvas ngoại tuyến và trình duyệt trong PROGRESS.md.
- Giao dịch trang bị một lần lấy quyền sở hữu và số đã chi từ cùng phiếu lưu. Khi bổ sung công thức, kiểm tra cả tiêu hao dùng chung, thao tác lặp và nạp bản lưu cũ.
