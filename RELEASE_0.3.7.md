# Thiên Mệnh 0.3.7 · Cơ duyên và tương tác thế giới

## Hành trình mới

| Cơ duyên | Địa điểm | Lựa chọn hoặc kết quả |
| --- | --- | --- |
| Lá Ngưng Lộ ven dốc | Vạt cây ngay đầu lối dạo | Hái, hoặc để cây lớn thêm năm phút. Sau lần đầu có thể hái một lá mỗi ngày địa phương. Lá dùng hồi tối đa sáu sinh mệnh hoặc giúp yêu thú. |
| Thanh kiếm dưới rễ trúc | Dốc nam Thanh Trúc Lâm | Đánh dấu để quay lại, hoặc đem kiếm mẻ về lò rèn. |
| Dấu kiếm trên vách đá | Lối dốc bắc lên bia | Chép dấu và thực hành khi có kiếm cùng trải nghiệm phù hợp. Nhịp thu kiếm mở một đường học Lạc Diệp Trảm. |
| Thanh Lang bị thương | Lối trúc phía đông | Giúp bằng một Lá Ngưng Lộ, quan sát từ xa, hoặc bỏ qua cuộc gặp. |
| Tàn quyển trong khe đá | Thềm phía đông | Chép phần đọc được hoặc cất bản gốc trong túi. Cả hai lựa chọn dẫn tới việc hỏi An. |
| Lời chỉ của Trưởng làng An | Thôn Khởi Nguyên | Cách An trò chuyện phụ thuộc việc lữ khách đã giúp sói hay đến hỏi về bản chép. |
| Tĩnh tâm bên cầu đá | Ghế đá giữa ngã rẽ và cầu | Lắng nghe và mở phiên tập trung tại chỗ. Nhịp Tĩnh Vân góp sáu tu vi sau mười phút tập trung đã xác nhận. |
| Ba nét lửa ở lò rèn | Lò rèn Thôn Khởi Nguyên | Đào nhận ra dấu cũ, sửa thanh kiếm với sáu linh thạch và đổi lời chào sau đó. |

Tuyến **thanh kiếm dưới rễ trúc → nhận diện ở lò rèn → sửa → trang bị** lưu được giữa từng bước. Tuyến **giúp Thanh Lang hoặc nghiên cứu tàn quyển → gặp An → tĩnh tâm bên cầu** có hai cách mở và lời thoại theo lựa chọn. Dữ liệu ghi lại hành động cụ thể và ký ức của người gặp.

## Trang bị, võ học và nhân sinh

- Kiếm Sắt Thanh Khê thuộc Tinh phẩm, cần cấp 2, có 5 công kích và rút ngắn tối đa 55 ms thu kiếm ở bãi trúc. Túi đồ hiện chênh lệch với món đang dùng, yêu cầu cấp, giá trị tham chiếu và nguồn. Có thể lọc trang bị, nguyên liệu và thuốc, linh dược hoặc vật phẩm cơ duyên, rồi sắp xếp theo tên hoặc giá trị.
- Công thức sửa kiếm tiêu hao một kiếm mẻ và sáu linh thạch trong cùng lần ghi. Điều kiện cấp được kiểm tra khi gắn và tính chỉ số. Điểm tu vi của Nhịp Tĩnh Vân tách khỏi EXP cấp độ, linh lực và chi phí võ học.
- Sổ hành trình có tóm tắt cơ duyên trong mục Nhập vai. Thiên Địa Ký giữ manh mối, lựa chọn, trạng thái có thể quay lại và ký ức NPC. Mục tiêu ngày, tuần, dài hạn, tiến độ, tập trung và nhật ký nhân sinh tiếp tục dùng dữ liệu và luật hiện có. Hồi quy chạy những luồng này và giới hạn thưởng.

## Dữ liệu và xác minh

- Bản lưu v2 dùng trường bổ sung và đọc bản cũ. Lần đầu ghi cơ duyên mới tạo bản sao trước 0.3.7 khi trình duyệt đủ chỗ. Trong **Cài đặt**, dùng **Tải bản trước cơ duyên 0.3.7** để lấy bản sao. Tag mã khôi phục là `pre-v0.3.7` ở `bfeb872`.
- Kiểm thử tự động bao phủ nguồn và lối vào của tám sự kiện, nhánh chờ và bỏ lỡ, thu hoạch theo ngày, tiêu hao, tiếp nối sau tải lại, điều kiện trang bị và ảnh hưởng tới thời gian thu kiếm. Đã bổ sung hồi quy từ bản lưu cũ và phép kiểm tra chặn bản sao có số lượng nguyên liệu sai.
- Chrome desktop cục bộ đã đi từ mục tiêu nhân sinh đến cấp 2, hái lá, lấy kiếm mẻ, gặp Đào, tải lại, sửa và gắn Thanh Khê. Lượt tuần rừng thật thắng với 26/31 HP trước khi ghi EXP lên cấp 3. Dùng lá sau khi về làng hồi đầy 36/36 HP. Bộ lọc túi đồ, so sánh kiếm, thanh kiếm trang bị sau khi tải lại và tóm tắt Sổ hành trình đều xuất hiện. Console ứng dụng ghi 0 lỗi trong luồng đã thử.
- Chrome desktop đã kiểm tra đường đi từ bản gốc tàn quyển đến Trưởng làng An, nhận manh mối và hoàn thành Bế quan đủ 10 phút tại ghế đá. Hồ sơ ghi +6 tu vi từ Nhịp Tĩnh Vân. Nhánh đã thắng Thanh Lang cũng cho thực hành ở vách đá, học và gắn Lạc Diệp Trảm. Trong lượt luyện, một đòn trúng làm Thanh Lang giảm từ 25 còn 7 HP và tiêu hai linh lực mượn. Tải lại giữ nguyên kỹ năng đã gán.
- Hồ sơ cấp 1 trên bản build tĩnh giữ mốc hẹn của Vạt Ngưng Lộ sau khi tải lại. Đã chờ đủ năm phút thực, thu một lá và thấy điểm hái báo nghỉ đến ngày địa phương tiếp theo. Dùng lá cứu Thanh Lang đổi lời thoại của An và mở cùng manh mối ghế đá. Console ứng dụng ghi 0 lỗi và cảnh báo trong các luồng nối lại.
- Đã sửa nhãn bị cắt trên thanh lối dạo. Chrome xác nhận đủ năm nhãn ở 1165 và 388 px CSS và mở được Sổ hành trình từ bố cục hẹp.
- Hồi quy cập nhật kiểm tra các ô trang bị để chỉ hiện những ô có cơ chế. Kiểm tra giao dịch khóa bước cũ, phí sửa và số lượng tiêu hao để ngăn nhận hoặc sử dụng trùng.

## Nghiệm thu và nợ kỹ thuật

| Mức | Nội dung |
| --- | --- |
| P0 | Kiểm thử lưu và tải lại bao phủ tình huống mới. Các bản lưu riêng của người chơi cần được kiểm tra bằng bản sao khi nghiệm thu. |
| P1 | Kiểm thử tự động bao phủ cả hai cách đến gặp An, học võ và thu hoạch sang ngày mới. Chrome desktop đã thử tuyến Đào, cả hai cách mở lời chỉ của An và học Lạc Diệp Trảm bằng điều kiện thắng Thanh Lang. |
| P2 | Cần nghiệm thu khả năng nhận biết dấu vết khi chơi lần đầu, bố cục chạm và hiệu năng trên điện thoại thật. |
| P3 | Thanh Khê có ảnh riêng trong túi, hồ sơ và câu chuyện. Tư thế chiến đấu tiếp tục dùng atlas lữ khách. |

Mở **Bản đồ → Dạo Thanh Trúc Lâm**. Đi lên dốc nam, dừng gần dấu vết và nhấn **E** hoặc chọn **Tương tác**. Đem kiếm mẻ tới **Lò rèn** khi có đủ linh thạch. Có thể theo dõi các mốc trong **Mục tiêu → Nhập vai** và đọc lựa chọn đã ghi trong **Nhật ký → Thiên Địa Ký**.

[Bảng tổng quan hệ thống](SYSTEMS.md) · [Tiến độ](PROGRESS.md) · [Cách mở trò chơi](README.md)
