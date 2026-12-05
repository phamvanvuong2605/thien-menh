# Trạng thái dự án Thiên Mệnh 0.4.1

## Kiến trúc hiện tại

Ứng dụng web JavaScript thuần. `game/` chứa nội dung, giao dịch và công thức. `ui/` chứa DOM, Canvas và điều khiển. Tài sản do `assets/` quản lý. `npm run build` đồng bộ code và tài sản vào `dist/`. Tiến trình v2 lưu cục bộ, có bản sao trước các lần nâng cấp quan trọng. Bản phát hành dùng Sites và duy trì cùng địa chỉ trò chơi.

## Hệ thống đang hoạt động

| Hệ thống | Trạng thái |
| --- | --- |
| Nhân sinh | Mục tiêu ngày, tuần, dài hạn, mục tiêu liên kết, Bế quan và nhật ký. Tập trung ghi công pháp đã chọn khi khởi động. |
| Thế giới | Thôn Khởi Nguyên và Thanh Trúc Lâm. Kỳ ngộ, lựa chọn, nhân duyên và manh mối dùng chung Thiên Địa Ký. |
| Chiến đấu | Tuần rừng, Tinh Anh, Vương, trận theo lượt và luyện tập. Trận chính và Thử đạo cùng chờ giải mã cảnh và sprite trước khi nhận điều khiển. Bãi thử và Thử đạo dùng bộ nhớ riêng. |
| Trang bị | Chín món, năm ô, vũ khí nhanh hoặc nặng, giày, y phục và Tĩnh Vân Ngọc. Lò rèn, sạp và Khu tu luyện nối với vật phẩm thật. |
| Tu đạo | Phân biệt EXP, tu vi và linh lực. Ba công pháp, ba võ học có độ thuần thục và ba nghi thức Khai Mạch sau Ngộ Linh. Sổ hành trình ghi mốc. |
| Đường tu | Kiếm, Pháp, Thể có nguồn lĩnh ngộ, một đạo chủ tu, võ học và trang bị tương thích. Vấn Đạo có xem trước và lượt thử cùng chỉ số mượn. Kiếm đạo có thanh riêng, năm võ học, Kiếm Thế và truyền thừa. |
| Dữ liệu | Bản lưu 0.3.9 đọc trực tiếp, có bản sao trước lần lĩnh ngộ đạo đầu tiên. Bậc Luyện Khí đã hiện trong 0.3.8 được ghi lại trước khi áp dụng cách đột phá mới. |

## Việc còn theo dõi

- Atlas vũ khí chiến đấu vẫn dùng hình trường kiếm chung. Thanh Phong Kiếm Bào ưu tiên Thanh Vân. Ngoại hình và trang phục có độ phủ hoạt ảnh khác nhau.
- Hồi quy chiến đấu kiểm soát nhịp bước cố định và va chạm. Cảm giác điều khiển tay, cảm ứng và hiệu năng trên điện thoại thật cần thêm nghiệm thu.
- Trúc Cơ thuộc lộ trình. Hồn đạo, Trận đạo, Ngự thú đạo và chuyên tinh đi theo lộ trình đường tu.
- Xưởng độc lập có mẫu Thanh Vân G1b ghép thử mặt và tà lót từ Fab, đối chiếu Canvas với G1, G1a và sprite 0.4.1. Tạo hình vẫn ở mốc A. [Báo cáo và ảnh đối chiếu](toolchain/THANH_VAN_G1B.md)
- Xưởng G1c có bãi thử điều khiển Canvas/Babylon trên Thanh Trúc Lâm, dùng mẫu cổ trang Oedo TIME! và bốn clip. Camera mặc định 132 px trong bãi thử. Mẫu Oedo phục vụ đối chứng kỹ thuật. Các nguồn được ghi lại làm khảo sát của G1c. [Báo cáo G1c](toolchain/THANH_VAN_G1C.md)

- Bản thử GR tiếp tục từ sprite Thanh Vân 0.4.1 và nằm trong Thử Kiếm đạo. Đổi đồ họa tại cùng trận với một Thanh Lang. Tạo hình và chuyển động được nghiệm thu riêng trước khi áp dụng vào bản ổn định. [Mốc GR](GRAPHICS_RENAISSANCE.md)
- Ma đạo – Cốt đạo bắt đầu từ MD1 (`?md=1`, nhánh `exp/md1-cot-dao`): bài thử độc lập trên U Cốt Lâm với Bạch Cốt Đạo Nhân, Khởi Cốt và Bạch Cốt Binh dựng bằng khung xương 3D chiếu 2.5D, lắp ghép, Ragdoll và chiếu sáng theo lớp. Kiếm đạo được bảo lưu. Chỉ dùng bộ nhớ. [Mục MD1](PROGRESS.md#md1--ma-đạo-bạch-cốt-khai-sinh)
- Cốt Đài MD3a (`?khac=1`, nhánh `exp/md3a-cot-dai`): nguyên mẫu Khắc Cốt Bốc nối mục tiêu, Bế quan và trưởng thành Cốt đạo. Mặc định dùng dữ liệu mẫu riêng. Ở chế độ Sổ thật, trang chỉ ghi phiên Bế quan qua luồng chính và không đổi schema; nghi thức lưu ở khóa riêng `thien-menh.cot-dai`. [Mục MD3a](PROGRESS.md#md3a--cốt-đài-khắc-cốt-bốc)
- Cốt Đài Linh Cảnh MD3a.1 (`?khac=2`, nhánh `exp/md3a1-linh-canh`): tái hình dung MD3a thành cảnh sống theo giờ thật. Thiên Bàn mười hai canh giờ, xương WebGL2 chiếu sáng theo mặt trời và trăng, Giáp Cốt Lục treo như chuông, chòm Long Cốt theo Căn cốt. Nghi thức lên v2, có sổ Ấn ký chỉ thêm để Căn cốt và Chân Văn không giảm. `?khac=1` giữ làm đối chứng. [Mục MD3a.1](PROGRESS.md#md3a1--cốt-đài-linh-cảnh)
- Linh Cảnh Hóa Hình MD3a.2 (`?khac=3`, nhánh `claude/md3a2-linh-canh-hoa-hinh`): dựng cảnh Cốt Đài từ tranh gốc ChatGPT, có trời, sương, đèn và mặt hồ đổi theo giờ thật. Giáp Cốt Lục khắc Cốt Văn đọc từ dữ liệu ngày (Mệnh Ấn, Hành Văn, Chân Văn, Linh Văn, Vân Nghỉ, Hồn quang), có xem cận và chú giải. Long Cốt cuộn quanh Thiên Bàn, Nhập định có nhịp thở và âm nền. Không đổi schema; chờ nghiệm thu trực quan. [Mục MD3a.2](PROGRESS.md#md3a2--linh-cảnh-hóa-hình)
- Cốt Đài Ngộ Đạo MD3a.3 pha A (`?khac=4`, nhánh `claude/md3a3-ngo-dao`): Đạo Trình bốn động từ (Khấn · Nung · Đọc · Hoán) luôn gợi một bước kế mà không khóa; Lời Khấn ghép câu bằng chạm; câu giáp cốt bốn phần ở bước Đọc; Thiên Bàn học giờ; Quy Lão với ba mức lời dẫn; nhạc ngũ cung Cốt Đài Khúc sinh tại chỗ. Chỉ đọc nghi thức v2, thiết lập UI ở khóa riêng `thien-menh.cot-dai.ui`. Pha B (lời tự viết, migration v3) chờ thống nhất. [Mục MD3a.3](PROGRESS.md#md3a3--cốt-đài-ngộ-đạo-pha-a)
- Lab01 · Ba mươi ngày (`?khac=5`, nhánh `claude/lab01-ba-muoi-ngay`): nguyên mẫu thử giả thuyết v3 của Vấn Đạo · Chiêm Cốt. Cửa Hạ là hành trình 30 ngày tương tác, chạy trong bộ nhớ. Cửa riêng dùng ngày thật, chỉ lưu ở khóa `thien-menh.lab01`, xuất được và xóa trọn. Cổng bảo toàn B1–B6 đạt; cổng trải nghiệm E1–E10 chờ người chơi chấm. Quy Lão và các vật mới là SVG tạm. [Mục Lab01](PROGRESS.md#lab01--ba-mươi-ngày-khac5)

[Nguyên tắc phát triển](PROJECT_RULES.md) · [Bảng tổng quan hệ thống](SYSTEMS.md) · [Lộ trình](ROADMAP.md) · [Lịch sử cập nhật](CHANGELOG.md)
