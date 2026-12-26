# Thiên Cơ · Xem thử việc chưa xếp ngày

Ứng viên kỹ thuật độc lập từ Tri Nhân · Cam kết hôm nay, SHA-256 gốc `709768590a332a6e7b922686ca869232192d09f244ce3ce945bcb1096fa3df46`.

## Lối mới

Ở bản cũ, việc chưa chọn ngày không nằm trong Bàn hôm nay; thao tác Xếp ngày đã thay đổi Sổ trước khi xem được phương án. Bản này cho người chơi chủ động chọn một việc trong Sổ ngay cạnh các phương án Thủ Xả. Chỉ mô phỏng trên bản sao trong bộ nhớ, không đọc ghi chú để suy tương đương và không chạm vào mốc kết quả. Không cần nhập lại việc. Không tự chọn ngày, ưu tiên, đặt lịch hoặc bắt đầu bế quan.

- Mở **Xem thử việc chưa xếp ngày** tại Thủ Xả khi lịch hiện tại còn việc không vừa, chọn việc, bấm Xem phương án. Chỉ khi bấm xác nhận mới nhận đúng ID vào hôm nay và giữ các khung đã thấy; hủy xem không ghi.
- Sau khi nhận, nếu chưa bắt đầu/chưa có tiến độ, khung và việc còn nguyên, cùng ngày và thời điểm còn cho phép, **Hoàn tác: trả về Chưa xếp ngày** gỡ riêng các khung vừa nhận và trả việc đúng ID về Sổ chưa có ngày. Can thiệp khung, khởi động phiên, thay đổi kế hoạch hoặc đã quá khung thì không tự hoàn tác. Không đụng các hẹn, grant và lịch cũ. Nếu giao dịch không thể bảo toàn dấu cũ thì từ chối nguyên vẹn.
- Phạm vi thử nghiệm: việc một lần, có thời lượng, chưa ghi công, không liên kết phụ thuộc/mục tiêu, không có khung cũ; không ghi nhận thay thế kết quả, không đặt chỗ chung với receipt đang hoạt động. Không có suy đoán B hoặc C tương đương A.

## Trải nghiệm giả

Giải nén riêng, Node.js 24, chạy Bat-dau-Windows.cmd, http://127.0.0.1:4405/?view=today. Tạo hồ sơ giả. Quỹ 16:30–17:00, hẹn 16:40–16:50; A15 và C5 có hạn 17:00 hôm nay, B8 là việc chưa xếp ngày. 16:30, xem thử C16:30–35 và B16:50–58; 16:33, tính lại C16:33–38 và B16:50–58. A15 chưa có chỗ. Xác nhận riêng, hoàn tác ngay trước khi làm.

Script `evidence/xem-thu-chua-xep-ngay.mjs` chạy bằng Node24 từ thư mục chứa dist. Kết quả kiểm native + HTML sinh ra: xem đọc-only, stale/unchecked từ chối, áp dụng/F5/hoàn tác chính xác, có grant của việc khác và hẹn không đổi; rebook cùng ID không khôi phục quyền undo và start chặn đảo ngược. Chưa thao tác trình duyệt thật, Windows vật lý, người thật. Bản khuyến nghị Cái giá tích lũy giữ nguyên.
