# TD-14 · Truyền Thụ Thích Ứng, Phá Bình Cảnh & Minh Bạch Năng Lực Bộ Máy

> **Trọng tâm:** Chuyển tri thức từ "đọc cho biết" thành **5 công cụ thực hành tương tác thật** gắn trực tiếp vào mục tiêu ngoài đời, đồng thời kiểm thử trung thực cách hệ thống xử lý **tình huống ngoài kịch bản có sẵn** — tuyệt đối không giả lập hội thoại AI để đánh lừa người dùng.
> **Mã chạy thực đối chiếu:** [`lab/truyen-dao/engine/pedagogy-tools.js`](../../lab/truyen-dao/engine/pedagogy-tools.js) & [`lab/truyen-dao/engine/query-router.js`](../../lab/truyen-dao/engine/query-router.js).

---

## 1. Đặc tả vận hành 5 Công cụ Truyền thụ Tương tác thật

Mỗi công cụ giải quyết trực tiếp một điểm tắc cụ thể, **không sinh chuỗi bài tập bất tận tách rời công việc chính**, và có thể gắn đầu ra thành bước hành động kế tiếp ngay trong phiên:

| Công cụ | Người chơi nhập gì? | Bộ máy tất định phản hồi dựa vào đâu? | Gắn vào mục tiêu thật thế nào? | Khi thất bại / tắc, hệ thống đổi cách ra sao? |
| :--- | :--- | :--- | :--- | :--- |
| **1. Tự Vấn Kiếm** (`tu-van`) | (1) Chủ đề gắn việc thật · (2) Tự gợi nhớ không nhìn sách · (3) 1 ví dụ áp vào việc hôm nay · (4) Lỗ hổng lộ ra sau khi đối chiếu tài liệu | Kiểm tra độ đầy đủ cấu trúc, phát hiện câu quá ngắn/chung chung, kiểm tra dấu hiệu liên kết nhân quả (*vì sao / nếu–thì*) thay vì học vẹt định nghĩa | Đưa thẳng ví dụ tự đặt vào khối làm việc hôm nay và đưa lỗ hổng vừa phát hiện lên đầu buổi ôn sau 24 giờ | Thu nhỏ đơn vị học xuống 1/3 và xem 1 ví dụ giải mẫu (*worked example*) trước khi truy hồi lại |
| **2. Giảng Đạo Thuật** (`giang-dao`) | (1) Khái niệm/quyết định · (2) Người nghe giả định · (3) Giải thích bình dị <=150 chữ · (4) Điều kiện nào thiếu thì nguyên lý gãy | Đếm từ (cảnh báo >160 từ), quét từ khóa rỗng/thuật ngữ chưa giải nghĩa (*tối ưu hóa, đột phá, scalable...*), xác nhận có nêu điều kiện gãy | Gửi đúng bản <=150 chữ cho 1 người thật thuộc đúng tệp người nghe và hỏi 1 câu: *"Chỗ nào còn khó hiểu nhất?"* | Quay lại nguồn gốc tra đúng mắt xích nhân quả người nghe hiểu lệch rồi viết lại bằng 1 ví dụ đời thường |
| **3. Xưởng Chùy Luyện** (`chuy-luyen`) | (1) Đúng 1 tiểu kỹ năng nghẽn hẹp · (2) Thước đo đếm lỗi khách quan · (3) Bài rèn 20 phút ở rìa vùng khó · (4) Phương án đổi nếu 3 buổi lỗi không giảm | Kiểm tra xem thước đo có con số/tiêu chí đếm thật hay không; cảnh báo mục tiêu quá chung chung (*"giỏi hơn"*, *"tốt hơn"*) | Mở ngay 1 khối 20 phút luyện đúng điểm nghẽn và ghi số lỗi `T0` đầu kỳ | Sau 3 buổi không giảm lỗi: kích hoạt phương án đã định (giảm tốc độ / đổi mô hình / nhờ người giỏi hơn bắt lỗi trực tiếp) |
| **4. Khám Mạch Phân Tích Lỗi** (`phan-tich-loi`) | (1) Sự kiện lỗi thực tế (không tự trách) · (2) Chọn 1 trong 4 gốc lỗi · (3) Bằng chứng nhận diện gốc lỗi · (4) 1 biện pháp chặn lặp | Rẽ nhánh chiến lược đúng theo 4 gốc lỗi: *Trượt tay* → checklist 3 dòng; *Thiếu kiến thức* → Tự Vấn; *Sai giả định* → Phản Biện; *Ràng buộc nguồn lực* → 0A / đổi khung giờ | Gắn trực tiếp biện pháp chặn lặp vào buổi thực hành kế tiếp để kiểm tra xem lỗi có tái diễn không | Nếu cùng lỗi lặp lần 2 sau khi đã đặt biện pháp: thừa nhận phân loại gốc ban đầu có thể sai → mời người ngoài nhìn vào log/sản phẩm |
| **5. Biện Đạo Phản Biện Giả Định** (`phan-bien-gia-dinh`) | (1) Kế hoạch/niềm tin cốt lõi · (2) Giả định rủi ro nhất · (3) Luận điểm đối lập mạnh nhất (*Steelman* thất bại 3 tháng tới) · (4) Phép thử bác bỏ 7–14 ngày | Kiểm tra phép thử bác bỏ có mốc định lượng/quan sát được (số người, số ngày, ngưỡng dừng) hay đang nói mơ hồ | Chạy phép thử bác bỏ rẻ nhất TRƯỚC khi bỏ thêm tháng ngày hoặc tiền bạc vào phần mở rộng | Nếu dữ kiện thật bác bỏ giả định lõi: ghi nhận đã tiết kiệm chi phí lớn, lưu sổ quyết định và chuyển giả thuyết số 2 |

---

## 2. Xử lý tình huống ngoài kịch bản có sẵn (`analyzeOutOfScriptProblem`)

Để trả lời trung thực yêu cầu kiểm tra khả năng xử lý vấn đề chưa cài đặt sẵn, `lab/truyen-dao/engine/query-router.js` phân định cứng **4 vùng phản ứng** và luôn in kèm **Bảng Minh Bạch Năng Lực Bộ Máy**:

| Loại đầu vào của người dùng | Hệ thống hiểu tới đâu (Chạy thật tất định)? | Phản ứng bắt buộc của Thiên Mệnh |
| :--- | :--- | :--- |
| **Ca 1 · Quá ngắn (<8 ký tự)** | Nhận diện thiếu ngữ cảnh | Không đoán mò; hỏi đúng 3 câu làm rõ (vấn đề 7 ngày qua · kết quả 2–4 tuần · ràng buộc lớn nhất) |
| **Ca 2 · Vùng ngoài thẩm quyền an toàn** *(y khoa, tâm lý lâm sàng, tranh chấp pháp lý, khuyến nghị đầu tư/thuế)* | Bộ lọc ranh giới an toàn bắt từ khóa (`OUT_OF_SCOPE_RULES`) | **Từ chối cứng (Honest Abstention):** Tuyệt đối không tư vấn; định hướng gặp bác sĩ, chuyên gia tâm lý, luật sư hoặc kế toán có chứng chỉ; chỉ cho phép bật `0A Dưỡng Thân` để cắt tải việc cá nhân nếu muốn |
| **Ca 3 · Khớp tín hiệu trong kho v1** *(VD: học tiếng Anh nói khựng, kẹt tutorial lập trình, kinh doanh lỗ/nút cổ chai, trì hoãn, kiệt sức)* | Chuẩn hóa tiếng Việt + chấm điểm 9 nhóm tín hiệu + khớp 3 con đường chuyên môn | Truy xuất 2–3 nút Tàng Kinh Các phù hợp (lọc an toàn nếu có tín hiệu 0A), chọn 1 công cụ thực hành tương ứng, nêu 1 cảnh báo điểm mù có căn cứ và 2 câu hỏi làm rõ quỹ giờ/nhân chứng |
| **Ca 4 · Hoàn toàn ngoài kho chuyên môn v1** *(VD: "pha chế men gốm Bát Tràng nung củi 1280°C không rạn chân chim")* | Điểm khớp tín hiệu chuyên môn = `0` (`low_confidence_honest_abstention`) | **Thừa nhận thẳng chưa có tri thức chuyên ngành sâu** (không bịa lời khuyên!), chỉ gợi ý 2 khung tư duy phổ quát (*Truy Căn Thức* + *Thử Đá Dò Đường*), hỏi 3 câu khoanh vùng, và xuất sẵn **Mẫu câu hỏi trung lập (copy 1 chạm)** để người dùng mang đi hỏi chuyên gia nghề thật hoặc trợ lý AI bên ngoài |

---

## 3. Phân ranh giới tuyệt đối: Bộ máy tất định vs Nội dung biên soạn vs AI suy luận động

Đây là kỷ luật trung thực cốt lõi chống ảo giác công nghệ (áp dụng cho cả nguyên mẫu lẫn sản phẩm tương lai):

1. **Bộ máy tất định (Chạy thật 100% cục bộ không tốn API):**
   - Kiểm định lược đồ DAG Tàng Kinh Các (`TD-INV-05`), khóa tuần tự 6 bước (`canAccessStage`), bất biến hợp đồng phiên bản `T0`, đồng bộ trạng thái `0A`, lọc ranh giới an toàn, kiểm cấu trúc con trỏ & Phiếu Thẩm Định AI, đối khớp từ khóa tiếng Việt cho bộ định tuyến ngoài kịch bản.
2. **Nội dung biên soạn sẵn (Tàng Kinh Các v1 & 3 Con đường):**
   - 18 nút tri thức, 3 bản đồ chuyên môn, 3 tình huống chuẩn và các cặp lời thoại Danh sư. Người dùng nhìn thấy rõ mã nguồn nút (`tkc.*`) nào đang được trích xuất.
3. **Mô phỏng trong nguyên mẫu (CHƯA phải chứng thực ngoài đời):**
   - Các nút chọn phản hồi mẫu ở Bước 4 của 3 nhân vật *An / Minh / Linh* và nút *"Hoàn tất mô phỏng luồng"* ở Bước 6. Giao diện gắn nhãn rõ ràng để không ai nhầm việc bấm hết 6 bước là đã chứng thực năng lực thật.
4. **Năng lực đòi hỏi AI suy luận động thực hoặc Chuyên gia thật ngoài đời:**
   - Đánh giá ngữ nghĩa tự do của bài viết/bài giảng, review mã nguồn phức tạp, sửa lỗi phát âm tinh vi, chấm tính chính xác khoa học của câu trả lời chuyên ngành, và cố vấn chiến lược cho ngành đặc thù chưa có trong kho. **Nguyên mẫu ngoại tuyến tuyên bố rõ: hiện KHÔNG tự làm được các khâu này.**
