# Liên kết hệ thống

| Nguồn | Quy tắc | Kết quả |
| --- | --- | --- |
| Khoản thưởng mục tiêu và cột mốc | Dùng EXP đã ghi và số khoản đủ ghi nhận | Cấp độ, tu vi và căn cơ |
| Tập trung đã xác nhận | Dùng số phút tròn của tổng giây đã ghi | Tu vi, điều kiện học và phần thưởng phiên hiện có |
| Tâm cảnh | Chỉ tính điểm từ lĩnh vực của mục tiêu đã ghi | Tối đa +18 tu vi từ Tâm cảnh |
| Chiến đấu | Thưởng lần đầu vẫn vào EXP tổng và linh thạch. Chi phí trừ linh lực | Cấp độ, mở một số Võ học qua khám phá |
| Ngộ Linh đã xác nhận | Giao dịch cảnh giới ghi trước. Dữ liệu trình diễn chỉ tồn tại trong phiên mở | Luyện Khí, thuộc tính, HUD, nhật ký và phản hồi của Người giữ đèn |
| Dấu mạch Bạch Hoa | Đọc rồi ghi sau khi đã nhập đạo | Lối Dẫn khí và thêm đường học Hàn Băng |
| Võ học | Điều kiện đọc tiến trình. Lĩnh ngộ, ô gắn và chính sách tự chiến được lưu | Có thể chọn cách đánh và chủ động giành lại điều khiển |

Mô-đun tu vi tính căn cơ và xét điều kiện từ sổ thưởng. Game engine là điểm áp dụng lệnh. Mô-đun lưu trữ kiểm tra hồ sơ Luyện Khí khi tải hoặc nhập. Canvas và cảnh làng đọc kết quả để phát nghi thức. Mã hoạt ảnh chỉ trình bày kết quả đã ghi.

Công pháp, các đạo tu luyện và nghề nghiệp có thể dùng điều kiện trên cảnh giới và căn cơ ở phiên sau. Hồ sơ cảm ngộ lưu lựa chọn độc lập với các ô Võ học.

## Luồng lối dạo và kỳ ngộ 0.3.4

- `game/encounter-data.js` định nghĩa địa điểm, điều kiện, hội thoại và kết quả. `game/exploration.js` kiểm tra tiến trình và ghi lựa chọn. `game/relationships.js` suy ra lần gặp lại, mức quan hệ và lời chào.
- Lối dạo dùng va chạm `grove-map.js`, camera Thanh Trúc Lâm và họa sĩ Canvas hiện tại. `ui/grove/walk.js` quản lý đầu vào khi đi dạo. `ui/exploration.js` dựng hội thoại và `ui/exploration-map.js` dựng bản đồ và mục Thiên Địa Ký.
- Mục tiêu, Tập trung, Cảnh giới → điều kiện xuất hiện và lựa chọn. Ba nguồn dùng trạng thái đã ghi. Hõm Tĩnh Vân → màn hình Tập trung hiện có. Khi xác nhận thời gian, Tập trung tiếp tục ghi theo giao dịch cũ.
- Lựa chọn → nhánh sau, manh mối, mốc gặp gỡ và phần thưởng nếu có. Bản lưu v2 thêm chronicle tùy chọn. Bản lưu cũ không cần chuyển đổi riêng. Phần thưởng linh thảo dùng một khóa `encounter:herbs` trong sổ tài nguyên.
- Giao dịch trên trình duyệt có Web Locks lấy lại trạng thái mới nhất bên trong khóa. Mã cuộc gặp và mã nút chặn chọn lại từ một ảnh giao diện cũ. Ở trình duyệt thiếu Web Locks, đường lưu dùng cơ chế đồng bộ cục bộ sẵn có.

## Địa hình lối dạo 0.3.4a

- `game/trail-layout.js` đặt mốc chân, bề rộng đường, bờ suối, phần cầu đi được và chỗ đặt cảnh vật theo ảnh nền. `game/trail-movement.js` dùng cùng hình học liên tục để kiểm tra bước chân, đoạn thẳng và đường tự tìm. Các đoạn cắt góc phải qua được với toàn bộ dấu chân nhân vật.
- `ui/grove/walk.js` kế thừa nhịp bước 120 Hz và nội suy Canvas từ làng. `ui/grove/trail-paint.js` vẽ nền, lớp sương nước và cảnh vật theo chiều sâu. Bãi giao chiến tiếp tục dùng hình học `grove-map.js`.
- Tọa độ địa điểm là dữ liệu bản đồ. Bản lưu dùng ID kỳ ngộ và lịch sử lựa chọn nên đọc được trạng thái cũ ở các vị trí mới.

## 0.3.5 · Từ manh mối sang võ học

- Kết quả ba kỳ ngộ được đọc tiếp qua cùng ID. Lời ước hoặc chuyện người sửa máng kết hợp với dấu chân bên suối và một dấu trưởng thành để An mở cuộc trao đổi. Phiến đá dùng lối dạo 0.3.4a.
- Nhánh đọc và nhánh thử sức tạo hai nút kết quả của cùng kỳ ngộ. `game/inheritance.js` đọc phần thưởng từ nút đã ghi. Hộ Thể dùng thông số Thủy Tức qua `character`. Tiến độ chiến đấu và điều tra cùng phản ánh trong Thiên Địa Ký.
- `game/grove-threat.js` mô tả vùng báo đòn chung cho AI, tự chiến và Canvas. Sổ thưởng kiểm tra đối thủ thuộc đúng lượt trước khi ghi. ID vật phẩm, cảnh giới và nhiệm vụ tiếp tục dùng định dạng bản lưu v2.

## 0.4.1 & M0 · Ổn định giao diện, thoại NPC và kiểm chứng bản dựng

- `game/relationships.js` chọn lời chào cư dân theo mốc thời gian sự kiện gần nhất, giữ lời chào gắn mạch chuyện trên lời chào chung theo cảnh giới/cột mốc.
- `game/exploration.js` chặn dùng Lá Ngưng Lộ khi `state.groveBattle` đang mở thay vì xóa phiên chiến đấu; `game/storage.js` bắt `QuotaExceededError` nhất quán cho mọi khóa sao lưu phụ.
- `tools/build.js` làm sạch `dist/` trước khi đồng bộ; `tools/check-build.js` và `tools/browser-smoke.mjs` kiểm chứng đường dẫn và luồng trình duyệt thật trên Chromium ở `1366×768` và `390×844`.
