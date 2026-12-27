# Khi tiếng chuông dứt, việc ngoài đời còn gì?

Nhánh assessment/codex-01, gốc main 8b89d65. Đọc START_HERE và đối chiếu PROJECT_VISION, UNFINISHED_WORK, danh mục ở 441f1de với GAME_VISION, quy tắc dự án và CREATIVE_STANDARD tại 62fe352. Đây là bản thử để Vương đánh giá.

## Bằng chứng trực tiếp

- Git và GitHub cho thấy #45 và #46 đã nhập main. #47 điều hướng và #48 nghiên cứu Thiên Cơ còn là nháp. #44 có lab/nc2/thien-co.html, #48 có adapter, baseline và kiểm định riêng. Issue #49 còn mở. Không chạm các nhiệm vụ riêng. Tệp assets/art/atlas.webp có trên main. Có thể trích bằng lệnh git show 8b89d65:assets/art/atlas.webp > /tmp/atlas.webp.
- Trên main, Node 24.22.3, Linux, 216/216. Chromium mới tạo Mây, vào làng, thêm “Đọc 10 trang sách”, mở Thao tác, Bế quan, dừng sau một giây và xác nhận. Giao diện trả 0 phút 1 giây, 0 EXP, 0 linh lực, Đóng. game/focus.js đã giữ ID, tên, thời gian và phần phút được áp dụng. ui/cultivation.js chỉ đưa tên lên kết quả khi có phút tự cộng. Lịch sử có tên nhưng thiếu hành động nối tiếp. Đây là lý do chọn điểm chuyển tiếp này.
- Smoke kiểm được vòng Mục tiêu, trang bị, thử đạo, khám phá, Ngọn Đèn và ghi giờ. Giờ kết thúc trong phiếu không cho biết giờ bắt đầu hay hiệu suất. Thiếu chứng cứ để khuyên người chơi nên làm việc vào giờ nào.

## Thay đổi và thử lại

Chạy npm ci, npm run dev. Dùng hồ sơ trống. Trong Mục tiêu tạo việc hằng ngày, nhấn Bế quan cạnh việc. Bắt đầu, kết thúc sau vài giây rồi xác nhận. Tải lại, vào Tập trung. Thẻ còn tên và tổng thời gian. Chọn Pomodoro điền sẵn việc và mốc, vẫn phải tự bắt đầu. Lặp lại, kiểm hai phiên rồi chọn Đã làm xong. Tải lại, kiểm việc đã xong trong Mục tiêu. Chỉ việc đánh dấu có nút này. Khi ghi, đọc lại dữ liệu trong giao dịch và kiểm ngày, ID, tên, kiểu, tình trạng trước khi gọi complete.

Mốc gợi ý tối đa 25 phút. Việc đo phút lấy phần thiếu từ tiến độ thực. Việc hằng ngày có dự kiến thì trừ số phút tròn đã tập trung hôm nay. Khi hết dự kiến vẫn có thể chọn phiên thường. Đây là gợi ý điều chỉnh được. Việc nhiều ngày không bị trừ theo tổng một ngày. Ngày trên thẻ là ngày kết thúc phiên, không chia thời lượng qua nửa đêm. Chỉ hiện việc còn khả dụng đã có phiên hôm nay. Thời gian không tự chứng minh số trang đã đọc. Không đọc nhật ký, không thêm bộ nhớ hoặc điểm.

- TZ=UTC npm test và TZ=Asia/Bangkok npm test đều đạt 218/218. tests/focus.test.js thêm hai ca về ID trùng tên, giây lẻ, đổi ngày, hoàn thành và tiến độ phút. npm run build, npm run check:build và npm run test:smoke đạt.
- Chromium 156.0.8078.79, Playwright, hồ sơ giả riêng. Luồng trên đạt ở 1280×850 và 320×850 từ mã nguồn, 390×850 từ ZIP giải nén. Một lần tải lại 320 vượt ngưỡng 4,5 giây khi chạy đồng thời nhiều kiểm thử, chạy lại với ngưỡng 20 giây đạt. Ca đo phút 390 dùng đồng hồ trình duyệt mô phỏng hai lượt 61 giây cho mục tiêu hai phút. Sau lượt một gợi ý một phút, không có nút đánh dấu, lượt hai hoàn tất và tải lại vẫn đúng. Chưa đo hiệu năng, thử Windows hay thiết bị di động thật.

## Phản biện và điều hành

**Báo cáo lịch sử.** Bàn giao ghi Nhất Bút có ca hiểu 09h thành 540 phút, PC và Sites chưa đối chiếu đầy đủ. Chưa tái hiện các bản đó. ASSET_CATALOG.tsv chỉ cho biết metadata của Thien-Menh-Nhat-But-R2-PC-Windows.zip. Cần chủ tệp chuyển đúng gói qua kho riêng, đối chiếu hash và manifest trước khi dùng.

**Nhận định.** Nền móng có giá trị nhất là phiếu giao dịch dùng chung giữa đời thực và tu luyện. Giao diện đang chia theo hệ thống, khiến người chơi phải tự nối quyết định qua nhiều bảng. Rủi ro thứ hai là nhầm mức trưởng thành giữa lab, gói PC, dist và phiên bản người chơi. Giữ check:build trong CI, ghi SHA và checksum cho từng bản giao, lưu nguồn cùng quyền sử dụng trước khi mở nhánh thử mới.

**Giả thuyết cần bác bỏ.** Một lối quay lại đúng việc sẽ giảm công tìm lại sau gián đoạn. Nút mới cũng có thể khiến danh sách dài và người chơi xác nhận nhầm. Cho người thử cùng kịch bản với hai việc trùng tên, một việc đo phút và một lần nghỉ. Đảo thứ tự phiên bản, đo thời gian đến phiên đúng, số lần chọn nhầm, và hỏi họ có thấy bị thúc ép không. Bỏ hoặc thu gọn nút nếu tăng nhầm lẫn. Chưa có bằng chứng về duy trì thói quen.

**Ưu tiên đề xuất.** Trước hết kiểm toàn hành trình ghi việc → chọn theo quỹ thời gian → làm → nghỉ → quay lại. Tiếp đến thử một tương tác với cư dân khi người chơi không kiếm thưởng, dùng văn bản đã duyệt và cho phép bỏ qua. Kiểm xem người chơi có muốn trở lại làng vì nhân vật và có nhớ một điều đáng suy nghĩ. Sau đó so gợi ý Thiên Cơ với quy tắc đơn giản trên lịch giả, giải thích đánh đổi và cho từ chối. Tạm ngừng mở thêm bản sao giao diện độc lập, suy luận năng suất từ giờ hoàn thành và mở rộng mỹ thuật khi thiếu kiểm chứng trong cảnh thật. Bảo lưu nguồn, không dừng công trình đã giao.

**Phiên tiếp theo.** Đọc START_HERE, AGENTS, PROGRESS và mục này. Kiểm tra nhánh, SHA, thay đổi cục bộ, issue đang giao và bản chạy. Mỗi thử nghiệm ghi chủ trách nhiệm, câu hỏi, đối chứng, nguồn tài sản, kết quả, điều kiện bỏ, điểm tiếp tục và quyết định của Vương. Tách kiểm thử kỹ thuật, phản hồi người chơi và nghiệm thu. Ca ưu tiên kế là hai việc trùng tên trên màn hẹp và trường hợp sửa việc ở tab khác giữa lúc xem và xác nhận.
