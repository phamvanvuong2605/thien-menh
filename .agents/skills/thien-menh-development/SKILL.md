---
name: thien-menh-development
description: Triển khai, sửa lỗi hoặc rà soát mã Thiên Mệnh trên nhánh riêng, từ xác định phạm vi đến bàn giao Pull Request.
---

# Phát triển Thiên Mệnh

1. Chốt phạm vi thay đổi và commit đối chiếu. Đọc [quy tắc dự án](../../../PROJECT_RULES.md), [trạng thái hiện tại](../../../PROJECT_STATE.md) và phần liên quan trong [tiến độ](../../../PROGRESS.md). Dùng [thiết kế](../../../GAME_DESIGN.md) và [cân bằng](../../../BALANCE.md) khi thay đổi hệ thống tương ứng.
2. Tìm và tận dụng mô-đun, công cụ, kiểm thử và kết quả nghiên cứu đã có. Tuân theo [AGENTS.md](../../../AGENTS.md) về vòng lặp Life RPG, kiến trúc và dữ liệu người chơi.
3. Làm trên nhánh riêng từ mốc đã thống nhất. Ghi commit đối chiếu và mốc khôi phục nếu phạm vi yêu cầu. Bảo toàn thay đổi có sẵn trong workspace.
4. Dùng hướng dẫn [kiểm thử và bàn giao](../../../DEVELOPMENT_WORKFLOW.md). Ghi quyết định kỹ thuật, bằng chứng và giới hạn trong Pull Request khi được phép đẩy nhánh.
