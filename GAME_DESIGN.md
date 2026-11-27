# Thiết kế trò chơi

## Phiên 1

Hắc Vụ tràn xuống Thôn Khởi Nguyên. Người giữ đèn trao cho lữ khách một cuốn sổ để ghi những việc ngoài đời. Mỗi mục tiêu hoàn thành tạo kinh nghiệm, linh thạch, linh lực và tăng thuộc tính của lĩnh vực tương ứng. Phần thưởng đầu tiên cấp Mộc Kiếm. Người chơi trang bị kiếm để mở cổng làng, đánh bại Vụ Hồ rồi đi qua rặng trúc, chân đền và đỉnh đền.

Mỗi lần thắng một đối thủ mới mở điều kiện cho ải kế tiếp. Ải muốn mở phải thỏa điều kiện cấp độ. Chiến đấu theo lượt với đánh thường, Kiếm Khí, thủ thế và rút lui. Thắng lần đầu nhận thưởng theo ải. Các ải sau Vụ Hồ cấp ngọc, giáp và kiếm mới. Người chơi quay lại sổ mục tiêu để tích lũy sức mạnh và linh lực cho ải sau.

Mục tiêu có chu kỳ ngày, tuần, một lần hoặc dài hạn. Lĩnh vực, độ khó, ưu tiên, ngày bắt đầu, hạn chót và ghi chú có thể chỉnh sửa. Mục tiêu xuất hiện ngay trong sổ nhưng chỉ ghi nhận từ ngày bắt đầu. Thời hạn là nhắc việc. Mục tiêu dài hạn nhận thưởng khi chạm chỉ tiêu, và hoàn tác quay về tiến độ trước lần cập nhật cuối.

## Tiến trình và lưu trữ

- Mỗi khoản thưởng gắn với ID mục tiêu và kỳ, ID phiên tập trung hoặc ID ải.
- Sửa nội dung không đổi khoản thưởng đã ghi. Chu kỳ và chỉ tiêu được khóa sau khi đã ghi tiến độ. Xóa mục tiêu giữ thưởng lịch sử. Hoàn tác kỳ đang hiển thị thu hồi thưởng của kỳ đó và cập nhật lại cấp độ, thuộc tính và hành trang.
- Nếu hoàn tác sau khi dùng linh lực, chi phí trận đấu vẫn còn. Số có thể dùng tối thiểu bằng 0, và linh lực kiếm tiếp bù phần đã tiêu trước. Chiến thắng và chiến lợi phẩm giữ nguyên. Hoàn tác thưởng và đổi trang bị được khóa trong trận.
- Pomodoro dùng thời điểm kết thúc tuyệt đối. Khi mở lại sau khi hết giờ, phiên tập trung được ghi và thưởng một lần. Phiên nghỉ theo thời lượng riêng.
- Bản lưu JSON v1 ghi bằng LocalStorage sau mỗi thay đổi. Web Locks tuần tự hóa thao tác giữa các tab khi có hỗ trợ. Dùng trình duyệt hiện đại để có khóa liên tab. Khi lỗi đọc, người chơi có thể tải dữ liệu thô hoặc nhập bản sao.
- Tệp nhập được kiểm tra phiên bản, hình dạng, miền giá trị, dữ liệu nội dung và liên kết trang bị. Cấu trúc có điểm mở rộng cho bộ chuyển đổi phiên bản khi có định dạng mới.

## Kiến trúc

`game/engine.js` áp dụng lệnh lên bản sao trạng thái. `tasks.js` xử lý vòng lặp và dữ liệu mục tiêu, `economy.js` tính thưởng, `character.js` tính chỉ số và hành trang, `combat.js` giải lượt, `storage.js` xử lý bản lưu, `content.js` giữ dữ liệu nội dung. `ui/` điều khiển màn hình, nhập liệu, hoạt ảnh và âm thanh. `assets/` giữ đồ họa cục bộ. `tests/` kiểm thử các quy tắc và vòng lặp.

Bản đầu dùng JavaScript ESM, HTML và CSS thuần để chạy cục bộ bằng một lệnh và tránh phụ thuộc lúc chạy. Chuyển sang IndexedDB khi lịch sử dài hạn hoặc dữ liệu nhiều hồ sơ cần truy vấn và lưu theo bảng. Phiên bản hiện tại có một nhân vật cho mỗi hồ sơ trình duyệt.

## Phiên 2

Các lớp cảnh, hình nhân vật, bản đồ, biểu tượng và âm thanh nằm trong `ui/`. Bản đồ đánh dấu các địa điểm đã vượt qua, các điểm mốc đưa người chơi đến thông tin và nút khiêu chiến tương ứng. Khi trận đấu trao chiến lợi phẩm, trò chơi ghi nhận phần thưởng rồi mới hiển thị rương. Bỏ qua hộp thoại rương vẫn giữ vật phẩm và mở lại hộp thoại không phát sinh giao dịch.

Cài đặt âm lượng, âm nền, giảm chuyển động và hiệu ứng lưu riêng với mã khóa `thien-menh.visual`. Tiến trình vẫn dùng bản lưu JSON v1.
