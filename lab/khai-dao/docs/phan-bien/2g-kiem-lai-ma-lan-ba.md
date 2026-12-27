# Vòng hai · Kiểm lại mã, lần ba

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

**Chấm lần cuối phần mã, HEAD `0e349c4`** (bản tách riêng, không sửa kho). `node --test` đạt 102/102. e2e `luu`, `khep`, `mat` đều đạt. Mọi mục dưới đây đã chạy thật, trừ chỗ ghi rõ.

## 1. Vân Đài: ĐÓNG
- **Lối cũ:** 2, 3, 4 huyệt với nhiều độ trễ tay, không lượt nào tới. Lượt 4 huyệt in chi tiết kẹt ở y=3999.
- **Bấm loạn:** 260 lượt ở Luyện Khí và Trúc Cơ, bộ chiêu ngẫu nhiên, khí vô hạn, xuất phát ngay dưới trần, mỗi lượt tối đa 8 giây. Cao nhất 3994, 0 bước ở Vân Đài. Các chiêu đổi vị trí (Quy Ảnh, Hoán Vị) nằm trong tập ngẫu nhiên này.
- **Bám mép:** quét mọi điểm y 3850–4000 khắp núi, không có mép nào bám được. Tại chỗ thử sát mép, mức thấp nhất bám được là 4082, tức còn dư khoảng 80.
- **Bản lưu đặt sẵn vị trí:** cảnh 2 ở y=4195 bị đưa về am. Cảnh 3 giữ đúng chỗ.
- **Đá nâng, đòn đẩy:** chỉ đọc luật. Tôi không thấy chỗ nào đặt thẳng độ cao vượt trần khi chưa ngự kiếm.
- **Cảnh 3 không vướng:** bay lên, đáp Vân Đài, lưu rồi mở lại đúng chỗ. Nhảy và đạp khí trên đài vẫn cao thêm 287.
- **Lên lưng rồng không ảnh hưởng:** cú nhảy kích hoạt ở y ≤ 3215, trần chỉ tác động từ 3500. Bài kiểm thử nhảy thật từ Vân Hải đạt.

## 2. Mất card đồ họa khi không ghi được: ĐÓNG
- **Một thẻ:** trang không tự tải lại, hiện bảng có mã đầy đủ. Khi ghi lại được thì tải lại đúng 1 lần, hành trình còn nguyên.
- **Hai thẻ, mất card khi đang ở bảng chọn:** không tải lại, không đè.
  - "Giữ": lưu rồi tải lại, đúng hành trình.
  - "Lấy bản": đúng bản kia, nhưng có lỗi hiển thị (P2-b).
  - Esc: bảng hiện lại ở lần tự lưu kế, kho không đổi.
- **Kho có bản mới hơn:** không đè, có mã để chép.
- **Mất card, ghi được:** tải lại 1 lần, không hiện hộp hỏi.

## 3. Năm P2 cũ

| Mục | Kết quả |
|---|---|
| Hỏi khi rời trang | ĐÓNG. Có hỏi khi chưa lưu được, không hỏi khi lưu tốt |
| Nạp mã nhiều lần | ĐÓNG ca đã nêu: bản gốc còn ở `.xa-nhat`. Còn ca hẹp P2-a |
| Trùng `lan` sau khi xóa | ĐÓNG. Cùng lần 10 vẫn nhận ra khác hành trình, không đè |
| Vọng còn mở khi có bản mới hơn | ĐÓNG |
| Vết khắc thứ 61 | ĐÓNG. Còn đủ 60 dòng, có báo, chữ vừa gõ vẫn nằm trong ô |

## 4. Lỗi mới do các sửa này
Không có P0 hay P1.
- `luu()` trong `beforeunload`: thẻ chưa chọn bên mà rời trang thì được hỏi. Bấm ở lại thì bảng còn nguyên, kho không bị đè, chọn "Giữ" vẫn chạy.
- Bản lưu cũ không có `ma`, mở hai thẻ: thẻ sau được hỏi, `ma` giữ nguyên khi "Lấy bản". Kho cùng `lan` mà mất `ma` cũng bị nhận ra.

**P2, không chặn:**
- **P2-a. Bản gốc vẫn có thể rơi** (`ui/luu-tru.js`, `catTruocKhiNap`). Hành trình gốc ở Luyện Khí, nạp liền ba mã đều ở cảnh 3: sau lần ba, bản gốc không còn ở khóa nào. Chú thích "Nạp mã bao nhiêu lần cũng không làm rơi hành trình gốc" vì thế chưa đúng. Nên sửa chú thích, hoặc giữ bản gốc theo `ma` thay vì theo điểm.
- **P2-b. Màn hình đen tạm thời** (`ui/app.js:35`). Mất card khi đang ở bảng hai thẻ rồi bấm "Lấy bản vừa lưu ở thẻ kia": trò chơi chạy tiếp trên khung hình chết tới lần tự lưu kế mới tải lại. Không mất dữ liệu. Nên tải lại ngay nếu `mauMat`.
- **P2-c. Câu báo sai lý do** (`ui/app.js:253` và dòng kế). Mất card khi kho có bản mới hơn vẫn báo "trình duyệt lại không cho ghi".

Số về sói trong tài liệu 05 đã sửa đúng (80%, tay run 73%). Bản một tệp `phat-hanh/KhaiDao.html` có chứa các sửa này (chỉ tìm chuỗi trong tệp, chưa chạy).

**Kết luận: ĐẠT.** Hai P1 còn treo từ vòng trước đã đóng, không có P0 hay P1 mới. Ba P2 còn lại không làm mất hành trình khi chơi bình thường.
