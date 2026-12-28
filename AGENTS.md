# Làm việc với dự án Thiên Mệnh

- Trước khi nhận việc, tra [Sổ phát triển](SO_PHAT_TRIEN.md) và [Lập Đạo](docs/LAP_DAO.md). Đối chiếu phiếu, bình luận mới nhất và SHA nền. Khi bàn giao, ghi bằng chứng trên phiếu và đề xuất cập nhật Sổ nếu trạng thái thay đổi.

- Chủ động nghiên cứu các câu hỏi còn mở trong lúc thực thi phiếu liên quan. Ghi căn cứ, thử nghiệm và kết luận vào phiếu. Giữ nguyên tư tưởng cốt lõi. Quyền tự chủ của Thiên Mệnh trong sản phẩm không mở rộng quyền truy cập hay phát hành của AI phát triển.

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
