# Quy trình vận hành AI Studio v0.1

## 1. Chọn mức vận hành
- Lite (mặc định): một AI, một vai trò chính, checklist tự kiểm; không gọi agent phụ. Áp dụng việc nhỏ, đọc, sửa tài liệu, lỗi cục bộ có tiêu chí rõ.
- Standard: một người/AI thực thi, một người/AI phản biện độc lập nếu có. Áp dụng thay đổi gameplay, mỹ thuật tích hợp, bản lưu, hoặc nghiệm thu. Nếu không có reviewer, ghi chờ phản biện, không giả lập độc lập.
- Research: thử nghiệm tách biệt với sản phẩm; đối chứng cùng điều kiện, lưu nguồn và bằng chứng, không tự đưa nguyên mẫu vào game chính. Chỉ mở thêm vai trò nếu chủ dự án duyệt.

## 2. Luồng công việc
1. Producer: ghi yêu cầu, trạng thái (đề xuất/đã duyệt), mục tiêu, ngoài phạm vi, commit gốc, nhánh, tài liệu liên quan, giới hạn tài nguyên và tiêu chí đạt. Chọn một vai chính và một đầu ra.
2. Designer/Technical Director/Art Director: đọc nguồn hiện hành theo AGENTS.md. Chỉ nêu giả định quan trọng và phương án tối thiểu. Khi có nhiều phương án khác nhau đáng kể, nêu đánh đổi. Không tự đổi kiến trúc, cân bằng, định danh nhân vật hoặc thiết kế đã duyệt.
3. Programmer hoặc Art Director thực thi: từ develop hoặc mốc đã thống nhất, nhánh riêng; không dọn code ngoài phạm vi, không ghi đè tài sản gốc. Chỉ cập nhật tài liệu thực sự liên quan. Một nhánh một nhiệm vụ; kiểm tra diff và commit có thể truy vết.
4. QA Reviewer: xem diff, đối chiếu tiêu chí, chạy kiểm thử phù hợp theo DEVELOPMENT_WORKFLOW.md và Skill QA; ưu tiên bằng chứng thật. Nếu nhiệm vụ thay đổi runtime, dùng npm ci, npm test, npm run build, kiểm tra đường dẫn khi phù hợp. Với di chuyển/chiến đấu chạy benchmark phù hợp; dữ liệu dùng hồ sơ thử, không dữ liệu thật. Mỹ thuật kiểm tra cùng điều kiện hiển thị, giữ nguồn/giấy phép và định danh. Tách Node, DOM/Canvas, trình duyệt, thiết bị thật; không thay bằng lời khẳng định. Markdown-only không cần build nếu không ảnh hưởng runtime; kiểm tra nội dung, liên kết và diff, báo CI bỏ qua.
5. Producer: bàn giao theo HANDOFF.md, mở PR vào develop khi phạm vi cho phép. Review độc lập chỉ báo cáo trừ khi được giao sửa; thực thi sửa lỗi trên nhánh nhiệm vụ. Chủ dự án quyết định merge, phát hành và nghiệm thu trực quan khi cần.

## 3. Cổng nghiệm thu
- G0: yêu cầu, tiêu chí kiểm chứng, nguồn, base, nhánh và ngoài phạm vi rõ.
- G1: thiết kế không xung đột quyết định hiện hành; không có giả định quan trọng chưa xử lý.
- G2: diff chỉ gồm phạm vi; mã/ảnh/nguồn truy vết; không thay dữ liệu cũ ngoài yêu cầu.
- G3: ghi từng lệnh thực chạy, commit, môi trường, kết quả và bằng chứng; mục chưa chạy ghi NOT RUN. Không gọi PASS cho kiểm tra chưa thực hiện.
- G4: phản biện độc lập nếu được yêu cầu, xử lý phát hiện nghiêm trọng; chủ dự án duyệt tích hợp. Trạng thái nghiên cứu không đồng nghĩa production-ready.

Chỉ đánh giá phần đã thực hiện. Khi bị giới hạn hạn mức, dừng ở mốc nhất quán, bàn giao phần còn lại. Không lặp cả bộ tài liệu trong mỗi prompt; dẫn tới tệp đúng phạm vi, tóm tắt các quyết định thay đổi.
