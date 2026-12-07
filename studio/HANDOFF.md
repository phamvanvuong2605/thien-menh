# HANDOFF — Bàn giao ngắn v0.2

Dùng khi đổi AI, dừng giữa nhiệm vụ hoặc bàn giao PR. Tận dụng thân PR và mẫu .github/PULL_REQUEST_TEMPLATE.md hiện có, không lặp báo cáo; nếu chưa có PR, dùng cùng mẫu trong hội thoại. Chỉ điền mục liên quan, không bỏ thông tin thiết yếu.

- **Việc & phạm vi:** mục tiêu, tiêu chí đạt, điều cấm, trạng thái duyệt.
- **Mốc:** repo, SHA đối chiếu/đầu ra, nhánh hoặc PR, mốc khôi phục.
- **Nguồn & kết quả:** tệp/tài sản và quyết định liên quan; thay đổi đã làm hoặc kế hoạch đã chốt. Dẫn chứng đúng SHA/dòng hoặc đường dẫn bằng chứng đã kiểm tra.
- **Kiểm chứng:** lệnh thực chạy, môi trường, mong đợi/thực tế, PASS/FAIL/NOT RUN/N/A (lý do); phần chưa xác minh. Reviewer độc lập nếu có.
- **Còn thiếu & bước tiếp:** giả định, rủi ro, câu hỏi thực sự cần quyết định, thao tác tiếp theo tối thiểu. Với ca kiểm thử cụ thể, ghi fixture/ID, đầu vào, từng bước và kết quả mong đợi nếu đã xác định.

Bên nhận xác nhận SHA, phần đã đủ/thiếu trước khi đọc thêm; chỉ kiểm chứng nguồn cần thiết, phân biệt kế thừa với bổ sung. Không tự suy diễn phê duyệt hoặc tự thực thi kế hoạch chỉ đọc. Người thực thi ghi kết quả lâu dài vào PROGRESS.md khi liên quan và dẫn PR. Không gửi thông tin xác thực, dữ liệu thật hoặc nội dung nhật ký riêng tư.
