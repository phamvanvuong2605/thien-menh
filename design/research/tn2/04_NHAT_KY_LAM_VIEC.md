# TN2 · Nhật ký làm việc

17/12/2026 · Claude · tiếp nối TN1 theo chỉ đạo của chủ dự án cùng ngày.

1. **Chẩn đoán trước khi xây** (`eval/diagnose.mjs`): bóc tách 53 ngày trượt của TN1. Cố làm quá sức +163 phút/ngày, đệm −63, sai sức +43, sai ước lượng +21. Lời tự báo lạc quan đẩy sai sức lên +95. Kết luận: cần đòn bẩy khác ngoài sắp lịch.
2. **Khóa hợp đồng** (`01_HOP_DONG_KIEM_DINH.md`) và holdout P9–P11 trước khi viết mã. Sửa GAME_VISION §7 theo duyệt.
3. **Dấu vết sức làm.** Ba định nghĩa "ngày cạn sức" mới ra được một định nghĩa không bị nhiễu (có việc dở dang). Lỗi đếm thừa: việc làm sớm và phút thật cả việc bị cộng nguyên. Khi lời tự báo trung thực, dấu vết thuần kém hơn lời tự báo: chuyển sang pha trộn theo số mẫu.
4. **Phát hiện thay đổi** sửa ba lần: hệ số theo thứ nuốt mất thay đổi; dò theo nhóm ngày báo giả; mốc trước-đuôi mất dấu. Bản cuối tách đoạn đệ quy.
5. **Giảm cam kết.** Lỗi chặn đã sửa: việc xin lùi hạn vẫn nằm trong danh sách dời của phương án Thủ lộ, gây tự hoãn hạn cứng. Thêm kiểm thử P8.
6. **Tri Nhân Đồ.** Thói quen buổi sáng tạo thiên hướng "Sức khỏe" giả. Sửa sau holdout, nên holdout lần 1 là kết quả chính thức.
7. **Holdout lần 1**: K1 đạt rõ (7 so với 15 của TN1); K2, ECE, K5 độ nhạy, K6 trượt. P11 phát hiện lỗi phương pháp: chốt cách chữa khi độ tin hậu nghiệm 0,34.
8. **Giao diện**: bật/tắt TN1/TN2, chọn Đồng ý/Giữ lại từng mục bớt cam kết (chưa chọn hết thì không áp dụng được), bảng Tri Nhân Đồ, câu hỏi mới, lời theo giọng. Playwright: 0 lỗi console, 0 yêu cầu mạng ra ngoài, 390 px không tràn.
9. **Bản độc lập**: một tệp HTML, chặn mạng bằng CSP, bỏ nhật ký khi nạp, giữ Tri Nhân Lục qua các lần nạp lại, xóa hai bước. Kiểm qua file://.
10. **RFC cho Max**: không tìm thấy kênh của Max; viết đề xuất trong repo, không đổi kiến trúc.
11. Lần chạy kiểm định cũ của TN1 ghi đè ảnh `tn1/anh/`; đã khôi phục để giữ nguyên ảnh chụp TN1.

## Bài học

- Đòn bẩy lớn nhất không phải thuật toán hay hơn mà là **biết khi nào thuật toán không đủ** và nói ra.
- Đo trước khi chữa: bản chẩn đoán đã đổi hướng cả giai đoạn.
- Luận giải phải có quyền nói "chưa biết". Chốt sớm khi độ tin thấp gây hại thật (gác nhầm mục tiêu).

## Không làm được trong phiên

- Không có người thật dùng. Không liên lạc được Max.
- Chưa sửa lỗi P11 và phần "hồi lại" của K3 (đã ghi cách sửa ở `02_KET_QUA_KIEM_DINH.md` §3).
