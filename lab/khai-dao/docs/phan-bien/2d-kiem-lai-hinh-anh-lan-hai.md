# Vòng hai · Kiểm lại hình ảnh lần thứ hai

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

**Kiểm lại lần bốn, HEAD c3a13ba.** Tôi chụp đủ 20 khung, để ở (thư mục tạm: pb-hinh/lan4/), và không sửa kho. Cảnh Cô Ảnh, Vọng, chém, nhảy và bảng Thân là cảnh dựng. Khung rồng và khung 4 s lấy từ hành trình.

**1. Bóng báo đòn: ĐẠT** (`ML.png`, `Z1.png`)
- **Độ rõ:** ở cả 0,15 s và 0,4 s, cả bốn đòn đều đọc được ngay nhờ viền sáng.
- **Đo đúng cách cũ:** quét 1,03 → 1,55; lướt 1,08 → 1,16; thân thật vẫn 1,25. Hai số của bóng còn thấp vì lòng cánh vẫn tối.
- **Đo thêm riêng phần viền so với nước, cùng ô:** quét 1,27 → 4,5; lướt 1,16 → 4,3.
- **Bốn dáng:** mổ khác hẳn, mỏ vươn tới tận chân người. Quét, lướt và bổ đều xòe cánh. Quét ở 0,4 s gần trùng dáng lướt ở 0,15 s, nên phải dựa vào vị trí và độ sâu mới phân biệt được (P2).
- **Bổ:** đầu và thân nằm trong khung ở cả hai thời điểm, nhưng đầu sát mép dưới và hai đầu cánh bị mép dưới cắt (P2).

**2. Thân rồng: ĐẠT** (`D.png`, `Y.png`, `Z4.png`)
- **42,5 s:** góc vuông đã mất, dải bụng thu nhỏ dần vào chỗ gập. Còn một đoạn cụt ngắn ở cuối dải (P2).
- **48 s, 351,5 s, 354 s:** không còn mép cắt. Vết chéo góc dưới trái ở 351,5 s và vết cắt bụng bên phải ở 354 s đều đã hết.

**3. Vệt chém: nhẹ ĐẠT, nặng CHƯA ĐẠT** (`R.png`)
- **Nhẹ:** mũi kiếm chạm vệt trong cùng.
- **Nặng:** gần hơn trước (cũ khoảng 1,5 lưỡi), nhưng mũi kiếm còn cách vệt trong khoảng 0,6 lưỡi và mép ngoài khoảng 0,85 lưỡi. Đáy cung vẫn đè lên mặt đất, thấp hơn bàn chân chừng 15 px. Tôi hạ lỗi này xuống P2.

**4. Vọng khi rồng đang tới (`bao`): ĐẠT ở cả hai cỡ** (`V.png`)
- Dấu nằm ngay trên đầu rồng, không còn trỏ vào sương. Chữ ở góc dưới trái, không đè đầu rồng.

**5. Ba việc nhỏ**
- **Trăng: ĐẠT.** Trăng tròn, mép mềm, hết vết cắt dọc.
- **Nhảy tại chỗ: CHƯA ĐẠT (P2).** Tiếp đất đã đứng thẳng. Lúc rơi (vx = 0) vẫn là dáng chạy, một chân co (`s-05.png`). Lý do: khung `nhun` được nắn từ một khung chạy (`tools/tranh/khung.py:50`), nên đổi sang `nhun` không ra dáng rơi hai chân.
- **Bảng Thân 960×540: ĐẠT.** Thấy đủ bốn hàng, cả hàng Ảnh, nút không che (`t-01.png`).

**6. Lỗi mới: CÓ**
- **P1, mất toàn bộ lớp tiền cảnh của cảnh núi.** Ở `ui/canh.js:131`, `b.xa();` bị dính vào cuối chú thích `// … che mất`, nên lớp `bay.tien` được xếp vào lô nhưng không bao giờ vẽ ra. Lệnh `batDau` kế tiếp xóa lô đó. Bằng chứng là `FG.png`: cùng chỗ ở Rừng Sương, ảnh vòng một (71141f6) có bụi trúc tối phía trước, bản này trống trơn. Cách sửa: đưa `b.xa();` ra trước dấu `//`.
- **P1, bản phát hành cũ hơn mã nguồn.** `phat-hanh/KhaiDao.html` đóng gói lần cuối ở de4c1b0. Tôi tìm trong tệp không thấy `giu={mo`, `max-height:600px` hay `nhinXa`. README lại bảo người chơi Windows mở đúng tệp này, nên họ chưa nhận được các sửa của lượt này. Cần đóng gói lại sau khi sửa lỗi trên.
- **P2, trăng giờ đè lên cành cây phản chiếu.** Trước đây cành nằm trước trăng, đúng hơn (`Z3.png`, hàng dưới).
- **P2, mép cây phản chiếu có viền răng cưa trắng sáng.** Viền này sáng hơn trước rõ rệt và cùng kiểu với viền báo đòn, nên tranh sự chú ý ở góc dưới phải.

**Kết luận: CHƯA ĐẠT tại c3a13ba.** Ba P1 cũ (bóng báo đòn, Vọng khi rồng tới, thân rồng) đã xong; chém nặng xuống P2. Thứ chặn lại là hai P1 mới. Sửa dòng 131, đóng gói lại, rồi chụp một khung Rừng Sương thấy bụi trúc trở lại là tôi cho qua. Các P2 trên không chặn.
