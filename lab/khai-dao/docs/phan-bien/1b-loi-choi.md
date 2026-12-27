# Vòng một · Chiều sâu lối chơi và tiến triển

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

**PHÁN QUYẾT: CHƯA ĐẠT.** Không thấy P0. Bốn P1, nặng nhất là sói thua lối dồn phím và một chiêu khóa cứng nó.

Đo bằng Node, tác tử của tôi, trễ .2s/tay .05 trừ khi ghi khác. Chưa có người thật. Kho không bị sửa.

| Đo (n=16–40) | Thắng |
|---|---|
| Sói, Phàm nhân: nhảy+K | **93%** |
| Sói: lao+J / dồn K / dồn J | 70 / 60 / 53% |
| Sói: thủ rồi K lúc hở, không ý → Trấn Sơn | 8% → **100%, 8s, mất 0 máu** |
| Sói: đứng xa bắn, Liên Ba / Phong Nhận | 80 / 90% |
| Sói: chỉ thả bóng Ảnh rồi chạy | 75% |
| Cô Ảnh: dồn J / nhảy+K | 0 / 28% (nhẹ tay 75%) |
| Ông câu: dồn J+K / thủ Sơn rồi J+K | 0 / 100%, mất 0 máu |
| Người chậm (.35/.1): sói / Cô Ảnh | 70 / 100% (nhẹ tay 91 / 100%) |

Bốn chiêu kiếm nhẹ khá cân (dps dồn phím 5,6–7,9). Cô Ảnh và ông câu chống dồn phím tốt.

**P1**
1. **Sói thua dồn phím.** `tests/thu-thach.test.js:66` chỉ thử J (tác tử của kho: 28%), nên bỏ sót.
   - Làm lại: giữ hướng về sói, nhảy mỗi .9s, dồn K.
   - Sửa: thêm cú đớp lên khi người ở cao hơn 70 và gần hơn 150. Thêm nhảy+K, lao+J, dồn K vào bài kiểm, ngưỡng ≤40%.
2. **Trấn Sơn khóa choáng sói.** Mỗi nhát đặt lại choáng .95s, còn K lặp mỗi .58s (`soi.js:19`).
   - Sửa: sau một lần choáng, miễn choáng 3s. Thử trên bản sao: 100% → 48%, tác tử gốc vẫn 100%. Cách này không chữa mục 1.
3. **Nhẹ tay làm đột phá thành gõ bừa.** Gõ mù chu kỳ .1–.4s qua thác 100% (khoảng 48s) và gió rồng 100% (39–69s). Chế độ thường: 0%. Nhịp mù 2,8–3,2s ở chế độ thường vẫn qua thác 50–60%, gió rồng 30–40%.
   - Sửa `tinh-tam.js:12`: đổi phím dưới .35s sau lần trước thì tính lạc nhịp. Bài kiểm chạy thêm với `nheTay`.
4. **Trúc Cơ không mở nơi mới.** Luyện Khí, không ý nào, leo từ Đoạn Kiều tới Đỉnh Vân Hải chỉ bằng phím: (213,2420) → (673,2800) → bật vách → 3300. Vùng tới được giống hệt Trúc Cơ; chỉ cú nhảy theo rồng bị chặn bằng mã. Đường này khó: người máy của kho làm ở Luyện Khí 0/20.
   - Giảm lực cột khí ở Luyện Khí không chặn được (đã thử). Đề xuất chưa thử: bật cùng một vách liên tiếp tốn .75 khí. Hoặc chấp nhận đường này, rồi đặt một nơi chỉ lướt gió mới tới.

**P2**
- **Bất Động (`y-the.js:35`)** chặn đòn nặng không tốn thêm khí. Ông câu, Cô Ảnh (70%) không cần đỡ đúng lúc. Sửa: mỗi đòn chặn tốn .5, nặng 1.
- **Nhẹ tay không giúp đỡ đòn.** Ngộ Thủy với người chậm: 54% ở cả hai chế độ. Sửa `nhan-vat.js:52`: .17 → .26 khi nhẹ tay.
- **Quy Ảnh có thể rơi vô tận.** Đặt neo lúc rơi khỏi rồng sau giây ~12, bắt kiếm, J, Shift: y=−13106, vẫn rơi. Chỉ tái hiện khi đặt sẵn giây 13; rơi tự nhiên bắt kiếm ở 9,9s. Sửa `lung-rong.js:71`: thêm `neo:null`; thêm lưới đỡ y<−300 đưa về Am.
- **Ngự Kiếm** chưa có nơi nào chỉ bay mới tới.

**Không thấy lỗi:** 2.108 ván phím ngẫu nhiên (10 triệu bước) không NaN, không kẹt trong đá. Phàm nhân chỉ tới được trụ thứ hai của Khe Gió.

**Chưa đo:** công dụng riêng của Hoán Vị, Phá Bộ, Đạp Thủy trong trận; dps Triều Dâng.

Kịch bản: (thư mục tạm: pb2/) (`luoi.mjs`, `luoi2.mjs`, `cuoi.mjs`, `leo3.mjs`, `tho.mjs`, `ket.mjs`).
