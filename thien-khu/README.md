# Thiên Khu 01 · 天樞

**Mở nhanh trên PC** · Trong thư mục này, tải tệp [ThienKhu.html](./ThienKhu.html) bằng nút tải tệp gốc của GitHub. Mở tệp đã tải bằng Edge hoặc Chrome. Kho đã nằm trong tệp, không cần cài đặt, tài khoản AI hay kết nối mạng khi dùng. Giữ nguyên đường dẫn và trình duyệt để đọc lại sổ. Tệp riêng tư cần được bảo quản như kho gốc.

**Dùng SQLite và Git** · Đặt thêm [server.py](./server.py) và [Mo-Thien-Khu.cmd](./Mo-Thien-Khu.cmd) cạnh tệp HTML. Cài Python 3.10 trở lên và mở tệp CMD. Máy chủ chỉ lắng nghe trên 127.0.0.1, tự mở trình duyệt. Giữ cửa sổ lệnh khi dùng, nhấn Ctrl+C để dừng. Nếu không mở được CMD, chạy `py -3 server.py` từ thư mục này. Máy chủ dùng thư viện chuẩn. Chưa có bản EXE hoặc xác nhận chạy trên Windows.

Hai chế độ có sổ riêng. Chuyển giữa chúng bằng **Nguồn & sao lưu → Xuất JSON**, mở chế độ mới và **Khôi phục JSON**. Chỉ dùng bản sao tin cậy. Khôi phục thay toàn bộ sổ đang mở sau xác nhận và yêu cầu trình duyệt tải bản cũ. Kiểm tra đã có tệp trước khi thay đổi quan trọng. Không lưu nội dung tệp cá nhân vào JSON. Sổ SQLite tại `%USERPROFILE%\ThienKhu01\so.sqlite` gồm cả lịch sử và bộ nhớ đệm. Dừng máy chủ trước khi sao chép cả cơ sở dữ liệu. Không chia sẻ JSON hoặc SQLite công khai. Sổ HTML phụ thuộc bộ nhớ trình duyệt, có hạn mức và có thể mất khi xóa dữ liệu. Chỉ mở một cửa sổ ghi tại một thời điểm.

## Hiệu chỉnh 02 · 01/01/2027

Vào **Công Trình Các** → **Thế & Cơ** để tìm PR #28. Trong **Luyện Tâm** và **Truyền Đạo**, mở phiếu #81 để đối chiếu PR #79 và #80. Trong **Vạn Tượng Các**, chọn bản ghép Slot 03–05. Có thể gắn và bỏ liên kết nguồn trong hồ sơ. Lựa chọn được lưu tại máy, không sửa GitHub. Gợi ý ban đầu dựa trên chủ đề, chưa qua duyệt. Quyết định Bảo lưu, Duyệt, Bác hoặc Đã hiện thực do Vương ghi sẽ ẩn gợi ý tương ứng ở Toàn Cảnh.

Bản lưu có 29 công trình tham chiếu, 145 đơn vị tri thức, 68 PR tính cả bàn giao #83, 15 phiếu và 23 nhánh chọn lọc. Phần lớn PR chỉ lưu trích đoạn. Có 5 PR gộp vào main, 2 vào nhánh khác, 35 đóng chưa gộp, 26 đang mở ở thời điểm lấy dữ liệu. Số PR không đo phần trăm hoàn thành. Lọc ở **Thiên Công** để kiểm tra từng nguồn. Trạng thái PR chưa gộp không loại trừ khả năng mã đã được chuyển bằng cách khác.

## Một vòng làm việc

1. Từ **Toàn Cảnh**, chọn bàn giao hoặc số liệu. Mốc xem trước được ghi khi mở ứng dụng. Phần thay đổi dựa trên ngày nguồn và ngày ghi sổ, không đại diện cho mọi hoạt động ở kho.
2. Nhấn **Ctrl K**, gõ `the co` hoặc `TT-TT-001`. Mở **Thiên Tàng** và chọn **Đọc Thiên Tàng 01**. Trong hồ sơ chuyển hóa, đọc bản rà soát 02 trước khi xem bản gốc. Trạng thái nguồn không tự trở thành quyết định của Vương.
3. Từ một đơn vị, chọn **Xem trên Thiên Đồ**. Lăn chuột, kéo nền, lọc quan hệ, nhấn nút để đổi tâm, lưu góc nhìn. Chỉ mục cung cấp quan hệ trực tiếp. Liên kết do khớp từ khóa trong **Công Trình Các** là gợi ý.
4. Trong **Công Trình Các**, sửa hồ sơ, chỉ định phụ trách, tạo công trình con hoặc gộp bằng liên kết. Tách tạo hồ sơ con, chưa tự chuyển nội dung. Gộp giữ hồ sơ cũ. Các chỉnh sửa được ghi thành phiên bản mới.
5. Mở **Thí Luyện Trường** và chọn nguyên mẫu. Nhập câu khế ước hoặc ngày thế giới, nhấn chạy. Chọn so sánh trên hai hồ sơ rồi bấm **So sánh**. Bốn mô-đun PR #83 chạy trong iframe không có quyền cùng nguồn hoặc truy cập mạng. Đây là giao diện thử hàm gốc, chưa tích hợp game. Không chạy file mã do người dùng nhập.
6. **Vạn Tượng Các** nhận tệp qua hộp chọn, tối đa 150 MB/tệp. Hỗ trợ ảnh, video và âm thanh theo codec trình duyệt, văn bản và OBJ dạng đám điểm, tối đa 2 MB đầu, 20.000 đỉnh. Chọn lại tệp sau khi mở lại, đối chiếu tên và SHA-256. Dùng **Ghi nhận xét** để đánh dấu yêu thích hoặc cần sửa.
7. **Nghị Sự Đường** giữ chỉ thị gốc và sổ tại máy. Khi ghi quyết định, chọn tác giả, nguồn, trạng thái, lý do và ảnh hưởng. Tác giả do người ghi khai báo, chưa có xác thực danh tính. Dùng bản ghi mới để thay thế. Đánh giá từng mặt bằng chứng cứ. Kiểm thử máy không chứng minh hiệu quả với người thật.
8. Mở hồ sơ và chọn **Giao việc**. Chọn AI, nhập bối cảnh và phạm vi, lưu, kiểm tra dữ liệu trước khi sao chép prompt. Ghi kết quả qua **Tiếp nhận bàn giao**. Ứng dụng không tự gửi đi.
9. **Thiên Cơ** liệt kê chỉ báo theo quy tắc để đối soát. “Chưa duyệt tại đây” nghĩa là chưa có quyết định trạng thái Duyệt tại máy, gồm cả các trường hợp đã bảo lưu hoặc bác. “Chờ quyết định” loại các mục đã duyệt, bác hoặc đã hiện thực. “Ứng viên chuyển hóa” chưa xác minh tình trạng ngoài sổ.

## Đọc nguồn và cập nhật

- Trong chế độ SQLite, vào **Nguồn & sao lưu**. Nhập đường dẫn tuyệt đối tới kho Git tin cậy có nhánh main, cài Git và bấm **Đọc Git**. Chỉ xem nhánh hiện có tại máy, không fetch, checkout, merge hay ghi vào kho. Nhánh có commit riêng so với main có thể đã được squash. Không khẳng định xung đột từ số commit.
- **Đọc GitHub** chỉ gửi yêu cầu GET tới GitHub cho kho `phamvanvuong2605/thien-menh`. Kho riêng cần biến môi trường `THIEN_KHU_TOKEN` do chủ máy cấp trước khi mở Python, giới hạn chỉ đọc kho, PR, issue và Actions. Không đưa token vào mã hoặc sổ. Nếu không dùng, bỏ qua nút và làm việc ngoại tuyến. Chỉ trang đầu mỗi nhóm, tối đa 30 mục và 10 bản phát hành, cộng trạng thái PR #83. Dùng ETag và khóa bản ghi, lưu bản cũ, không xóa mục mất nguồn. Không dùng danh sách này như kiểm kê.
- PR #83 trong bộ dữ liệu là bàn giao tại mốc cố định. Trạng thái trực tuyến nằm trong danh sách PR riêng. Cập nhật Git không thay nội dung 145 hồ sơ. Cập nhật ứng dụng bằng cách sao lưu rồi thay ba tệp chạy cùng phiên bản. HTML đã chứa mã nguồn và dữ liệu, không cần biên dịch. Không có cơ chế tự nâng phiên bản kho tri thức.
- Giá trị ưu tiên là kiểm soát quyết định, đọc nguyên bản và thử thành quả trước khi tốn thêm chi phí AI. Không có lời gọi AI tự động, điểm phần trăm ước đoán, dự báo chi phí hay suy luận ngữ nghĩa sâu.

## Bằng chứng và giới hạn bàn giao

Nguồn [PR #83](https://github.com/phamvanvuong2605/thien-menh/pull/83), [commit 4de4182d](https://github.com/phamvanvuong2605/thien-menh/tree/4de4182d76dee3974db290f6f849381299987840/docs/thien-tang), nhánh research/thien-tang-01, nháp chưa gộp tại thời điểm nhập. Từ diff gồm 221 tệp thêm mới, đã đối chiếu tiền tố SHA blob Git. Chỉ mục và nội dung cho 145 đơn vị, 122 có lịch sử “Tạo trong Thiên Tàng 01”, 376 liên hệ có hướng. Sáu hồ sơ chuyển hóa được trích từ cùng tài liệu. Nội dung rà soát 02 cho các hồ sơ 02–05 được giữ chung. Bốn mô-đun gồm hai biến thể Khế Ước Tuần và hai biến thể sinh trưởng. Ba chỉ thị Vương và tên tham chiếu công trình lấy từ đề bài. Tên công trình chưa phải xác nhận trạng thái thực tế. Chưa nhập toàn bộ game, save, tài sản đa phương tiện, nguồn ngoài, lịch sử nhánh hay tài khoản cá nhân.

| Tình huống | Kết quả thực tế |
|---|---|
| 1. Mở xem thay đổi | Đã chạy hàm tạo Toàn Cảnh trên V8 |
| 2. Tìm Thế & Cơ | Tìm được hồ sơ theo tiêu đề |
| 3. Đọc Thiên Tàng 01 | Có tài liệu tiếp quản và nguyên văn |
| 4. Lọc chưa duyệt | 156 mục khi chưa có quyết định tại máy |
| 5. Chạy nguyên mẫu | Đã gọi trực tiếp 4 mô-đun gốc trên V8, chưa thử iframe thật |
| 6. So hai tài sản | Kiểm mã hiển thị hai khung nguyên mẫu, chưa thử codec |
| 7. Nhánh chưa tích hợp | Lọc ra PR #83 ở mốc nhập. Đã thử kho Git tạm hai nhánh |
| 8. Ghi quyết định, mở lại | Đã thử bộ nhớ mô phỏng và mở lại tiến trình SQLite với sổ tạm |
| 9–10. Đồng bộ giữ quyết định và không trùng | Đã thử hai lần trên kho Git tạm và mô phỏng ngắt kết nối GitHub |
| 11. Soạn prompt | Đã kiểm nội dung hồ sơ và quyết định được đưa vào |
| 12. Quan hệ | Đã kiểm liên hệ TT-TT-001 và TT-LD-013 trên V8 |
| 13. Ngoại tuyến | Bộ kiểm logic không gọi mạng. Chưa xác nhận trình duyệt thực |
| 14. Sao lưu và khôi phục | Đã thử vòng JSON trong bộ nhớ, chưa kiểm tải tệp |
| 15. Mất nguồn | Đã kiểm chỉ báo cần nối lại tệp |
| 16. Phân biệt AI và Vương | Đã kiểm đề xuất AI không thành duyệt của Vương |
| 17. 1366×768 và 1920×1080 | Chưa có ảnh chụp do máy kiểm thử mất kết nối |
| 18. Không dấu | Truy vấn the co trả đúng Thế & Cơ |

Mã đọc từ GitHub sau khi ghi khớp bản HTML đã tạo. Đã chạy logic dựng 10 phân hệ và 366 bản ghi bằng V8 với DOM và bộ nhớ mô phỏng. Có thể lặp lại bằng `node kiem-tra.cjs` với Node 18 trở lên. Kịch bản bổ sung `py -3 kiem-tra-pc.py` cần Python, Playwright, Git và Edge. Dùng sổ, kho Git tạm và ghi ảnh vào `%USERPROFILE%\ThienKhu01\kiem-thu`. Kịch bản PC chưa chạy. Không có ảnh giả thay kết quả thử thật.

**Việc còn cần kiểm chứng** · Máy kiểm thử mất kết nối trước vòng chạy giao diện. Chưa nghiệm thu tương tác bàn phím, bố cục hai độ phân giải, độ tương phản và khả năng đọc của chữ Việt trên Windows. Máy chủ Python đã thử cục bộ trên Linux. Chưa thử API GitHub trên máy người dùng. Tìm kiếm lọc trong bộ nhớ, chưa dùng FTS. Bản đồ tập trung vào liên hệ trực tiếp giữa các đơn vị, chưa có lớp phụ thuộc thời gian, tài nguyên và theo dõi xung đột toàn dự án. Chưa có bộ chuyển nhiều dự án độc lập.
