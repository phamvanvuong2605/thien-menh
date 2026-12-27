# Vòng hai · Mã, lưu, luật

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

Tôi không sửa tệp nào trong kho. Kịch bản nằm ở (thư mục tạm: pb-ma/). 87/87 bài kiểm luật đạt, nhưng không bài nào bắt được các lỗi dưới đây.

## P0: mất hành trình

**1. "Khép ngày, nghỉ" khi ghi hỏng thì mất sạch, không báo.** `ui/app.js:157` gọi `luu()` rồi `veTrang()` mà không xem kết quả.
- Cách chạy (`luu1.mjs khepLoi`): đặt cảnh 2, 2 huyệt, cho `setItem` ném lỗi, bấm E ở am, bấm "Khép ngày, nghỉ".
- Kết quả: về trang mở, "Phàm nhân", cảnh 0, không có bảng mã.
- Cũng mất như vậy khi thẻ khác vừa ghi và người chơi đã Esc bảng hỏi (`khepTheKhac`).

**2. Hai thẻ cùng mở lúc chưa có bản lưu thì thẻ bỏ không đè hành trình thật.** `ui/luu-tru.js:13` bỏ qua phép so khi `thayLan===null`.
- Cách chạy (`tay.mjs b`): mở A và B lúc kho trống, cả hai vào núi. A lưu cảnh 2, 3 huyệt. B rời trang mà không chọn gì.
- Kết quả: kho từ [2, 3 huyệt] thành [0, 0]. Trang mở ghi "Phàm nhân". Bản của A chỉ còn ở `.truoc`, không có nút lấy lại, và lần ghi sau sẽ đè nốt.
- Khi đã có bản lưu từ trước thì đúng: Esc, giữ qua giữ lại, đóng thẻ, thẻ ở trang mở đều ổn (`pingpong.mjs`).

## P1

**3. Sói vẫn thua dồn phím.** Phàm nhân lặp "↑ rồi K" mỗi 0,5–0,7 s, chỉ biết sói ở bên nào (`soi4.mjs`, 100 hạt):

| Lối chơi | Thắng | Giây | Máu mất |
|---|---|---|---|
| ↑ rồi K, dừng tiến khi còn cách 110–170 | 95–100% | 10–13 | 0,5–2,6 |
| Như trên, run tay ±0,08 s | 86% | 14 | 2,1 |
| Shift rồi J mỗi 0,42 s, run ±0,06 s (`soi3.mjs`) | 84% | 33 | 2,3 |
| Bot "chơi đúng", trễ 0,2 s | 100% | 23,6 | 0,6 |
| Bot "chơi đúng", trễ 0,3 s, lệch 0,12 s (32 hạt) | 56% | | 2,9 |

- K không nhảy chỉ thắng 0–15%. Nguyên nhân có lẽ là nhảy hủy phần thu đòn của chém nặng (`game/nhan-vat.js:117`).
- `do-nhoi.mjs` chỉ thử nhịp nhảy 0,9 s nên ra 0%. Con số "0%" và "42%" trong hồ sơ 05 chỉ đúng với một nhịp bấm.

**4. Vân Đài tới được khi chưa Ngự Kiếm.** Phòng thử "Trúc Cơ trên Đỉnh Vân Hải", giữ nguyên bộ ý: nhảy khỏi mép, bấm K (Triều Dâng) 4 lần, giữ ↑ lướt, đứng ở (4273, 3895), vùng `van-dai` (`vd3.mjs`, có gió rồng).
- Không có rồng vẫn tới, kể cả Trúc Cơ 2 huyệt. Luyện Khí 3 huyệt với Triều Dâng và Nghênh Phong cũng tới (`vd2.mjs`).
- `game/y-the.js:17` cho `vy=1080` và trả lại `nhayHai` sau mỗi lần.
- Bài kiểm ở `tests/tu-luyen.test.js:27` chỉ so độ cao, không thử đi tới.

**5. Tự hạ độ nét không chạy trên màn lớn.** Trần 1920×1080 ở `ui/app.js:193` nuốt mất bước ×0,8. `thichNghi` thấy không nhanh hơn nên trả lại (dòng 197).
- Cách chạy (`net.mjs`): mã thật, đồng hồ giả, giả định máy tốn 40 ms ở 2 triệu điểm ảnh.
- 1440×900@2 và 2560×1440: **0 lần đổi trong 120 s**, kẹt 40 ms. FHD thì xuống 16,7 ms.
- Màn 50 Hz: chậm tạm 12 s rồi **kẹt ở nửa độ nét** suốt phần còn lại (600 s).
- 60 Hz, vsync cứng: dao động 1920→1536→1736 quanh mỗi 2 phút. Màn 30 Hz: nháy độ nét mỗi 66 s.

**6. Tay cầm: nút B đóng bảng thì nhân vật né luôn.** `ui/dieu-khien.js:26-27` dùng cùng một lần bấm cho cả hai việc. Đứng mép Vân Hải (505, 3296), Start rồi B: lao ra (655, 2955), đang rơi (`tay.mjs a`). A ở trang mở cũng làm nhân vật nhảy ngay.

## P2

- **Việc để dành:** `viecXong` (`game/hanh-trinh.js:48`) tra bảng id cứng. Chính thử thách giả của bài kiểm: khát vọng xong nhưng việc "Tìm quả chuông" **không bao giờ xong** (`kt.mjs`). `cho-rong` và `bay-lai` có sẵn cũng vậy. Đọc mã `dan()` thì đom đóm sẽ mãi ưu tiên việc ấy.
- **Bản hỏng lần hai không được cất:** `.hong` đã có thì bỏ qua (`luu-tru.js:10`), màn hình vẫn nói đã cất.
- **"Xóa hẳn, không lấy lại được"** để sót `.truoc-khi-nap`, còn nguyên dòng khắc riêng tư (`luu-tru.js:18`). Người chơi cũng không có đường lấy lại bản này.
- **Thẻ kia xóa hành trình** thì thẻ này báo "vừa lưu"; bấm "Lấy bản vừa lưu" là về cảnh 0.
- **Thẻ kia có bản mới hơn:** "Lấy bản" cũng về cảnh 0, sau đó không lưu và không báo cho tới khi thoát.
- **Bảng mở từ Vọng** (hai thẻ, hoặc nút Thân rồi Esc): `#vong` và `dang-vong` còn lại, HUD ẩn. Gỡ được bằng V.
- **Tay cầm** không chỉnh được âm lượng, cần trái không di chuyển được trong bảng.

## Đã thử, đứng vững

- 1.777 ván bấm bừa: không rơi vô tận, không NaN, nạp lại luôn có đất dưới chân.
- 1.112 trận với sói: không kẹt trạng thái. Né xuyên đúng lúc thắng 88%.
- Nhịp thở: bám vòng sáng trễ 0,4 s vẫn đạt 100%.
- Nạp mã hai bước, mã rác, bản lưu cũ thiếu trường đều ổn.

**Kiến trúc:** luật, bản lưu, khát vọng và chuyện kể cắm được thật; "việc để dành" thì chưa trọn. UI còn phải sửa hình, tiếng, hạt, chữ (hồ sơ 02 đã ghi), và thêm hai chỗ chưa ghi: danh sách sự kiện lưu ngay (`app.js:76`) và hàm `yen` (`loi-van.js:11`).

**CHƯA ĐẠT:** còn hai đường mất hành trình, sói thua một nhịp bấm mù, Vân Đài tới được từ Trúc Cơ, và tự hạ độ nét vô hiệu trên màn 1440×900@2 và QHD.
