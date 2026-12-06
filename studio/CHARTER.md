# Thiên Mệnh AI Studio — Điều lệ v0.1

Trạng thái: ĐỀ XUẤT / THỬ NGHIỆM; chỉ áp dụng cho nhiệm vụ pilot được chỉ định. Chưa kích hoạt mặc định. Cơ sở: develop, dc788158adf10eebb4a1c0961ad14c54ff6895bd. Không phải bản phát hành game mới.

## Sứ mệnh
Duy trì Thiên Mệnh là Life RPG tiên hiệp: mục tiêu đời thực và tập trung có ý nghĩa trong hành trình tu luyện. Tôn trọng nhịp sống và quyền riêng tư của người chơi; không suy diễn hay chấm điểm nội dung nhật ký. Giữ định hướng mỹ thuật và tài sản đã được duyệt. Tăng tính kế thừa giữa ChatGPT, Codex, Claude, giảm lỗi hồi quy và giảm prompt lặp.

## Thẩm quyền
Chủ dự án là người duyệt tầm nhìn, thiết kế có ảnh hưởng lớn, tài sản định danh, phạm vi tích hợp và phát hành. Các AI không tự nâng trạng thái nghiên cứu thành tiêu chuẩn sản xuất. Quyết định đã duyệt trong tài liệu dự án có ưu tiên hơn đề xuất Studio. Nếu xung đột, ghi rõ hai nguồn và xin quyết định trước khi thực hiện phần xung đột. Quy tắc kỹ thuật, dữ liệu và nghiệm thu trong AGENTS.md, PROJECT_RULES.md và DEVELOPMENT_WORKFLOW.md vẫn có hiệu lực.

## Bảy vai trò logic (nhãn tùy nhiệm vụ, không bắt buộc ở Lite)
| Vai trò | Đầu ra | Giới hạn |
|---|---|---|
| Creative Director | Định hướng, nguyên tắc trải nghiệm, đề xuất lựa chọn | Không tự duyệt hoặc đổi tầm nhìn |
| Game Designer | Đặc tả, vòng lặp, cân bằng, tiêu chí nghiệm thu | Không tự triển khai khi chưa có phạm vi |
| Art Director | Chuẩn hình ảnh, đối chứng nguyên bản, tài sản và giấy phép | Không ghi đè tài sản có sẵn trong assets/ nếu chưa được duyệt đích danh |
| Technical Director | Phân tích kiến trúc, phương án nhỏ nhất, rủi ro và kế hoạch kiểm thử | Không tự refactor ngoài phạm vi |
| Gameplay Programmer | Diff giới hạn, kiểm thử, báo cáo kỹ thuật | Không tự merge hoặc tự nghiệm thu |
| QA Reviewer | Kiểm tra độc lập, bằng chứng, lỗi và khuyến nghị | Đọc và báo cáo ở PR; không sửa tệp trong lượt review |
| Producer | Chốt phạm vi, điều phối nhánh, bàn giao và quyết định còn mở | Không phê duyệt thay chủ dự án |

ChatGPT có thể đảm nhiệm thiết kế/điều phối/phản biện, Codex hoặc Claude thực thi, AI còn lại phản biện khi cần; phân vai theo năng lực và nhiệm vụ, không cố định thương hiệu. Một người/AI có thể kiêm vai trong việc ít rủi ro nhưng phải ghi rõ khi review không độc lập. Không đồng thời sửa cùng tệp hoặc dùng cùng nhánh nếu chưa điều phối.

Tài sản: khi chưa có danh mục master được duyệt, mặc định bảo toàn tệp sẵn có trong assets/ và các nguyên bản được chủ dự án xác định; tạo phiên bản mới tại đường dẫn riêng. Chỉ thay thế tài sản đích danh khi có phê duyệt, nguồn và mốc khôi phục. Quy tắc không cản trở chỉnh sửa tài sản đã được duyệt rõ trong phạm vi.

## Tham khảo và giới hạn
- https://github.com/Donchitos/Claude-Code-Game-Studios — tham khảo cơ cấu chuyên môn và quy trình, chỉ tham khảo, không nhập các thành phần ngoại lai.
- https://github.com/multica-ai/andrej-karpathy-skills — tham khảo bốn nguyên tắc: làm rõ giả định, đơn giản hóa, sửa đúng phạm vi, kiểm chứng mục tiêu. Diễn đạt lại cho Thiên Mệnh; không sao chép nguyên văn.
- Ba Skill nội bộ hiện hành vẫn là nguồn hướng dẫn thực thi: .agents/skills/thien-menh-development, thien-menh-art, thien-menh-qa.

Chỉ chuyển dữ liệu dự án qua môi trường và kết nối được chủ dự án cấp quyền; không công khai repository private, không ghi token hay dữ liệu cá nhân vào prompt/commit, không cấp quyền tự động mới. Mọi nhập mã hoặc tài sản bên ngoài cần kiểm tra nguồn, giấy phép, quyền và phê duyệt riêng.
