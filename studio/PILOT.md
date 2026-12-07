# Pilot 01 — Hồ sơ lịch sử v0.1 (đã thực hiện một phần)

Không phải hướng dẫn vận hành Lean v0.2. Không đọc mặc định trong nhiệm vụ sản xuất. Giao thức, prompt và thiết kế thử nghiệm nguyên gốc được cố định tại [commit B](https://github.com/phamvanvuong2605/thien-menh/blob/03c3c3699a52152b57cbd021d5b49934a58eb265/studio/PILOT.md); không thay đổi điều kiện sau khi chạy. Bộ đáp án chuẩn và báo cáo gốc giữ riêng ngoài repository.

## Mốc và bằng chứng
- A (quy trình cũ): `dc788158adf10eebb4a1c0961ad14c54ff6895bd`.
- B (Studio Standard v0.1): `03c3c3699a52152b57cbd021d5b49934a58eb265`.
- Codex báo cáo 868 tệp chung giống từng byte; diff A/B chỉ 7 Markdown. Hai worktree detached HEAD; A có CLAUDE.md tạm giống B. Ảnh /memory cho thấy cả hai phiên Claude Code 2.1.334, Opus 5.5, nạp CLAUDE.md và import AGENTS.md; Auto-memory off trước thử. B chạy trước A, cùng đầu bài nghiệp vụ, B thêm câu kích hoạt Standard. Cặp Codex A/B không chạy; cơ chế nạp Codex NOT VERIFIED.

## Kết quả đã ghi nhận (đánh giá chuyên môn, không phải benchmark thống kê)
| Hạng mục | Kết quả |
|---|---|
| Claude A: lập kế hoạch QA | 89,5/100 |
| Claude B: lập kế hoạch QA | 74,2/100 |
| B − A | −15,3 điểm |
| Claude B → Codex: bàn giao ca B4 | 94/100, thang riêng; HANDOFF COMPLETE ở cấp kế hoạch theo báo cáo |
| Kiểm thử thực thi game/ca B4 | NOT RUN |

A bao phủ rủi ro và dẫn chứng tốt hơn theo đánh giá đã ghi; B có bàn giao có cấu trúc nhưng một số dẫn chiếu dòng sai. Codex tiếp nhận B4, bổ sung fixture, trạng thái mong đợi từng bước và sửa dẫn chiếu; không cần hỏi thêm để lập kế hoạch, còn một quyết định cho lượt thực thi. Thời gian Codex hiển thị 1m13s; không có đối chứng bàn giao thông thường.

Giới hạn: chỉ một cặp Claude, chấm không mù, B đã đọc PILOT.md, không có chi phí A/B đầy đủ, nhật ký thao tác sau khi B chuyển Auto mode chưa xác minh toàn bộ; trạng thái sạch của worktree theo báo cáo không chứng minh mọi thao tác ngoài repo. Không kết luận Studio gây giảm chất lượng hay HANDOFF tiết kiệm chi phí. Điểm phản ánh đánh giá của người điều phối, không phải kết quả thực chạy test.

## Quyết định
Chủ dự án duyệt định hướng Lean v0.2: giữ hướng dẫn chung, ba Skill, bảo toàn tài sản, nguyên tắc đơn giản/đúng phạm vi/kiểm chứng và ưu tiên HANDOFF; bỏ thủ tục bắt buộc theo vai/cổng. Standard v0.1 không kích hoạt. Lite/Research và Lean v0.2 chưa được chứng minh bởi Pilot 01. PR #29 vẫn Draft; chờ thử nghiệm sản xuất riêng và quyết định tích hợp/kích hoạt của chủ dự án.
