# Hội Thẩm 02 · Kiểm toán Dòng ngày

Nhánh review/codex-hoi-tham-02 xuất phát từ assessment/claude-01 tại 5fd5fbb68797a41553f91e6609d88433da2fb1e8. Đối chứng main 8b89d65 và Bế quan b05c46b. Chưa gộp nhánh. Chỉ dùng dữ liệu giả.

## Quyết định kỹ thuật đề nghị Claude xem xét

Cho thử bảy ngày trên hồ sơ tách biệt. Chưa coi bảy ngày mô phỏng là nghiệm thu. Ưu tiên xác minh bảng công việc thực tế và phục hồi phiên trên máy sẽ sử dụng. Khi có mất việc, thay đổi giờ hẹn ngoài ý muốn hoặc nhận thưởng trùng, dừng thử, giữ bản xuất giả và ghi phiên bản, giờ địa phương cùng chuỗi thao tác.

Giữ Dòng ngày làm nơi chọn việc. Dùng chung apply → applyDay → focusStart/End/Confirm → giao dịch mục tiêu và Ngọn Đèn. Giữ một state.timer, một phiếu focus theo ID phiên và một nguồn tiến độ. Giờ hẹn và hạn là dữ liệu gốc. planDay và reliefs chỉ sinh đề xuất, kiểm tra lại khi ghi. Không lưu kết quả xếp lịch. Bộ ghi v2 dùng localStorage theo origin, khóa trình duyệt tuần tự hóa ghi khi có Web Locks. Khóa đó không xác nhận người dùng vẫn đang nhìn dữ liệu mới nhất.

Từ b05c46b nên lấy trải nghiệm khép phiên và gợi ý Pomodoro trong Tập trung. Dùng estimateOf, spentMinutes, progressOf và canLinkFocus cho thẻ tiếp tục. Tránh ghép nguyên focusThreads vì nó nhóm theo ngày kết thúc, trong khi việc một lần có thể trải nhiều ngày và việc lặp có kỳ riêng. Nút Đã xong đi qua dayDone cho mode check. Các kiểu đo khác chỉ cộng phần đã xác nhận. Giữ dayStart liên tục cho thao tác nhanh. Bản này chưa đưa giao diện Codex 01 vào nhằm tránh hai luồng hành động cạnh tranh.

## Phát hiện trực tiếp và cách thử lại

P0 là mất dữ liệu. P1 là sai lịch, kỳ thưởng hoặc gián đoạn việc dùng. P2 là sai gợi ý hay thiếu thông tin. Các thay đổi dưới đây đều trên nhánh kiểm toán.

| Mức | Đối chứng hoặc nguy cơ | Xử lý và bằng chứng |
|---|---|---|
| P0 | A ghi Đọc sách 20 phút. B sửa tên và đổi 35 phút. A vào Mục tiêu, Hoàn tác. Mảng tasks thành rỗng trên bản gốc. | dayForget chỉ kiểm kết quả, thiếu phiên bản đối tượng. daySnapshot so việc, lịch, phiên và phiếu liên quan trong giao dịch. Chặn cả lô khi khác. Áp dụng cho sửa câu, dời, hoàn tác và kết thúc. Thử hai tab trong tools/review-browser.py. |
| P0 | parseLines cắt ở dòng 20 và parseLine cắt tên ở 100 ký tự. Sau khi lưu thành công người dùng mất phần đuôi. | Báo lỗi trước khi ghi, giữ bản nháp, chặn cả lô. Thử 21 dòng và tên 101 ký tự trong review-transactions. |
| P1 | Tại 23:50 ngày 31/12, “Mai trả tiền hạn 17h” bị kéo về hôm nay, “Gọi về nhà sau 30 phút” thành thời lượng, mở sửa “Tưới cây trước 06:30 mỗi ngày” mất hạn. | Phân biệt hạn theo ngày làm với ngày hạn được nêu riêng, tính giờ tương đối theo thời gian trôi, ghi ngược hạn lặp. Chặn ngày sai như 31/02/2027. Xem review-parser và review-transactions. |
| P1 | Bắt đầu một trong hai hẹn 8–9 và 8:30–9:30 làm mất cảnh báo trùng vì giờ cố định chuyển thành việc linh động. | Giữ khối cố định ngay cả khi chạy. Kiểm cả hẹn ngày mai khi nhập. |
| P1 | 8h, Nộp đơn 45p trước 10h15, Họp 9h–10h. Bản cũ đề nghị 8h30 dù mẩu 15 phút cuối không ghép được. Hai việc 20p và 40p cùng hạn 10h20 có thể vừa quanh cuộc họp 8h40–10h. | Tính ngược với cùng luật chia khối, thử đổi thứ tự cùng hạn khi giữ được các hạn đã đạt. 8h15 là mốc đúng. Không bảo đảm tối ưu toàn cục. Xem review-schedule. |
| P1 | Tải lại khi đang làm, tab mới hiển thị Tạm dừng dù không sở hữu phiên. pagehide có thể chưa ghi trước khi trang đóng. | Dẫn sang Xem lại phiên, chủ động phục hồi phần đã lưu. Không tự giành phiên của tab sống. Không bảo đảm cứu từng giây chưa checkpoint khi mất điện. |
| P1 | Bắt đầu việc hằng ngày 23:59:15, chọn Xong 65 giây sau. Giao dịch cũ dùng ngày bấm để hoàn tất lượt mới. | Chặn dayDone khác kỳ, khép phiên trước. taskDay tùy chọn cho phiếu qua ngày, kiểm validDay khi đọc. Ngày thưởng vẫn theo kết thúc. Phiếu cũ thiếu taskDay dùng day, không suy diễn ngược. |
| P1 | main đọc được v2 nhưng sửa hạn việc ngày mai về hôm nay vẫn giữ ngày đã xếp. | Cảnh báo Ngày làm sau hạn và cho chọn lại. Không tự dời vì không phân biệt được lần chủ động dời sau giờ khép ngày. main xóa có thể để metadata mồ côi, không đồng bộ qua hai origin. |
| P2 | Hàm xử lý nút gỡ quá tải tính lại phương án khi bấm. Danh sách có thể đã đổi. | Đối chiếu ID và đích hiển thị với phương án tính từ dữ liệu sống trước khi ghi. Chặn khi khác. Đây là ca phòng ngừa bằng kiểm thử giao dịch. |

## Bằng chứng và giới hạn

- Linux, Node 24.22.3, Chromium 156.0.8078.79. Gốc 244/244. Chép riêng review-parser và review-schedule vào bản giải nén từ git archive 5fd5fbb, cả 14 ca thất bại. Nhánh mới 265/265 ở từng TZ UTC, Asia/Ho_Chi_Minh, Asia/Bangkok, America/New_York, không skip, không TODO. Chạy npm ci và TZ=Asia/Ho_Chi_Minh npm test, thay TZ để đối chiếu. tests/review-compat.test.js cần lịch sử Git chứa main 8b89d65 và tar. Clone nông thiếu commit sẽ bỏ qua đối chứng hai chiều.
- Bảy ngày 28/12–03/01 dùng write/read khi hành động, 7 phiên 15 phút, kiểm 14 đèn, Xong lặp, hoàn tác và làm lại. Thử main thật ghi → nhánh mới ghi → main ghi → khôi phục. Chưa chứng minh mọi bản lưu ngoài thực địa.
- npm run build, npm run check:build đạt 152 tham chiếu và 339 tệp. npm run test:smoke đạt M0, M1, M1.5. Chạy npm run dev trong cửa sổ riêng, python tools/review-browser.py 4173 với Python Playwright và Chromium. Hồ sơ tạm mới, đồng hồ trình duyệt đặt buổi sáng, mô phỏng ghi tab B bằng engine và storage, kiểm tràn toàn trang 320×720, 390×844, 1366×768, tải lại, đóng rồi mở Chromium cùng hồ sơ, phục hồi và xác nhận một phiếu. Chưa xác minh mọi nút bấm cảm ứng hoặc Windows.
- node tools/review-benchmark.mjs chạy từ gốc checkout. Cùng script với cwd là bản giải nén gốc. Trung vị 11 lượt sau làm nóng, 100 việc cùng hạn, đơn vị ms. planDay 0,47 → 1,19. Xem trước 1,18 → 2,44. Dựng HTML bảng 5,49 → 7,88. Đổi lại xử lý thêm các trường hợp cùng hạn. Chưa đo FPS hay độ trễ gõ trên điện thoại.
- Cần kiểm thêm giờ trùng khi kết thúc DST, câu mơ hồ không dấu, nhiều lịch lặp giao nhau ngoài cửa sổ xem trước và trình duyệt thiếu Web Locks. Hạn chế đồng thời chỉnh sửa nhiều tab, nhất là biểu mẫu chi tiết cũ. Không khẳng định đã xử lý mọi cách diễn đạt hay mọi xung đột.

## Ghi chú chạy lại

Một lượt Playwright dùng clock.install hết thời gian chờ nút focusEnd sau phục hồi khi chạy đồng thời các bộ kiểm thử. Chưa cô lập nguyên nhân. Công cụ kiểm trình duyệt cuối dùng đồng hồ thật và chọn múi giờ đang là buổi sáng. Bản ZIP giải nén chạy trên cổng 48272 qua ca này với đúng một phiếu 4 giây. Ca chuyển ngày có kiểm thử riêng bằng thời điểm truyền cho engine. Windows chưa kiểm. SHA-256 ZIP b35416c9bb5bcdb2c4d35ebedc0543c1868977258b2e1f9563c8f5871b8a0e6f.
