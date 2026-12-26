# Thiên Mệnh · Giáp Cốt Lục · Đối chiếu dự kiến và kết quả (24/12)
Bản PC hợp nhất So hai lịch af7aab1c và Đối chiếu. Node.js 24, giải nén riêng, chạy Bat-dau-Windows.cmd; cổng 4393, http://127.0.0.1:4393/?view=today. Hồ sơ mẫu là dữ liệu giả, không nhập Sổ thật. Bản cũ/repo/main/PR không đổi.

## Thử ngay
1. Bàn hôm nay → Thử tình huống mẫu → Thử Giáp Cốt Lục · So hai lịch. Mở **Xem phương án giữ Bước hồ sơ 5 · So hai lịch**. Mẫu G25 hạn mai 09:30, B40 hạn hôm nay 17:00, D15 ngày mai hạn09:40. Xem cả hai hướng, ngày mai chỉ dự kiến. Xem chi tiết và đối chứng hạn giờ trong GIAP-COT-LUC-SO-HAI-LICH.md.
2. Chọn nhánh giữ Việc phát sinh 5 hôm nay rồi **Chỉ áp dụng lịch hôm nay**. Mở **Xem dấu đã ghi và quyền** ở Giáp Cốt Lục: dấu Bước hồ sơ 5 ghi lịch ngày chọn, phương án còn chỗ cho G, hạn ngày; kết quả chưa rõ. Không ghi lịch ngày mai, không suy thiếu grant là chưa làm. Nếu giữ G thay vì bỏ G thì không tạo dấu mới từ lựa chọn đó.
3. Bấm Hoàn tác lịch chưa làm: dấu gắn đúng lựa chọn đó không còn hiệu lực, không dùng trong tổng kết; giờ công/hẹn nếu đã có nguyên vẹn. Áp dụng lại cùng G không nhân đôi dấu.
4. Với việc đã chuyển qua ngày khác theo native và giữ đúng hạn, ngày dự kiến chỉ là kế hoạch. Khi thực sự ghi hoàn thành, ledger đối chiếu ngày trước/cùng/sau hạn, không xác minh đúng giờ. Ví dụ G hạn ngày mai 09:30, ghi hoàn thành 09:40 cùng ngày: chỉ nói cùng ngày hạn, không kết luận đúng giờ. Hoàn tác ghi nhận hoàn thành làm dấu không còn dùng; ghi lại không tự hồi sinh dấu cũ.
5. Mở Rút quyền và xóa dấu lựa chọn. Dừng mọi đối chiếu từ dấu; không xóa công việc, giờ công, lịch hay nhật ký.

## Giới hạn
Không mở rộng thu thập sang mọi quyết định: chỉ ghi native apply thành công có một bước mục tiêu đã bỏ, có lựa chọn khác thật sự giữ được bước đó, không thu thập phút hoàn thành hay suy nhân quả. Dự kiến hiển thị snapshot lịch ngày đã chọn và phương án kia; ngày mai từ thẻ so lịch chỉ dự kiến và không tự ghi vào lịch hoặc mở thêm bộ sưu tập lịch sử. Tối đa 60 dấu, mỗi việc một dấu. Dấu đã hoàn tác hoặc thay đổi không đếm, xóa việc/đích hoặc rút quyền loại dấu liên quan. Giáp Cốt Lục không biết kết quả thật ngoài ghi nhận người chơi thực sự tạo.

Kiểm chứng native trên hồ sơ giả: một G có hạn giờ, pending dưới ngưỡng tổng kết; native move ngày mai, đặt lịch, hoàn thành cùng ngày sau giờ; undo/reapply/revoke; giữ mốc cũ 2 sau ngày hạn, 1 cùng ngày, 1 chưa rõ. Chromium/Linux 1366×768 và 1920×1080 trên bản hợp nhất, thao tác mẫu so lịch lưu đúng G5, không ghi giờ ngày mai, hoàn tác đúng. Chưa kiểm Windows vật lý/người thật, chưa phải chứng minh tác động thực.
