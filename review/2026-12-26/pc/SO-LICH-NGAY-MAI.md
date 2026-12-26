# Thiên Mệnh · Thủ Xả · So lịch ngày mai từ lịch đã khai
Bản thử PC độc lập từ Ghi nhanh ngày khác SHA b322f8ec. Giải nén riêng, Node.js 24, Bat-dau-Windows.cmd; cổng 4395 http://127.0.0.1:4395/?view=today. Không nhập dữ liệu thật.

## Trở ngại và cải tiến
Ở hồ sơ trống, ghi G25 làm hôm nay hạn mai 09:30, B40 hạn hôm nay, D15 đã lên kế hoạch mai hạn 09:40. Khai hôm nay đúng 60 phút; Quỹ giờ → Ngày sau → Đặt giờ rảnh 09:00–09:40 → Lưu → Hôm nay. D có mặt trong Quỹ giờ nhưng biến mất ở Bàn hôm nay; Giáp Cốt Lục chưa có dấu nên không có so sánh, Nối tiếp chỉ hiện sau khi áp dụng. Người mới phải áp dụng thử B mới xem được liệu G+D có cùng chỗ ngày mai, rồi có thể phải hoàn tác.

Giờ đây, khi có đúng hai phương án và đánh đổi liên quan một việc với hạn còn sang mai, quỹ giờ mai đã khai, Bàn hôm nay cho mở **So lịch ngày mai trước khi chọn · Từ lịch đã khai**. Không dùng dấu lịch sử hoặc buộc người chơi cấp quyền Giáp Cốt Lục. Giữ B hôm nay → G09–09:25+D09:25–09:40; giữ G hôm nay → B không còn đường ngày mai trước hạn, D vẫn có dự kiến. Chỉ một điều kiện đổi: hạn D thành 09:35 → không thể giữ cả G và D dù tổng 40 phút, nếu cố giữ G thì D chưa có chỗ. Lịch mai vốn quá tải được tách riêng, không đổ lỗi việc chuyển. Ngày mai là dự kiến, không tự đặt khung/dời hạn/thay đổi ngày thực hiện. Nếu xác nhận, chỉ áp dụng native lịch hôm nay; stale lịch/ngày mai/hẹn từ chối, xem lại. Có thể dùng Nối tiếp về sau nếu đủ điều kiện.

Gợi ý là disclosure đóng mặc định, im lặng khi đủ chỗ hoặc chưa khai giờ mai hay thiếu căn cứ; không mở màn hình/phép xếp lịch mới. Nếu Giáp Cốt Lục có so sánh riêng từ dấu thật, không hiển thị hai thẻ trùng. Rút quyền thì so sánh từ dấu lịch sử biến mất, nhưng phép tính thuần từ lịch người chơi hiện khai vẫn có thể hiện rõ nguồn, không ghi lại dấu. Không ghi giờ công trong mọi preview.

## Kiểm chứng
Chromium Linux 1366×768 và 1920×1080: hồ sơ thật trống, ba công việc tự nhập, khai quỹ mai qua luồng Quỹ giờ hiện có, mở thẻ khi chưa áp dụng, raw save không đổi; sửa D đúng một giờ hạn thành 09:35 trong Sổ, thấy cái giá chuyển sang D; chọn áp dụng hôm nay/F5/undo không đổi ngày mai; đủ giờ hôm nay thẻ im lặng. Native ngoài UI: thiếu quỹ mai không hiện, baseline quá tải riêng, stale từ chối, không grant mới, thu hồi quyền ngừng thẻ lịch sử, không mất giờ/lịch. Chưa thử Windows vật lý hay người thật, không chứng minh hành vi dài hạn.
