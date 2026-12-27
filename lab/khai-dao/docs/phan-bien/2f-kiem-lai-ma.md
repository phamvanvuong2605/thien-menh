# Vòng hai · Kiểm lại mã, lưu, luật

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

Tôi kiểm trên bản sao `git archive` của 92acd84, vì thư mục làm việc đang có người sửa `ui/app.js`, `ui/canh.js`. Kho không bị đụng tới. Ở bản sao ấy, 96/96 bài luật đạt, e2e `mat,luu,khep` đạt. Kịch bản nằm ở (thư mục tạm: pb-ma/lan2/).

## Phát hiện cũ

| # | Mục | Kết quả | Bằng chứng |
|---|---|---|---|
| 1 | Khép ngày khi ghi hỏng | **ĐÓNG** | Ở lại trang chơi, vẫn cảnh 2, hiện "Chưa lưu được" kèm mã. Có thẻ khác vừa ghi thì hiện bảng hỏi, hành trình còn nguyên |
| 2 | Hai thẻ lúc kho trống | **ĐÓNG** | Thẻ bỏ không rời trang mà không chọn: kho vẫn cảnh 2, 3 huyệt. Esc, giữ qua giữ lại, lấy bản kia đều đúng (`moi.mjs`) |
| 3 | Sói thua phím lặp | **CÒN, hạ xuống P2** | Xem dưới |
| 4 | Vân Đài khi chưa ngự kiếm | **CÒN, P1** | Đường cũ (Triều Dâng) đã chặn, nhưng có đường khác, xem dưới |
| 5 | Độ nét màn lớn | **ĐÓNG** | 1440×900@2 và QHD: 40 → 17,8 ms. Màn 50 Hz trở lại đủ nét sau chậm tạm. Màn 30 Hz thôi nháy. Nâng hỏng 3 lần thì khoảng 6,7 phút mới thử lại |
| 6 | Nút B và A của tay cầm | **ĐÓNG** | Đứng nguyên (505, 3296), không né, không nhảy |

**P2 cũ đã đóng:**
- Việc để dành (chuông, `cho-rong`, `bay-lai`).
- Bản lưu hỏng lần hai. Hỏng lần thứ ba thì mất bản đầu tiên, chấp nhận được.
- Xóa hành trình không còn sót dữ liệu riêng tư. Thẻ kia xóa thì báo đúng.
- Bản mới hơn ở thẻ kia không còn kéo về cảnh 0.
- Vọng → Thân → Esc. Âm lượng và cần trái của tay cầm.

**Mục 3, sói** (Phàm nhân, chỉ biết sói ở bên nào):
- Shift rồi J: 84% xuống còn 0–1%.
- ↑ rồi K, bấm đều như máy: 4–84% tùy nhịp, trước là 95–100%.
- ↑ rồi K, tay run ±0,04–0,08 s: 7–68%.
- Nhịp mạnh nhất tôi dò được: K, giữ L, ↑, mỗi 0,6 s. Thắng **80%** với run ±0,05 và **73%** với run ±0,08 (300 hạt), 16 s, mất 2,4/5 máu (`mu2.mjs`).
- Tôi hạ mức vì phải dò có chủ đích mới ra nhịp này, và nó tốn gần nửa máu. Câu "mạnh nhất 50%" trong hồ sơ 05 cần sửa.
- Bot "chơi đúng" vẫn thắng: 100% (trễ 0,2 s, lệch 0,05 s), 71% (0,25/0,1), 60% (0,3/0,12), 29% (0,3/0,18). Né xuyên đúng lúc rồi JJJ: 85%.

## Lỗi còn hoặc mới

**P1-a. Vân Đài vẫn tới được ở Trúc Cơ**, không đổi ý giữa đường (`xoay.mjs`, `xoay2.mjs`).
- Đặt Phong vào K và Shift, nhảy ở x≈370 trên Đỉnh Vân Hải để ăn cột khí. Lặp 8 lần: K (Toàn Phong), rồi Shift+↑ (Thừa Phong), giữ nhảy lướt lên trong cột xoáy. Sau đó lướt tới.
- Mỗi lượt lên khoảng 225 đơn vị, tốn đúng 1 khí, vì Thừa Phong thuận gió được hoàn khí.
- 4 huyệt: đứng ở (4499, 4200) sau 20,9 s, còn 1,5 khí. Tay chậm thêm tới 83 ms vẫn tới. 3 huyệt: tới được ở một cấu hình. 2 huyệt: chưa.
- "107.000 lượt không lượt nào tới" là dò ngẫu nhiên, không chứng minh được "chỉ ngự kiếm mới tới". Hoặc giới hạn sức nâng của xoáy như đã làm với Triều Dâng, hoặc bỏ lời khẳng định ở hồ sơ 02, 05 và bài kiểm.

**P1-b. Mất ngữ cảnh đồ họa lúc không ghi được thì mất hành trình** (`ui/app.js:247`, `moi.mjs matGPU`).
- `webglcontextlost` gọi `luu()`, bỏ qua kết quả, rồi tự tải lại trang sau 0,9 s.
- Chạy: chặn `setItem`, đặt cảnh 2, 3 huyệt, gọi `loseContext()`. Kết quả: trang mở "Phàm nhân", cảnh 0, không có mã.
- Cần hai lỗi cùng lúc. Nhưng với người dùng trình duyệt chặn lưu thì chỉ cần một lần card đồ họa khởi động lại. Sửa: chỉ tải lại khi `luu()` trả `'duoc'`, còn không thì hiện mã.

**P2:**
- **Rời trang khi đang không ghi được:** trình duyệt không hỏi lại, vì không có `beforeunload`. Hành trình mất.
- **Nạp mã hai lần liền:** bản gốc cảnh 3, 4 huyệt mất hẳn, vì `.truoc-khi-nap` chỉ giữ một bản và bị mã thứ nhất đè.
- **Trùng số `lan` sau khi xóa:** A xóa rồi chơi mới tới đúng lần 10, B còn giữ hành trình cũ cũng ở lần 10. B rời trang không chọn thì bản đã xóa đè lên bản mới (`trungLan`). Hiếm; thêm một mã ngẫu nhiên cho mỗi hành trình là hết.
- **Bản mới hơn được ghi lúc đang mở Vọng:** `#vong` còn hiện sau khi đóng bảng, vì `khongLuuDuoc` đặt `kieu='choi'` trước khi gọi `moTam`.
- **Vết khắc thứ 61** âm thầm xóa dòng đầu tiên người chơi tự viết.

**CHƯA ĐẠT:** cả hai P0 và phần lớn P1 đã đóng thật. Còn hai P1: đường mất hành trình khi mất ngữ cảnh đồ họa, và Vân Đài vẫn tới được ở Trúc Cơ. Đóng hai mục này (với Vân Đài, sửa lời khẳng định cũng được) và sửa con số sói trong hồ sơ 05 thì tôi đồng ý ĐẠT phần mã; các P2 không chặn.
