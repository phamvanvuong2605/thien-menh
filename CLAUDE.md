# Thiên Mệnh — hướng dẫn Claude Code

Đây là cổng vào cho Claude, không phải bộ quy tắc độc lập.

1. Đọc AGENTS.md ở gốc checkout, PROJECT_RULES.md và PROJECT_STATE.md liên quan; đọc studio/CHARTER.md và studio/WORKFLOW.md để chọn vai trò và giới hạn nhiệm vụ.
2. Đọc Skill phù hợp từ .agents/skills/ (development, art hoặc qa) như tài liệu hướng dẫn; không giả định Claude tự phát hiện Skill theo đường dẫn của Codex. Không sao chép quy tắc sang một nguồn khác.
3. Theo DEVELOPMENT_WORKFLOW.md để chọn nhánh, lệnh kiểm thử và tiêu chí PR. Dùng studio/HANDOFF.md để bàn giao.
4. Chỉ thực thi phạm vi đã duyệt; ưu tiên đơn giản, sửa tối thiểu, kiểm chứng bằng kết quả thật. Không tự mở rộng phạm vi, cài hook hoặc plugin, chỉnh nhánh người khác, merge hay phát hành. Không chạy song song nhiều agent nếu chưa được giao.
5. Nếu vai trò là phản biện, mặc định đọc và báo cáo, không chỉnh sản phẩm. Phân biệt bằng chứng thật với giả định; chủ dự án quyết định nghiệm thu.

Bản thử v0.1. Nếu tài liệu xung đột, dừng phần bị xung đột và ghi cụ thể để chủ dự án phân xử.
