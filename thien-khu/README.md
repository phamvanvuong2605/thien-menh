# Thiên Khu 04 · 天樞

**Mở nhanh trên PC** · Trong thư mục này, tải tệp [ThienKhu.html](./ThienKhu.html) bằng nút tải tệp gốc của GitHub. Mở tệp đã tải bằng Edge hoặc Chrome. Kho đã nằm trong tệp, không cần cài đặt, tài khoản AI hay kết nối mạng khi dùng. Giữ nguyên đường dẫn và trình duyệt để đọc lại sổ. Tệp riêng tư cần được bảo quản như kho gốc.

**Dùng SQLite và Git** · Đặt thêm [server.py](./server.py) và [Mo-Thien-Khu.cmd](./Mo-Thien-Khu.cmd) cạnh tệp HTML. Cài Python 3.10 trở lên và mở tệp CMD. Máy chủ chỉ lắng nghe trên 127.0.0.1, tự mở trình duyệt. Giữ cửa sổ lệnh khi dùng, nhấn Ctrl+C để dừng. Nếu không mở được CMD, chạy `py -3 server.py` từ thư mục này. Máy chủ dùng thư viện chuẩn. Trình mở EXE có trong gói PC. Chưa xác nhận chạy trên Windows.

Hai chế độ có sổ riêng. Chuyển giữa chúng bằng **Nguồn & sao lưu → Xuất JSON**, mở chế độ mới và **Khôi phục JSON**. Chỉ dùng bản sao tin cậy. Khôi phục thay toàn bộ sổ đang mở sau xác nhận và yêu cầu trình duyệt tải bản cũ. Kiểm tra đã có tệp trước khi thay đổi quan trọng. Không lưu nội dung tệp cá nhân vào JSON. Sổ SQLite tại `%USERPROFILE%\ThienKhu01\so.sqlite` gồm cả lịch sử và bộ nhớ đệm. Dừng máy chủ trước khi sao chép cả cơ sở dữ liệu. Không chia sẻ JSON hoặc SQLite công khai. Sổ HTML phụ thuộc bộ nhớ trình duyệt, có hạn mức và có thể mất khi xóa dữ liệu. Chỉ mở một cửa sổ ghi tại một thời điểm.

## Bàn làm việc 04

1. Trên Bàn làm việc, chọn một hồ sơ bên trái. Ghim để xem lại, chọn Đọc rộng hoặc nhấn vào tranh để mở lớn. Esc thu gọn hoặc đóng ảnh.
2. Nhập một dòng ngay dưới bản đọc. Nhấn Ctrl + Enter để lưu. Bản nháp chỉ được giữ tạm trong thẻ trình duyệt.
3. Chọn Quyết định, chọn trạng thái, ghi lý do và bước tiếp theo. Chỉ xác nhận khi chính bạn quyết định. Bảo lưu đưa mục ra khỏi danh sách chờ và giữ lịch sử.
4. Giao việc tạo nội dung tại máy. Kiểm tra lời giao, sao chép và tự gửi. Nhiệm vụ hiển thị các yêu cầu chưa ghi kết quả. Vào Điều Binh Đài → Nhận kết quả để ghi bàn giao. Kết quả không tự trở thành quyết định duyệt.
5. Ctrl + K để tra cứu không dấu. Lọc theo loại hồ sơ. Dùng mũi tên lên xuống khi đang chọn danh sách hoặc hai nút ‹ › bên trên bản đọc.

Nguồn và phạm vi
Dữ liệu nhúng kế thừa bản 03. Các trích đoạn trên bàn làm việc có thể rút gọn. Mở hồ sơ và kiểm tra nguồn trước khi quyết định. Giữ gói này riêng tư.

## Chế độ lưu dữ liệu

Nếu đã dùng bản 01, 02 hoặc 03, hãy xuất sổ JSON trong Nguồn & sao lưu trước khi đổi phiên bản. Giải nén nguyên thư mục, sau đó chọn một cách mở.

XEM NHANH
Mở ThienKhu.html bằng Edge hoặc Chrome. Trên Windows x64, ThienKhu.exe cũng mở chính tệp HTML bên cạnh bằng ứng dụng mặc định. Trình mở chưa ký số và chưa thử trên Windows. Nếu Windows chặn, dùng tệp HTML. Sổ ngoại tuyến phụ thuộc trình duyệt và đường dẫn tệp. Tránh cửa sổ riêng tư.

NHẬN BÀN GIAO TỰ ĐỘNG
Mở Mo-Thien-Khu.cmd khi đã cài Python 3.10 trở lên. Giữ cửa sổ lệnh trong lúc dùng. Dữ liệu SQLite tiếp tục ở thư mục người dùng ThienKhu01. Nếu máy thiếu Python và chọn mở HTML thì chỉ có chế độ nhập thủ công. Hai chế độ dùng hai sổ riêng. Muốn chuyển sổ, xuất JSON từ sổ cũ rồi khôi phục vào sổ đích. Khôi phục sẽ thay sổ đích. Sao lưu SQLite khi đã dừng máy chủ để giữ cả bộ nhớ đệm.

Chỉ đặt báo cáo muốn nhập vào thư mục Ban-giao. Nhận tệp .md, .txt và .json mã hóa UTF-8, tối đa 512.000 byte mỗi tệp và 4.000.000 byte cho một lần quét. Không đọc thư mục con. Ứng dụng đọc lúc mở, lúc vào Nhận bàn giao và mỗi phút khi đang xem mục này. Đổi nội dung cùng tên sẽ cập nhật bản hiện hành. Báo cáo đã đọc được giữ trong SQLite khi dời tệp đi. Đổi tên có thể tạo một nguồn mới. JSON sao lưu sổ không chứa bộ nhớ đệm thư mục. Không đưa mật khẩu hay khóa truy cập vào báo cáo.

THỬ TRONG NĂM PHÚT
1. Chọn Thiên Đồ → Luyện Tâm → Truyền Đạo để thấy phiếu chung #81. Các nhóm và liên kết là gợi ý đối chiếu.
2. Chọn Khoảng cách, bấm số ở cột Chạy thử của Thiên Cơ. Dấu gạch biểu thị chưa thấy bằng chứng ở đây.
3. Vào Thí Luyện Trường → Sinh trưởng sinh linh → Đặt hai bản cạnh nhau → Chạy cả hai. Thử ngày 90 và đổi ngày. Kết quả thử không sửa trò chơi.
4. Vào Hồi Kính, chọn công trình, khoảng ngày và Xem giai đoạn. Báo cáo dựa trên thời điểm cập nhật gần nhất của nguồn và lịch sử ghi tại máy. Không dùng để suy ra chi phí.
5. Chọn Nhận bàn giao. Đưa vào một báo cáo có tên công trình ở tiêu đề, kiểm tra gợi ý và đánh dấu đã xem.

Trong gói PC, xem thư mục Anh-PC để xem ảnh chụp giao diện thật trên WebKit Linux. Không cần chạy bộ kiểm thử để sử dụng.

## Hiệu chỉnh 02 · 01/01/2027

Vào **Công Trình Các** → **Thế & Cơ** để tìm PR #28. Trong **Luyện Tâm** và **Truyền Đạo**, mở phiếu #81 để đối chiếu PR #79 và #80. Trong **Vạn Tượng Các**, chọn bản ghép Slot 03–05. Có thể gắn và bỏ liên kết nguồn trong hồ sơ. Lựa chọn được lưu tại máy, không sửa GitHub. Gợi ý ban đầu dựa trên chủ đề, chưa qua duyệt. Quyết định Bảo lưu, Duyệt, Bác hoặc Đã hiện thực do Vương ghi sẽ ẩn gợi ý tương ứng ở Toàn Cảnh.

Bản lưu có 29 công trình tham chiếu, 145 đơn vị tri thức, 68 PR tính cả bàn giao #83, 15 phiếu và 23 nhánh chọn lọc. Phần lớn PR chỉ lưu trích đoạn. Có 5 PR gộp vào main, 2 vào nhánh khác, 35 đóng chưa gộp, 26 đang mở ở thời điểm lấy dữ liệu. Số PR không đo phần trăm hoàn thành. Lọc ở **Thiên Công** để kiểm tra từng nguồn. Trạng thái PR chưa gộp không loại trừ khả năng mã đã được chuyển bằng cách khác.

## Một vòng làm việc

1. Từ **Bàn làm việc**, chọn Gần đây. Mốc xem trước được ghi khi mở ứng dụng. Phần thay đổi dựa trên ngày nguồn và ngày ghi sổ, không đại diện cho mọi hoạt động ở kho.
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
| 1. Mở xem thay đổi | Đã chạy hàm tạo Bàn làm việc trên V8 |
| 2. Tìm Thế & Cơ | Tìm được hồ sơ theo tiêu đề |
| 3. Đọc Thiên Tàng 01 | Có tài liệu tiếp quản và nguyên văn |
| 4. Lọc chưa duyệt | 156 mục khi chưa có quyết định tại máy |
| 5. Chạy nguyên mẫu | Đã gọi trực tiếp 4 mô-đun gốc trên V8, đã chạy cả hai cặp trong khung cô lập của WebKit |
| 6. So hai tài sản | Kiểm mã hiển thị hai khung nguyên mẫu, chưa thử codec |
| 7. Nhánh chưa tích hợp | Lọc ra PR #83 ở mốc nhập. Đã thử kho Git tạm hai nhánh |
| 8. Ghi quyết định, mở lại | Đã thử bộ nhớ mô phỏng và mở lại tiến trình SQLite với sổ tạm |
| 9–10. Đồng bộ giữ quyết định và không trùng | Đã thử hai lần trên kho Git tạm và mô phỏng ngắt kết nối GitHub |
| 11. Soạn prompt | Đã kiểm nội dung hồ sơ và quyết định được đưa vào |
| 12. Quan hệ | Đã kiểm liên hệ TT-TT-001 và TT-LD-013 trên V8 |
| 13. Ngoại tuyến | Bộ kiểm logic không gọi mạng. Đã thử mở trực tiếp trên WebKit |
| 14. Sao lưu và khôi phục | Đã thử vòng JSON trong bộ nhớ, chưa kiểm tải tệp |
| 15. Mất nguồn | Đã kiểm chỉ báo cần nối lại tệp |
| 16. Phân biệt AI và Vương | Đã kiểm đề xuất AI không thành duyệt của Vương |
| 17. 1366×768 và 1920×1080 | Đã chụp WebKit trên Linux. Chưa thử Windows |
| 18. Không dấu | Truy vấn the co trả đúng Thế & Cơ |

Mã đọc từ GitHub sau khi ghi khớp bản HTML đã tạo. Đã chạy logic dựng các phân hệ và 366 bản ghi bằng V8 với DOM và bộ nhớ mô phỏng. Có thể lặp lại bằng `node kiem-tra.cjs` với Node 18 trở lên. Kịch bản bổ sung `py -3 kiem-tra-pc.py` cần Python, Playwright, Git và Edge. Dùng sổ, kho Git tạm và ghi ảnh vào `%USERPROFILE%\ThienKhu01\kiem-thu`. Kịch bản PC chưa chạy. Không có ảnh giả thay kết quả thử thật.

## Phạm vi đã thử

Đã chạy WebKitGTK trên Linux ở 1366×768 và 1920×1080, mở trực tiếp và qua máy chủ SQLite. Đã thử đổi tâm Thiên Đồ, kiểm tra nguồn trong bảng Khoảng cách, lọc Hồi Kính và chạy hai cặp nguyên mẫu. Đã kiểm tra một báo cáo tạm đi vào SQLite và giữ trạng thái đã xem sau khi tải lại. Kịch bản tự động Edge cho Windows chưa chạy. Không có dữ liệu mới từ người chơi trong đợt này.

Trình mở Windows x64 chỉ mở HTML cùng thư mục. Đã kiểm định dạng PE, bảng import và thử logic đường dẫn tiếng Việt bằng hàm Windows mô phỏng. Mã nguồn trình mở trong launcher.c.

Phạm vi bản 04 còn giới hạn ở dữ liệu đã nhập. Không tự gửi báo cáo cho AI, không phân tích ngữ nghĩa sâu và không đồng bộ điện thoại. Gợi ý nối nguồn dựa trên tên xuất hiện trong tên báo cáo hoặc 400 ký tự đầu. Đối chiếu từng liên kết trước khi quyết định. Các trường hợp chỉ trùng từ có thể dẫn đến liên kết sai.

## Kiểm tra bản 04

Đã thử trên WebKitGTK Linux ở 1366×768 và 1920×1080. Tìm kiếm theo loại, mở ảnh, đọc rộng, ghim, ghi chú, quyết định, tạo nhiệm vụ, nhập kết quả và tải lại sổ. Kiểm tra tương thích bằng sổ SQLite tạm theo cấu trúc bản 03, giữ lại ghi chú và bố cục. Bản 04 dùng nguyên máy chủ và trình mở của bản 03. Chưa chạy thử trên Windows. Dữ liệu nhúng giữ nguyên mốc bản 03.
