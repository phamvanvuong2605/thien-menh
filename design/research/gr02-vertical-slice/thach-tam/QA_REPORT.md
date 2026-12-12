# THẠCH TAM V3 — BÁO CÁO KIỂM TRA (Character Quality Master 01)

> **Qua kiểm tra kỹ thuật ≠ đạt chất lượng nghệ thuật.** Báo cáo này chỉ ghi điều đo được. Mọi kết luận về đẹp, sống hay thuộc về cảnh thuộc quyền chủ dự án.
> Hình nhân V3 là **khối dựng tạm** (proxy). Báo cáo không đánh giá tạo hình cuối cùng.

## 1. Đã làm gì

| Hạng mục | Kết quả | Ở đâu |
| --- | --- | --- |
| Ba phương án hình thể | A Cột đá (đề xuất), B Gân, C Gốc cây; có thể chuyển qua lại khi đang chạy | Lab 07 → "Ba phương án tạo hình" |
| Rig V3 | Hông → hai đốt sống → cổ → đầu; IK hai đốt cho tay và chân; ràng buộc tiếp xúc mặt búa; ràng buộc thân theo tay cầm dụng cụ; giới hạn tầm với và cổ tay; lò xo ổn định có substep | `labs/shared/tt3.js` |
| Đời sống | 9 trạng thái + phản ứng khi bị chạm. Mọi chuyển trạng thái có lý do ghi lại, theo các biến mỏi, mồ hôi, mạt và tiến độ. Không có ngẫu nhiên. | Bảng bên phải Lab 07 |
| Cú gõ | Ba nhát nhanh (cổ tay và khuỷu) và một nhát nặng (từ chân, hông, thân, vai lên tay). Có lấy đà theo cung, khựng ở đỉnh (tăng theo độ mỏi), giữ 40/80 ms lúc chạm, bật lại; gót chân sau nhấc lúc dồn lực; hít vào trước nhát nặng | `STRIKE` trong `tt3.js` |
| Môi trường | Bóng tiếp xúc theo từng bàn chân (mờ đi khi nhấc gót); bóng đổ theo hình nhân thật; ánh dội ấm từ vách khai mới; mạt đá văng, nảy và đọng thành đống; bụi; thổi bụi làm bụi bay | `contactShadow`, `castShadow`, `Debris` |
| Công cụ nghiệm thu | Tốc độ 1 / 0,5 / 0,25 / 0,1; từng khung ◂▸; xương; điểm neo; quỹ đạo búa; V1, V2, V3, so sánh V2 \| V3; nền cảnh hoặc nền trung tính; chạy kiểm tra 240 s ngay trong trang | Lab 07 |
| Bằng chứng | Ảnh tĩnh và video | `evidence/lab07/` |
| Kiểm thử | 10 bài cho `tt3` và 14 bài cho Hợp Hưởng: **24/24 đạt** | `node --test tests/tt3.test.js tests/hophuong.test.js` |

## 2. Kết quả kiểm tra tự động (240 s, 60 khung/giây, 80 nhát)

| Mục | A · Cột đá | B · Gân | C · Gốc cây |
| --- | --- | --- | --- |
| Trượt chân khi không bước | **0 px** | 0 px | 0 px |
| Sai điểm chạm mặt búa – đầu đục | **0 px** | 0 px | 0 px |
| Mặt búa vuông với trục đục | **0°** | 0° | 0° |
| Búa hoặc tay xuyên vào mặt đá | **0 khung** | 0 | 0 |
| Tay hoặc chân với quá tầm | **0 khung** | 0 | 0 |
| Cổ tay gập quá 110° | **0 khung** | **368 khung (CHƯA)** | 0 |
| Búa che mặt (đọc hình) | **256 khung (CHƯA)** | 0 | **1.223 khung (CHƯA)** |
| Gia tốc đột ngột ngoài pha ném búa | **4 khung (CHƯA)**: tay khoảng 9,1–10,7k đơn vị/s², giữa lúc lấy đà | 0 | 7 khung (CHƯA) |
| Lệch âm thanh so với khung chạm | ≤ 13,3 ms | ≤ 13,3 ms | ≤ 13,3 ms |
| Nhịp 0 · 0,5 · 1 · 2,5 ở mọi mức mỏi | Đúng | Đúng | Đúng |

Kết quả đầy đủ: `evidence/lab07-checks.json`. Đọc ngay trong trang bằng nút "Chạy kiểm tra 240 s".

**Thời gian theo trạng thái (A, 240 s, 103 lần chuyển trạng thái), tính bằng giây:**

| quanSat | chuanBi | go | langNghe | kiemTra | thoiBui | doiViTri | nghiTay | lauMoHoi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 32,8 | 26,0 | 67,7 | 27,9 | 45,9 | 9,7 | 11,1 | 15,3 | 3,6 |

Thời gian gõ chỉ chiếm khoảng 28 %. Phần còn lại là nhìn, nghe, xem, thổi, nghỉ: **đó là chủ ý, không phải vòng lặp máy.**

## 3. Điều còn chưa đạt hoặc chưa biết (trung thực)

1. **Hình nhân vẫn là khối dựng tạm.**
   - Đã có khối trụ có sáng tối, khăn, mắt nheo, râu, ngón cái, đầu đục bè, mồ hôi.
   - Nhưng vẫn **có cảm giác ma-nơ-canh**: khớp vai và eo là khối cứng, không có nếp vải, gương mặt chỉ là vài nét.
   - Không thể và không được dùng hình này để kết luận về tạo hình cuối cùng.
2. **Búa che mặt** ở A (256 khung, chủ yếu lúc lấy đà nhát nhanh, tay gần ngang mặt).
   - Không phải lỗi xuyên trong 3D: tay gần nằm ở mặt phẳng trước đầu.
   - Nhưng làm khó đọc gương mặt. Sửa bằng cách hạ điểm lấy đà nhát nhanh, hoặc chấp nhận vì người thật cũng thế. **Chủ dự án quyết.**
3. **4 khung gia tốc cao** ở tay, giữa lúc lấy đà nặng: chuyển từ đoạn tăng tốc sang cung lấy đà. Mắt thường ở 1× chưa thấy rõ; ở 0,1× có thể thấy một chỗ gãy nhẹ.
4. **Phương án B gập cổ tay quá 110°** (368 khung) do tay dài và gù. Nếu chọn B thì phải chỉnh khóa tư thế riêng.
5. **Âm thanh chưa được tai người nghe.** Đo lệch ≤ 13,3 ms chỉ là lệch giữa lịch âm thanh và khung hình. Độ trễ của loa hay tai nghe thật và cảm giác "chạm" chưa được kiểm.
6. **Chưa chạy trên điện thoại thật.** Bóng đổ vẽ lại hình nhân mỗi khung; chưa đo khung hình mỗi giây.
7. **Không có tranh bán hiện thực thật.** Môi trường này không tạo được tranh đạt chất lượng cần thiết. Đã chuẩn bị [PRODUCTION_PACK.md](PRODUCTION_PACK.md) cho ChatGPT Image và Codex.
8. **Mạt đá và bụi là hạt đơn giản** (hình đa giác nhỏ), chưa có tranh mảnh vỡ thật.

## 4. Cách chủ dự án nghiệm thu

1. Mở Lab 07, chế độ **"Đời sống"**, nền **"Trong cảnh"**, tốc độ 1×. Xem ít nhất 2 phút không chạm gì.
   - Có thấy một người đang làm việc, hay một cỗ máy?
   - Có lúc nào anh làm điều gì không có lý do?
2. Chọn **"V2 \| V3"**. V3 có thật sự nặng hơn, có chủ ý hơn V2 không?
3. Tốc độ **0,25×**, bật **"Quỹ đạo búa"**, xem nhát nặng: đỉnh, khựng, chạm, giữ, bật lại.
   - Lực có đi từ chân lên tay không?
   - Mắt có ở mũi đục không?
4. Tốc độ **0,1×** rồi **từng khung** quanh lúc chạm. Mặt búa có chạm đúng đầu đục không? Âm thanh có trùng khung chạm không? (bật tiếng, dùng tai nghe)
5. **Nền trung tính** và **"Xương"**. Bóng dáng có đọc được khi không có cảnh không? Khớp có gãy không?
6. **"Ba phương án tạo hình"**. Chọn A, B, C, hay yêu cầu phương án khác.
7. Nhấn vào hình nhân: anh có quay lại theo cách hợp lý không?
8. **Duyệt ảnh model sheet** (PRODUCTION_PACK, bước 6.1) trước khi đặt làm bất kỳ tranh nào khác.

Claude **không tự đánh giá đạt** thay cho chủ dự án.
