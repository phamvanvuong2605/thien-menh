# Quy trình Lean AI Studio v0.2

Chưa kích hoạt mặc định. Chỉ dùng trong nhiệm vụ thử nghiệm được chủ dự án chỉ định. Không tự áp dụng sang main hoặc chuỗi PR/nhánh cũ; không rebase/cherry-pick hàng loạt. Sau thử nghiệm sản xuất và review, chủ dự án quyết định merge và kích hoạt riêng trong PROJECT_STATE.md. Quy trình gốc tại [DEVELOPMENT_WORKFLOW.md](../DEVELOPMENT_WORKFLOW.md) vẫn bắt buộc theo phạm vi.

## Một vòng làm việc
1. **Giao việc:** mục tiêu/đầu ra, SHA và nhánh, giới hạn và tiêu chí đạt. Một AI mặc định, không khai báo vai trò. Đọc AGENTS.md, phần PROJECT_RULES/PROJECT_STATE, Skill và tài liệu liên quan; không tự đọc toàn bộ studio/ hoặc lịch sử dài. Không giảm các yêu cầu đọc bắt buộc hiện có. Claude dùng @AGENTS.md qua CLAUDE.md; đọc Skill tương ứng như tài liệu khi cần.
2. **Thực hiện:** ưu tiên phương án tối thiểu, giữ thay đổi đang có, dùng nhánh riêng từ mốc được duyệt; không sửa ngoài phạm vi hay ghi đè tài sản gốc. Đối chiếu SHA/dòng nguồn, kiểm thử theo quy trình và Skill hiện hành, phân biệt logic/DOM/Canvas/trình duyệt/thiết bị thật. Ghi PASS/FAIL/NOT RUN/N/A (có lý do); không chạy test trong nhiệm vụ chỉ lập kế hoạch. Không hạ tiêu chuẩn kiểm thử sản phẩm.
3. **Bàn giao khi cần:** dùng [HANDOFF](HANDOFF.md) ngắn trong thân PR hoặc báo cáo chuyển AI, không tạo tài liệu trùng. Reviewer mặc định chỉ đọc, ghi nhận xét tại PR hoặc trả báo cáo; người thực thi cập nhật PROGRESS.md khi liên quan. Chủ dự án duyệt tích hợp; không tự merge/phát hành.

## Khi nào cần AI thứ hai?
Khi chủ dự án yêu cầu hoặc thay đổi có hậu quả đáng kể (dữ liệu lưu/phần thưởng, kiến trúc, định danh mỹ thuật, tích hợp lớn), đề xuất phản biện độc lập tập trung vào diff và rủi ro. Không tự khởi chạy AI khác; nếu chưa có reviewer, ghi chờ phản biện, không giả lập độc lập. Nghiên cứu vẫn tách nguyên mẫu khỏi sản phẩm và bảo toàn nguyên bản. Không bắt buộc năm cổng G0–G4 hay Lite/Standard/Research; những yêu cầu kiểm chứng cũ vẫn áp dụng theo phạm vi.

## Tiếp nhận giữa các AI
Dùng GitHub connector được cấp quyền để đọc đúng SHA/PR; nếu không có, nhận trích đoạn/bằng chứng cần thiết từ chủ dự án. Bên nhận nêu phần đã đủ và thiếu, kiểm chứng dẫn chứng và chỉ nghiên cứu thêm phần cần thiết. Không đọc bộ đáp án/thử nghiệm lịch sử nếu không được giao. Khi hết hạn mức, dừng tại mốc nhất quán và ghi bước tiếp theo.

## Thử nghiệm sản xuất tiếp theo (chưa giao)
Chọn một nhiệm vụ nhỏ có đầu ra thực tế, phạm vi và tiêu chí đạt do chủ dự án duyệt trước; giữ mốc rollback, nhánh riêng, một AI thực thi và bàn giao/phản biện nếu cần. Ghi số lượt hỏi lại, thời gian/token nếu có, kết quả kiểm thử thật, phát hiện sai và thay đổi ngoài phạm vi. Không tuyên bố tiết kiệm chi phí nếu không có đối chứng tương đương. Chỉ đề xuất tích hợp khi đầu ra đạt tiêu chí kỹ thuật hiện hành, không có lỗi nghiêm trọng chưa xử lý, bàn giao đủ dùng và chi phí được chủ dự án chấp nhận. Kết quả chưa đạt thì tinh giản tiếp hoặc giữ quy trình cũ. Pilot 01 không tự cấp quyền kích hoạt v0.2.
