# Đối chứng sản phẩm · phần của Claude

Tra ngày 28/12/2026, qua tài liệu hãng và trang tính năng, không dùng tài khoản nào. Đọc qua kết quả tìm kiếm, chưa thử tay sản phẩm. Todoist, TickTick và bảng so tiêu chí ở [G-07 của Gemini](https://github.com/phamvanvuong2605/thien-menh/pull/70), không lặp lại ở đây.

Mỗi cơ chế trả lời: vấn đề thật · vì sao hiệu quả · hạn chế · Thiên Mệnh đã có gì · hơn ở đâu · kiểm thế nào.

### 1. Khép ngày rồi nhìn ngày mai · Sunsama, Akiflow
- **Vấn đề:** việc dở bám theo người ta về nhà.
- **Vì sao hiệu quả:** có một điểm dừng rõ ràng. [Khép ngày](https://help.sunsama.com/docs/daily-shutdown) và [chuẩn bị buổi tối](https://help.sunsama.com/docs/evening-daily-planning) đi liền nhau.
- **Hạn chế:** việc dở luôn [tự lăn sang ngày sau](https://help.sunsama.com/docs/faq), không tắt được.
- **Đã có:** từ vòng này, khép ngày và ngày mai nằm cạnh nhau.
- **Hơn ở đâu:** không tự lăn. Người chơi bấm mới dời, thấy ngay ngày mai còn vừa không.
- **Kiểm:** chặng "tối chuẩn bị" trong `tools/review-day.mjs`.

### 2. Tự xếp lại khi có họp · Motion, Reclaim
- **Vấn đề:** một cuộc họp làm hỏng cả kế hoạch.
- **Vì sao hiệu quả:** máy tính lại [mỗi khi lịch đổi](https://www.usemotion.com/help/time-management/auto-scheduling); không đủ chỗ thì [báo](https://help.usemotion.com/product-and-feature-guides/calendar/tasks/understanding-the-resolve-issues-box).
- **Hạn chế:** cần khai hạn và mức ưu tiên cho từng việc. Thứ tự do máy quyết.
- **Đã có:** lịch luôn tính lại từ giờ thật, không lưu nên không hỏng.
- **Hơn ở đâu:** ghi họp bằng một câu tiếng Việt lúc đang họp. Giữ thứ tự người chơi đặt, nói lý do chọn việc.
- **Kiểm:** chặng "gián đoạn và quay lại", ca TH-4 của Gemini.

### 3. Chia việc lớn thành phiên · Reclaim
- **Vấn đề:** việc nhiều ngày bị để tới sát hạn.
- **Vì sao hiệu quả:** [đặt độ dài tối thiểu và tối đa](https://help.reclaim.ai/en/articles/12304458-carve-out-time-for-work-with-tasks) cho mỗi phần, rải ra trước hạn.
- **Hạn chế:** lịch đầy những khối tự sinh.
- **Đã có:** chia trong một ngày, trừ phần đã làm. Việc dài hơn một ngày thì nói mỗi ngày cần bao nhiêu để kịp hạn, **chưa** tự xếp vào các ngày sau.
- **Hơn ở đâu:** chưa hơn. Đây là khoảng cách lớn nhất.
- **Kiểm:** ca luận văn 20 giờ hạn 5/1 trong `tests/ngay-mai.test.js`.

### 4. Ước tính cạnh giờ thật · Amazing Marvin, Sunsama
- **Vấn đề:** người ta luôn ước ngắn hơn thực tế.
- **Vì sao hiệu quả:** thấy [chênh lệch của chính mình](https://amazingmarvin.com/features/time-estimates).
- **Hạn chế:** cần bật đồng hồ đều đặn.
- **Đã có:** nhịp thật từ bốn việc trở lên. Nay thêm câu đối chiếu mỗi tối.
- **Hơn ở đâu:** chỉ nêu việc lệch nhiều, bằng số phút đã xác nhận, không chấm điểm.
- **Kiểm:** chặng "tối đối chiếu".

### 5. Lối ra khi không muốn bắt đầu · Amazing Marvin
- **Vấn đề:** biết phải làm gì mà vẫn không làm.
- **Vì sao hiệu quả:** [thu hẹp lựa chọn](https://amazingmarvin.com/analysis-paralysis) còn hai, ba việc, hoặc bốc ngẫu nhiên.
- **Hạn chế:** nhiều chiến lược phải tự chọn và cài đặt.
- **Đã có:** luôn chỉ một việc, "Việc khác trước", nay thêm "Bắt đầu một phần".
- **Hơn ở đâu:** không cần cài đặt.
- **Kiểm:** chỉ người thật mới trả lời được.

### 6. Nhìn cả ngày trên một dòng · Structured
- **Vấn đề:** danh sách không cho thấy ngày có vừa không.
- **Vì sao hiệu quả:** giờ là không gian nhìn thấy được. [Replan](https://structured.app/blog/replan) cho duyệt lại từng việc lỡ.
- **Hạn chế:** Replan cần bản trả phí, phải duyệt từng việc.
- **Đã có:** dòng ngày có khoảng trống. Lối gỡ dời cả nhóm một chạm, hoàn tác được.
- **Hơn ở đâu:** gợi ý sẵn việc nào nên dời và ngày nào còn chỗ.
- **Kiểm:** ca 16 giờ việc.

### 7. Hôm nay và Tối nay · Things
- **Vấn đề:** việc nhà lẫn vào việc chính.
- **Vì sao hiệu quả:** phần tối nằm riêng cuối danh sách.
- **Hạn chế:** không biết ngày có đủ giờ không.
- **Đã có:** đọc được "tối nay", xếp việc vào buổi tối.
- **Hơn ở đâu:** có tính giờ.
- **Kiểm:** bộ câu mù.
- Nguồn cho mục này là bài hướng dẫn của bên thứ ba, chưa tìm được trang chính thức.

## Kết luận dùng được
Thiên Mệnh hơn ở chỗ ghi bằng câu tiếng Việt, tôn trọng thứ tự người chơi và không tự đổi kế hoạch sau lưng họ. Kém rõ ở ba chỗ: không nối lịch ngoài, không nhắc khi đóng trình duyệt, không rải việc lớn qua nhiều ngày. Hai chỗ đầu cần quyết định của Vương. Chỗ thứ ba là việc nên làm kế tiếp.
