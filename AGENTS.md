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

## Thiên Mệnh AI Studio — thử nghiệm, chưa kích hoạt mặc định
- Chỉ áp dụng Studio khi nhiệm vụ thử nghiệm được chủ dự án chỉ định; ngoài thử nghiệm vẫn theo quy tắc và Skill hiện có. Không tự kích hoạt sau merge; cần quyết định kích hoạt riêng ghi trong PROJECT_STATE.md.
- Lite: nêu giả định quan trọng, chọn giải pháp nhỏ nhất, giới hạn diff, xác định và kiểm tra tiêu chí đạt (G0–G3 tóm tắt). Báo phần chưa xác minh. Không cần khai báo vai trò hay đọc toàn bộ Studio.
- Standard/Research: đọc [điều lệ](studio/CHARTER.md) và [quy trình](studio/WORKFLOW.md); dùng [mẫu bàn giao](studio/HANDOFF.md) khi có chuyển giao hoặc PR. Reviewer không sửa tệp; báo cáo ở PR, người thực thi cập nhật PROGRESS.md khi liên quan.
- Trong Studio không tự mở thêm agent, cài plugin/hook, merge, phát hành hoặc dùng dữ liệu thật; không tự duyệt thay chủ dự án. Khi tài liệu xung đột, ghi nguồn và chờ quyết định phần xung đột.
