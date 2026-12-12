# WORLD_CREATION_HANDOVER.md — Vãn Thanh Cốc (GR02 / WORLD CREATION LAB 01)

> **Bản gốc GR02, lưu nguyên văn.** Chủ dự án yêu cầu bảo lưu nguyên bản GR02 (Creative Review 01, ngày 12/12/2026). Mọi điều chỉnh sau đó nằm trong [WORLD_CREATION_HANDOVER.md](WORLD_CREATION_HANDOVER.md) và [CREATIVE_REVIEW_01.md](CREATIVE_REVIEW_01.md) dưới dạng đề xuất đối chứng. Tệp này không được sửa.

Trạng thái: ĐỀ XUẤT NGHIÊN CỨU — chưa nghiệm thu. Không merge vào main. Nhánh gợi ý: research/gr02-thien-dia-huu-linh.
Lưu ý: tác giả không đọc được repo; mọi giả định về hệ thống hiện có cần kiểm lại.

## 1. Tầm nhìn sáng tạo
"Ở đây, không lời nào mất đi; nó chỉ đến muộn." Một hố sụt nơi đá minh thạch trả âm thanh sau độ trễ riêng. Người chơi khám phá bằng tai, ghép quá khứ bằng tri thức, và có thể gửi lời cho chính mình tương lai.

## 2. Giá trị cốt lõi KHÔNG được đánh mất (MUST)
- MUST: Luật Trễ là cố định, tất định, nhất quán cho mỗi phiến đá.
- MUST: Echo về dù người chơi có mặt hay không; mọi echo đã về đều tra được trong Sổ Tiếng/Vãn Ca.
- MUST: Không có gì suy hao vì vắng mặt; không NPC nào trách người chơi vắng.
- MUST: Không phân tích, chấm điểm hay dùng nội dung Gửi Lời làm điều kiện; không push notification.
- MUST: Không streak; sỏi Vãn tự trôi sau 7 ngày.
- MUST: Mọi âm có phụ đề + tín hiệu thị giác; chơi được khi tắt âm.
- MUST: "Tiếng Thứ Tư" không bao giờ được giải thích; Lời Thứ Ba Trăm không bao giờ được nghe trọn.
- MUST: Không nhạc nền liên tục; nhạc chỉ ở giờ vãn.
- MUST: Không đọc/ghi bản lưu thật trong nguyên mẫu.

## 3. Thiết kế không gian
S0 Ngưỡng · S1 Thiên Khẩu (dọc, đi xuống) · S2 Thính Thôn · S3 Vách Thợ · S4 Lão Bích · S5 Giờ Vãn. Điều hướng bằng điểm trong cảnh, không menu.
Engineer's discretion: bố cục chính xác, tỉ lệ màn hình, chuyển cảnh.

## 4. Cơ chế tương tác
Nghe (giữ Space/nút) · Áp tai (giữ 1,5s) · Thanh Phổ (kéo thẻ vào 3 ô) · Gửi Lời (≤60 ký tự, đá tư/công, trễ 1 ngày) · Ngủ đến vãn (mở sau khi thăm S3+S4).
Lựa chọn Lạc Nhi: giu | noi | dap → hệ quả E07/E08 ở S5 (xem bảng hệ quả trong báo cáo mục 8).
Engineer's discretion: cảm giác rung, easing, hình vòng sóng.

## 5. Quy luật thế giới
Luật Trễ · Luật Khẽ (to = giữ ngắn) · Luật Một Lần · giờ câm (sáng) / giờ vãn (hoàng hôn) · Thanh khí = phạm vi nghe.

## 6. Nhân vật và câu chuyện
Mạc Tịch (câu ngắn, "Nghe chưa?") · Thạch Tam (giọng to, ví von nghề đá) · Lạc Nhi (nhanh, bắt chước, cười giữa câu) · Khâu Vô Ngôn (văn hoa, ít hỏi) · Hồi Điểu · Tiếng Thứ Tư.
Tuyến: Lời Thứ Ba Trăm (ngày 21–28), mặc định → Lời Rải.

## 7. Đặc tả mỹ thuật và âm thanh
Hướng 1 "Mực Đá": #1E2124 #3B4A4F #8FA39B #D9D4C7 #C8A24A #6E2F2A; bố cục tam viễn dọc.
Chữ ký âm: "cốc… (1,5s) …cốc", echo thấp hơn ~quãng ba, lowpass. Đá = sin f, 2,756f, 5,404f (tỷ lệ thanh tự do hai đầu, theo bài giảng "Bars and Bells" của Segev BenZvi, ĐH Rochester), phân âm cao suy giảm nhanh hơn âm cơ bản (CCRMA Stanford). Ngũ cung D–E–G–A–B.
Engineer's discretion: tinh chỉnh âm sắc, độ dài suy giảm, nét SVG.

## 8. Tình huống kiểm thử
T1 Người mới không đọc chữ vẫn tới S2 và dùng Nghe trong ≤3 phút.
T2 Tắt âm: hoàn thành toàn bộ nguyên mẫu nhờ phụ đề/vòng sóng.
T3 Mỗi lựa chọn Lạc Nhi tạo hệ quả khác nhau nhìn thấy được ở S5.
T4 Gửi Lời đá tư về đúng nguyên văn ở S5; đá công khiến Lạc Nhi phản ứng.
T5 Không có thông báo, đếm streak hay câu trách vắng mặt ở bất kỳ đâu.
T6 Trình duyệt chặn autoplay: âm chỉ bắt đầu sau chạm đầu tiên, không lỗi.

## 9. Tiêu chuẩn nghiệm thu (do chủ dự án quyết)
- Nhận ra vùng đất chỉ qua chữ ký âm hoặc một khung cảnh.
- Sau khi tắt nguyên mẫu, còn câu hỏi muốn biết tiếp (Lão Bích, Lạc Nhi, Tiếng Thứ Tư).
- Không thấy bị dạy đạo lý.

## 10. Quyết định còn mở
- Ánh xạ "ngày thế giới" ↔ ngày thật (đề xuất: 1:1 theo giờ địa phương; cần xác nhận).
- Ngồi Nghe gắn vào hệ tập trung hiện có thế nào (chưa đọc repo).
- Lối vào từ Thôn Khởi Nguyên/Thanh Trúc Lâm.
- Có lồng tiếng hay chỉ phụ đề + nốt riêng.
- Kiểm duyệt nội dung Gửi Lời ở đá công cộng nếu sau này có nhiều người chơi.
