---
name: thien-menh-qa
description: Kiểm thử và báo cáo hồi quy Thiên Mệnh, gồm bản lưu, mục tiêu, chuyển động, chiến đấu, giao diện và bản dựng Web.
---

# Kiểm thử Thiên Mệnh

1. Chọn bài kiểm thử sẵn có theo phạm vi. Xem [AGENTS.md](../../../AGENTS.md) và [quy trình kiểm thử](../../../DEVELOPMENT_WORKFLOW.md) để chọn lệnh và điều kiện bàn giao.
2. Với chiến đấu hoặc chuyển động, dùng `node tools/grove-benchmark.js` cùng kịch bản có liên quan. Với nhiệm vụ hoặc bản lưu, kiểm tra dữ liệu cũ, lưu và nạp lại, cùng nguyên tắc ghi phần thưởng một lần. Dùng hồ sơ kiểm thử riêng.
3. Ghi riêng kiểm thử logic, mô phỏng, DOM, Canvas, trình duyệt và nghiệm thu trên thiết bị thật. Khi báo lỗi, nêu commit, môi trường, bước tái hiện, kết quả mong đợi, kết quả thực tế và ảnh hoặc video nếu có.
4. Ghi lệnh đã chạy và kết quả vào Pull Request hoặc [PROGRESS.md](../../../PROGRESS.md). Đánh dấu rõ phần còn chờ xác minh.
