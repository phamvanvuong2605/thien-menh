# Làm việc với dự án Thiên Mệnh

- Đọc các phần liên quan trong [PROJECT_RULES.md](PROJECT_RULES.md) và [PROJECT_STATE.md](PROJECT_STATE.md) khi xác định phạm vi hoặc kiểm tra quyết định hiện hành. Cập nhật phần liên quan khi thay đổi kiến trúc hoặc tiêu chuẩn nghiệm thu.
- Chọn tài liệu theo phạm vi. Dùng [README.md](README.md) cho lệnh chạy, [GAME_DESIGN.md](GAME_DESIGN.md) và [BALANCE.md](BALANCE.md) cho hệ thống liên quan, và mục tương ứng trong [PROGRESS.md](PROGRESS.md) để kế thừa kết quả.
- Dùng Skill phù hợp với công việc [phát triển](.agents/skills/thien-menh-development/SKILL.md), [mỹ thuật](.agents/skills/thien-menh-art/SKILL.md) hoặc [kiểm thử](.agents/skills/thien-menh-qa/SKILL.md). Xem [quy trình phát triển](DEVELOPMENT_WORKFLOW.md) để chạy CI tương đương và bàn giao Pull Request.
- Giữ vòng lặp mục tiêu thực tế dẫn tới sức mạnh nhân vật. Dùng tiếng Việt đầy đủ cho giao diện và hướng dẫn người chơi.
- Đặt nội dung tĩnh trong `game/content.js`. Giữ quy tắc game độc lập với DOM và lưu thông qua `game/storage.js`.
- Thay đổi bản lưu phải có kiểm tra dữ liệu và đường chuyển đổi cho phiên bản cũ. Giữ ID mục tiêu, kỳ thưởng và nguyên tắc ghi phần thưởng một lần.
- Khi sửa chiến đấu, nhiệm vụ hoặc lưu dữ liệu, chạy `npm test`. Nếu có trình duyệt kiểm thử, xác nhận vòng lặp cấp 1 và tải lại.
- Cập nhật tài liệu liên quan và ghi rõ phạm vi đã kiểm thử trong PROGRESS.md. Ghi nguồn tài sản vào ASSET_LICENSES.md.
- Cảnh làng Canvas nằm trong `ui/world/`. `layout.js` định nghĩa địa điểm và vật cản, `movement.js` giữ phép đi/va chạm/camera độc lập với DOM. Khi đổi địa hình hoặc vị trí đánh dấu, chạy các bài kiểm tra khả năng tiếp cận trong `tests/world.test.js`.
- Trong bãi thử `combat-sandbox.html`, giữ đối chứng 0.3.5d và nguyên mẫu cùng chỉ số, vị trí, bản đồ va chạm và kịch bản điều khiển. Chạy `node tools/grove-benchmark.js` khi đổi chuyển động hoặc thời điểm chạm. Bãi thử dùng trạng thái trong bộ nhớ.
- Chỉ nối phương án di chuyển mới vào trận chính sau khi đối chiếu trực quan bằng người chơi. Ghi riêng bằng chứng logic, DOM, Canvas ngoại tuyến và trình duyệt trong PROGRESS.md.
- Giao dịch trang bị một lần lấy quyền sở hữu và số đã chi từ cùng phiếu lưu. Khi bổ sung công thức, kiểm tra cả tiêu hao dùng chung, thao tác lặp và nạp bản lưu cũ.

## Lean AI Studio v0.2 — đề xuất, chưa kích hoạt
- Chỉ áp dụng lớp Lean khi chủ dự án giao thử nghiệm rõ ràng hoặc đã duyệt kích hoạt trong PROJECT_STATE.md; ngoài phạm vi đó giữ quy trình hiện có. Một AI là mặc định; không bắt buộc vai trò, cấp bậc hay đọc toàn bộ studio/.
- Chốt mục tiêu, phạm vi và tiêu chí đạt; nêu giả định ảnh hưởng, chọn giải pháp đơn giản nhất, sửa đúng phạm vi, kiểm chứng bằng chứng thực. Dẫn chiếu mã theo SHA và dòng đã kiểm tra; báo rõ NOT RUN/NOT VERIFIED.
- Bảo toàn tài sản gốc, nhất là assets/ và nguyên bản định danh do chủ dự án xác định. Tạo phiên bản riêng; chỉ thay thế/xóa khi được duyệt đích danh, có nguồn, giấy phép và mốc khôi phục.
- Khi chuyển AI hoặc bàn giao PR, dùng [HANDOFF ngắn](studio/HANDOFF.md); đọc [quy trình Lean](studio/WORKFLOW.md) nếu cần điều phối hoặc phản biện. Không tự gọi thêm agent, cài plugin/hook, mở rộng quyền, dùng dữ liệu thật, merge hay phát hành; chủ dự án giữ quyền duyệt. Nếu tài liệu xung đột, ghi nguồn và dừng phần xung đột.
