# Tự phản biện · Thiên Tàng 01 (sản phẩm G)

Viết thẳng điều công trình này chưa làm được, để người sau không tin quá mức.

## 1. Về nguồn
- **Trò chuyện claude.ai chưa đọc được.** Phiên làm việc này không có công cụ tìm trò chuyện cũ, dù cài đặt đã bật giữa chừng. Những quyết định chỉ nằm trong trò chuyện (nếu có) chưa vào kho.
- **Bản ghi 20 phiên Claude Code chưa đọc.** Tôi dựa vào sản phẩm của chúng trên nhánh. Lý do phía sau một lựa chọn có thể chỉ nằm trong hội thoại.
- **Chỉ thị 17/12 của chủ dự án** chỉ có trong một tệp của Project Tri Nhân · Kiến Mệnh, do một AI tóm lại. Tôi ghi nó là lời thuật lại.
- **Chưa đọc:** 124 bình luận của issue #49, các gói ZIP, thư viện ChatGPT, Doc "Khí — Thần — Thế", một số tệp trong cụm Thế–Cơ và GR01 (liệt kê ở mục 1 từng tệp khảo sát).
- Nhánh Kiến Mệnh đang được một phiên khác sửa; kho phản ánh `8396029`.

## 2. Về phương pháp
- **Chuỗi hai bước qua AI.** Bảy tác nhân khảo sát đọc nguồn và đánh giá; bốn tác nhân khác chuyển khảo sát thành đơn vị. Lỗi của bước một đi thẳng vào kho. Tôi chỉ đối chiếu lại một phần (bình luận PR #79, số PR và issue, một ví dụ đơn vị).
- **Trích dẫn khoa học:** khoảng 15 trích dẫn được các tác nhân mở bài gốc để kiểm; tìm ra ba lỗi thật. Phần lớn trích dẫn còn lại ghi "theo tài liệu dẫn", chưa kiểm.
- **Độ tin cậy không đồng chuẩn.** Mỗi tác nhân chấm theo cảm nhận riêng. Bộ kiểm còn 6 cảnh báo "tin cậy cao mà chỉ có mô phỏng hoặc tự thuật"; tôi để nguyên vì đó là phán đoán có lý do, nhưng người dùng nên đọc lý do.
- **Phép thử tìm lại đạt 15/15 nhưng yếu.** Câu hỏi và đáp án do chính tôi viết từ cùng bộ khảo sát dựng nên kho. Nó chứng minh kho tìm lại được điều đã ghi, không chứng minh điều đã ghi là đúng. Mười lăm câu là ít. Lần sau câu hỏi phải do một tác nhân khác viết.
- **Bộ soát lời nói có độ chính xác 0/16.** Kết quả âm này có ích (nó cho thấy cần khuôn câu ở phía sinh), nhưng nguyên mẫu chưa dùng được.

## 3. Về chính kho
- Có trùng lặp đã biết: TT-LD-002 và TT-TG-001 (hai bài kiểm tra), TT-LD-010 và TT-TT-001 (nguyên tắc 29/12). Đã nối `trung-lap` nhưng chưa có "đơn vị chính".
- Tiền tố TC (Thiên Cơ) và TCO (Thế và Cơ) dễ nhầm. Chưa có trường "đã vào main". Chỉ mục không cảnh báo về tài khoản chung. Ba góp ý này đến từ AI làm phép thử tìm lại.
- 20 đơn vị chưa có `chuyen_hoa`.
- **Kho mới lên một nhánh nháp** (`research/thien-tang-01`). Chưa có công trình nào khác dùng thử, nên tiêu chuẩn "các công trình độc lập kế thừa lẫn nhau" chưa được chứng minh.
- Tôi chưa kiểm luật "không ghi đè" qua một lần cập nhật thật; bộ kiểm có luật nhưng chưa chạy với đính chính thật nào.

## 4. Về khối lượng
Công trình này tạo khoảng 320 KB khảo sát và 122 đơn vị trong một ngày, đúng kiểu "khối lượng lớn hơn độ sâu" mà di sản đã tự cảnh báo (TT-LD-009). Cách tôi giảm rủi ro: đơn vị ngắn, chỉ mục, phép thử tìm lại. Cách người sau nên dùng: tra theo câu hỏi, không đọc tuần tự.

## 5. Chi phí và cách thực thi
Toàn bộ chạy trong một phiên Claude Duet, gồm 12 tác nhân phụ chạy song song bên trong phiên. Không khởi chạy phiên Claude Code hay Cowork riêng. Không mua gì. Tôi không xem được hạn mức hay tín dụng đã dùng.

## 6. Việc tiếp theo
Xem `DE_AN_VAN_HANH.md` mục 8.
