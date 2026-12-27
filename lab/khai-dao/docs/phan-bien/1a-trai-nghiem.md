# Vòng một · Trải nghiệm và động lực

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

**PHÁN QUYẾT: CHƯA ĐẠT.** Cảnh rồng ép quỳ đủ mạnh để gieo khát vọng. Hỏng ở lúc quay lại thử thách cũ và ở lý do trở lại ngày mai.

Cách thử: Chromium 960x540, đồng hồ `?tay`; có dịch chuyển và gán cảnh giới để dựng tình huống. Không sửa kho. Dòng `app.js` thuộc `ui/`, `rong.js` thuộc `game/thu-thach/`.

## P0
**1. Trở lại Mỏm Vọng mạnh hơn, nhưng trời trống.**
- Sau lần quỳ, tôi gán Luyện Khí rồi đứng ở x=3900: **192,9 giây** rồng mới tới (`rong.js:34`, chờ 170–200s).
- Ngồi hơn 2,2s thì rồng tới sớm (`rong.js:20`), nhưng không chỗ nào nói ra.
- *Sửa:* lần đầu lên Mỏm sau đột phá, gọi rồng trong khoảng 5s.

## P1
**2. "Ngoài kia" tự phá lời hứa.** Bảng ghi "không nhắc, không kiểm tra" (`app.js:141`). Thế mà mỗi lần vào, sau 0,9s, hộp thoại lại chặn màn hình với nút chính "Đã làm" (`app.js:154`, `147`). Chọn "Giữ lại đó" thì lần sau hiện lại (đã thử). Đây là điểm danh, dễ gây tội lỗi.
*Sửa:* để câu ấy trong am, tự mở mới thấy; ba nút ngang hàng.

**3. "Việc đầu tiên của lần tới" mất ngay khi bấm "Đi tiếp"** (`app.js:163`). Vào rồi ra, trang mở chỉ còn "Luyện Khí. Vọng: Kẻ đi trên trời." Trong núi không nhắc lại, không nối với đom đóm.
*Sửa:* giữ tới khi làm xong hoặc đổi; cho đom đóm chỉ theo nó.

**4. Không nhìn lại được mình.** `w.ngay` lưu 60 ngày, `dauChan` lưu dấu chân, nhưng không dòng nào trong `ui/` hiển thị. Khép ngày xong, chuyện biến mất.
*Sửa:* cho lật các ngày cũ trong am.

**5. Giây đầu tiên mời kết thúc.** Cạnh "← → để đi" là "E Ngồi lại trong am"; bấm thì hiện "Khép lại hôm nay… chưa có gì để kể".
*Sửa:* ẩn tới khi có chuyện; đổi nhãn thành "Khép ngày".

**6. Vọng thiếu chính khát vọng.** Sau khi quỳ, bấm V chỉ thấy chấm tròn trên mây, không có rồng. Nhãn "Thanh Lang Vương" đè tiêu đề "Kẻ đi trên trời". Người không bấm V thì không biết phải tìm chỗ thở.
*Sửa:* cho bóng rồng ở xa; tránh nhãn đè; một câu dẫn sau khi quỳ.

**7. Thở sai không được giải thích.** Giữ ↓ liền 30s: tiến độ 0, không câu nào (`lac-nhip` trả `null`, `loi-van.js:32`). Chỉ dẫn tắt sau 13s, thay bằng "V để nhìn ra xa".
*Sửa:* giữ chỉ dẫn tới khi thở đúng; báo khi nín quá lâu.

## P2
- **Câu đến muộn** (`app.js:30`): nón bay ở 36,3s, câu hiện 45,9s. "Lần này không quỳ" cũng bị giữ tới khi rồng gần qua.
- **Chỉ dẫn đỡ đòn chớp tắt** 0,1–3,5s giữa trận (`loi-van.js:16`), khó đọc kịp.
- **Luyện Khí không đổi trận sói** nếu chỉ chém loạn: 5/5 thua, máu sói còn lại y hệt phàm nhân. Có Phong và Thủy: thắng 3/5.
- **Rừng dễ bỏ qua:** giữ → qua rừng khoảng 9s, mất 1 máu (một lần chạy).
- **Đi trái:** đụng vách sau Kính Đầm, đứng 40s không có lời nào.
- **Ngã xong** về am không có câu nào.
- **Sau Ngự Kiếm**, khi hết việc chỉ còn "Đi dạo một vòng núi".

## CHỈ NGƯỜI THẬT XÁC NHẬN ĐƯỢC
Có khao khát sau khi quỳ không; 12s mất điều khiển là choáng ngợp hay bực; có hiểu "chỗ đất biết thở" không; có tự quay lại hôm sau không; "Ngoài kia" có ích hay thấy bị dạy; thua sói liên tiếp thì muốn thử lại hay bỏ.
